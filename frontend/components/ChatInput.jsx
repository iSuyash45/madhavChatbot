"use client";

import { Bold, Send, Square } from "lucide-react";

export default function ChatInput({
  darkMode,
  input,
  setInput,
  loading,
  inputRef,
  onSend,
  onStop,
}) {
  function handleKeyDown(event) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      onSend(event);
    }
  }

  return (
    <div className={`px-4 md:px-8 pt-3 pb-3 ${
      darkMode
        ? "bg-gradient-to-t from-[#171A20] via-[#171A20] to-transparent"
        : "bg-gradient-to-t from-[#FAF9F6] via-[#FAF9F6] to-transparent"
    }`}>
      <form
        onSubmit={onSend}
        className={`w-full max-w-3xl mx-auto flex items-end gap-3 p-2 rounded-2xl border transition-all duration-200 ${
          darkMode
            ? "bg-[#222832] border-[#39414D] shadow-lg shadow-black/10 focus-within:border-[#718A70]"
            : "bg-white border-[#E6E5DC] shadow-[0_5px_25px_rgba(50,60,45,0.07)] focus-within:border-[#C8D4C4]"
        }`}
      >
        <textarea
          ref={inputRef}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="What troubles you, Parth?"
          rows={1}
          disabled={loading}
          className={`flex-1 resize-none bg-transparent p-3 outline-none text-sm leading-6 max-h-40 disabled:opacity-60 ${
            darkMode
              ? "text-[#E8E9E6] placeholder:text-[#818A96]"
              : "text-[#343B36] placeholder:text-[#A5AAA1]"
          }`}
        />

        <button
          type={loading ? "button" : "submit"}
          onClick={loading ? onStop : undefined}
          disabled={!loading && !input.trim()}
          className={`w-11 h-11 shrink-0 flex items-center justify-center rounded-xl transition-all cursor-pointer ${
            darkMode
              ? "bg-[#A8BCA1] text-[#202820] hover:bg-[#BDD0B6]"
              : "bg-[#536B55] text-white hover:bg-[#405842]"
          }`}
          aria-label={loading ? "Stop generating" : "Send message"}
          title={loading ? "Stop generating" : "Send message"}
        >
          {loading ? (
            <Square size={17} fill="currentColor" />
          ) : (
            <Send size={18} />
          )}
        </button>

      </form>

      <p className={`text-center text-[11px] mt-3 ${darkMode ? "text-[#737D88]" : "text-[#A1A49B]"}`}>
        Madhav chatbot - made by <i>Suyash</i> 
      </p>
    </div>
  );
}
