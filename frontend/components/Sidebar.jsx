"use client";

import { Plus, X } from "lucide-react";
import KrishnaIcon from "@/components/KrishnaIcon";

export default function Sidebar({ darkMode, sidebarOpen, loading, onClose, onNewChat }) {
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
          ${darkMode ? "bg-[#1D222B] border-[#303640]" : "bg-[#F1F2EC] border-[#E5E6DE]"}
          ${sidebarOpen ? "w-64 translate-x-0" : "w-0 -translate-x-full"}
        `}
      >
        <div className="w-64 h-full flex flex-col p-5">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <KrishnaIcon size={36} />
              <div>
                <h1 className={`text-xl font-semibold tracking-tight ${darkMode ? "text-[#E8E9E6]" : "text-[#343B36]"}`}>
                  Madhav
                </h1>
                <p className={`text-[11px] tracking-wide ${darkMode ? "text-[#858D99]" : "text-[#92978E]"}`}>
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

          <button
            onClick={onNewChat}
            disabled={loading}
            className={`
              flex items-center gap-3 p-3.5 rounded-xl border transition-all cursor-pointer
              disabled:opacity-50 shadow-sm
              ${darkMode
                ? "bg-[#272E38] border-[#363E49] text-[#D5D8D3] hover:bg-[#303945]"
                : "bg-white border-[#E5E6DE] text-[#485349] hover:bg-[#E9EFE9] hover:border-[#D5DED3]"}
            `}
          >
            <Plus size={19} />
            <span className="text-sm font-medium">New conversation</span>
          </button>

          <div className={`mt-auto border-t pt-5 ${darkMode ? "border-[#303640]" : "border-[#E0E3DA]"}`}>
            <p className={`text-[10px] font-semibold tracking-[0.15em] ${darkMode ? "text-[#858D99]" : "text-[#A0A59C]"}`}>
              POWERED BY
            </p>
            <p className={`mt-2 text-sm font-medium ${darkMode ? "text-[#C5CBC5]" : "text-[#535D54]"}`}>
              Qwen 2.5 Coder 3B
            </p>
            <p className={`text-xs mt-1 ${darkMode ? "text-[#9BB99A]" : "text-[#7D927D]"}`}>
              ● Running locally
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
