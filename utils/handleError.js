// Penanganan error umum supaya status code konsisten
export const handleError = (res, error) => {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ status: "error", message: error.message });
  }
  if (error.code === 11000) {
    return res
      .status(409)
      .json({ status: "error", message: "Data sudah ada (nilai unik duplikat)" });
  }
  console.error("ERROR:", error);
  return res.status(500).json({ status: "error", message: "Terjadi kesalahan pada server" });
};
