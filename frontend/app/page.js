
"use client";

import { useState, useRef, useEffect } from "react";

import {
    Plus,
    Send,
    Menu,
    X,
    Sun,
    Moon
} from "lucide-react";

import KrishnaIcon from "@/components/KrishnaIcon";
import ParthIcon from "@/components/ParthIcon";
import Loading from "./loading";

import {
    sendMessage,
    resetConversation
} from "@/services/chatService";

export default function Home() {

    // Application state

    const [conversationId, setConversationId] = useState(
        () => crypto.randomUUID()
    );

    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    // Theme state

    const [darkMode, setDarkMode] = useState(false);
    const [themeReady, setThemeReady] = useState(false);

    // References

    const inputRef = useRef(null);
    const chatContainerRef = useRef(null);

    // Track whether automatic scrolling is enabled

    const shouldAutoScrollRef = useRef(true);

    // Load saved theme before displaying the application

    useEffect(() => {

        const savedTheme = localStorage.getItem("madhav-theme");

        setDarkMode(savedTheme === "dark");

        setThemeReady(true);

    }, []);

    // Save theme preference

    useEffect(() => {

        if (!themeReady) return;

        localStorage.setItem(
            "madhav-theme",
            darkMode ? "dark" : "light"
        );

    }, [darkMode, themeReady]);

    // Restore input focus after response generation

    useEffect(() => {

        if (!loading && themeReady) {
            inputRef.current?.focus();
        }

    }, [loading, themeReady]);

    // Automatically scroll to the latest message and streamed tokens

    useEffect(() => {

        const container = chatContainerRef.current;

        if (!container || !shouldAutoScrollRef.current) return;

        container.scrollTo({
            top: container.scrollHeight,
            behavior: "auto"
        });

    }, [messages]);

    // Detect whether user is near the bottom of chat

    function handleChatScroll() {

        const container = chatContainerRef.current;

        if (!container) return;

        const distanceFromBottom =
            container.scrollHeight -
            container.scrollTop -
            container.clientHeight;

        shouldAutoScrollRef.current = distanceFromBottom < 120;

    }

    // Send message

    async function handleSend(e) {

        e.preventDefault();

        const text = input.trim();

        if (!text || loading) return;

        shouldAutoScrollRef.current = true;

        setInput("");
        setLoading(true);

        setMessages(prev => [
            ...prev,
            {
                role: "user",
                content: text
            },
            {
                role: "assistant",
                content: ""
            }
        ]);

        try {

            await sendMessage(
                conversationId,
                text,
                token => {

                    setMessages(prev => {

                        const updated = [...prev];

                        const last = updated.length - 1;

                        updated[last] = {
                            ...updated[last],
                            content: updated[last].content + token
                        };

                        return updated;

                    });

                }
            );

        } catch (error) {

            console.error("Chat error:", error);

            setMessages(prev => {

                const updated = [...prev];

                const last = updated.length - 1;

                updated[last] = {
                    ...updated[last],
                    content: "Something went wrong. Please try again."
                };

                return updated;

            });

        } finally {

            setLoading(false);

        }

    }

    // Create a new conversation

    async function handleNewChat() {

        if (loading) return;

        try {

            await resetConversation(conversationId);

        } catch (error) {

            console.error(
                "Unable to reset conversation:",
                error
            );

        }

        shouldAutoScrollRef.current = true;

        setConversationId(crypto.randomUUID());
        setMessages([]);
        setInput("");

        inputRef.current?.focus();

    }

    // Wait until saved theme has been retrieved

    if (!themeReady) {
        return <Loading />;
    }

    return (

        <main
            className={`
                flex h-screen overflow-hidden
                transition-colors duration-300
                ${darkMode
                    ? "bg-[#171A20] text-[#E8E9E6]"
                    : "bg-[#FAF9F6] text-[#343B36]"
                }
            `}
        >

            {/* Mobile sidebar backdrop */}

            {sidebarOpen && (

                <div
                    onClick={() => setSidebarOpen(false)}
                    className={`
                        fixed inset-0 z-20
                        backdrop-blur-[2px] md:hidden
                        ${darkMode
                            ? "bg-black/50"
                            : "bg-[#343B36]/20"
                        }
                    `}
                />

            )}

            {/* Sidebar */}

            <aside
                className={`
                    fixed md:relative inset-y-0 left-0 z-30
                    flex flex-col shrink-0
                    border-r overflow-hidden
                    transition-all duration-300 ease-in-out

                    ${darkMode
                        ? "bg-[#1D222B] border-[#303640]"
                        : "bg-[#F1F2EC] border-[#E5E6DE]"
                    }

                    ${sidebarOpen
                        ? "w-64 translate-x-0"
                        : "w-0 -translate-x-full"
                    }
                `}
            >

                <div className="w-64 h-full flex flex-col p-5">

                    {/* Brand */}

                    <div className="flex items-center justify-between mb-10">

                        <div className="flex items-center gap-3">

                            <KrishnaIcon size={36} />

                            <div>

                                <h1
                                    className={`
                                        text-xl font-semibold tracking-tight
                                        ${darkMode
                                            ? "text-[#E8E9E6]"
                                            : "text-[#343B36]"
                                        }
                                    `}
                                >
                                    Madhav
                                </h1>

                                <p
                                    className={`
                                        text-[11px] tracking-wide
                                        ${darkMode
                                            ? "text-[#858D99]"
                                            : "text-[#92978E]"
                                        }
                                    `}
                                >
                                    YOUR INNER GUIDE
                                </p>

                            </div>

                        </div>

                        <button
                            onClick={() => setSidebarOpen(false)}
                            className={`
                                p-2 rounded-xl transition-colors
                                ${darkMode
                                    ? "text-[#A0A8B3] hover:bg-[#303640] hover:text-white"
                                    : "text-[#858B82] hover:bg-[#E5E8DF] hover:text-[#343B36]"
                                }
                            `}
                            aria-label="Close sidebar"
                        >
                            <X size={19} />
                        </button>

                    </div>

                    {/* New Chat */}

                    <button
                        onClick={handleNewChat}
                        disabled={loading}
                        className={`
                            flex items-center gap-3
                            p-3.5 rounded-xl border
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

                    <div
                        className={`
                            mt-auto border-t pt-5
                            ${darkMode
                                ? "border-[#303640]"
                                : "border-[#E0E3DA]"
                            }
                        `}
                    >

                        <p
                            className={`
                                text-[10px] font-semibold tracking-[0.15em]
                                ${darkMode
                                    ? "text-[#858D99]"
                                    : "text-[#A0A59C]"
                                }
                            `}
                        >
                            POWERED BY
                        </p>

                        <p
                            className={`
                                mt-2 text-sm font-medium
                                ${darkMode
                                    ? "text-[#C5CBC5]"
                                    : "text-[#535D54]"
                                }
                            `}
                        >
                            Qwen 2.5 Coder 3B
                        </p>

                        <p
                            className={`
                                text-xs mt-1
                                ${darkMode
                                    ? "text-[#9BB99A]"
                                    : "text-[#7D927D]"
                                }
                            `}
                        >
                            ● Running locally
                        </p>

                    </div>

                </div>

            </aside>

            {/* Main chat */}

            <section className="flex flex-1 flex-col min-w-0">

                {/* Header */}

                <header
                    className={`
                        h-[72px] shrink-0 px-4 md:px-8
                        border-b backdrop-blur-md
                        flex items-center gap-4
                        transition-colors duration-300

                        ${darkMode
                            ? "bg-[#1B2028]/90 border-[#303640]"
                            : "bg-white/80 border-[#EAE9E2]"
                        }
                    `}
                >

                    {/* Sidebar toggle */}

                    <button
                        onClick={() => setSidebarOpen(prev => !prev)}
                        className={`
                            p-2.5 rounded-xl
                            transition-colors cursor-pointer

                            ${darkMode
                                ? "text-[#A0A8B3] hover:text-white hover:bg-[#303640]"
                                : "text-[#858B82] hover:text-[#343B36] hover:bg-[#F1F2EC]"
                            }
                        `}
                        aria-label={
                            sidebarOpen
                                ? "Close sidebar"
                                : "Open sidebar"
                        }
                    >

                        {sidebarOpen
                            ? <X size={20} />
                            : <Menu size={20} />
                        }

                    </button>

                    {/* Madhav branding */}

                    <div className="flex items-center gap-3">

                        <KrishnaIcon size={34} />

                        <div>

                            <h2
                                className={`
                                    font-semibold text-sm
                                    ${darkMode
                                        ? "text-[#E8E9E6]"
                                        : "text-[#343B36]"
                                    }
                                `}
                            >
                                Ask Madhav
                            </h2>

                            <p
                                className={`
                                    text-xs
                                    ${darkMode
                                        ? "text-[#858D99]"
                                        : "text-[#92978E]"
                                    }
                                `}
                            >
                                A moment of clarity.
                            </p>

                        </div>

                    </div>

                    {/* Header actions */}

                    <div className="ml-auto flex items-center gap-3">

                        {/* Theme toggle */}

                        <button
                            type="button"
                            onClick={() => setDarkMode(prev => !prev)}
                            className={`
                                w-10 h-10 rounded-xl
                                flex items-center justify-center
                                border transition-all duration-200
                                cursor-pointer

                                ${darkMode
                                    ? "bg-[#252A33] border-[#363D48] text-[#E8C77E] hover:bg-[#303744]"
                                    : "bg-[#F5F4EF] border-[#E8E6DE] text-[#777D77] hover:bg-[#E9EFE9]"
                                }
                            `}
                            aria-label={
                                darkMode
                                    ? "Switch to light mode"
                                    : "Switch to dark mode"
                            }
                            title={
                                darkMode
                                    ? "Light mode"
                                    : "Dark mode"
                            }
                        >

                            {darkMode
                                ? <Sun size={19} />
                                : <Moon size={19} />
                            }

                        </button>

                        {/* Local model status */}

                        <span
                            className={`
                                text-xs rounded-full
                                px-3 py-1.5 hidden sm:block

                                ${darkMode
                                    ? "text-[#A8C5A5] bg-[#252E29] border border-[#354438]"
                                    : "text-[#7D927D] bg-[#EDF2EB] border border-[#DFE8DC]"
                                }
                            `}
                        >
                            ● Local Model
                        </span>

                    </div>

                </header>

                {/* Messages container */}

                <div
                    ref={chatContainerRef}
                    onScroll={handleChatScroll}
                    className="
                        flex-1 overflow-y-auto
                        px-5 py-8 md:px-10 md:py-10
                    "
                >

                    {/* Welcome screen */}

                    {messages.length === 0 && (

                        <div
                            className="
                                h-full flex flex-col
                                items-center justify-center
                                text-center pb-10
                            "
                        >

                            <div
                                className={`
                                    p-5 rounded-[32px]
                                    border mb-8
                                    transition-colors duration-300

                                    ${darkMode
                                        ? "bg-[#222832] border-[#343C47] shadow-xl shadow-black/10"
                                        : "bg-white border-[#ECEAE2] shadow-[0_8px_35px_rgba(60,70,55,0.06)]"
                                    }
                                `}
                            >
                                <KrishnaIcon size={100} />
                            </div>

                            <p
                                className="
                                    text-xs tracking-[0.25em]
                                    font-semibold text-[#B69A62]
                                    uppercase mb-4
                                "
                            >
                                A conversation between wisdom and courage
                            </p>

                            <h1
                                className={`
                                    text-3xl md:text-4xl
                                    font-semibold tracking-tight mb-4

                                    ${darkMode
                                        ? "text-[#E8E9E6]"
                                        : "text-[#343B36]"
                                    }
                                `}
                            >
                                Shastra uthao, Parth.
                            </h1>

                            <p
                                className={`
                                    max-w-md leading-7
                                    text-sm md:text-base

                                    ${darkMode
                                        ? "text-[#929AA5]"
                                        : "text-[#858B82]"
                                    }
                                `}
                            >
                                The path may be unclear, but every question
                                brings you closer to understanding.
                            </p>

                            <div className="flex items-center gap-3 mt-9">

                                <div
                                    className={`
                                        h-px w-10
                                        ${darkMode
                                            ? "bg-[#555044]"
                                            : "bg-[#DDD6C5]"
                                        }
                                    `}
                                />

                                <span className="text-[#B69A62] text-xs">
                                    ✦
                                </span>

                                <div
                                    className={`
                                        h-px w-10
                                        ${darkMode
                                            ? "bg-[#555044]"
                                            : "bg-[#DDD6C5]"
                                        }
                                    `}
                                />

                            </div>

                        </div>

                    )}

                    {/* Conversation messages */}

                    <div className="max-w-3xl mx-auto space-y-9">

                        {messages.map((msg, index) => (

                            <div
                                key={index}
                                className="flex gap-4 md:gap-5"
                            >

                                {/* Avatar */}

                                <div className="shrink-0 mt-1">

                                    {msg.role === "user" ? (

                                        <div
                                            className={`
                                                w-10 h-10 rounded-full
                                                border flex items-center justify-center

                                                ${darkMode
                                                    ? "bg-[#303A3A] border-[#45534B]"
                                                    : "bg-[#E9EFE9] border-[#DCE5DA]"
                                                }
                                            `}
                                        >
                                            <ParthIcon size={38} />
                                        </div>

                                    ) : (

                                        <KrishnaIcon size={40} />

                                    )}

                                </div>

                                {/* Message */}

                                <div
                                    className={`
                                        whitespace-pre-wrap leading-7
                                        min-w-0 flex-1
                                        text-[15px] pt-1

                                        ${darkMode
                                            ? "text-[#D5D8D3]"
                                            : "text-[#454D46]"
                                        }
                                    `}
                                >

                                    {msg.content}

                                    {msg.role === "assistant" &&
                                        loading &&
                                        index === messages.length - 1 &&
                                        !msg.content && (

                                            <span
                                                className={`
                                                    animate-pulse
                                                    ${darkMode
                                                        ? "text-[#929AA5]"
                                                        : "text-[#9A9F96]"
                                                    }
                                                `}
                                            >
                                                Madhav is gathering his thoughts...
                                            </span>

                                        )
                                    }

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

                {/* Input area */}

                <div
                    className={`
                        px-4 md:px-8 pt-3 pb-3

                        ${darkMode
                            ? "bg-gradient-to-t from-[#171A20] via-[#171A20] to-transparent"
                            : "bg-gradient-to-t from-[#FAF9F6] via-[#FAF9F6] to-transparent"
                        }
                    `}
                >

                    <form
                        onSubmit={handleSend}
                        className={`
                            w-full max-w-3xl mx-auto
                            flex items-end gap-3 p-2
                            rounded-2xl border
                            transition-all duration-200

                            ${darkMode
                                ? "bg-[#222832] border-[#39414D] shadow-lg shadow-black/10 focus-within:border-[#718A70]"
                                : "bg-white border-[#E6E5DC] shadow-[0_5px_25px_rgba(50,60,45,0.07)] focus-within:border-[#C8D4C4]"
                            }
                        `}
                    >

                        <textarea
                            ref={inputRef}
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => {

                                if (
                                    e.key === "Enter" &&
                                    !e.shiftKey &&
                                    !e.nativeEvent.isComposing
                                ) {

                                    e.preventDefault();
                                    handleSend(e);

                                }

                            }}
                            placeholder="What troubles you, Parth?"
                            rows={1}
                            disabled={loading}
                            className={`
                                flex-1 resize-none bg-transparent
                                p-3 outline-none
                                text-sm leading-6
                                max-h-40 disabled:opacity-60

                                ${darkMode
                                    ? "text-[#E8E9E6] placeholder:text-[#818A96]"
                                    : "text-[#343B36] placeholder:text-[#A5AAA1]"
                                }
                            `}
                        />

                        <button
                            type="submit"
                            disabled={loading || !input.trim()}
                            className={`
                                w-11 h-11 shrink-0
                                flex items-center justify-center
                                rounded-xl transition-all
                                cursor-pointer
                                disabled:opacity-35
                                disabled:cursor-not-allowed

                                ${darkMode
                                    ? "bg-[#A8BCA1] text-[#202820] hover:bg-[#BDD0B6]"
                                    : "bg-[#536B55] text-white hover:bg-[#405842]"
                                }
                            `}
                            aria-label="Send message"
                        >
                            <Send size={18} />
                        </button>

                    </form>

                    <p
                        className={`
                            text-center text-[11px] mt-3

                            ${darkMode
                                ? "text-[#737D88]"
                                : "text-[#A1A49B]"
                            }
                        `}
                    >
                        Madhav · Powered by Ollama
                    </p>

                </div>

            </section>

        </main>

    );

}
