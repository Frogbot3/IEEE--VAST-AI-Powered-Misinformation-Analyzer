import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import dbConnect from "@/lib/mongodb";
import Participant from "@/models/Participant";
import { verifyToken } from "@/lib/jwt";

export const dynamic = "force-dynamic";

// Authentication helper
async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;
  if (!token) return false;
  return !!verifyToken(token);
}

// GET participants with search, filtering, and sorting
export async function GET(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";
  const department = searchParams.get("department") || "";
  const semester = searchParams.get("semester") || "";
  const status = searchParams.get("status") || "";

  try {
    await dbConnect();

    // Build query criteria
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const query: any = {};

    // 1. Search criteria (Name, Email, Phone, TL Number, Department, Semester)
    if (search) {
      const searchRegex = new RegExp(search, "i");
      query.$or = [
        { fullName: searchRegex },
        { email: searchRegex },
        { phoneNumber: searchRegex },
        { tlNumber: searchRegex },
        { department: searchRegex },
        { semester: searchRegex },
        { registrationId: searchRegex },
      ];
    }

    // 2. Filters
    if (department && department !== "all") {
      query.department = department;
    }
    if (semester && semester !== "all") {
      query.semester = semester;
    }
    if (status && status !== "all") {
      query.status = status;
    }

    // Fetch and sort by newest first
    const participants = await Participant.find(query).sort({ createdAt: -1 });

    return NextResponse.json(participants);
  } catch (error: any) {
    console.error("Error fetching participants:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// PUT request to update status (Approve / Reject)
export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, status } = await request.json();

    if (!id || !status || !["Approved", "Rejected", "Pending"].includes(status)) {
      return NextResponse.json({ error: "Invalid ID or Status" }, { status: 400 });
    }

    await dbConnect();

    const participant = await Participant.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!participant) {
      return NextResponse.json({ error: "Participant not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: `Participant registration ${status.toLowerCase()} successfully`,
      participant,
    });
  } catch (error: any) {
    console.error("Error updating participant status:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// DELETE request to delete registration
export async function DELETE(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Participant ID is required" }, { status: 400 });
  }

  try {
    await dbConnect();

    const participant = await Participant.findByIdAndDelete(id);

    if (!participant) {
      return NextResponse.json({ error: "Participant not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: "Participant registration deleted successfully",
    });
  } catch (error: any) {
    console.error("Error deleting participant:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
