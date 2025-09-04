// src/pages/FixturesPage.jsx
import React, { useState } from "react";
import { api } from "../lib/api";

export default function FixturesPage() {
  const [date, setDate] = useState(new Date().toISOString().slice(0,10)); // YYYY-MM-DD
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const load = async () => {
    try {
      setErr(""); setLoading(true);
      const res = await api.fixturesByDate(date);
      setData(res);
    } catch (e) {
      setData(null);
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={{ padding: 16 }}>
      <h2>Fixtures by Date</h2>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <button onClick={load} style={{ padding: "8px 12px" }}>Load</button>
      </div>

      {loading && <p style={{ marginTop: 12 }}>Loading…</p>}
      {err && <p style={{ marginTop: 12, color: "crimson" }}>Error: {err}</p>}

      {data?.data?.length > 0 && (
        <div style={{ marginTop: 16, display: "grid", gap: 12 }}>
          {data.data.map((fx) => (
            <div key={fx.id} style={{ border: "1px solid #eee", borderRadius: 12, padding: 12 }}>
              <div style={{ fontWeight: 600 }}>{fx.name ?? `Fixture ${fx.id}`}</div>
              {/* participants (if included by your backend) */}
              {fx.participants?.length ? (
                <div style={{ marginTop: 6 }}>
                  {fx.participants.map(p => (
                    <span key={p.id} style={{ marginRight: 8 }}>
                      {p.name}
                    </span>
                  ))}
                </div>
              ) : (
                <div style={{ color: "#666", marginTop: 6 }}>Participants not included.</div>
              )}
            </div>
          ))}
        </div>
      )}

      {data?.data?.length === 0 && !loading && <p style={{ marginTop: 12 }}>No fixtures found.</p>}
    </section>
  );
}
