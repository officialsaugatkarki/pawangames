"use client";

import { useState } from "react";
import type { MediaCardData } from "./media-card";

export type ModalKind =
  | "freeplay"
  | "deposit"
  | "cashout"
  | "ledger"
  | "refer"
  | "install"
  | "offers"
  | "login"
  | "signup"
  | "play"
  | null;

export type LedgerEntry = {
  id: string;
  type: "Deposit" | "Cashout" | "Freeplay";
  game: string;
  amount: string;
  method: string;
  status: string;
  time: string;
};

type ActionModalsProps = {
  activeModal: ModalKind;
  onClose: () => void;
  onSwitchModal: (kind: ModalKind) => void;
  selectedGame: MediaCardData | null;
  games: MediaCardData[];
  transactions: LedgerEntry[];
  onAddTransaction: (entry: LedgerEntry) => void;
  user: string | null;
  onAuthSuccess: (username: string) => void;
};

const DEPOSIT_AMOUNTS = [10, 25, 50, 100];
const PAYMENT_METHODS = ["Cash App", "Zelle", "Venmo", "PayPal", "Crypto (USDT/BTC)"];

/** Interactive modals for Deposit, Cashout, Freeplay, Ledger, Refer, Auth, App Install, Offers, and Game Launch. */
export default function ActionModals({
  activeModal,
  onClose,
  onSwitchModal,
  selectedGame,
  games,
  transactions,
  onAddTransaction,
  user,
  onAuthSuccess,
}: ActionModalsProps) {
  const [selectedPlatform, setSelectedPlatform] = useState(games[0]?.title ?? "Fire Kirin");
  const [depositAmount, setDepositAmount] = useState("25");
  const [cashoutAmount, setCashoutAmount] = useState("50");
  const [paymentMethod, setPaymentMethod] = useState("Cash App");
  const [payoutTag, setPayoutTag] = useState("");
  const [authUsername, setAuthUsername] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!activeModal) return null;

  const gameName = selectedGame?.title ?? selectedPlatform;
  const parsedDeposit = Math.max(0, Number(depositAmount) || 0);
  const bonusAmount = (parsedDeposit * 2).toFixed(2);

  const resetFeedbackAndSwitch = (kind: ModalKind) => {
    setFeedback(null);
    onSwitchModal(kind);
  };

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedDeposit < 5) {
      setFeedback("Minimum deposit is $5.00.");
      return;
    }
    onAddTransaction({
      id: `TX-${Date.now().toString().slice(-5)}`,
      type: "Deposit",
      game: gameName,
      amount: `+$${parsedDeposit.toFixed(2)}`,
      method: paymentMethod,
      status: "Pending Load",
      time: "Just now",
    });
    setFeedback(
      `Deposit request of $${parsedDeposit.toFixed(2)} for ${gameName} via ${paymentMethod} submitted (+$${bonusAmount} 200% bonus eligible). Added to your Ledger!`
    );
  };

  const handleCashoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(cashoutAmount) || 0;
    if (amt < 15) {
      setFeedback("Minimum cashout amount is $15.00.");
      return;
    }
    if (!payoutTag.trim()) {
      setFeedback(`Please enter your ${paymentMethod} tag, email, or wallet address.`);
      return;
    }
    onAddTransaction({
      id: `CO-${Date.now().toString().slice(-5)}`,
      type: "Cashout",
      game: gameName,
      amount: `$${amt.toFixed(2)}`,
      method: `${paymentMethod} (${payoutTag.trim()})`,
      status: "Queued (5–15 min)",
      time: "Just now",
    });
    setFeedback(`Cashout of $${amt.toFixed(2)} to ${payoutTag.trim()} via ${paymentMethod} submitted! Estimated payout: 5–15 mins.`);
  };

  const handleFreeplaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddTransaction({
      id: `FP-${Date.now().toString().slice(-5)}`,
      type: "Freeplay",
      game: gameName,
      amount: "+$3.00",
      method: "Signup Freeplay",
      status: "Approved",
      time: "Just now",
    });
    setFeedback(`$3.00 Freeplay request for ${gameName} submitted! Open 24/7 Live Support if you need instant credentials.`);
  };

  const handleAuthSubmit = (e: React.FormEvent, mode: "login" | "signup") => {
    e.preventDefault();
    const cleanName = authUsername.trim() || "Player01";
    onAuthSuccess(cleanName);
    setFeedback(
      mode === "login"
        ? `Signed in as ${cleanName}. Welcome back to Chari Jackpot!`
        : `Account created for ${cleanName}! You can now claim your $3.00 Freeplay signup bonus.`
    );
  };

  const handleCopyReferral = async () => {
    const link = "https://charijackpot.com/?ref=CHARIVIP";
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setFeedback(null);
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg rounded-2xl border border-primary/40 bg-[#080c1c] text-color-004 shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-[#0c1228]">
          <h2 className="text-base font-black [font-family:Outfit,_sans-serif] tracking-wide uppercase text-primary">
            {activeModal === "deposit" && "Deposit Coins (Instant Load)"}
            {activeModal === "cashout" && "Cashout / Withdraw (5–15 Min)"}
            {activeModal === "freeplay" && "Claim $3.00 Freeplay Bonus"}
            {activeModal === "ledger" && "Transaction History & Ledger"}
            {activeModal === "refer" && "Refer & Earn VIP Rewards"}
            {activeModal === "install" && "Install Chari Jackpot App"}
            {activeModal === "offers" && "Holiday Cashout Fest Offers"}
            {activeModal === "login" && "Log In to Chari Jackpot"}
            {activeModal === "signup" && "Sign Up & Claim $3 Freeplay"}
            {activeModal === "play" && `Play ${gameName}`}
          </h2>
          <button
            type="button"
            onClick={() => {
              setFeedback(null);
              onClose();
            }}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg bg-surface text-muted-foreground hover:text-color-004 flex items-center justify-center text-xl leading-none cursor-pointer"
          >
            ×
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-4 text-sm">
          {feedback && (
            <div className="p-3 rounded-xl border border-color-006/50 bg-color-026 text-color-006 text-xs font-semibold leading-relaxed">
              {feedback}
            </div>
          )}

          {activeModal === "deposit" && (
            <form onSubmit={handleDepositSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-muted-foreground mb-1.5">
                  Select Game Platform
                </label>
                <select
                  value={selectedPlatform}
                  onChange={(e) => setSelectedPlatform(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-border bg-[#050814] text-color-004 text-sm"
                >
                  {games.map((g) => (
                    <option key={g.title} value={g.title}>
                      {g.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-muted-foreground mb-1.5">
                  Deposit Amount (Min $5.00)
                </label>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {DEPOSIT_AMOUNTS.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setDepositAmount(String(amt))}
                      className={`py-2 rounded-xl border text-xs font-extrabold cursor-pointer ${
                        Number(depositAmount) === amt
                          ? "border-primary bg-color-014 text-primary"
                          : "border-border bg-surface text-color-001"
                      }`}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min={5}
                  step="1"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-border bg-[#050814] text-color-004 text-sm"
                />
                <p className="text-[11px] text-color-006 mt-1 font-semibold">
                  Includes up to 200% Match Bonus (+${bonusAmount} promo credit)
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-muted-foreground mb-1.5">
                  Payment Method
                </label>
                <div className="flex flex-wrap gap-2">
                  {PAYMENT_METHODS.map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                        paymentMethod === method
                          ? "border-primary bg-color-014 text-primary"
                          : "border-border bg-surface text-muted-foreground"
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl text-color-002 font-black uppercase tracking-wide cursor-pointer"
                style={{ backgroundImage: "linear-gradient(135deg, var(--clr-12) 0%, var(--clr-13) 100%)" }}
              >
                Submit Deposit Request
              </button>
            </form>
          )}

          {activeModal === "cashout" && (
            <form onSubmit={handleCashoutSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-muted-foreground mb-1.5">
                  Game Platform
                </label>
                <select
                  value={selectedPlatform}
                  onChange={(e) => setSelectedPlatform(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-border bg-[#050814] text-color-004 text-sm"
                >
                  {games.map((g) => (
                    <option key={g.title} value={g.title}>
                      {g.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-muted-foreground mb-1.5">
                  Cashout Amount (Min $15.00 • 3x rule for $5–$50 deposits)
                </label>
                <input
                  type="number"
                  min={15}
                  step="1"
                  value={cashoutAmount}
                  onChange={(e) => setCashoutAmount(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-border bg-[#050814] text-color-004 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-muted-foreground mb-1.5">
                  Payout Method & Receiving Tag
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {PAYMENT_METHODS.map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                        paymentMethod === method
                          ? "border-color-020 bg-color-053 text-color-020"
                          : "border-border bg-surface text-muted-foreground"
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={payoutTag}
                  onChange={(e) => setPayoutTag(e.target.value)}
                  placeholder={`Enter your ${paymentMethod} $cashtag, email, or address`}
                  className="w-full h-10 px-3 rounded-xl border border-border bg-[#050814] text-color-004 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl text-color-002 font-black uppercase tracking-wide cursor-pointer"
                style={{ backgroundImage: "linear-gradient(135deg, var(--color-020) 0%, var(--clr-56) 100%)" }}
              >
                Request Instant Cashout
              </button>
            </form>
          )}

          {activeModal === "freeplay" && (
            <form onSubmit={handleFreeplaySubmit} className="space-y-4">
              <p className="text-xs text-muted-foreground leading-relaxed">
                New players receive <strong className="text-primary">$3.00 Freeplay</strong> with no deposit required. Max freeplay cashout is $30.00 (unlockable with a $10.00 deposit).
              </p>
              <div>
                <label className="block text-xs font-bold text-muted-foreground mb-1.5">
                  Choose Platform for Freeplay Credentials
                </label>
                <select
                  value={selectedPlatform}
                  onChange={(e) => setSelectedPlatform(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-border bg-[#050814] text-color-004 text-sm"
                >
                  {games.map((g) => (
                    <option key={g.title} value={g.title}>
                      {g.title}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl text-color-002 font-black uppercase tracking-wide cursor-pointer"
                style={{ backgroundImage: "linear-gradient(135deg, var(--clr-12) 0%, var(--clr-13) 100%)" }}
              >
                Claim $3.00 Freeplay Now
              </button>
            </form>
          )}

          {activeModal === "ledger" && (
            <div className="space-y-2.5">
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-3 rounded-xl border border-border bg-[#0c1228]"
                >
                  <div>
                    <div className="font-bold text-xs text-color-004">
                      {tx.type} • {tx.game}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {tx.method} • {tx.time}
                    </div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`font-black text-sm ${
                        tx.type === "Cashout" ? "text-color-020" : "text-color-006"
                      }`}
                    >
                      {tx.amount}
                    </div>
                    <div className="text-[10px] font-bold text-primary">{tx.status}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeModal === "refer" && (
            <div className="space-y-4">
              <p className="text-xs text-muted-foreground leading-relaxed">
                Share your VIP referral link with friends. Earn instant bonus cash whenever a referred friend completes their first deposit!
              </p>
              <div className="flex items-center gap-2 p-2.5 rounded-xl border border-color-007 bg-[#050814]">
                <input
                  type="text"
                  readOnly
                  value="https://charijackpot.com/?ref=CHARIVIP"
                  className="flex-1 bg-transparent text-xs text-color-020 font-mono focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopyReferral}
                  className="px-3 py-1.5 rounded-lg bg-color-020 text-color-002 text-xs font-black uppercase cursor-pointer"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
          )}

          {activeModal === "install" && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl border border-border bg-[#0c1228] space-y-2">
                <div className="font-bold text-sm text-color-004">Android APK Download</div>
                <p className="text-xs text-muted-foreground">
                  Download the official Chari Jackpot APK or view full installation steps on our Download App page.
                </p>
                <a
                  href="/download-app"
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-color-002 text-xs font-black uppercase"
                  style={{ backgroundImage: "linear-gradient(135deg, var(--clr-12) 0%, var(--clr-13) 100%)" }}
                >
                  Open App Download Guide
                </a>
              </div>
              <div className="p-3.5 rounded-xl border border-border bg-[#0c1228] space-y-1.5">
                <div className="font-bold text-sm text-color-004">iOS Safari PWA Setup</div>
                <p className="text-xs text-muted-foreground">
                  1. Open Chari Jackpot in Safari → 2. Tap Share → 3. Tap &ldquo;Add to Home Screen&rdquo;.
                </p>
              </div>
            </div>
          )}

          {activeModal === "offers" && (
            <div className="space-y-3">
              {[
                { title: "🎄 Santa 150% Deposit Match", desc: "Instant 150% match on $20+ loads today." },
                { title: "🎁 200% First-Time Match Bonus", desc: "Double your starting coins on any first deposit." },
                { title: "⚡ $3.00 No-Deposit Freeplay", desc: "Try Fire Kirin, Juwa, or Game Vault risk-free." },
              ].map((offer) => (
                <div
                  key={offer.title}
                  className="p-3.5 rounded-xl border border-primary/30 bg-[#0c1228] flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-extrabold text-sm text-color-004">{offer.title}</div>
                    <div className="text-xs text-muted-foreground">{offer.desc}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      resetFeedbackAndSwitch(offer.title.includes("Freeplay") ? "freeplay" : "deposit")
                    }
                    className="px-3 py-2 rounded-lg bg-primary text-color-002 text-xs font-black uppercase shrink-0 cursor-pointer"
                  >
                    Claim
                  </button>
                </div>
              ))}
            </div>
          )}

          {(activeModal === "login" || activeModal === "signup") && (
            <form
              onSubmit={(e) => handleAuthSubmit(e, activeModal)}
              className="space-y-3.5"
            >
              {user && (
                <div className="text-xs text-primary font-bold">
                  Currently signed in as: {user}
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-muted-foreground mb-1">
                  Username or Email
                </label>
                <input
                  type="text"
                  required
                  value={authUsername}
                  onChange={(e) => setAuthUsername(e.target.value)}
                  placeholder="Enter username or email"
                  className="w-full h-10 px-3 rounded-xl border border-border bg-[#050814] text-color-004 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-muted-foreground mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full h-10 px-3 rounded-xl border border-border bg-[#050814] text-color-004 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl text-color-002 font-black uppercase tracking-wide cursor-pointer"
                style={{ backgroundImage: "linear-gradient(135deg, var(--clr-12) 0%, var(--clr-13) 100%)" }}
              >
                {activeModal === "login" ? "Log In" : "Create Account & Get $3 Freeplay"}
              </button>
              <button
                type="button"
                onClick={() =>
                  resetFeedbackAndSwitch(activeModal === "login" ? "signup" : "login")
                }
                className="w-full text-xs text-center text-muted-foreground hover:text-primary cursor-pointer"
              >
                {activeModal === "login"
                  ? "Need an account? Sign up for $3 Freeplay"
                  : "Already have an account? Log in"}
              </button>
            </form>
          )}

          {activeModal === "play" && (
            <div className="space-y-4">
              {selectedGame && (
                <div className="flex items-center gap-3.5 p-3 rounded-xl border border-border bg-[#0c1228]">
                  <img
                    src={selectedGame.imgSrc}
                    alt={selectedGame.alt}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <div className="font-black text-base text-color-004">{selectedGame.title}</div>
                    <div className="text-xs text-muted-foreground">
                      Slots &amp; Fish • 24/7 Instant Deposit &amp; Cashout
                    </div>
                  </div>
                </div>
              )}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlatform(gameName);
                    resetFeedbackAndSwitch("deposit");
                  }}
                  className="py-2.5 px-3 rounded-xl text-color-002 text-xs font-black uppercase cursor-pointer"
                  style={{ backgroundImage: "linear-gradient(135deg, var(--clr-12) 0%, var(--clr-13) 100%)" }}
                >
                  Load Coins
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlatform(gameName);
                    resetFeedbackAndSwitch("freeplay");
                  }}
                  className="py-2.5 px-3 rounded-xl border border-primary/50 bg-color-014 text-primary text-xs font-black uppercase cursor-pointer"
                >
                  Claim $3 Freeplay
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  window.dispatchEvent(new Event("chari:open-chat"));
                }}
                className="w-full py-2.5 px-3 rounded-xl border border-color-020/50 bg-color-053 text-color-020 text-xs font-black uppercase cursor-pointer"
              >
                Request Instant Game Login via 24/7 Support
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
