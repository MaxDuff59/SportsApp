import os
import requests
from dotenv import load_dotenv

load_dotenv()
API_TOKEN = os.getenv("SPORTMONKS_TOKEN")
PERSONAL_URL = "https://api.sportmonks.com/v3/my"
FOOTBALL_URL = "https://api.sportmonks.com/v3/football"

def get_team_details(team_id: int):
    url = f"{FOOTBALL_URL}/teams/{team_id}?api_token={API_TOKEN}&include=country;venue"
    r = requests.get(url)
    data = r.json().get("data", {})
    return {
        "id": data.get("id"),
        "name": data.get("name"),
        "country": data.get("country", {}).get("name"),
        "logo": data.get("image_path"),
        "stadium": {"name" : data.get("venue").get("name"),
                    "city" : data.get("venue").get("city_name"),
                    "latitude" : data.get("venue").get("latitude"),
                    "longitude" : data.get("venue").get("longitude"),
                }
    }
 
def get_fixtures(date: str):
    url = f"{FOOTBALL_URL}/fixtures/date/{date}?api_token={API_TOKEN}&include=participants"
    r = requests.get(url)
    return r.json()

def get_live_game():
    url = f"{FOOTBALL_URL}/livescores?api_token={API_TOKEN}"
    r = requests.get(url)
    data = r.json().get("data", [])
    print(data)
    return data

def get_my_leagues():
    url = f"{PERSONAL_URL}/leagues"
    params = {"api_token": API_TOKEN}
    r = requests.get(url, params=params, timeout=15)
    r.raise_for_status()                             
    payload = r.json()
    data = payload.get("data", [])                  
    football_data = [it for it in data if it.get("sport", {}).get("name") == "Football"]
    return {"data": football_data}   

def _get_current_season_id(league_id: int):
    r = requests.get(f"{FOOTBALL_URL}/leagues/{league_id}",params={"api_token": API_TOKEN, "include": "currentSeason"},timeout=15)
    r.raise_for_status()
    league = r.json().get("data", {})
    cs = league.get("currentseason")
    print(cs)
    return cs.get("id") if isinstance(cs, dict) else None

def get_teams_by_league(league_id: int):
    season_id = _get_current_season_id(league_id)
    if not season_id:
        return {"data": [], "error": "No current season for this league."}
    r = requests.get(f"{FOOTBALL_URL}/teams/seasons/{season_id}",params={"api_token": API_TOKEN, "include": "country"},timeout=15)
    r.raise_for_status()
    return {"data": r.json().get("data", [])}

def get_standings_by_league(league_id: int):
    season_id = _get_current_season_id(league_id)
    if not season_id:
        return {"data": [], "error": "No current season for this league."}
    r = requests.get(f"{FOOTBALL_URL}/standings/seasons/{season_id}",params={"api_token": API_TOKEN, "include": "participant;round;details.type"},timeout=15)
    r.raise_for_status()
    return {"data": r.json().get("data", [])}

def get_fixtures_by_league(league_id: int,last_fixture: bool):
    season_id = _get_current_season_id(league_id)
    if not season_id:
        return {"data": [], "error": "No current season for this league."}
    r = requests.get(f"{FOOTBALL_URL}/rounds/seasons/{season_id}",params={"api_token": API_TOKEN, "include": "fixtures.participants;fixtures.scores;fixtures.state;stage"},timeout=15)
    r.raise_for_status()
    data = {"data": r.json().get("data", [])}
    print(data)
    if last_fixture:
        pass
    return data


