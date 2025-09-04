import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import StadiumMap from "../components/StadiumMap.jsx";

export default function TeamPage() {
  const [teamId, setTeamId] = useState(53);
  const [team, setTeam] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const load = async (id) => {
    try {
      setErr(""); setLoading(true);
      const t = await api.team(id);
      setTeam(t);
    } catch (e) {
      setTeam(null);
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(teamId); }, []);

  const lat = team?.stadium?.latitude ?? null;
  const lng = team?.stadium?.longitude ?? null;
  const stadiumLabel = team?.stadium?.name || "Stadium";

  return (
    <section style={{ padding: 16 }}>
        
      <h2>Team</h2>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <label>Team ID:</label>
        <input type="number" value={teamId} onChange={(e) => setTeamId(Number(e.target.value))} style={{ padding: 8, width: 140 }}/>
        <button onClick={() => load(teamId)} style={{ padding: "8px 12px" }}>Load</button>
      </div>

      {loading && <p style={{ marginTop: 12 }}>Loading…</p>}
      
      {err && <p style={{ marginTop: 12, color: "crimson" }}>Error: {err}</p>}

      {team && !loading && (
        <>
          <div style={{marginTop: 16,padding: 16,border: "1px solid #eee",borderRadius: 12,display: "flex",gap: 16,alignItems: "center",}}>

            {team.logo && <img src={team.logo} alt="logo" style={{ height: 56 }} />}
            
            <div>
              <div style={{ fontWeight: 700, fontSize: 18 }}>{team.name ?? "—"}</div>
              <div>Country: {team.country ?? "—"}</div>
              <div>Stadium: {team.stadium.name ?? "—"}</div>
              <div>City: {team.stadium.city ?? "—"}</div>
            </div>

          </div>

          {/* Map */}
            <div style={{ marginTop: 16 }}>
                <StadiumMap lat={lat} lng={lng} label={stadiumLabel} />
            </div>
        </>
      )}
    </section>
  );
}
