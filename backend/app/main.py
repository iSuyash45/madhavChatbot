
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.chat import router as chat_router

app = FastAPI(title="Ollama Chat API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000",
        "https://your-madhav-project.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(
    chat_router,
    prefix="/api",
    tags=["Chat"]
)


@app.get("/")
def home():
    return {"message": "Ollama Chat API is running"}
