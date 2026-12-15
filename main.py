from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(title="HW Arena: Architektúra a siete")

app.mount("/static", StaticFiles(directory=str(BASE_DIR / "static")), name="static")
templates = Jinja2Templates(directory=str(BASE_DIR / "templates"))

RECENT_RUNS = []


class ScorePayload(BaseModel):
    player_name: str = Field(default="Anonym", max_length=32)
    mode: str = Field(max_length=32)
    title: str = Field(max_length=120)
    score: int
    accuracy: int


@app.get("/", response_class=HTMLResponse)
async def index(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={"request": request},
    )


@app.get("/api/scores")
async def get_scores():
    return {"recent_runs": RECENT_RUNS[-20:]}


@app.post("/api/scores")
async def post_score(payload: ScorePayload):
    entry = payload.model_dump()
    entry["player_name"] = entry["player_name"].strip() or "Anonym"
    RECENT_RUNS.append(entry)
    return {"recent_runs": RECENT_RUNS[-20:]}
