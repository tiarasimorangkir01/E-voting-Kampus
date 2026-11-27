import mongoose from "mongoose";

const voterSchema = new mongoose.Schema(
  {
    nim: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    hasVoted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Voter", voterSchema);
