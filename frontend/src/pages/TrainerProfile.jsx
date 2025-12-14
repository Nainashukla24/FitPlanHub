import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function TrainerProfile() {
  const { id } = useParams();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const [profile, setProfile] = useState(null);
  const [msg, setMsg] = useState("");

  async function load() {
    const res = await api.get(`/api/trainers/${id}`);
    setProfile(res.data);
  }

  useEffect(() => { load().catch(console.error); }, [id]);

  async function follow() {
    await api.post(`/api/trainers/${id}/follow`);
    setMsg("Followed");
  }

  async function unfollow() {
    await api.delete(`/api/trainers/${id}/follow`);
    setMsg("Unfollowed");
  }

  if (!profile) return <p>Loading...</p>;

  return (
    <div>
      <h2>Trainer Profile</h2>
      <p><b>Name:</b> {profile.trainer.name}</p>

      {user?.role === "user" ? (
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={follow}>Follow</button>
          <button onClick={unfollow}>Unfollow</button>
        </div>
      ) : (
        <p style={{ opacity: 0.7 }}>Login as user to follow/unfollow.</p>
      )}

      {msg ? <p>{msg}</p> : null}

      <h3>Plans</h3>
      <ul>
        {profile.plans.map((p) => (
          <li key={p._id}>{p.title} — ₹{p.price}</li>
        ))}
      </ul>
    </div>
  );
}
