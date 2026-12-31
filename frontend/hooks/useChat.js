
"use client";

import { useEffect, useRef, useState } from "react";

import {
  getModels,
  resetConversation,
  sendMessage,
} from "@/services/chatService";

const DEFAULT_MODEL = "qwen2.5-coder:3b";

export default function useChat() {
  const [conversationId, setConversationId] = useState(() =>
    crypto.randomUUID()
  );

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Model selection state
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState(DEFAULT_MODEL);
  const [modelsLoading, setModelsLoading] = useState(true);
  const [modelsError, setModelsError] = useState(null);

  const abortControllerRef = useRef(null);

  // Fetch installed Ollama models
  useEffect(() => {
    let active = true;

    async function loadModels() {
      try {
        const availableModels = await getModels();

        if (!active) return;

        setModels(availableModels);

        setSelectedModel((current) => {
          if (availableModels.includes(current)) {
            return current;
          }

          if (availableModels.includes(DEFAULT_MODEL)) {
            return DEFAULT_MODEL;
          }

          return availableModels[0] || DEFAULT_MODEL;
        });

      } catch (error) {
        console.error("Model loading error:", error);

        if (active) {
          setModelsError(error.message);
        }

      } finally {
        if (active) {
          setModelsLoading(false);
        }
      }
    }

    loadModels();

    return () => {
      active = false;
    };
  }, []);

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
        selectedModel,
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
      if (error.name === "AbortError") {
        setMessages((previous) => {
          const updated = [...previous];
          const lastIndex = updated.length - 1;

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

    models,
    selectedModel,
    setSelectedModel,
    modelsLoading,
    modelsError,

    handleSend,
    stopGeneration,
    handleNewChat,
  };
}
