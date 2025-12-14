const router = require("express").Router();
const auth = require("../middleware/auth");
const requireRole = require("../middleware/roles");
const User = require("../models/User");
const Plan = require("../models/Plan");
const Follow = require("../models/Follow");

// Public: trainer profile + their plans (preview list)
router.get("/:trainerId", async (req, res) => {
  const trainer = await User.findById(req.params.trainerId).select("name role");
  if (!trainer || trainer.role !== "trainer") {
    return res.status(404).json({ message: "Trainer not found" });
  }

  const plans = await Plan.find({ trainer: trainer._id }).select("title price createdAt");
  res.json({ trainer, plans });
});

// User: follow a trainer
router.post("/:trainerId/follow", auth, requireRole("user"), async (req, res) => {
  const trainer = await User.findById(req.params.trainerId);
  if (!trainer || trainer.role !== "trainer") {
    return res.status(404).json({ message: "Trainer not found" });
  }

  try {
    await Follow.create({ user: req.user.id, trainer: trainer._id });
    res.status(201).json({ message: "Followed" });
  } catch (e) {
    if (e.code === 11000) return res.status(409).json({ message: "Already following" });
    throw e;
  }
});

// User: unfollow a trainer
router.delete("/:trainerId/follow", auth, requireRole("user"), async (req, res) => {
  await Follow.deleteOne({ user: req.user.id, trainer: req.params.trainerId });
  res.json({ message: "Unfollowed" });
});

module.exports = router;
