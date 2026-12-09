"use client";

type ProofItem = {
  initial: string;
  name: string;
  amount: string;
  note: string;
  time: string;
};

const CASHOUT_PROOFS: ProofItem[] = [
  { initial: "K", name: "Kerri Loehr", amount: "-$100", note: "For 🎰🔥", time: "Today at 10:08 AM" },
  { initial: "R", name: "Ronnie Thrash", amount: "-$154", note: "For 💵🏆", time: "Today at 9:53 AM" },
  { initial: "A", name: "Ashley Lampkin", amount: "-$25", note: "For 🍀💰", time: "Today at 9:37 AM" },
  { initial: "E", name: "Elena Gutierrez", amount: "-$50", note: "For 🎉💵", time: "Today at 9:14 AM" },
  { initial: "J", name: "Joshua Helms", amount: "-$32", note: "For 🎰✨", time: "Today at 8:50 AM" },
  { initial: "M", name: "Marcus Vance", amount: "-$240", note: "For 👑💰", time: "Today at 8:22 AM" },
  { initial: "T", name: "Tiana Reyes", amount: "-$185", note: "For 🔥💵", time: "Today at 7:45 AM" },
  { initial: "D", name: "Devon Brooks", amount: "-$310", note: "For 💎🎰", time: "Today at 7:12 AM" },
  { initial: "C", name: "Carlos Mendez", amount: "-$95", note: "For ⚡💵", time: "Yesterday at 11:48 PM" },
  { initial: "B", name: "Brianna Cole", amount: "-$420", note: "For 🏆💰", time: "Yesterday at 11:05 PM" },
];

/** Moving horizontal marquee showcasing completed player cashout proof receipts. */
export default function CashoutProofs() {
  return (
    <section className="flex mt-8 mb-4 flex-col gap-3">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <i className="block text-color-006 [font-family:'Font_Awesome_6_Free'] text-base font-black before:content-['\f058'] before:text-color-006" />
          <h2 className="text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-sm sm:text-base font-black tracking-[0.6px] uppercase">
            OUR CASHOUT PROOFS &amp; WINNINGS
          </h2>
        </div>
        <span className="text-[11px] text-muted-foreground font-semibold max-sm:hidden">
          Live Verified Payout Receipts
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl py-2">
        <div
          className="w-8 sm:w-12 h-full absolute top-0 left-0 z-10 pointer-events-none"
          style={{ backgroundImage: "linear-gradient(90deg, rgba(4, 6, 14, 0.95) 0%, transparent 100%)" }}
        />
        <div
          className="w-8 sm:w-12 h-full absolute top-0 right-0 z-10 pointer-events-none"
          style={{ backgroundImage: "linear-gradient(270deg, rgba(4, 6, 14, 0.95) 0%, transparent 100%)" }}
        />

        <div className="w-max flex gap-3.5 pr-3.5 will-change-transform [animation-name:marqueeLoop] [animation-duration:36s] [animation-timing-function:linear] [animation-iteration-count:infinite] hover:[animation-play-state:paused]">
          {[...CASHOUT_PROOFS, ...CASHOUT_PROOFS].map((proof, idx) => (
            <div
              key={`${idx}-${proof.name}`}
              className="w-[10.75rem] h-[15.25rem] shrink-0 rounded-xl bg-white text-slate-900 relative overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.45)] flex flex-col justify-between pt-3"
            >
              <div className="px-3 text-center space-y-1.5">
                <div className="flex justify-end text-slate-400 text-[10px] leading-none font-bold tracking-widest">
                  •••
                </div>
                <div className="w-7 h-7 mx-auto rounded-full bg-slate-200 text-slate-700 text-xs font-extrabold flex items-center justify-center">
                  {proof.initial}
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-900 truncate">{proof.name}</div>
                  <div className="text-[9px] text-slate-500 leading-tight">
                    Payment to {proof.name}
                  </div>
                  <div className="text-[9px] text-slate-400 leading-tight">
                    from Checking Account
                  </div>
                </div>
              </div>

              <div className="px-3 text-center space-y-1 my-auto">
                <div className="text-2xl font-black text-slate-900 tracking-tight">
                  {proof.amount}
                </div>
                <div className="text-[9.5px] text-slate-600 font-medium">{proof.note}</div>
                <div className="text-[8.5px] text-slate-400">{proof.time}</div>
              </div>

              <div
                className="pt-5 pb-2.5 px-2 text-center"
                style={{
                  backgroundImage:
                    "linear-gradient(to top, rgba(15, 23, 42, 0.88) 0%, rgba(15, 23, 42, 0.45) 55%, rgba(255,255,255,0) 100%)",
                }}
              >
                <span className="text-[10px] font-extrabold text-white tracking-wide">
                  Cashout Completed
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
