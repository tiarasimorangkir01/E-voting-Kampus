import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js";
import candidateRoutes from "./routes/candidateRoutes.js";
import voterRoutes from "./routes/voterRoutes.js";
import voteRoutes from "./routes/voteRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware: membaca body request berformat JSON
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Selamat datang di API E-Voting Pemilihan Ketua Organisasi Kampus");
});

app.use("/api/candidates", candidateRoutes);
app.use("/api/voters", voterRoutes);
app.use("/api/votes", voteRoutes);

// Endpoint yang tidak dikenal
app.use((req, res) => {
  res.status(404).json({ status: "error", message: "Endpoint tidak ditemukan" });
});

// Sambungkan database dulu, baru jalankan server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
  });
});
