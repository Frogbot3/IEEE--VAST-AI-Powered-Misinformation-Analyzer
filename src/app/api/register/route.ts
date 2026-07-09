import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Participant from "@/models/Participant";
import { sendConfirmationEmail } from "@/lib/resend";

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const LIMIT_WINDOW = 60 * 1000;
const MAX_REQUESTS = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const clientData = rateLimitMap.get(ip);

  if (!clientData || now > clientData.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + LIMIT_WINDOW });
    return true;
  }

  if (clientData.count >= MAX_REQUESTS) {
    return false;
  }

  clientData.count++;
  return true;
}

function sanitizeString(str: string): string {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

const validDepartments = [
  "Computer Science and Engineering (CSE)",
  "Civil Engineering (CE)",
  "Electronics and Communication Engineering (ECE)",
  "Electrical and Electronics Engineering (EEE)",
  "Mechanical Engineering (MEC)",
  "Artificial Intelligence and Data Science (AI)",
];

const validSemesters = ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8"];

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "127.0.0.1";
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many registration attempts. Please try again after a minute." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();

    const fullName = sanitizeString(body.fullName?.trim() || "");
    const department = sanitizeString(body.department?.trim() || "");
    const semester = sanitizeString(body.semester?.trim() || "");
    const email = sanitizeString(body.email?.trim() || "").toLowerCase();
    const phoneNumber = sanitizeString(body.phoneNumber?.trim() || "");
    const tlNumber = sanitizeString(body.tlNumber?.trim() || "").toUpperCase();

    if (!fullName || fullName.length < 3) {
      return NextResponse.json({ error: "Full Name must be at least 3 characters." }, { status: 400 });
    }
    if (!email || !/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }
    if (!phoneNumber || !/^[6-9]\d{9}$/.test(phoneNumber)) {
      return NextResponse.json({ error: "Please enter a valid 10-digit Indian phone number." }, { status: 400 });
    }
    if (!tlNumber || tlNumber.length < 3) {
      return NextResponse.json({ error: "TL Number is required." }, { status: 400 });
    }
    if (!validDepartments.includes(department)) {
      return NextResponse.json({ error: "Invalid department selected." }, { status: 400 });
    }
    if (!validSemesters.includes(semester)) {
      return NextResponse.json({ error: "Invalid semester selected." }, { status: 400 });
    }

    await dbConnect();

    const existingParticipant = await Participant.findOne({
      $or: [{ email }, { tlNumber }],
    });

    if (existingParticipant) {
      return NextResponse.json({ error: "You have already registered." }, { status: 400 });
    }

    let registrationId = "";
    let savedParticipant = null;
    let retries = 5;

    while (retries > 0) {
      const lastParticipant = await Participant.findOne({
        registrationId: /^IEEEVAST-\d{4}$/,
      })
        .sort({ registrationId: -1 })
        .select("registrationId")
        .lean();

      let nextSeq = 1;
      if (lastParticipant && lastParticipant.registrationId) {
        const matches = lastParticipant.registrationId.match(/\d+$/);
        if (matches) {
          nextSeq = parseInt(matches[0], 10) + 1;
        }
      }

      registrationId = `IEEEVAST-${String(nextSeq).padStart(4, "0")}`;

      try {
        const newParticipant = new Participant({
          fullName,
          department,
          semester,
          email,
          phoneNumber,
          tlNumber,
          registrationId,
        });

        savedParticipant = await newParticipant.save();
        break;
      } catch (saveError: any) {
        if (saveError.code === 11000 && saveError.message.includes("registrationId")) {
          retries--;
          if (retries === 0) {
            throw new Error("Unable to allocate a unique registration ID. Please try again.");
          }
        } else {
          throw saveError;
        }
      }
    }

    if (!savedParticipant) {
      throw new Error("Registration save failed.");
    }

    sendConfirmationEmail({
      fullName,
      registrationId,
      department,
      semester,
      tlNumber,
      email,
    }).catch((emailErr) => {
      console.error("Async confirmation email error:", emailErr);
    });

    return NextResponse.json(
      {
        message: "Registration Successful",
        registration: {
          fullName: savedParticipant.fullName,
          registrationId: savedParticipant.registrationId,
          department: savedParticipant.department,
          semester: savedParticipant.semester,
          tlNumber: savedParticipant.tlNumber,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: error.message || "An unexpected error occurred during registration. Please try again." },
      { status: 500 }
    );
  }
}
