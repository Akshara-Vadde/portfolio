import os, time
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

GITHUB_USERNAME = os.getenv("GITHUB_USERNAME", "")
GITHUB_TOKEN = os.getenv("GITHUB_TOKEN") or None
CACHE_TTL = 3600
_cache = {"data": None, "ts": 0.0}

app = FastAPI(title="Portfolio API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/projects")
async def get_projects():
    if not GITHUB_USERNAME:
        raise HTTPException(500, "GITHUB_USERNAME not configured")

    now = time.time()
    if _cache["data"] is not None and now - _cache["ts"] < CACHE_TTL:
        return _cache["data"]

    headers = {"Accept": "application/vnd.github+json"}
    if GITHUB_TOKEN:
        headers["Authorization"] = f"Bearer {GITHUB_TOKEN}"

    async with httpx.AsyncClient(timeout=15) as client:
        r = await client.get(
            f"https://api.github.com/users/{GITHUB_USERNAME}/repos",
            params={"per_page": 100, "sort": "updated"},
            headers=headers,
        )
        if r.status_code != 200:
            raise HTTPException(502, f"GitHub API error: {r.status_code}")
        repos = r.json()

    projects = []
    for repo in repos:
        topics = repo.get("topics") or []
        language = repo.get("language")
        is_react = language in ("JavaScript", "TypeScript", "HTML", "CSS") or "react" in topics
        if not is_react or repo.get("fork"):
            continue
        projects.append({
            "id": repo["id"],
            "name": repo["name"],
            "description": repo.get("description") or "No description provided.",
            "url": repo["html_url"],
            "demo": repo.get("homepage") or None,
            "stars": repo.get("stargazers_count", 0),
            "forks": repo.get("forks_count", 0),
            "language": language,
            "topics": topics,
            "updated": repo.get("updated_at"),
        })

    projects.sort(key=lambda p: p["stars"], reverse=True)
    _cache.update(data=projects, ts=now)
    return projects
