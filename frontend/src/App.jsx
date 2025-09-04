import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import TeamPage from "./pages/TeamPage";
import FixturesPage from "./pages/FixturesPage";
import LeaguePage from "./pages/LeaguePage";
import LeagueDetailsPage from "./pages/LeagueDetailsPage";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
                  width: "100%", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <NavBar />

      <main style={{ flex: 1, width: "100%", padding: 16 }}>
        <Routes>
          <Route path="/" element={<Navigate to="/teams" replace />} />
          <Route path="/teams" element={<TeamPage />} />
          <Route path="/leagues" element={<LeaguePage />} />
          <Route path="/leagues/:leagueId" element={<LeagueDetailsPage />} />
          <Route path="/fixtures" element={<FixturesPage />} />
          {/* Optional: 404 */}
          <Route path="*" element={<div>Not found</div>} />
        </Routes>
      </main>

      <footer style={{ width: "100%", padding: 16, background: "#f8f8f8", color: "#666", textAlign: "center" }}>
        <small>React + FastAPI • Sportmonks demo</small>
      </footer>
    </div>
  );
}
