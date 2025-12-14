import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function PlanDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  async function load() {
    setErr("");
    const res = await api.get(`/api/plans/${id}`);
    setData(res.data);
  }

  useEffect(() => { load().catch(e => setErr(e?.response?.data?.message || "Error")); }, [id]);

  async function subscribe() {
    await api.post(`/api/plans/${id}/subscribe`);
    await load();
  }

  if (err) return <p style={{ color: "crimson" }}>{err}</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h2>Plan Details</h2>
      <p><b>Access:</b> {data.access}</p>
      <p><b>Title:</b> {data.plan.title}</p>
      <p><b>Price:</b> ₹{data.plan.price}</p>
      <p><b>Trainer:</b> {data.plan.trainer?.name || data.plan.trainer?.name}</p>

      {data.access === "full" ? (
        <>
          <p><b>Description:</b> {data.plan.description}</p>
          <p><b>Duration:</b> {data.plan.durationDays} days</p>
        </>
      ) : (
        user?.role === "user" ? (
          <button onClick={subscribe}>Subscribe (simulate payment)</button>
        ) : (
          <p style={{ opacity: 0.7 }}>Login as a user to subscribe.</p>
        )
      )}
    </div>
  );
}
