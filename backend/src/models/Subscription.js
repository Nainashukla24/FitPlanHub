const Subscription = require("../models/Subscription");

const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    plan: { type: mongoose.Schema.Types.ObjectId, ref: "Plan", required: true },
    status: { type: String, enum: ["active"], default: "active" },
    purchasedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

// prevent duplicate purchases
subscriptionSchema.index({ user: 1, plan: 1 }, { unique: true });

module.exports = mongoose.model("Subscription", subscriptionSchema);
