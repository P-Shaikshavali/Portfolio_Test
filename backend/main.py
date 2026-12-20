from pathlib import Path
from typing import Literal

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

app = FastAPI(title="Portfolio API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Project(BaseModel):
    id: int
    title: str
    category: str
    description: str
    year: str
    accent: Literal["lime", "lavender", "peach"]
    tags: list[str]
    link: str


class ContactMessage(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    message: str = Field(min_length=10, max_length=2000)


PROJECTS = [
    Project(
        id=1,
        title="Goodside Studio",
        category="Brand & digital",
        description="A warm, playful identity and storefront for a neighborhood creative studio.",
        year="2025",
        accent="lime",
        tags=["Identity", "Web design", "Shopify"],
        link="https://example.com",
    ),
    Project(
        id=2,
        title="Sunday Rituals",
        category="Product design",
        description="A calmer way to plan the small routines that make a week feel good.",
        year="2024",
        accent="lavender",
        tags=["Research", "Product", "Mobile"],
        link="https://example.com",
    ),
    Project(
        id=3,
        title="Field Notes No. 04",
        category="Editorial",
        description="An independent print journal celebrating the people shaping our food culture.",
        year="2024",
        accent="peach",
        tags=["Art direction", "Print", "Editorial"],
        link="https://example.com",
    ),
]


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/profile")
def profile():
    return {
        "name": "Alex Morgan",
        "role": "Independent designer & creative developer",
        "location": "Brooklyn, NY · available worldwide",
        "availability": "Available for select projects",
        "email": "hello@alexmorgan.design",
        "intro": "I make thoughtful digital experiences and visual identities for people doing good things.",
        "about": "I’m Alex, an independent designer who likes useful ideas, generous type, and the details that make a product feel human. I partner with small teams from the first sketch to the final launch.",
        "socials": [
            {"label": "Instagram", "url": "https://instagram.com"},
            {"label": "LinkedIn", "url": "https://linkedin.com"},
        ],
    }


@app.get("/api/projects", response_model=list[Project])
def projects():
    return PROJECTS


@app.post("/api/contact")
def contact(message: ContactMessage):
    # Wire this endpoint to an email provider or database for a real inbox.
    return {"ok": True, "message": f"Thanks, {message.name}. Your note is ready to be sent."}


frontend_dist = Path(__file__).resolve().parent.parent / "frontend" / "dist"
if frontend_dist.is_dir():
    app.mount("/", StaticFiles(directory=frontend_dist, html=True), name="frontend")
