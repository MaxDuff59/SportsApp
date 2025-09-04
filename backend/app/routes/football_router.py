from fastapi import APIRouter
from app.services.football_service import get_team_details, get_fixtures, get_live_game, get_my_leagues, get_teams_by_league, get_standings_by_league, get_fixtures_by_league

router = APIRouter()

@router.get("/team/{team_id}")
def get_team(team_id: int):
    return get_team_details(team_id)

@router.get("/live")
def get_live():
    return get_live_game()

@router.get("/fixtures/{date}")
def get_fixtures_by_date(date: str):
    return get_fixtures(date)

@router.get("/leagues")
def get_personal_leagues():
    return get_my_leagues()

@router.get("/leagues/{league_id}/teams")
def get_league_teams(league_id: int):
    return get_teams_by_league(league_id)

@router.get("/leagues/{league_id}/standings")
def get_league_standings(league_id: int):
    return get_standings_by_league(league_id)

@router.get("/leagues/{league_id}/fixtures/{last_fixture}")
def get_league_fixtures(league_id: int,last_fixture: bool):
    return get_fixtures_by_league(league_id,last_fixture)