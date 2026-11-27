import mongoose from "mongoose";
import Candidate from "../models/Candidate.js";
import Vote from "../models/Vote.js";
import { handleError } from "../utils/handleError.js";

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// READ ALL  -> GET /api/candidates?search=...&sortBy=name&order=desc
export const getCandidates = async (req, res) => {
  try {
    const { search, sortBy, order } = req.query; // Query Parameter

    const filter = {};
    if (search) filter.name = { $regex: escapeRegex(search), $options: "i" };

    const sortField = sortBy === "name" ? "name" : "number";
    const sortOrder = order === "desc" ? -1 : 1;

    const candidates = await Candidate.find(filter).sort({ [sortField]: sortOrder });
    res.status(200).json({ status: "success", total: candidates.length, data: candidates });
  } catch (error) {
    handleError(res, error);
  }
};

// READ ONE -> GET /api/candidates/:id
export const getCandidateById = async (req, res) => {
  try {
    const { id } = req.params; // Path Parameter
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ status: "error", message: "Format ID tidak valid" });
    }

    const candidate = await Candidate.findById(id);
    if (!candidate) {
      return res.status(404).json({ status: "error", message: "Kandidat tidak ditemukan" });
    }
    res.status(200).json({ status: "success", data: candidate });
  } catch (error) {
    handleError(res, error);
  }
};

// CREATE -> POST /api/candidates
export const createCandidate = async (req, res) => {
  try {
    const { number, name, vision, mission } = req.body;
    if (number === undefined || !name) {
      return res
        .status(400)
        .json({ status: "error", message: "Nomor urut (number) dan nama (name) wajib diisi" });
    }

    const candidate = await Candidate.create({ number, name, vision, mission });
    res.status(201).json({ status: "success", message: "Kandidat berhasil ditambahkan", data: candidate });
  } catch (error) {
    handleError(res, error);
  }
};

// UPDATE -> PUT /api/candidates/:id
export const updateCandidate = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ status: "error", message: "Format ID tidak valid" });
    }

    // Hanya ambil field yang boleh diubah
    const updates = {};
    for (const key of ["number", "name", "vision", "mission"]) {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    }
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ status: "error", message: "Tidak ada data yang diubah" });
    }

    const candidate = await Candidate.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
    if (!candidate) {
      return res.status(404).json({ status: "error", message: "Kandidat tidak ditemukan" });
    }
    res.status(200).json({ status: "success", message: "Kandidat berhasil diperbarui", data: candidate });
  } catch (error) {
    handleError(res, error);
  }
};

// DELETE -> DELETE /api/candidates/:id
export const deleteCandidate = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ status: "error", message: "Format ID tidak valid" });
    }

    // Validasi: kandidat yang sudah punya suara tidak boleh dihapus
    const hasVotes = await Vote.exists({ candidate: id });
    if (hasVotes) {
      return res
        .status(400)
        .json({ status: "error", message: "Kandidat sudah memiliki suara, tidak bisa dihapus" });
    }

    const candidate = await Candidate.findByIdAndDelete(id);
    if (!candidate) {
      return res.status(404).json({ status: "error", message: "Kandidat tidak ditemukan" });
    }
    res.status(200).json({ status: "success", message: "Kandidat berhasil dihapus" });
  } catch (error) {
    handleError(res, error);
  }
};
