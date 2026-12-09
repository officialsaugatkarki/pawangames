"use client";

import { useEffect, useState } from "react";

type ChatMessage = {
  id: number;
  sender: "agent" | "user";
  text: string;
  time: string;
};

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 1,
    sender: "agent",
    text: "Welcome to Chari Jackpot 24/7 Support! How can we help with Freeplay, Deposits, or Cashouts today?",
    time: "Just now",
  },
];

const QUICK_TOPICS = [
  "Claim $3 Freeplay",
  "Deposit Coins",
  "Check Cashout Status",
  "Download App",
];

/** Floating 24/7 Live Chat button and interactive support drawer. */
export default function LiveChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener("chari:open-chat", handleOpen);
    return () => window.removeEventListener("chari:open-chat", handleOpen);
  }, []);

  const sendReply = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: ChatMessage = { id: Date.now(), sender: "user", text: trimmed, time: now };

    let reply = "Thanks for reaching out! A Chari Jackpot desk agent is reviewing your request and will reply within 5 minutes.";
    const lower = trimmed.toLowerCase();
    if (lower.includes("freeplay") || lower.includes("$3")) {
      reply = "To claim your $3.00 Freeplay signup bonus, open the Freeplay tab or click 'Claim $3.00 Freeplay' in the sidebar and select your preferred game platform.";
    } else if (lower.includes("deposit")) {
      reply = "Minimum deposit is $5.00 with up to 200% match bonus. Open Deposit Coins in the lobby to submit your Cash App, Zelle, Venmo, or Crypto load.";
    } else if (lower.includes("cashout") || lower.includes("withdraw")) {
      reply = "Our finance desk processes cashouts 24/7 in 5–15 minutes via Cash App, Venmo, Zelle, PayPal, or Crypto. Submit your request in Cashout / Withdraw.";
    } else if (lower.includes("app") || lower.includes("download") || lower.includes("apk")) {
      reply = "You can install the Android APK or iOS Web App directly from the Download App page or the 'Install App' card in the sidebar.";
    }

    const agentMsg: ChatMessage = { id: Date.now() + 1, sender: "agent", text: reply, time: now };
    setMessages((prev) => [...prev, userMsg, agentMsg]);
    setDraft("");
  };

  return (
    <>
      <div className="w-[13.125rem] h-12 flex fixed right-6 bottom-6 z-99999 min-w-0 items-center max-lg:hidden" data-cid="Ln683">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="h-12 border-2 border-solid border-surface-4 flex py-3 px-5 rounded-[50px] items-center gap-2.5 text-color-005 [font-family:Arial] text-[0.9375rem] font-extrabold leading-4 tracking-[0.44px] text-center shadow-[var(--clr-0)_0px_8px_32px_0px,var(--clr-1)_0px_0px_20px_0px] [backdrop-filter:blur(10px)] cursor-pointer"
          style={{ backgroundImage: "linear-gradient(135deg, var(--color-021) 0%, var(--clr-2) 40%, var(--clr-3) 100%)" }}
          data-cid="Ln684"
          aria-label="Open 24/7 Live Chat Support"
        >
          <span className="w-2.5 h-2.5 flex relative rounded-[50%] bg-color-006 shadow-[var(--color-006)_0px_0px_8px_0px]" data-cid="Ln685" />
          <i className="block [font-family:'Font_Awesome_6_Free'] text-xl font-black leading-5 before:content-[''] before:text-color-005 before:text-xl before:font-black before:leading-5 before:tracking-[0.44px] before:text-center" data-cid="Ln686" />
          <span className="block font-black uppercase" data-cid="Ln687">
            24/7 LIVE CHAT
          </span>
        </button>
      </div>

      {open && (
        <div
          className="fixed bottom-20 right-6 z-[100000] w-[22rem] max-w-[calc(100vw-2rem)] max-lg:bottom-16 max-lg:right-4 rounded-2xl border border-primary/40 bg-[#070b19] text-color-004 shadow-[0_16px_48px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col"
          role="dialog"
          aria-label="Chari Jackpot 24/7 Live Support"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-[#0c1228]">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-color-006 shadow-[0_0_8px_var(--color-006)]" />
              <div>
                <div className="text-sm font-black [font-family:Outfit,_sans-serif] tracking-wide">
                  CHARI JACKPOT SUPPORT
                </div>
                <div className="text-[11px] text-color-006 font-semibold">
                  Online 24/7 • Avg reply &lt; 5 min
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close live chat"
              className="w-7 h-7 rounded-lg bg-surface text-muted-foreground hover:text-color-004 flex items-center justify-center text-lg leading-none cursor-pointer"
            >
              ×
            </button>
          </div>

          <div className="p-3.5 space-y-2.5 max-h-64 overflow-y-auto text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-primary text-color-002 font-semibold"
                      : "bg-[#111936] border border-border text-color-001"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-muted-foreground mt-0.5 px-1">{msg.time}</span>
              </div>
            ))}
          </div>

          <div className="px-3.5 pb-2 flex flex-wrap gap-1.5">
            {QUICK_TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => sendReply(topic)}
                className="text-[11px] px-2.5 py-1 rounded-full border border-primary/30 bg-color-014 text-primary hover:bg-primary hover:text-color-002 font-semibold transition cursor-pointer"
              >
                {topic}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendReply(draft);
            }}
            className="flex items-center gap-2 p-3 border-t border-border bg-[#090e20]"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 h-9 px-3 rounded-xl border border-border bg-[#050814] text-xs text-color-004 focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="h-9 px-3.5 rounded-xl bg-primary text-color-002 text-xs font-black uppercase tracking-wide cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
