import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Signup() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");

  async function submit(e) {
    e.preventDefault();
    setErr("");
    setOk("");
    try {
      await api.post("/api/auth/signup", { name, email, password, role });
      setOk("Signup successful. Please login.");
      setTimeout(() => nav("/login"), 500);
    } catch (e) {
      setErr(e?.response?.data?.message || "Signup failed");
    }
  }

  return (
    <div>
      <h2>Signup</h2>
      {err ? <p style={{ color: "crimson" }}>{err}</p> : null}
      {ok ? <p style={{ color: "green" }}>{ok}</p> : null}

      <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 320 }}>
        <input placeholder="name" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input
          placeholder="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="user">User</option>
          <option value="trainer">Trainer</option>
        </select>

        <button>Create account</button>
      </form>
    </div>
  );
}
