"use client";

import { useEffect, useState } from "react";

type WelcomePopupsProps = {
  onClaimBonus: () => void;
};

/** Startup Christmas Night bonus and VIP promo subscription popups shown when opening the site. */
export default function WelcomePopups({ onClaimBonus }: WelcomePopupsProps) {
  const [step, setStep] = useState<"christmas" | "vip" | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStep("christmas");
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  if (!step) return null;

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      {step === "christmas" && (
        <div className="w-full max-w-[27rem] rounded-2xl border border-white/15 bg-[#0d111e] text-white shadow-[0_24px_80px_rgba(0,0,0,0.9)] overflow-hidden">
          <div
            className="h-28 flex items-center justify-center"
            style={{
              background:
                "linear-gradient(180deg, #ffe600 0%, #f4b400 42%, rgba(244,180,0,0.22) 78%, #0d111e 100%)",
            }}
          >
            <i className="block [font-family:'Font_Awesome_6_Free'] font-black text-4xl text-[#1b1c22] before:content-['\f06b']" />
          </div>

          <div className="px-6 pb-6 pt-2 text-center space-y-4">
            <h2 className="text-xl font-black [font-family:Outfit,_'Russo_One',_sans-serif] tracking-wide uppercase text-[#ffd700] leading-snug">
              🎄🎅 CHRISTMAS NIGHT SPECIAL BONUS! 🎅🎄
            </h2>

            <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
              🔥 Don&apos;t miss out this Christmas Night! 🎁 SPECIAL BONUS DROPPING AT 11:11 PM! 🎰 Play your favorite games, enjoy the festive excitement, and win BIG this Christmas! ⏰ Mark your clock – 11:11 PM! 🎄 Celebrate • Play • Win BIG! 💰
            </p>

            <div className="flex justify-center">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-950/70 text-emerald-400 text-xs font-bold">
                <span>💵</span>
                <span>30% Deposit Bonus</span>
              </span>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setStep(null);
                  onClaimBonus();
                }}
                className="flex-1 py-3.5 px-5 rounded-xl bg-[#ffd700] hover:bg-[#ffe438] text-black [font-family:Outfit,_'Russo_One',_sans-serif] text-sm font-black tracking-wider uppercase shadow-[0_0_26px_rgba(255,215,0,0.45)] cursor-pointer transition"
              >
                CLAIM BONUS
              </button>
              <button
                type="button"
                onClick={() => setStep("vip")}
                className="py-3.5 px-5 rounded-xl bg-[#161c2e] hover:bg-[#1e263d] border border-white/10 text-slate-200 text-xs font-bold cursor-pointer transition"
              >
                Later
              </button>
            </div>
          </div>
        </div>
      )}

      {step === "vip" && (
        <div className="relative w-full max-w-[27rem] rounded-2xl border border-white/10 bg-[#0f1322] p-7 text-center text-white shadow-[0_24px_80px_rgba(0,0,0,0.9)] space-y-4">
          <button
            type="button"
            onClick={() => setStep(null)}
            aria-label="Close popup"
            className="absolute top-3.5 right-4 text-slate-400 hover:text-white text-xl leading-none cursor-pointer"
          >
            ×
          </button>

          <div className="w-14 h-14 mx-auto rounded-full border border-[#ffd700]/60 bg-[#ffd700]/10 flex items-center justify-center shadow-[0_0_24px_rgba(255,215,0,0.2)]">
            <i className="block [font-family:'Font_Awesome_6_Free'] font-black text-2xl text-[#ffd700] before:content-['\f0f3']" />
          </div>

          <h2 className="text-xl font-black [font-family:Outfit,_'Russo_One',_sans-serif] tracking-wide">
            Unlock VIP Promos &amp; Bonuses!
          </h2>

          <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
            Subscribe to our official Chari Jackpot newsletter to receive exclusive first deposit bonuses, freeplay coins, and daily game updates directly in your inbox.
          </p>

          {subscribed ? (
            <div className="p-3 rounded-xl border border-emerald-500/40 bg-emerald-950/60 text-emerald-400 text-xs font-bold">
              ✓ Subscribed! Exclusive VIP bonuses &amp; $3 freeplay updates unlocked.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
                window.setTimeout(() => setStep(null), 1200);
              }}
              className="space-y-3 pt-1"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email (optional)"
                className="w-full h-10 px-3.5 rounded-xl border border-white/10 bg-[#070a14] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#ffd700]/60"
              />
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-[#ffd700] hover:bg-[#ffe438] text-black [font-family:Outfit,_'Russo_One',_sans-serif] text-sm font-black tracking-wider uppercase shadow-[0_0_26px_rgba(255,215,0,0.45)] cursor-pointer transition"
              >
                SUBSCRIBE NOW
              </button>
            </form>
          )}

          <button
            type="button"
            onClick={() => setStep(null)}
            className="inline-block text-xs text-slate-400 hover:text-white underline cursor-pointer"
          >
            No thanks, maybe later
          </button>
        </div>
      )}
    </div>
  );
}
