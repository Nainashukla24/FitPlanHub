import { useEffect, useState } from "react";
import api from "../services/api";

export default function Landing() {
  const [plans, setPlans] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/api/plans")
      .then((res) => setPlans(res.data))
      .catch((e) => {
        console.error(e);
        setError("Could not load plans. Is backend running on :5050 ?");
      });
  }, []);

  return (
    <div>
      <h2>FitPlanHub — Plans (Preview)</h2>
      {error ? <p style={{ color: "crimson" }}>{error}</p> : null}
      {plans.length === 0 ? <p>No plans yet.</p> : null}

      <ul>
        {plans.map((p) => (
          <li key={p._id}>
            <b>{p.title}</b> — ₹{p.price} — {p.trainer?.name || "Trainer"}
          </li>
        ))}
      </ul>

      <p style={{ opacity: 0.7 }}>
        This is public preview list. (Login/signup to access full features later.)
      </p>
    </div>
  );
}
