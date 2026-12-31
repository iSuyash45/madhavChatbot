
"use client";

import { Plus, X, ChevronDown, Cpu } from "lucide-react";
import KrishnaIcon from "@/components/KrishnaIcon";

export default function Sidebar({
  darkMode,
  sidebarOpen,
  loading,
  onClose,
  onNewChat,
  models,
  selectedModel,
  onModelChange,
  modelsLoading,
  modelsError,
}) {
  return (
    <>
      {sidebarOpen && (
        <div
          onClick={onClose}
          className={`fixed inset-0 z-20 backdrop-blur-[2px] md:hidden ${
            darkMode ? "bg-black/50" : "bg-[#343B36]/20"
          }`}
        />
      )}

      <aside
        className={`
          fixed md:relative inset-y-0 left-0 z-30 flex flex-col shrink-0
          border-r overflow-hidden transition-all duration-300 ease-in-out
          ${darkMode
            ? "bg-[#1D222B] border-[#303640]"
            : "bg-[#F1F2EC] border-[#E5E6DE]"
          }
          ${sidebarOpen ? "w-64 translate-x-0" : "w-0 -translate-x-full"}
        `}
      >
        <div className="w-64 h-full flex flex-col p-5">

          {/* Brand */}

          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <KrishnaIcon size={36} />

              <div>
                <h1 className={`text-xl font-semibold tracking-tight ${
                  darkMode ? "text-[#E8E9E6]" : "text-[#343B36]"
                }`}>
                  Madhav
                </h1>

                <p className={`text-[11px] tracking-wide ${
                  darkMode ? "text-[#858D99]" : "text-[#92978E]"
                }`}>
                  YOUR INNER GUIDE
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className={`p-2 rounded-xl transition-colors ${
                darkMode
                  ? "text-[#A0A8B3] hover:bg-[#303640] hover:text-white"
                  : "text-[#858B82] hover:bg-[#E5E8DF] hover:text-[#343B36]"
              }`}
              aria-label="Close sidebar"
            >
              <X size={19} />
            </button>
          </div>

          {/* Model selector */}

          <div className="mb-4">
            <label
              htmlFor="model-selector"
              className={`flex items-center gap-2 text-[10px] font-semibold tracking-[0.15em] mb-2 ${
                darkMode ? "text-[#858D99]" : "text-[#92978E]"
              }`}
            >
              <Cpu size={13} />
              SELECT MODEL
            </label>

            <div className="relative">
              <select
                id="model-selector"
                value={selectedModel}
                onChange={(event) => onModelChange(event.target.value)}
                disabled={loading || modelsLoading || models.length === 0}
                className={`
                  w-full appearance-none rounded-xl border
                  px-3 py-3 pr-9 text-sm outline-none
                  cursor-pointer transition-colors
                  disabled:opacity-50 disabled:cursor-not-allowed

                  ${darkMode
                    ? "bg-[#272E38] border-[#363E49] text-[#D5D8D3] hover:border-[#657563] focus:border-[#8CA587]"
                    : "bg-white border-[#E5E6DE] text-[#485349] hover:border-[#C8D4C4] focus:border-[#9BAF98]"
                  }
                `}
              >
                {models.length > 0 ? (
                  models.map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))
                ) : (
                  <option value={selectedModel}>
                    {modelsLoading
                      ? "Loading models..."
                      : selectedModel}
                  </option>
                )}
              </select>

              <ChevronDown
                size={16}
                className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${
                  darkMode ? "text-[#929AA5]" : "text-[#858B82]"
                }`}
              />
            </div>

            {modelsError && (
              <p className="text-xs text-red-500 mt-2">
                Unable to load models. Check Ollama connection.
              </p>
            )}

            {!modelsLoading && models.length === 0 && !modelsError && (
              <p className="text-xs text-red-500 mt-2">
                No installed models found.
              </p>
            )}
          </div>

          {/* New conversation */}

          <button
            onClick={onNewChat}
            disabled={loading}
            className={`
              flex items-center gap-3 p-3.5 rounded-xl border
              transition-all cursor-pointer
              disabled:opacity-50 shadow-sm

              ${darkMode
                ? "bg-[#272E38] border-[#363E49] text-[#D5D8D3] hover:bg-[#303945]"
                : "bg-white border-[#E5E6DE] text-[#485349] hover:bg-[#E9EFE9] hover:border-[#D5DED3]"
              }
            `}
          >
            <Plus size={19} />

            <span className="text-sm font-medium">
              New conversation
            </span>
          </button>

          {/* Sidebar footer */}

          <div className={`mt-auto border-t pt-5 ${
            darkMode ? "border-[#303640]" : "border-[#E0E3DA]"
          }`}>
            <p className={`text-[10px] font-semibold tracking-[0.15em] ${
              darkMode ? "text-[#858D99]" : "text-[#A0A59C]"
            }`}>
              POWERED BY
            </p>

            <p className={`mt-2 text-sm font-medium break-all ${
              darkMode ? "text-[#C5CBC5]" : "text-[#535D54]"
            }`}>
              {selectedModel}
            </p>

            <p className={`text-xs mt-1 ${
              darkMode ? "text-[#9BB99A]" : "text-[#7D927D]"
            }`}>
              ● Running locally
            </p>
          </div>

        </div>
      </aside>
    </>
  );
}
