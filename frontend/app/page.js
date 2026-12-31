"use client";

import { useEffect, useRef, useState } from "react";
import Loading from "./loading";
import Sidebar from "@/components/Sidebar";
import ChatHeader from "@/components/ChatHeader";
import MessageList from "@/components/MessageList";
import ChatInput from "@/components/ChatInput";
import useChat from "@/hooks/useChat";
import useTheme from "@/hooks/useTheme";

export default function Home() {
  const [input, setInput] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const inputRef = useRef(null);

  const {
    messages,
    loading,
    handleSend: sendChatMessage,
    stopGeneration,
    handleNewChat: createNewChat,

    // Model selection
    models,
    selectedModel,
    setSelectedModel,
    modelsLoading,
    modelsError,

  } = useChat();

  const { darkMode, setDarkMode, themeReady } = useTheme();

  useEffect(() => {
    if (!loading && themeReady) inputRef.current?.focus();
  }, [loading, themeReady]);

    useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    setSidebarOpen(mediaQuery.matches);
  }, []);

  useEffect(() => {
    function handleGlobalKeyDown(event) {
      // Ignore keyboard shortcuts and modifier combinations
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      // Ignore special keys; only capture printable characters
      if (event.key.length !== 1) return;

      const target = event.target;

      // Don't steal focus from other editable elements
      if (
        target instanceof HTMLElement &&
        (
          target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
        )
      ) {
        return;
      }

    // Don't interfere with disabled or unavailable input
    if (!inputRef.current || inputRef.current.disabled) return;

    event.preventDefault();

    // Focus the chat textarea
    inputRef.current.focus();

    // Preserve the first character typed
    setInput((previous) => previous + event.key);
  }

  window.addEventListener("keydown", handleGlobalKeyDown);

  return () => {
    window.removeEventListener("keydown", handleGlobalKeyDown);
  };
}, []);


  async function handleSend(event) {
    event?.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setInput("");
    await sendChatMessage(text);
  }

  async function handleNewConversation() {
    const reset = await createNewChat();

    if (!reset) return;

    inputRef.current?.focus();

    // Close sidebar only on mobile
    if (window.matchMedia("(max-width: 767px)").matches) {
      setSidebarOpen(false);
    }
  }

  if (!themeReady) return <Loading />;

  return (
    <main className={`flex h-screen overflow-hidden transition-colors duration-300 ${
      darkMode ? "bg-[#171A20] text-[#E8E9E6]" : "bg-[#FAF9F6] text-[#343B36]"
    }`}>
        <Sidebar
          darkMode={darkMode}
          sidebarOpen={sidebarOpen}
          loading={loading}
          onClose={() => setSidebarOpen(false)}
          onNewChat={handleNewConversation}

          models={models}
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
          modelsLoading={modelsLoading}
          modelsError={modelsError}
        />

      <section className="flex flex-1 flex-col min-w-0">
        <ChatHeader
          darkMode={darkMode}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen((previous) => !previous)}
          onToggleTheme={() => setDarkMode((previous) => !previous)}
        />

        <MessageList
          messages={messages}
          loading={loading}
          darkMode={darkMode}
        />

        <ChatInput
          darkMode={darkMode}
          input={input}
          setInput={setInput}
          loading={loading}
          inputRef={inputRef}
          onSend={handleSend}
          onStop={stopGeneration}
        />
      </section>
    </main>
  );
}
