// src/lib/api.js
const API_BASE = import.meta.env.VITE_API_URL ?? "";

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`HTTP ${res.status}: ${text}`);
  }
  return res.json();
}

export const api = {
  team: (id) => getJson(`${API_BASE}/football/team/${id}`),
  fixturesByDate: (date) => getJson(`${API_BASE}/football/fixtures/${date}`),
  live: () => getJson(`${API_BASE}/football/live`),
  myleagues: () => getJson(`${API_BASE}/football/leagues`),
  leagueTeams: (leagueId) => getJson(`${API_BASE}/football/leagues/${leagueId}/teams`),
  leagueStandings: (leagueId) => getJson(`${API_BASE}/football/leagues/${leagueId}/standings`),
  leagueFixtures: (leagueId,lastFixture) => getJson(`${API_BASE}/football/leagues/${leagueId}/fixtures`)
};
