
import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import "dotenv/config";
import express from "express";
import { connectDB } from "./db.js";
import listingRoutes from "./routes/listingRoutes.js";

const app = express();

app.use(express.json());

// Middleware
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// Routes
app.get("/", (req, res) => {
  res.send("Welcome to ebd bn'b");
});

app.use("/api/listings", listingRoutes);

// Start
await connectDB();

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
