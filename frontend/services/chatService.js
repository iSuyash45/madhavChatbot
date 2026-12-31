
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;


export async function getModels() {
  const response = await fetch(`${API_BASE_URL}/api/models`, {
    method: "GET",
    headers: {
      "ngrok-skip-browser-warning": "true",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Unable to fetch models: ${response.status}`);
  }

  const data = await response.json();
  return data.models || [];
}


export async function sendMessage(
  conversationId,
  message,
  model,
  onToken,
  signal
) {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      conversation_id: conversationId,
      message,
      model,
    }),
    signal,
  });

  if (!response.ok) {
    throw new Error("Failed to communicate with backend");
  }

  if (!response.body) {
    throw new Error("Backend returned an empty response stream");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  let buffer = "";

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      const events = buffer.split("\n\n");
      buffer = events.pop();

      for (const event of events) {
        const line = event
          .split("\n")
          .find((item) => item.startsWith("data: "));

        if (!line) continue;

        const data = JSON.parse(line.slice(6));

        if (data.token) {
          onToken(data.token);
        }

        if (data.error) {
          throw new Error(data.error);
        }
      }
    }
  } finally {
    if (signal?.aborted) {
      await reader.cancel().catch(() => {});
    }

    reader.releaseLock();
  }
}

export async function resetConversation(conversationId) {
  await fetch(`${API_BASE_URL}/api/reset/${conversationId}`, {
    method: "POST",
  });
}
