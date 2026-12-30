
"use client";

import KrishnaIcon from "@/components/KrishnaIcon";

export default function Loading() {

    return (

        <main
            className="
                fixed inset-0 z-[100]
                flex flex-col items-center justify-center
                bg-[#FAF9F6] text-[#343B36]
            "
            role="status"
            aria-live="polite"
        >

            {/* Animated Krishna emblem */}

            <div className="
                relative flex items-center justify-center
                w-36 h-36 mb-8
            ">

                {/* Outer rotating ring */}

                <div className="
                    absolute inset-0
                    rounded-full
                    border border-[#D6B779]/40
                    madhav-ring
                " />

                {/* Inner decorative ring */}

                <div className="
                    absolute inset-3
                    rounded-full
                    border border-dashed
                    border-[#D6B779]/50
                    madhav-ring-reverse
                " />

                {/* Floating particles */}

                <span className="madhav-particle particle-one" />
                <span className="madhav-particle particle-two" />
                <span className="madhav-particle particle-three" />

                {/* Krishna icon */}

                <div className="madhav-icon">
                    <KrishnaIcon size={88} />
                </div>

            </div>

            {/* Brand */}

            <h1 className="
                text-3xl font-semibold
                tracking-tight mb-2
            ">
                Madhav
            </h1>

            <p className="
                text-xs tracking-[0.25em]
                text-[#B69A62] uppercase mb-5
            ">
                A guide to clarity
            </p>

            {/* Loading indicator */}

            <div className="flex items-center gap-2 mb-5">

                <span className="madhav-dot" />
                <span className="madhav-dot delay-200" />
                <span className="madhav-dot delay-400" />

            </div>

            <p className="text-sm text-[#858B82]">
                A moment of stillness, Parth...
            </p>

        </main>

    );

}
