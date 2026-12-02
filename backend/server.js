require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const mongoose = require("mongoose");

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/products"));

app.get("/", (_, res) => res.send("SilverAura API running"));

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  console.error("DB connection failed: MONGODB_URI is not set in .env");
  process.exit(1);
}

mongoose
  .connect(mongoUri)
  .then(() =>
    app.listen(process.env.PORT || 5000, () =>
      console.log("API on port", process.env.PORT || 5000)
    )
  )
  .catch((err) => console.error("DB connection failed:", err.message));