# Madhav — Your Inner Guide

> A conversational AI inspired by the timeless wisdom of Lord Krishna and the teachings of the Bhagavad Gita.

Madhav is an AI-powered conversational chatbot designed to provide thoughtful, contextual, and meaningful responses to everyday questions. Inspired by the guidance Krishna offers Arjuna, Madhav aims to make conversations feel more like seeking guidance from a wise companion than interacting with a conventional chatbot.

Built with **Next.js, FastAPI, and Ollama**, Madhav uses locally hosted language models to generate responses while giving users the flexibility to switch between available models.

---

## Features

- **Conversational AI:** Engage in contextual, multi-turn conversations.
- **Krishna-inspired personality:** A carefully designed system prompt guides Madhav's tone, behaviour, and conversational approach.
- **Local LLM inference:** Uses Ollama to run language models locally instead of depending on hosted model APIs.
- **Dynamic model selection:** Retrieve installed Ollama models and switch between supported conversational models at runtime.
- **Streaming responses:** Receive AI-generated responses progressively using Server-Sent Events (SSE).
- **Conversation management:** Start new conversations and reset existing conversation contexts.
- **Generation cancellation:** Stop an ongoing response from the frontend, with cancellation propagated to the backend.
- **Responsive interface:** Designed for desktop and mobile experiences.
- **Light and dark themes:** Switch between visually distinct themes.
- **Automatic scrolling:** Keeps the latest conversation content visible while respecting manual scrolling.
- **Keyboard interaction:** Type directly to focus the chat input.

---

## Screenshots

<!-- Add your application screenshots here -->

| Chat Interface | Model Selection |
|---|---|
| Add screenshot | Add screenshot |

| Light Theme | Dark Theme |
|---|---|
| Add screenshot | Add screenshot |

---

## Architecture

Madhav follows a decoupled frontend-backend architecture.

```mermaid
flowchart TD
    A[User] --> B[Next.js Frontend]
    B --> C[FastAPI Backend]
    C --> D[Chat Service]
    D --> E[Ollama]
    E --> F[Selected Language Model]
    F --> E
    E --> D
    D --> C
    C -->|Streaming SSE| B
    B --> A

    B -->|Fetch installed models| C
    C -->|Ollama API| E
```

### Request lifecycle

1. The user submits a message through the Next.js interface.
2. The frontend sends the message, conversation ID, and selected model to FastAPI.
3. FastAPI retrieves the relevant conversation history.
4. The backend passes the conversation context to the selected Ollama model.
5. The model generates a response asynchronously.
6. FastAPI streams generated tokens to the frontend using Server-Sent Events.
7. The frontend progressively renders the response.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js, React.js, JavaScript |
| Styling | Tailwind CSS |
| Backend | Python, FastAPI |
| AI Integration | Ollama, LangChain |
| LLM Interface | LangChain Ollama |
| Communication | REST API, Server-Sent Events |
| HTTP Client | Fetch API, HTTPX |
| Deployment | Vercel, ngrok |
| Version Control | Git, GitHub |

### Language Models

Madhav supports selecting installed conversational models through Ollama.

Examples:

- Qwen 2.5 Coder 3B
- Qwen 2.5 Coder 7B
- Other compatible Ollama chat models

Embedding-only models such as `nomic-embed-text` are excluded from the conversational model selector.

---

## Project Structure

```text
madhavChatbot/
│
├── frontend/
│   ├── app/
│   │   ├── layout.js
│   │   ├── page.js
│   │   ├── loading.jsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── ChatHeader.jsx
│   │   ├── MessageList.jsx
│   │   ├── ChatInput.jsx
│   │   ├── KrishnaIcon.jsx
│   │   ├── ParthIcon.jsx
│   │   └── WelcomeScreen.jsx
│   │
│   ├── hooks/
│   │   ├── useChat.js
│   │   └── useTheme.js
│   │
│   ├── services/
│   │   └── chatService.js
│   │
│   └── package.json
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── routes/
│   │   │   └── chat.py
│   │   │
│   │   └── services/
│   │       └── ollamaService.py
│   │
│   └── requirements.txt
│
└── README.md
```

*The structure above illustrates the main application components. Adapt the paths if your repository uses a different directory layout.*

---

## Getting Started

### Prerequisites

Make sure the following are installed:

- Python 3.10+
- Node.js and npm
- Ollama
- Git

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd madhavChatbot
```

### 2. Set up Ollama

Install Ollama from:

https://ollama.com/

Pull a conversational model:

```bash
ollama pull qwen2.5-coder:3b
```

You can also download another compatible model:

```bash
ollama pull qwen2.5-coder:7b
```

Verify installed models:

```bash
ollama list
```

Make sure Ollama is running and accessible at:

```text
http://127.0.0.1:11434
```

### 3. Set up the backend

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it.

**Linux/macOS:**

```bash
source .venv/bin/activate
```

**Windows:**

```bash
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the Ollama connection if required:

```env
OLLAMA_BASE_URL=http://127.0.0.1:11434
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at:

```text
http://127.0.0.1:8000
```

FastAPI interactive documentation:

```text
http://127.0.0.1:8000/docs
```

### 4. Set up the frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

You should now be able to interact with Madhav.

---

## Environment Variables

### Backend

| Variable | Description | Example |
|---|---|---|
| `OLLAMA_BASE_URL` | Ollama server URL | `http://127.0.0.1:11434` |

### Frontend

| Variable | Description | Example |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the FastAPI backend | `http://localhost:8000` |

For production, configure `NEXT_PUBLIC_API_URL` with your deployed backend URL and rebuild/redeploy the frontend after changing it.

Never commit environment files containing secrets.

---

## API Documentation

The backend exposes REST endpoints for conversation management, model discovery, and response generation.

### 1. Get Available Models

**Endpoint**

```http
GET /api/models
```

Returns conversational models available through Ollama.

**Example response**

```json
{
  "models": [
    "qwen2.5-coder:3b",
    "qwen2.5-coder:7b"
  ]
}
```

### 2. Send a Chat Message

**Endpoint**

```http
POST /api/chat
```

**Request body**

```json
{
  "conversation_id": "unique-conversation-id",
  "message": "How should I deal with failure?",
  "model": "qwen2.5-coder:3b"
}
```

The endpoint returns a streaming response using Server-Sent Events.

**Example SSE events**

```text
data: {"token": "Failure"}

data: {"token": " is"}

data: {"token": " not"}

data: {"token": " the end."}

data: {"done": true}
```

The frontend reads the stream and progressively displays the generated response.

### 3. Reset a Conversation

**Endpoint**

```http
POST /api/reset/{conversation_id}
```

Removes the stored conversation context associated with the supplied conversation ID.

**Example response**

```json
{
  "message": "Conversation cleared"
}
```

---

## Model Selection

Madhav dynamically retrieves installed Ollama models through the backend.

Users can select a conversational model before submitting a message.

The backend uses the selected model for the next generation request, allowing different models to be compared without changing the application configuration.

Only compatible text-generation models should be exposed through the chat selector. Embedding models are not intended for conversational generation.

---

## Streaming and Cancellation

Madhav uses asynchronous generation and Server-Sent Events to provide incremental responses.

When a user stops generation:

1. The frontend aborts the active fetch request.
2. The backend detects the cancelled request.
3. The active model stream is closed.
4. The incomplete assistant response is not added to the conversation history.

This avoids continuing unnecessary generation after the user has stopped a response.

---

## Deployment

### Frontend

The Next.js frontend can be deployed using Vercel.

1. Import the GitHub repository into Vercel.
2. Configure the frontend project/root directory.
3. Add `NEXT_PUBLIC_API_URL` to the environment variables.
4. Deploy the application.

### Backend

The FastAPI backend needs to run in an environment that can communicate with the Ollama server.

During development, ngrok can expose the local FastAPI server:

```bash
ngrok http 8000
```

Use the generated HTTPS URL as the frontend's `NEXT_PUBLIC_API_URL`.

Configure FastAPI CORS to allow the actual frontend origins.

**Deployment consideration:** An ngrok tunnel to a local machine is suitable for development and demonstrations, but it is not a production backend deployment. A production deployment should use a persistent backend host with appropriate networking, authentication, and resource management.

---

## Current Limitations

- Conversation history is maintained in backend memory and is not persistent across backend restarts.
- Conversations are identified by conversation IDs; authentication and user-level ownership are not currently implemented.
- Model availability and inference performance depend on the host machine's hardware and available memory.
- Multiple concurrent requests using the same conversation ID require additional synchronization.
- The current ngrok-based backend setup is intended for development and demonstration rather than production-scale operation.

---

## Future Improvements

- Persistent conversation storage using a database.
- User authentication and conversation ownership.
- Conversation history management and retrieval.
- Retrieval-Augmented Generation (RAG) for knowledge-grounded responses.
- Vector database integration using the existing embedding model.
- Improved model management and inference optimization.
- Better error reporting and observability.
- Automated testing and CI/CD.
- Production backend deployment.

---

## Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a pull request.

---

## License

Add an appropriate open-source license before distributing or accepting external contributions.

---

**Madhav — Your Inner Guide**

*Sometimes, the right guidance is more valuable than the right answer.*