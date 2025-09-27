import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  fullName: {
    required: true,
    type: String,
    trim: true,
    index: true,
  },
  email: {
    required: [true, "email is required"],
    unique: true,
    type: String,
    lowercase: true,
  },
  password: {
    required: [true, "password is required"],
    type: String,
  },
});

export const Student = mongoose.model("Student", studentSchema);
