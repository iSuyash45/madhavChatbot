
"use client";

import { useRef, useState } from "react";
import { resetConversation, sendMessage } from "@/services/chatService";

export default function useChat() {
  const [conversationId, setConversationId] = useState(() =>
    crypto.randomUUID()
  );

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Keeps track of the currently running request
  const abortControllerRef = useRef(null);

  async function handleSend(text) {
    const trimmedText = text.trim();

    if (!trimmedText || loading) return false;

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);

    setMessages((previous) => [
      ...previous,
      { role: "user", content: trimmedText },
      { role: "assistant", content: "" },
    ]);

    try {
      await sendMessage(
        conversationId,
        trimmedText,
        (token) => {
          setMessages((previous) => {
            const updated = [...previous];
            const lastIndex = updated.length - 1;

            if (
              lastIndex < 0 ||
              updated[lastIndex].role !== "assistant"
            ) {
              return previous;
            }

            updated[lastIndex] = {
              ...updated[lastIndex],
              content: updated[lastIndex].content + token,
            };

            return updated;
          });
        },
        controller.signal
      );

      return true;
    } catch (error) {
      // A deliberate stop is not an application error
      if (error.name === "AbortError") {
        setMessages((previous) => {
          const updated = [...previous];
          const lastIndex = updated.length - 1;

          // Remove the empty assistant placeholder if nothing was generated
          if (
            lastIndex >= 0 &&
            updated[lastIndex].role === "assistant" &&
            !updated[lastIndex].content
          ) {
            updated.pop();
          }

          return updated;
        });

        return false;
      }

      console.error("Chat error:", error);

      setMessages((previous) => {
        const updated = [...previous];
        const lastIndex = updated.length - 1;

        if (lastIndex < 0) return previous;

        updated[lastIndex] = {
          ...updated[lastIndex],
          content: "Something went wrong. Please try again.",
        };

        return updated;
      });

      return false;
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }

      setLoading(false);
    }
  }

  // Stop the currently running response
  function stopGeneration() {
    abortControllerRef.current?.abort();
  }

  async function handleNewChat() {
    if (loading) return false;

    try {
      await resetConversation(conversationId);
    } catch (error) {
      console.error("Unable to reset conversation:", error);
    }

    setConversationId(crypto.randomUUID());
    setMessages([]);

    return true;
  }

  return {
    messages,
    loading,
    handleSend,
    stopGeneration,
    handleNewChat,
  };
}
