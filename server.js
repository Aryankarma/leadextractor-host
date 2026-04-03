import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static files
app.use("/public", express.static(path.join(__dirname, "public")));

// Health check (Railway friendly)
app.get("/", (req, res) => {
  res.send("🚀 Extension host is running");
});

// Serve update.xml with correct headers
app.get("/update.xml", (req, res) => {
  res.setHeader("Content-Type", "application/xml");
  res.sendFile(path.join(__dirname, "public", "update.xml"));
});

// Serve CRX with correct headers
app.get("/extension.crx", (req, res) => {
  res.setHeader("Content-Type", "application/x-chrome-extension");
  res.sendFile(path.join(__dirname, "public", "extension.crx"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});