import { useEffect, useState } from "react";
import api from "../services/api";

export default function TrainerDashboard() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(499);
  const [durationDays, setDurationDays] = useState(30);
  const [plans, setPlans] = useState([]);
  const [msg, setMsg] = useState("");

  async function loadPlans() {
    const res = await api.get("/api/plans");
    // show only my plans on frontend side (simple)
    const me = JSON.parse(localStorage.getItem("user") || "null");
    setPlans(res.data.filter((p) => p.trainer?._id === me?.id));
  }

  useEffect(() => {
    loadPlans().catch(console.error);
  }, []);

  async function createPlan(e) {
    e.preventDefault();
    setMsg("");
    const res = await api.post("/api/plans", {
      title,
      description,
      price: Number(price),
      durationDays: Number(durationDays),
    });
    setMsg(`Created: ${res.data.title}`);
    setTitle("");
    setDescription("");
    await loadPlans();
  }

  return (
    <div>
      <h2>Trainer Dashboard</h2>

      <form onSubmit={createPlan} style={{ display: "grid", gap: 8, maxWidth: 420 }}>
        <input placeholder="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea
          placeholder="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
        <input
          type="number"
          value={durationDays}
          onChange={(e) => setDurationDays(e.target.value)}
        />
        <button>Create Plan</button>
      </form>

      {msg ? <p>{msg}</p> : null}

      <h3>My Plans</h3>
      {plans.length === 0 ? <p>No plans yet.</p> : null}
      <ul>
        {plans.map((p) => (
          <li key={p._id}>
            <b>{p.title}</b> — ₹{p.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
