import mongoose, { modelNames } from "mongoose";

const professorSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    email: {
      required: [true, 'email is required'],
      type: String,
      unique: true,
      lowercase: true,
    },
    password: {
      required: [true, 'password is required'],
      minLength: 8,
      type: String,
    },
    workingHours: {
      type: String,
      default: "08:30AM-5:30PM",
    },
  },
  {
    timestamps: true,
  }
);

export const Professor = mongoose.model("Professor", professorSchema);
