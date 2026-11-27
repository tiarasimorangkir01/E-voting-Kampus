import mongoose from "mongoose";

const voteSchema = new mongoose.Schema(
  {
    // unique: true -> satu pemilih hanya bisa punya satu suara
    voter: { type: mongoose.Schema.Types.ObjectId, ref: "Voter", required: true, unique: true },
    candidate: { type: mongoose.Schema.Types.ObjectId, ref: "Candidate", required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Vote", voteSchema);
