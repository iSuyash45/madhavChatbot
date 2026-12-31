
import asyncio
import json

from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from app.services.ollamaService import (
    generate_response,
    reset_conversation,
    list_available_models,
    DEFAULT_MODEL
)

router = APIRouter()


class ChatRequest(BaseModel):
    conversation_id: str
    message: str
    model: str = DEFAULT_MODEL


@router.get("/models")
async def get_models():

    try:
        models = await list_available_models()

        return {"models": models}

    except Exception as error:
        print(f"Unable to retrieve Ollama models: {error}")

        raise HTTPException(
            status_code=503,
            detail="Unable to retrieve installed Ollama models"
        )


@router.post("/chat")
async def chat(request: ChatRequest):

    if not request.message.strip():
        raise HTTPException(
            status_code=400,
            detail="Message cannot be empty"
        )

    try:
        available_models = await list_available_models()

    except Exception as error:
        print(f"Ollama connection error: {error}")

        raise HTTPException(
            status_code=503,
            detail="Ollama is unavailable"
        )

    if request.model not in available_models:
        raise HTTPException(
            status_code=400,
            detail="Selected model is not installed in Ollama"
        )

    async def stream():

        try:
            async for token in generate_response(
                request.conversation_id,
                request.message,
                request.model
            ):

                yield f"data: {json.dumps({'token': token})}\n\n"

            yield f"data: {json.dumps({'done': True})}\n\n"

        except asyncio.CancelledError:
            raise

        except Exception as error:
            print(f"Generation error: {error}")

            yield f"data: {json.dumps({'error': 'Model generation failed'})}\n\n"

    return StreamingResponse(
        stream(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no",
        }
    )


@router.post("/reset/{conversation_id}")
async def reset_chat(conversation_id: str):

    reset_conversation(conversation_id)

    return {"message": "Conversation cleared"}
