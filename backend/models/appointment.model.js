import mongoose from "mongoose";
import { Professor } from "./professor.model";

const appointmentSchema = new mongoose.Schema(
  {
    professorId: {
      type: mongoose.Types.ObjectId,
      ref: "Professor",
      required: true,
    },
    studentId: {
      type: mongoose.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    appointmentStatus: {
      type: String,
      enum: ["confirmed", "pending", "cancelled"],
      default: "pending",
    },
    timeSlot: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Appointment = mongoose.model("Appointment", appointmentSchema);
