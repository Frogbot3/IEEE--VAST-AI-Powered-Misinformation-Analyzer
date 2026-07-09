import mongoose, { Schema, Document } from "mongoose";

export interface IParticipant extends Document {
  fullName: string;
  department: string;
  semester: string;
  email: string;
  phoneNumber: string;
  tlNumber: string;
  registrationId: string;
  createdDate: Date;
  status: "Pending" | "Approved" | "Rejected";
}

const ParticipantSchema: Schema = new Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      minlength: [3, "Name must be at least 3 characters"],
      trim: true,
    },
    department: {
      type: String,
      required: [true, "Department is required"],
      enum: {
        values: [
          "Computer Science and Engineering (CSE)",
          "Civil Engineering (CE)",
          "Electronics and Communication Engineering (ECE)",
          "Electrical and Electronics Engineering (EEE)",
          "Mechanical Engineering (MEC)",
          "Artificial Intelligence and Data Science (AI)",
        ],
        message: "Invalid department selected",
      },
    },
    semester: {
      type: String,
      required: [true, "Semester is required"],
      enum: {
        values: ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8"],
        message: "Invalid semester selected",
      },
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email address"],
    },
    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian phone number"],
    },
    tlNumber: {
      type: String,
      required: [true, "TL Number is required"],
      unique: true,
      trim: true,
      uppercase: true,
    },
    registrationId: {
      type: String,
      required: true,
      unique: true,
    },
    createdDate: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

const Participant =
  mongoose.models.Participant || mongoose.model<IParticipant>("Participant", ParticipantSchema);

export default Participant;
