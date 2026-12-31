
"use client";

import { useEffect, useRef } from "react";
import KrishnaIcon from "@/components/KrishnaIcon";
import ParthIcon from "@/components/ParthIcon";
import WelcomeScreen from "@/components/WelcomeScreen";

export default function MessageList({ messages, loading, darkMode }) {
  const containerRef = useRef(null);
  const shouldAutoScrollRef = useRef(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const lastMessage = messages[messages.length - 1];
    const previousMessage = messages[messages.length - 2];

    if (
      lastMessage?.role === "assistant" &&
      !lastMessage.content &&
      previousMessage?.role === "user"
    ) {
      shouldAutoScrollRef.current = true;
    }

    if (!shouldAutoScrollRef.current) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "auto",
    });
  }, [messages]);

  function handleScroll() {
    const container = containerRef.current;
    if (!container) return;

    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;

    shouldAutoScrollRef.current = distanceFromBottom < 120;
  }

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="flex-1 overflow-y-auto px-5 py-8 md:px-10 md:py-10"
    >
      {messages.length === 0 ? (
        <WelcomeScreen darkMode={darkMode} />
      ) : (
        <div className="max-w-3xl mx-auto space-y-9">
          {messages.map((msg, index) => (
            <div key={`${index}-${msg.role}`} className="flex gap-4 md:gap-5">
              <div className="shrink-0 mt-1">
                {msg.role === "user" ? (
                  <div
                    className={`w-10 h-10 rounded-full border flex items-center justify-center ${
                      darkMode
                        ? "bg-[#303A3A] border-[#45534B]"
                        : "bg-[#E9EFE9] border-[#DCE5DA]"
                    }`}
                  >
                    <ParthIcon size={38} />
                  </div>
                ) : (
                  <KrishnaIcon size={40} />
                )}
              </div>

              <div
                className={`min-w-0 flex-1 text-[15px] leading-7 ${
                  msg.role === "user"
                    ? `whitespace-pre-wrap rounded-2xl px-4 py-3 ${
                        darkMode
                          ? "bg-[#252D2B] text-[#E3E8E2]"
                          : "bg-[#F0F3EE] text-[#343B36]"
                      }`
                    : `whitespace-pre-wrap pt-1 ${
                        darkMode ? "text-[#D5D8D3]" : "text-[#454D46]"
                      }`
                }`}
              >
                {msg.content}

                {msg.role === "assistant" &&
                  loading &&
                  index === messages.length - 1 &&
                  !msg.content && (
                    <span
                      className={`animate-pulse ${
                        darkMode ? "text-[#929AA5]" : "text-[#9A9F96]"
                      }`}
                    >
                      Madhav is gathering his thoughts...
                    </span>
                  )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
