import Voter from "../models/Voter.js";
import { handleError } from "../utils/handleError.js";

// CREATE -> POST /api/voters  (mendaftarkan pemilih tetap)
export const createVoter = async (req, res) => {
  try {
    const { nim, name } = req.body;
    if (!nim || !name) {
      return res.status(400).json({ status: "error", message: "NIM dan nama wajib diisi" });
    }

    const voter = await Voter.create({ nim, name });
    res.status(201).json({ status: "success", message: "Pemilih berhasil didaftarkan", data: voter });
  } catch (error) {
    handleError(res, error);
  }
};

// READ -> GET /api/voters?hasVoted=true&search=budi
export const getVoters = async (req, res) => {
  try {
    const { hasVoted, search } = req.query;

    const filter = {};
    if (hasVoted === "true") filter.hasVoted = true;
    if (hasVoted === "false") filter.hasVoted = false;
    if (search) {
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { name: { $regex: safe, $options: "i" } },
        { nim: { $regex: safe, $options: "i" } },
      ];
    }

    const voters = await Voter.find(filter).sort({ name: 1 });
    res.status(200).json({ status: "success", total: voters.length, data: voters });
  } catch (error) {
    handleError(res, error);
  }
};
