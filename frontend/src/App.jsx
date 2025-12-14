{isAuthed() && user?.role === "trainer" ? <Link to="/trainer">Trainer Dashboard</Link> : null}
{isAuthed() && user?.role === "user" ? <Link to="/feed">My Feed</Link> : null}

import TrainerDashboard from "./pages/TrainerDashboard";
import UserFeed from "./pages/UserFeed";
import PlanDetails from "./pages/PlanDetails";
import TrainerProfile from "./pages/TrainerProfile";


import { Routes, Route, Navigate, Link } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function getUser() {
  const raw = localStorage.getItem("user");
  return raw ? JSON.parse(raw) : null;
}
function isAuthed() {
  return !!localStorage.getItem("token");
}

export default function App() {
  const user = getUser();

  return (
    <div style={{ padding: 16, fontFamily: "system-ui" }}>
      <nav style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "center" }}>
        <Link to="/">Landing</Link>

        {!isAuthed() ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        ) : (
          <>
            <span style={{ opacity: 0.7 }}>
              Logged in as: <b>{user?.name}</b> ({user?.role})
            </span>
            <button
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.href = "/";
              }}
            >
              Logout
            </button>
          </>
        )}
      </nav>

      <Routes><Route
  path="/trainer"
  element={
    isAuthed() && user?.role === "trainer" ? <TrainerDashboard /> : <Navigate to="/login" />
  }
/>

<Route
  path="/feed"
  element={isAuthed() && user?.role === "user" ? <UserFeed /> : <Navigate to="/login" />}
/>

<Route path="/plans/:id" element={isAuthed() ? <PlanDetails /> : <Navigate to="/login" />} />
<Route path="/trainers/:id" element={<TrainerProfile />} />

        <Route path="/" element={<Landing />} />
        <Route path="/login" element={isAuthed() ? <Navigate to="/" /> : <Login />} />
        <Route path="/signup" element={isAuthed() ? <Navigate to="/" /> : <Signup />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}
