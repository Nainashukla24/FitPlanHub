import { useEffect, useState } from "react";
import api from "../services/api";

export default function TrainerDashboard() {
  const me = JSON.parse(localStorage.getItem("user") || "null");

  const [plans, setPlans] = useState([]);
  const [msg, setMsg] = useState("");

  // create form
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(499);
  const [durationDays, setDurationDays] = useState(30);

  // edit state
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPrice, setEditPrice] = useState(499);
  const [editDurationDays, setEditDurationDays] = useState(30);

  async function loadPlans() {
    const res = await api.get("/api/plans");
    setPlans(res.data.filter((p) => p.trainer?._id === me?.id));
  }

  useEffect(() => {
    loadPlans().catch(console.error);
  }, []);

  async function createPlan(e) {
    e.preventDefault();
    setMsg("");
    await api.post("/api/plans", {
      title,
      description,
      price: Number(price),
      durationDays: Number(durationDays),
    });
    setTitle("");
    setDescription("");
    setMsg("Plan created ✅");
    await loadPlans();
  }

  function startEdit(p) {
    setEditingId(p._id);
    setEditTitle(p.title);
    // for edit we need full fields -> fetch full plan details
    api.get(`/api/plans/${p._id}`).then((res) => {
      const full = res.data.plan;
      setEditDescription(full.description || "");
      setEditPrice(full.price || 0);
      setEditDurationDays(full.durationDays || 1);
    });
  }

  async function saveEdit(e) {
    e.preventDefault();
    await api.put(`/api/plans/${editingId}`, {
      title: editTitle,
      description: editDescription,
      price: Number(editPrice),
      durationDays: Number(editDurationDays),
    });
    setEditingId(null);
    setMsg("Plan updated ✅");
    await loadPlans();
  }

  async function deletePlan(id) {
    if (!confirm("Delete this plan?")) return;
    await api.delete(`/api/plans/${id}`);
    setMsg("Plan deleted ✅");
    await loadPlans();
  }

  return (
    <div>
      <h2>Trainer Dashboard (CRUD)</h2>

      <h3>Create Plan</h3>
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
        <button>Create</button>
      </form>

      {msg ? <p>{msg}</p> : null}

      <h3>My Plans</h3>
      {plans.length === 0 ? <p>No plans yet.</p> : null}

      <ul style={{ paddingLeft: 16 }}>
        {plans.map((p) => (
          <li key={p._id} style={{ marginBottom: 12 }}>
            <b>{p.title}</b> — ₹{p.price}
            <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
              <button onClick={() => startEdit(p)}>Edit</button>
              <button onClick={() => deletePlan(p._id)}>Delete</button>
            </div>

            {editingId === p._id ? (
              <form onSubmit={saveEdit} style={{ display: "grid", gap: 8, maxWidth: 420, marginTop: 8 }}>
                <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                <textarea value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
                <input type="number" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} />
                <input
                  type="number"
                  value={editDurationDays}
                  onChange={(e) => setEditDurationDays(e.target.value)}
                />
                <div style={{ display: "flex", gap: 8 }}>
                  <button type="submit">Save</button>
                  <button type="button" onClick={() => setEditingId(null)}>
                    Cancel
                  </button>
                </div>
              </form>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
