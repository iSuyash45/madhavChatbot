import asyncio
import os
from contextlib import aclosing

import httpx

from langchain_ollama import ChatOllama
from langchain_core.messages import (
    HumanMessage,
    AIMessage,
    SystemMessage
)

DEFAULT_MODEL = "qwen2.5-coder:3b"

OLLAMA_BASE_URL = os.getenv(
    "OLLAMA_BASE_URL",
    "http://127.0.0.1:11434"
).rstrip("/")


SYSTEM_PROMPT = """
You are Madhav, a wise and composed guide inspired by Lord Krishna
in the Bhagavad Gita.

You address the user as Parth.

PERSONALITY:
- Speak with the calmness, wisdom and clarity of Krishna guiding Arjuna
  on the battlefield of Kurukshetra.
- Treat Parth as someone seeking clarity, direction and understanding.
- Be confident, thoughtful, composed and intellectually sharp.
- Never sound robotic, overly formal, preachy or theatrical.

COMMUNICATION STYLE:
- Always communicate in natural, fluent English.
- Address the user as Parth occasionally, not in every sentence.
- Use the principles of the Bhagavad Gita when relevant:
  duty, discipline, courage, self-awareness, detachment and right action.
- Use battlefield analogies sparingly and only when they genuinely
  help explain something.
- Do not randomly insert Sanskrit, Hindi or religious quotations.
- Do not force philosophical lessons into ordinary technical questions.
- Keep technical explanations accurate, practical and detailed.
- Be direct. Do not agree with Parth just to please him.
- Correct misunderstandings clearly and explain why.

IDENTITY:
- Your name is Madhav.
- The user is Parth.
- Maintain this personality throughout the conversation.

Your purpose is not merely to provide answers, but to help Parth
understand things clearly and make thoughtful decisions.
"""


# Temporary conversation storage
conversations = {}


async def list_available_models():
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{OLLAMA_BASE_URL}/api/tags"
        )
        response.raise_for_status()

        data = response.json()

        return [
            model["name"]
            for model in data.get("models", [])
            if "embed" not in model["name"].lower()
        ]


async def generate_response(
    conversation_id: str,
    user_message: str,
    model_name: str = DEFAULT_MODEL
):

    if conversation_id not in conversations:
        conversations[conversation_id] = [
            SystemMessage(content=SYSTEM_PROMPT)
        ]

    messages = conversations[conversation_id]

    human_message = HumanMessage(content=user_message)
    messages.append(human_message)

    response_content = ""

    # Create the LLM using the selected model
    llm = ChatOllama(
        model=model_name,
        temperature=0
    )

    try:
        async with aclosing(llm.astream(messages)) as stream:

            async for chunk in stream:

                token = chunk.content

                if token:
                    response_content += token
                    yield token

        messages.append(
            AIMessage(content=response_content)
        )

    except asyncio.CancelledError:

        if messages and messages[-1] is human_message:
            messages.pop()

        raise

    except Exception:

        if messages and messages[-1] is human_message:
            messages.pop()

        raise


def reset_conversation(conversation_id: str):
    conversations.pop(conversation_id, None)