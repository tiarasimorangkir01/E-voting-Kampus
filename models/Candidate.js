import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema(
  {
    number: { type: Number, required: true, unique: true, min: 1 }, // nomor urut
    name: { type: String, required: true, trim: true },
    vision: { type: String, default: "", trim: true },
    mission: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Candidate", candidateSchema);
