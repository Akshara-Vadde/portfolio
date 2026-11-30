import os
import time
from collections import defaultdict, deque

import httpx
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from dotenv import load_dotenv

load_dotenv()

GITHUB_USERNAME = os.getenv("GITHUB_USERNAME", "")
GITHUB_TOKEN = os.getenv("GITHUB_TOKEN") or None
CACHE_TTL = 3600

ALLOWED_ORIGINS = [
    o.strip()
    for o in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173",
    ).split(",")
    if o.strip()
]

RATE_LIMIT = 60
RATE_WINDOW = 60
_hits: dict[str, deque] = defaultdict(deque)

_cache = {"data": None, "ts": 0.0}

app = FastAPI(
    title="Portfolio API",
    docs_url=None,
    redoc_url=None,
    openapi_url=None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["Accept", "Content-Type"],
)


@app.middleware("http")
async def security_headers(request: Request, call_next):
    ip = request.client.host if request.client else "unknown"
    now = time.time()
    bucket = _hits[ip]
    while bucket and now - bucket[0] > RATE_WINDOW:
        bucket.popleft()
    if len(bucket) >= RATE_LIMIT:
        return JSONResponse(
            status_code=429,
            content={"detail": "Too many requests"},
            headers={"Retry-After": str(RATE_WINDOW)},
        )
    bucket.append(now)

    response = await call_next(request)

    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "no-referrer"
    response.headers["Permissions-Policy"] = "geolocation=(), microphone=(), camera=()"
    response.headers["Content-Security-Policy"] = "default-src 'none'; frame-ancestors 'none'"
    response.headers["Strict-Transport-Security"] = "max-age=63072000; includeSubDomains"
    return response


@app.on_event("startup")
async def _check_config():
    if not GITHUB_USERNAME:
        raise RuntimeError("GITHUB_USERNAME is not configured in .env")


@app.get("/api/projects")
async def get_projects():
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
            raise HTTPException(502, "GitHub API error")
        repos = r.json()

    projects = []
    for repo in repos:
        topics = repo.get("topics") or []
        language = repo.get("language")
        is_react = (
            language in ("JavaScript", "TypeScript", "HTML", "CSS")
            or "react" in topics
        )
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