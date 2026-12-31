"use client";

import KrishnaIcon from "@/components/KrishnaIcon";

export default function WelcomeScreen({ darkMode }) {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center pb-10">
      <div className={`p-5 rounded-[32px] border mb-8 transition-colors duration-300 ${
        darkMode
          ? "bg-[#222832] border-[#343C47] shadow-xl shadow-black/10"
          : "bg-white border-[#ECEAE2] shadow-[0_8px_35px_rgba(60,70,55,0.06)]"
      }`}>
        <KrishnaIcon size={100} />
      </div>

      <p className="text-xs tracking-[0.25em] font-semibold text-[#B69A62] uppercase mb-4">
        A conversation between wisdom and courage
      </p>
      <h1 className={`text-3xl md:text-4xl font-semibold tracking-tight mb-4 ${
        darkMode ? "text-[#E8E9E6]" : "text-[#343B36]"
      }`}>
        Shastra uthao, Parth.
      </h1>
      <p className={`max-w-md leading-7 text-sm md:text-base ${
        darkMode ? "text-[#929AA5]" : "text-[#858B82]"
      }`}>
        The path may be unclear, but every question brings you closer to understanding.
      </p>

      <div className="flex items-center gap-3 mt-9">
        <div className={`h-px w-10 ${darkMode ? "bg-[#555044]" : "bg-[#DDD6C5]"}`} />
        <span className="text-[#B69A62] text-xs">✦</span>
        <div className={`h-px w-10 ${darkMode ? "bg-[#555044]" : "bg-[#DDD6C5]"}`} />
      </div>
    </div>
  );
}
