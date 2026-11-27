import mongoose from "mongoose";
import Candidate from "../models/Candidate.js";
import Voter from "../models/Voter.js";
import Vote from "../models/Vote.js";
import { handleError } from "../utils/handleError.js";

// CREATE -> POST /api/votes   body: { "nim": "...", "candidateId": "..." }
export const castVote = async (req, res) => {
  try {
    const { nim, candidateId } = req.body;

    // 1. Validasi input
    if (!nim || !candidateId) {
      return res
        .status(400)
        .json({ status: "error", message: "nim dan candidateId wajib diisi" });
    }
    if (!mongoose.isValidObjectId(candidateId)) {
      return res.status(400).json({ status: "error", message: "Format candidateId tidak valid" });
    }

    // 2. Pemilih harus terdaftar
    const voter = await Voter.findOne({ nim });
    if (!voter) {
      return res
        .status(404)
        .json({ status: "error", message: "Pemilih tidak terdaftar di daftar pemilih tetap" });
    }

    // 3. Satu pemilih hanya boleh memilih sekali
    if (voter.hasVoted) {
      return res.status(400).json({ status: "error", message: "Pemilih ini sudah menggunakan hak suara" });
    }

    // 4. Kandidat harus ada
    const candidate = await Candidate.findById(candidateId);
    if (!candidate) {
      return res.status(404).json({ status: "error", message: "Kandidat tidak ditemukan" });
    }

    // 5. Simpan suara, lalu tandai pemilih sudah memilih
    await Vote.create({ voter: voter._id, candidate: candidate._id });
    voter.hasVoted = true;
    await voter.save();

    // Suara bersifat rahasia: respons tidak membuka pilihan kandidat
    res.status(201).json({ status: "success", message: "Suara berhasil direkam. Terima kasih sudah memilih!" });
  } catch (error) {
    handleError(res, error);
  }
};

// READ -> GET /api/votes/results   (rekap hasil pemilihan)
export const getResults = async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ number: 1 });
    const totalVotes = await Vote.countDocuments();
    const totalVoters = await Voter.countDocuments();

    const results = await Promise.all(
      candidates.map(async (c) => {
        const votes = await Vote.countDocuments({ candidate: c._id });
        return {
          candidateId: c._id,
          number: c.number,
          name: c.name,
          votes,
          percentage: totalVotes === 0 ? 0 : Number(((votes / totalVotes) * 100).toFixed(2)),
        };
      })
    );

    // Urutkan dari suara terbanyak (salinan, tidak mengubah array asli)
    const ranking = [...results].sort((a, b) => b.votes - a.votes);
    const leaders = totalVotes > 0 ? ranking.filter((r) => r.votes === ranking[0].votes) : [];

    res.status(200).json({
      status: "success",
      summary: {
        totalVoters,
        totalVotes,
        participation: totalVoters === 0 ? 0 : Number(((totalVotes / totalVoters) * 100).toFixed(2)),
        leader: leaders.length === 1 ? leaders[0].name : leaders.length > 1 ? "Seri" : "Belum ada suara",
      },
      data: ranking,
    });
  } catch (error) {
    handleError(res, error);
  }
};
