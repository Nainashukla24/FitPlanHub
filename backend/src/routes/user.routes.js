const router = require("express").Router();
const auth = require("../middleware/auth");
const requireRole = require("../middleware/roles");
const Follow = require("../models/Follow");
const Plan = require("../models/Plan");
const Subscription = require("../models/Subscription");

// List trainers I follow
router.get("/me/following", auth, requireRole("user"), async (req, res) => {
  const following = await Follow.find({ user: req.user.id }).populate("trainer", "name role");
  res.json(following.map(f => f.trainer));
});

// Personalized feed:
// - plans by trainers I follow
// - mark which plans I purchased
router.get("/me/feed", auth, requireRole("user"), async (req, res) => {
  const follows = await Follow.find({ user: req.user.id });
  const trainerIds = follows.map(f => f.trainer);

  const plans = await Plan.find({ trainer: { $in: trainerIds } })
    .populate("trainer", "name role")
    .sort({ createdAt: -1 });

  const subs = await Subscription.find({ user: req.user.id });
  const purchasedSet = new Set(subs.map(s => s.plan.toString()));

  const feed = plans.map(p => ({
    _id: p._id,
    title: p.title,
    price: p.price,
    durationDays: p.durationDays,
    trainer: p.trainer,
    purchased: purchasedSet.has(p._id.toString())
  }));

  res.json(feed);
});

module.exports = router;
