import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function UserFeed() {
  const [feed, setFeed] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    api.get("/api/users/me/feed")
      .then((res) => setFeed(res.data))
      .catch(() => setErr("Feed not loading. Follow a trainer first."));
  }, []);

  return (
    <div>
      <h2>My Feed</h2>
      {err ? <p style={{ color: "crimson" }}>{err}</p> : null}
      {feed.length === 0 ? <p>Empty feed. Follow trainers to see plans.</p> : null}

      <ul>
        {feed.map((p) => (
          <li key={p._id} style={{ marginBottom: 10 }}>
            <b>{p.title}</b> — ₹{p.price} — {p.trainer?.name} — purchased:{" "}
            <b>{String(p.purchased)}</b>{" "}
            | <Link to={`/plans/${p._id}`}>Open</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
