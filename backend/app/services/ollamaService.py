
import asyncio
from contextlib import aclosing

from langchain_ollama import ChatOllama
from langchain_core.messages import (
    HumanMessage,
    AIMessage,
    SystemMessage
)

llm = ChatOllama(
    model="qwen2.5-coder:3b",
    temperature=0
)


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


async def generate_response(conversation_id: str, user_message: str):

    if conversation_id not in conversations:
        conversations[conversation_id] = [
            SystemMessage(content=SYSTEM_PROMPT)
        ]

    messages = conversations[conversation_id]

    human_message = HumanMessage(content=user_message)
    messages.append(human_message)

    response_content = ""

    try:
        # Ensure the underlying async stream is closed on cancellation
        async with aclosing(llm.astream(messages)) as stream:

            async for chunk in stream:

                token = chunk.content

                if token:
                    response_content += token
                    yield token

        # Save the assistant response only after successful completion
        messages.append(
            AIMessage(content=response_content)
        )

    except asyncio.CancelledError:

        # Remove the unanswered user message
        if messages and messages[-1] is human_message:
            messages.pop()

        # Propagate cancellation to FastAPI
        raise

    except Exception:

        # Remove the unanswered user message if generation fails
        if messages and messages[-1] is human_message:
            messages.pop()

        raise


def reset_conversation(conversation_id: str):
    conversations.pop(conversation_id, None)
