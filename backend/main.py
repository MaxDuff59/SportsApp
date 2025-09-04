# main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import football_router as football

app = FastAPI(title="Sportmonks API", version="1.0.0")

# CORS for Vite dev server (adjust in prod)
app.add_middleware(CORSMiddleware,allow_origins=["http://localhost:5173"],allow_credentials=True,allow_methods=["*"],allow_headers=["*"],)

# Routers
app.include_router(football.router, prefix="/football", tags=["Football"])

# Health & root
@app.get("/")
def root():
    return {"message": "Backend is running 🚀"}

@app.get("/health")
def health():
    return {"status": "ok"}
