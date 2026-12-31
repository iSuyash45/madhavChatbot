
import asyncio
import json

from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from app.services.ollamaService import (
    generate_response,
    reset_conversation
)

router = APIRouter()


class ChatRequest(BaseModel):
    conversation_id: str
    message: str


@router.post("/chat")
async def chat(request: ChatRequest):

    if not request.message.strip():
        raise HTTPException(
            status_code=400,
            detail="Message cannot be empty"
        )

    async def stream():

        try:
            async for token in generate_response(
                request.conversation_id,
                request.message
            ):

                yield f"data: {json.dumps({'token': token})}\n\n"

            yield f"data: {json.dumps({'done': True})}\n\n"

        except asyncio.CancelledError:
            # Client disconnected or cancelled generation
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
