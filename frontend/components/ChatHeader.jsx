"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import KrishnaIcon from "@/components/KrishnaIcon";

export default function ChatHeader({ darkMode, sidebarOpen, onToggleSidebar, onToggleTheme }) {
  return (
    <header className={`
      h-[72px] shrink-0 px-4 md:px-8 border-b backdrop-blur-md
      flex items-center gap-4 transition-colors duration-300
      ${darkMode ? "bg-[#1B2028]/90 border-[#303640]" : "bg-white/80 border-[#EAE9E2]"}
    `}>
      <button
        onClick={onToggleSidebar}
        className={`p-2.5 rounded-xl transition-colors cursor-pointer ${
          darkMode
            ? "text-[#A0A8B3] hover:text-white hover:bg-[#303640]"
            : "text-[#858B82] hover:text-[#343B36] hover:bg-[#F1F2EC]"
        }`}
        aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <div className="flex items-center gap-3">
        <KrishnaIcon size={34} />
        <div>
          <h2 className={`font-semibold text-sm ${darkMode ? "text-[#E8E9E6]" : "text-[#343B36]"}`}>
            Ask Madhav
          </h2>
          <p className={`text-xs ${darkMode ? "text-[#858D99]" : "text-[#92978E]"}`}>
            A moment of clarity.
          </p>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleTheme}
          className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all duration-200 cursor-pointer ${
            darkMode
              ? "bg-[#252A33] border-[#363D48] text-[#E8C77E] hover:bg-[#303744]"
              : "bg-[#F5F4EF] border-[#E8E6DE] text-[#777D77] hover:bg-[#E9EFE9]"
          }`}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={darkMode ? "Light mode" : "Dark mode"}
        >
          {darkMode ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <span className={`text-xs rounded-full px-3 py-1.5 hidden sm:block ${
          darkMode
            ? "text-[#A8C5A5] bg-[#252E29] border border-[#354438]"
            : "text-[#7D927D] bg-[#EDF2EB] border border-[#DFE8DC]"
        }`}>
          ● Local Model
        </span>
      </div>
    </header>
  );
}
