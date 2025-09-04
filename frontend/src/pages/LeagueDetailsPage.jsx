// src/pages/LeagueDetailsPage.jsx
import React, { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { api } from "../lib/api";

const getStat = (details, code) =>
  details?.find(d => d?.type?.code === code)?.value ?? 0;

export default function LeagueDetailsPage() {
  const { leagueId } = useParams();
  const location = useLocation();
  const preloadedLeague = location.state?.league || null;

  const [league, setLeague] = useState(preloadedLeague);
  const [teams, setTeams] = useState([]);
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // Try to fetch league info if not provided via state
  useEffect(() => {
    let alive = true;
    if (league) return; // already have it from Link state

    (async () => {
      try {
        // Prefer a dedicated endpoint if you have one:
        // const info = await api.league(leagueId);
        // Fallback: load your cached list and find the league
        const res = await api.myleagues?.();
        const rows = Array.isArray(res) ? res : (res?.data ?? []);
        const found = rows.find(l => String(l.id) === String(leagueId));
        if (alive) setLeague(found || { id: leagueId, name: `League ${leagueId}` });
      } catch {
        // If this fails, just show the id in the title
        if (alive) setLeague({ id: leagueId, name: `League ${leagueId}` });
      }
    })();

    return () => { alive = false; };
  }, [leagueId, league]);

  // Load teams and standings for this leagueId
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setErr(""); setLoading(true);

        const [resTeams, resStandings] = await Promise.all([
          api.leagueTeams(leagueId),
          api.leagueStandings(leagueId),
        ]);

        if (!alive) return;

        const t = Array.isArray(resTeams) ? resTeams : (resTeams?.data ?? []);
        const s = Array.isArray(resStandings) ? resStandings : (resStandings?.data ?? []);

        s.sort((a, b) => (a.position ?? 999) - (b.position ?? 999));

        setTeams(t);
        setStandings(s);
      } catch (e) {
        setErr(e?.message || "Failed to load data");
      } finally {
        if (alive) setLoading(false);
      }
    })();

    return () => { alive = false; };
  }, [leagueId]);

  return (
    <section style={{ padding: 16 }}>
      <Link
        to="/leagues"
        style={{
          display: "inline-block",
          border: "1px solid #ddd",
          borderRadius: 8,
          padding: "6px 10px",
          background: "#f7f7f7",
          textDecoration: "none",
          color: "inherit",
          marginBottom: 12
        }}
        aria-label="Back to leagues"
      >
        ← Back to leagues
      </Link>

      <h2 style={{ marginTop: 0 }}>{league?.name || `League ${leagueId}`}</h2>

      {loading && <p>Loading…</p>}
      {err && <p style={{ color: "crimson" }}>{err}</p>}

      {!loading && !err && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1.2fr",
            gap: 16,
            alignItems: "start",
          }}
        >
          {/* LEFT: Teams grid */}
          <div>
            <h3 style={{ marginTop: 0, marginBottom: 8 }}>Teams</h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: 12,
              }}
            >
              {teams.map(t => (
                <div
                  key={t.id}
                  style={{
                    border: "1px solid #eee",
                    borderRadius: 12,
                    padding: 12,
                    background: "#fff",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <div style={{ height: 70, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {t.image_path ? (
                      <img
                        src={t.image_path}
                        alt={t.name}
                        style={{ maxWidth: 60, maxHeight: 60, objectFit: "contain" }}
                        loading="lazy"
                      />
                    ) : (
                      <div style={{ fontSize: 12, color: "#888" }}>No logo</div>
                    )}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {t.country?.image_path && (
                      <img
                        src={t.country.image_path}
                        alt={t.country?.name || "Country"}
                        title={t.country?.name}
                        style={{ width: 18, height: 12, objectFit: "cover", borderRadius: 2 }}
                        loading="lazy"
                      />
                    )}
                    <span style={{ fontSize: 14, textAlign: "center" }}>{t.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Standings table */}
          <div>
            <h3 style={{ marginTop: 0, marginBottom: 8 }}>Standings</h3>
            <div style={{ border: "1px solid #eee", borderRadius: 12, overflow: "hidden", background: "#fff" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#f7f7f7" }}>
                    <th style={th}>#</th>
                    <th style={{ ...th, textAlign: "left" }}>Team</th>
                    <th style={th}>P</th>
                    <th style={th}>W</th>
                    <th style={th}>D</th>
                    <th style={th}>L</th>
                    <th style={th}>GF</th>
                    <th style={th}>GA</th>
                    <th style={th}>GD</th>
                    <th style={{ ...th, fontWeight: 700 }}>Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {standings.map(row => {
                    const d = row.details || [];
                    const P  = getStat(d, "overall-matches-played");
                    const W  = getStat(d, "overall-won");
                    const D  = getStat(d, "overall-draw");
                    const L  = getStat(d, "overall-lost");
                    const GF = getStat(d, "overall-goals-for");
                    const GA = getStat(d, "overall-goals-against");
                    const GD = getStat(d, "goal-difference");
                    const team = row.participant || {};
                    return (
                      <tr key={row.id} style={{ borderTop: "1px solid #f0f0f0" }}>
                        <td style={tdCenter}>{row.position}</td>
                        <td style={{ ...td, display: "flex", alignItems: "center", gap: 8 }}>
                          {team.image_path && (
                            <img
                              src={team.image_path}
                              alt={team.name}
                              style={{ width: 18, height: 18, objectFit: "contain" }}
                              loading="lazy"
                            />
                          )}
                          <span>{team.name}</span>
                        </td>
                        <td style={tdCenter}>{P}</td>
                        <td style={tdCenter}>{W}</td>
                        <td style={tdCenter}>{D}</td>
                        <td style={tdCenter}>{L}</td>
                        <td style={tdCenter}>{GF}</td>
                        <td style={tdCenter}>{GA}</td>
                        <td style={tdCenter}>{GD}</td>
                        <td style={{ ...tdCenter, fontWeight: 700 }}>{row.points}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const th = { padding: "8px 10px", fontSize: 12, color: "#666", textAlign: "center" };
const td = { padding: "8px 10px", fontSize: 13, color: "#333" };
const tdCenter = { ...td, textAlign: "center" };
