// src/pages/LeaguePage.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

export default function LeaguePage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const load = async () => {
    try {
      setErr(""); setLoading(true);
      const res = await api.myleagues();
      const rows = Array.isArray(res) ? res : (res?.data ?? []);
      setData(rows);
    } catch (e) {
      setData([]);
      setErr(e?.message || "Failed to load leagues");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return <section style={{ padding: 16 }}>Loading…</section>;
  if (err) return <section style={{ padding: 16, color: "crimson" }}>{err}</section>;

  return (
    <section style={{ padding: 16 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: 16
        }}
      >
        {data.map((lg) => (
          <Link
            key={lg.id}
            to={`/leagues/${lg.id}`}
            state={{ league: lg }}          // optional: lets details page render instantly
            style={{
              border: "2px solid #eee",
              borderRadius: 12,
              padding: 12,
              background: "#fff",
              boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              textDecoration: "none",
              color: "inherit",
              cursor: "pointer"
            }}
            aria-label={`Open ${lg?.name} details`}
          >
            <div
              style={{
                height: 80,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              {lg?.image_path ? (
                <img
                  src={lg.image_path}
                  alt={lg?.name || "League logo"}
                  style={{ maxWidth: 64, maxHeight: 64, objectFit: "contain" }}
                  loading="lazy"
                />
              ) : (
                <div style={{ fontSize: 12, color: "#888" }}>No logo</div>
              )}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8
              }}
            >
              <span style={{ fontSize: 13, color: "#444", textAlign: "center" }}>
                {lg?.name}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {data.length === 0 && !loading && !err && (
        <p style={{ marginTop: 12, color: "#666" }}>No leagues found.</p>
      )}
    </section>
  );
}
