import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import dbConnect from "@/lib/mongodb";
import Participant from "@/models/Participant";
import { verifyToken } from "@/lib/jwt";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token")?.value;

    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    // 1. Total registrations
    const total = await Participant.countDocuments();

    // 2. Department-wise counts
    const deptStats = await Participant.aggregate([
      {
        $group: {
          _id: "$department",
          count: { $sum: 1 },
        },
      },
    ]);

    const departmentWise: Record<string, number> = {
      "Computer Science and Engineering (CSE)": 0,
      "Civil Engineering (CE)": 0,
      "Electronics and Communication Engineering (ECE)": 0,
      "Electrical and Electronics Engineering (EEE)": 0,
      "Mechanical Engineering (MEC)": 0,
      "Artificial Intelligence and Data Science (AI)": 0,
    };

    deptStats.forEach((stat) => {
      if (stat._id && stat._id in departmentWise) {
        departmentWise[stat._id] = stat.count;
      }
    });

    // 3. Semester-wise counts
    const semStats = await Participant.aggregate([
      {
        $group: {
          _id: "$semester",
          count: { $sum: 1 },
        },
      },
    ]);

    const semesterWise: Record<string, number> = {
      S1: 0,
      S2: 0,
      S3: 0,
      S4: 0,
      S5: 0,
      S6: 0,
      S7: 0,
      S8: 0,
    };

    semStats.forEach((stat) => {
      if (stat._id && stat._id in semesterWise) {
        semesterWise[stat._id] = stat.count;
      }
    });

    // 4. Status counts
    const statusStats = await Participant.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    const statusCounts = {
      Pending: 0,
      Approved: 0,
      Rejected: 0,
    };

    statusStats.forEach((stat) => {
      if (stat._id === "Pending") statusCounts.Pending = stat.count;
      if (stat._id === "Approved") statusCounts.Approved = stat.count;
      if (stat._id === "Rejected") statusCounts.Rejected = stat.count;
    });

    return NextResponse.json({
      total,
      departmentWise,
      semesterWise,
      statusCounts,
    });
  } catch (error: any) {
    console.error("Admin stats aggregation error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
