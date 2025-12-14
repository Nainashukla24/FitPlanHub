const router = require("express").Router();
const auth = require("../middleware/auth");
const requireRole = require("../middleware/roles");
const Plan = require("../models/Plan");
const Subscription = require("../models/Subscription");

// Public: list plan previews (landing page)
router.get("/", async (req, res) => {
  const plans = await Plan.find()
    .populate("trainer", "name role")
    .select("title price trainer createdAt");

  res.json(plans);
});

// Details: preview OR full (login required)
router.get("/:id", auth, async (req, res) => {
  const plan = await Plan.findById(req.params.id).populate("trainer", "name role");
  if (!plan) return res.status(404).json({ message: "Plan not found" });

  // Trainer who owns plan => full
  if (req.user.role === "trainer" && plan.trainer._id.toString() === req.user.id) {
    return res.json({ access: "full", plan });
  }

  // Subscribed user => full
  const sub = await Subscription.findOne({ user: req.user.id, plan: plan._id });
  if (sub) return res.json({ access: "full", plan });

  // Otherwise preview
  return res.json({
    access: "preview",
    plan: {
      _id: plan._id,
      title: plan.title,
      price: plan.price,
      trainer: { name: plan.trainer.name }
    }
  });
});

// Trainer: create plan
router.post("/", auth, requireRole("trainer"), async (req, res) => {
  const { title, description, price, durationDays } = req.body;

  if (!title || !description || price === undefined || !durationDays) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const plan = await Plan.create({
    trainer: req.user.id,
    title,
    description,
    price,
    durationDays
  });

  res.status(201).json(plan);
});

// User: subscribe (simulate payment)
router.post("/:id/subscribe", auth, requireRole("user"), async (req, res) => {
  const plan = await Plan.findById(req.params.id);
  if (!plan) return res.status(404).json({ message: "Plan not found" });

  try {
    const sub = await Subscription.create({ user: req.user.id, plan: plan._id });
    res.status(201).json({ message: "Subscribed (payment simulated)", subscription: sub });
  } catch (e) {
    if (e.code === 11000) return res.status(409).json({ message: "Already subscribed" });
    throw e;
  }
});

module.exports = router;
