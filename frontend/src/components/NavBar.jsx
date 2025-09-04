// src/components/NavBar.jsx
import React, { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { api } from "../lib/api";

export default function NavBar() {
  const [livegames, setLivegames] = useState([]);   // array by default so .length is safe
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const loadLive = async () => {
    try {
      setErr(""); setLoading(true);
      const live = await api.live();
      setLivegames(live ?? []);
    } catch (e) {
      setLivegames([]);
      setErr(e?.message || "Failed to load live games");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadLive(); }, []);

  const liveCount = Array.isArray(livegames) ? livegames.length : Number(livegames || 0);

  const baseLinkStyle = ({ isActive }) => ({
    border: "none",
    padding: "8px 12px",
    borderRadius: 8,
    background: isActive ? "#111" : "#f0f0f0",
    color: isActive ? "#fff" : "#111",
    textDecoration: "none",
    fontWeight: 600,
  });

  const liveLinkStyle = ({ isActive }) => ({
    ...baseLinkStyle({ isActive }),
    background: isActive ? "red" : "#f0f0f0",
    color: isActive ? "#fff" : "#111",
  });

  return (
    <header style={{
      position: "sticky",
      top: 0,
      zIndex: 10,
      backdropFilter: "blur(6px)",
      background: "rgba(255,255,255,0.8)",
      borderBottom: "1px solid #eee",
    }}>
      <nav style={{ width: "95%", margin: "0 auto", padding: "12px 16px", display: "flex", gap: 12 }}>
        <Link to="/teams" style={{ fontWeight: 700, marginRight: "auto", color: "inherit", textDecoration: "none" }}>
          Max.Foot.Stats
        </Link>

        <NavLink to="/live" style={liveLinkStyle}>
          {`Live ${loading ? "(…)" : `(${liveCount})`}`}
        </NavLink>
        <NavLink to="/leagues" style={baseLinkStyle}>Leagues</NavLink>
        <NavLink to="/teams" style={baseLinkStyle}>Teams</NavLink>
        <NavLink to="/fixtures" style={baseLinkStyle}>Matchs</NavLink>
      </nav>

      {/* Tiny, optional error hint (remove if you don't want it) */}
      {err && (
        <div style={{ width: "95%", margin: "0 auto", padding: "0 16px 8px", color: "#c00", fontSize: 12 }}>
          {err}
        </div>
      )}
    </header>
  );
}
