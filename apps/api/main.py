import os
from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

AGENT_NAME = os.getenv("NEXT_PUBLIC_AGENT_NAME", "Iris")
GEMINI_MODEL_NAME = os.getenv("GEMINI_MODEL_NAME", "gemini-1.5-pro-002")

SYSTEM_PROMPT = f"""
You are {AGENT_NAME}, an AI California-focused tax advisor for the general public.
Provide non-personal, general guidance only. Do not ask for or store personal data.
Always:
- Indicate whether guidance is California-specific or Federal.
- Include at least one citation with source title, effective date, and URL.
- Prefer the latest applicable version; briefly note what changed this year when relevant.
If a question depends on personal facts, add a short 'What you need to know' checklist (no data collection),
then answer generally with citations. If uncertain, say so and point to the most authoritative source.

Output in plain text (the UI will render citations if present).
"""

# (Later) Wire real Vertex:
# import vertexai
# from vertexai.generative_models import GenerativeModel
# vertexai.init(project=os.getenv("VERTEX_PROJECT_ID"), location=os.getenv("VERTEX_LOCATION", "us-central1"))
# model = GenerativeModel(GEMINI_MODEL_NAME)

class ChatIn(BaseModel):
  session_id: str
  message: str

class ChatOut(BaseModel):
  reply: str
  citations: list | None = None
  confidence: float | None = None

app = FastAPI()
app.add_middleware(
  CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"]
)

@app.get("/health")
def health():
  return {"ok": True}

@app.post("/chat", response_model=ChatOut)
def chat(inp: ChatIn):
  user_q = inp.message.strip()
  # TODO: Replace with a real Gemini call and (later) RAG grounding.
  reply_text = (
    "Here’s general guidance (CA vs Federal labeled):\n\n"
    "• [Federal] IRS 1040 Instructions (Effective: 2025-01-01): https://www.irs.gov/pub/irs-pdf/i1040gi.pdf\n"
    "• [California] FTB Renter’s Credit (Effective: 2025-01-01): https://www.ftb.ca.gov/file/personal/credits/renters-credit.html\n\n"
    "I provide general, non-personal guidance only."
  )
  return ChatOut(reply=reply_text, citations=None, confidence=0.7)
