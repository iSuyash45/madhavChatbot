
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function sendMessage(conversationId, message, onToken) {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      conversation_id: conversationId,
      message,
    }),
  });

    if (!response.ok) {
        throw new Error("Failed to communicate with backend");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    let buffer = "";

    while (true) {

        const { done, value } = await reader.read();

        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split("\n\n");
        buffer = events.pop();

        for (const event of events) {

            const line = event
                .split("\n")
                .find(item => item.startsWith("data: "));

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
}

export async function resetConversation(conversationId) {

    await fetch(`${API_BASE_URL}/api/reset/${conversationId}`, {
        method: "POST"
    });
}
