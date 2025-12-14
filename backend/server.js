require("dotenv").config();
const planRoutes = require("./src/routes/plan.routes");

const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");
const authRoutes = require("./src/routes/auth.routes");
const trainerRoutes = require("./src/routes/trainer.routes");
const userRoutes = require("./src/routes/user.routes");


const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, message: "FitPlanHub API is running" });
});
app.use("/api/auth", authRoutes);

app.use("/api/plans", planRoutes);

connectDB();

app.use("/api/trainers", trainerRoutes);
app.use("/api/users", userRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
