"use client";

import { useEffect, useMemo, useState } from "react";
import "./ditto.css";
import Tile from "./components/tile";
import Tile2 from "./components/tile2";
import Tile3 from "./components/tile3";
import MediaCard, { type MediaCardData } from "./components/media-card";
import Tile4 from "./components/tile4";
import Tile5 from "./components/tile5";
import ActionModals, { type LedgerEntry, type ModalKind } from "./components/action-modals";
import CashoutProofs from "./components/cashout-proofs";
import WelcomePopups from "./components/welcome-popups";
const Tile_data = [
    { label: " LOBBY" },
    { label: " DEPOSIT" },
    { label: " CASHOUT" },
    { label: " LEDGER" }
];
const Tile2_data = [
    { text: "dav***77", text2: "+$320.00", text3: "Juwa", text4: "11m ago" },
    { text: "ale***43", text2: "+$95.00", text3: "Game Vault", text4: "14m ago" },
    { text: "ric***08", text2: "+$180.00", text3: "Ultra Panda", text4: "18m ago" },
    { text: "chr***84", text2: "+$60.00", text3: "Golden Dragon", text4: "21m ago" },
    { text: "kat***25", text2: "+$410.00", text3: "V-Power", text4: "24m ago" },
    { text: "ste***66", text2: "+$115.00", text3: "Kraken", text4: "27m ago" },
    { text: "mar***19", text2: "+$240.00", text3: "Fire Kirin", text4: "31m ago" },
    { text: "tia***92", text2: "+$154.00", text3: "Orion Star", text4: "35m ago" },
    { text: "jos***51", text2: "+$310.00", text3: "Milkyway", text4: "42m ago" }
];
const Tile3_data = [
    { imgSrc: "/assets/cloned/images/48a8d2a28f9c.jpg" },
    { imgSrc: "/assets/cloned/images/84e583302698.jpg" },
    { imgSrc: "/assets/cloned/images/57eec32d865f.jpg" }
];
const MediaCard_data = [
    { alt: "Fire Kirin", imgSrc: "/assets/cloned/images/c28cefebe4a2.png", text: "hot", title: "Fire Kirin" },
    { alt: "JUWA", imgSrc: "/assets/cloned/images/b04513886a51.png", text: "hot", title: "JUWA" },
    { alt: "Game Vault", imgSrc: "/assets/cloned/images/16c4699af62a.png", text: "hot", title: "Game Vault" },
    { alt: "Vblink", imgSrc: "/assets/cloned/images/d343bad7dd4c.png", text: "hot", title: "Vblink" },
    { alt: "Orion Star", imgSrc: "/assets/cloned/images/8d509013e9d7.png", text: "hot", title: "Orion Star" },
    { alt: "Milkyway", imgSrc: "/assets/cloned/images/4997cdcd712c.png", text: "hot", title: "Milkyway" },
    { alt: "Mafia 777", imgSrc: "/assets/cloned/images/f6b316e9c098.png", text: "new", title: "Mafia 777" },
    { alt: "Game Room", imgSrc: "/assets/cloned/images/436d448fde68.png", text: "hot", title: "Game Room" },
    { alt: "Cash Master", imgSrc: "/assets/cloned/images/43efa7d72f2c.png", text: "new", title: "Cash Master" },
    { alt: "Moolah", imgSrc: "/assets/cloned/images/e027e940150e.png", text: "new", title: "Moolah" },
    { alt: "𝗛igh 𝗦treak", imgSrc: "/assets/cloned/images/aed8629385d3.png", text: "new", title: "𝗛igh 𝗦treak" },
    { alt: "𝗖ash 𝗙renzy", imgSrc: "/assets/cloned/images/44bb47635f22.png", text: "new", title: "𝗖ash 𝗙renzy" },
    { alt: "Panda Master", imgSrc: "/assets/cloned/images/b349a524d76f.png", text: "new", title: "Panda Master" },
    { alt: "Cash Machine", imgSrc: "/assets/cloned/images/bca32ab4a039.png", text: "new", title: "Cash Machine" },
    { alt: "MEGA SPIN", imgSrc: "/assets/cloned/images/d07d84a1e00e.png", text: "new", title: "MEGA SPIN" },
    { alt: "Lucky Stars", imgSrc: "/assets/cloned/images/358cb58d639e.png", text: "new", title: "Lucky Stars" },
    { alt: "High Stakes", imgSrc: "/assets/cloned/images/674eab0120db.png", text: "new", title: "High Stakes" },
    { alt: "River Sweeps", imgSrc: "/assets/cloned/images/a02da7841133.png", text: "new", title: "River Sweeps" }
];
const HERO_SLIDES = [
    {
        badge: "HOLIDAY LIVE",
        title: "🎄 CHRISTMAS CASHOUT FEST",
        subtitle: "Santa deposit matches — open holiday offers and claim your festive bonus.",
        cta: " VIEW OFFERS",
        modal: "offers" as ModalKind,
    },
    {
        badge: "24/7 INSTANT PAYOUTS",
        title: "⚡ 5–15 MIN CASHOUT DESK",
        subtitle: "Redeem winnings directly via Cash App, Zelle, Venmo, PayPal, or Crypto anytime.",
        cta: " CASHOUT NOW",
        modal: "cashout" as ModalKind,
    },
    {
        badge: "NO DEPOSIT NEEDED",
        title: "🎁 CLAIM $3.00 FREEPLAY",
        subtitle: "Try Fire Kirin, Juwa, or Game Vault risk-free with instant signup bonus credits.",
        cta: " CLAIM BONUS",
        modal: "freeplay" as ModalKind,
    },
];
const INITIAL_TRANSACTIONS: LedgerEntry[] = [
    { id: "TX-1042", type: "Deposit", game: "Juwa", amount: "+$50.00", method: "Cash App", status: "Completed", time: "Today, 10:15 AM" },
    { id: "CO-1041", type: "Cashout", game: "Game Vault", amount: "$180.00", method: "Zelle", status: "Paid", time: "Today, 09:42 AM" },
    { id: "FP-1039", type: "Freeplay", game: "Fire Kirin", amount: "+$3.00", method: "Signup Freeplay", status: "Approved", time: "Yesterday" },
];
const Tile4_data = [
    {
        label: "DEPOSIT & COIN LOADING RULES",
        label2: "Minimum $5.00 deposit, payment receipt & 200% match bonus",
        details: "Minimum deposit is $5.00 via Cash App, Zelle, Venmo, PayPal, or Crypto. Upload or confirm your payment tag/receipt in the Deposit modal for instant coin loading and eligible match bonuses.",
    },
    {
        label: "DEPOSIT VS. MINIMUM CASHOUT RULES",
        label2: "Deposit $5 to $50 requires 3x multiplier to cash out. No max limits on real deposits!",
        details: "Deposits between $5 and $50 require a 3x playthrough multiplier before requesting a cashout. Real-money deposits carry no maximum cashout cap; standard payouts process in 5–15 minutes 24/7.",
    },
    {
        label: "SIGNUP FREEPLAY & BONUS CASHOUT RULES",
        label2: "$3.00 Freeplay, $30.00 max cashout & $10.00 deposit unlock / re-claim",
        details: "New players get $3.00 Freeplay with no deposit required. Freeplay winnings have a $30.00 max cashout limit and can be unlocked with a $10.00 verification deposit.",
    },
    {
        label: "ACCOUNT SAFETY & FAIR PLAY RULES",
        label2: "Single account policy, certified RNG & 24/7 player assistance",
        details: "One account per player/household ensures fast automated payouts and bonus eligibility. All games run on certified RNG platforms with 24/7 human support.",
    },
];
const Tile5_data = [
    { label2: "Lobby" },
    { label2: "Deposit" },
    { label2: "Cashout" },
    { label2: "Refer" },
    { label: "Install App (Android & iOS)", label2: "App" }
];
const Tile_cids: string[][] = [
    ["n102", "n103"],
    ["n104", "n105"],
    ["n106", "n107"],
    ["n108", "n109"]
];
const Tile2_cids: string[][] = [
    ["n136", "n137", "n138", "n139", "n140", "n141", "n142", "n143", "n144", "n145"],
    ["n146", "n147", "n148", "n149", "n150", "n151", "n152", "n153", "n154", "n155"],
    ["n156", "n157", "n158", "n159", "n160", "n161", "n162", "n163", "n164", "n165"],
    ["n166", "n167", "n168", "n169", "n170", "n171", "n172", "n173", "n174", "n175"],
    ["n176", "n177", "n178", "n179", "n180", "n181", "n182", "n183", "n184", "n185"],
    ["n186", "n187", "n188", "n189", "n190", "n191", "n192", "n193", "n194", "n195"]
];
const Tile3_cids: string[][] = [
    ["n218"],
    ["n219"],
    ["n220"]
];
const MediaCard_cids: string[][] = [
    ["n269", "n270", "n271", "n272", "n273", "n274", "n275", "n276", "n277", "n278", "n279", "n280", "n281", "n282", "n283", "n284", "n285", "n286", "n287"],
    ["n288", "n289", "n290", "n291", "n292", "n293", "n294", "n295", "n296", "n297", "n298", "n299", "n300", "n301", "n302", "n303", "n304", "n305", "n306"],
    ["n307", "n308", "n309", "n310", "n311", "n312", "n313", "n314", "n315", "n316", "n317", "n318", "n319", "n320", "n321", "n322", "n323", "n324", "n325"],
    ["n326", "n327", "n328", "n329", "n330", "n331", "n332", "n333", "n334", "n335", "n336", "n337", "n338", "n339", "n340", "n341", "n342", "n343", "n344"],
    ["n345", "n346", "n347", "n348", "n349", "n350", "n351", "n352", "n353", "n354", "n355", "n356", "n357", "n358", "n359", "n360", "n361", "n362", "n363"],
    ["n364", "n365", "n366", "n367", "n368", "n369", "n370", "n371", "n372", "n373", "n374", "n375", "n376", "n377", "n378", "n379", "n380", "n381", "n382"],
    ["n383", "n384", "n385", "n386", "n387", "n388", "n389", "n390", "n391", "n392", "n393", "n394", "n395", "n396", "n397", "n398", "n399", "n400", "n401"],
    ["n402", "n403", "n404", "n405", "n406", "n407", "n408", "n409", "n410", "n411", "n412", "n413", "n414", "n415", "n416", "n417", "n418", "n419", "n420"],
    ["n421", "n422", "n423", "n424", "n425", "n426", "n427", "n428", "n429", "n430", "n431", "n432", "n433", "n434", "n435", "n436", "n437", "n438", "n439"],
    ["n440", "n441", "n442", "n443", "n444", "n445", "n446", "n447", "n448", "n449", "n450", "n451", "n452", "n453", "n454", "n455", "n456", "n457", "n458"],
    ["n459", "n460", "n461", "n462", "n463", "n464", "n465", "n466", "n467", "n468", "n469", "n470", "n471", "n472", "n473", "n474", "n475", "n476", "n477"],
    ["n478", "n479", "n480", "n481", "n482", "n483", "n484", "n485", "n486", "n487", "n488", "n489", "n490", "n491", "n492", "n493", "n494", "n495", "n496"],
    ["n497", "n498", "n499", "n500", "n501", "n502", "n503", "n504", "n505", "n506", "n507", "n508", "n509", "n510", "n511", "n512", "n513", "n514", "n515"],
    ["n516", "n517", "n518", "n519", "n520", "n521", "n522", "n523", "n524", "n525", "n526", "n527", "n528", "n529", "n530", "n531", "n532", "n533", "n534"],
    ["n535", "n536", "n537", "n538", "n539", "n540", "n541", "n542", "n543", "n544", "n545", "n546", "n547", "n548", "n549", "n550", "n551", "n552", "n553"],
    ["n554", "n555", "n556", "n557", "n558", "n559", "n560", "n561", "n562", "n563", "n564", "n565", "n566", "n567", "n568", "n569", "n570", "n571", "n572"],
    ["n573", "n574", "n575", "n576", "n577", "n578", "n579", "n580", "n581", "n582", "n583", "n584", "n585", "n586", "n587", "n588", "n589", "n590", "n591"],
    ["n592", "n593", "n594", "n595", "n596", "n597", "n598", "n599", "n600", "n601", "n602", "n603", "n604", "n605", "n606", "n607", "n608", "n609", "n610"]
];
const Tile4_cids: string[][] = [
    ["n623", "n624", "n625", "n626", "n627", "n628", "n629", "n630", "n631", "n632"],
    ["n633", "n634", "n635", "n636", "n637", "n638", "n639", "n640", "n641", "n642"],
    ["n643", "n644", "n645", "n646", "n647", "n648", "n649", "n650", "n651", "n652"],
    ["n653", "n654", "n655", "n656", "n657", "n658", "n659", "n660", "n661", "n662"]
];
const Tile5_cids: string[][] = [
    ["n664", "n665", "n666"],
    ["n667", "n668", "n669"],
    ["n670", "n671", "n672"],
    ["n673", "n674", "n675"],
    ["n676", "n677", "n678"]
];
const Tile_styles = [
    { className: "border-primary text-primary bg-color-014", className2: "before:content-[''] before:text-primary" },
    { className: "border-clr-8 text-muted-foreground", className2: "before:content-[''] before:text-muted-foreground" },
    { className: "border-clr-8 text-muted-foreground", className2: "before:content-[''] before:text-muted-foreground" },
    { className: "border-clr-8 text-muted-foreground", className2: "before:content-[''] before:text-muted-foreground" }
];
const Tile2_styles = [
    {  },
    {  },
    {  },
    { className: "h-[3.375rem]", className2: "h-[2.15rem]", className3: "h-3.5", className4: "h-3.5" },
    {  },
    {  }
];
const MediaCard_styles = [
    {  },
    {  },
    {  },
    {  },
    {  },
    {  },
    {  },
    {  },
    {  },
    {  },
    { className: "h-[16.375rem] max-md:h-[218.3px] md:max-lg:h-[16.8625rem]", className2: "h-[108.5px] max-md:h-[6.3rem]", className3: "h-[37.3px] max-md:h-[34.5px]", className4: "h-5 max-md:h-[17.3px]" },
    { className: "h-[16.375rem] max-md:h-[218.3px] md:max-lg:h-[16.8625rem]", className2: "h-[108.5px] max-md:h-[6.3rem]", className3: "h-[37.3px] max-md:h-[34.5px]", className4: "h-5 max-md:h-[17.3px]" },
    {  },
    {  },
    {  },
    {  },
    {  },
    {  }
];
const Tile4_styles = [
    { className: "max-md:h-[6.4rem]", className2: "border-primary text-primary bg-color-014", className3: "before:content-[''] before:text-primary" },
    { className: "max-md:h-[7.275rem]", className2: "border-color-006 text-color-006 bg-color-026", className3: "before:content-[''] before:text-color-006" },
    { className: "max-md:h-[6.4rem]", className2: "border-color-020 text-color-020 bg-color-053", className3: "before:content-[''] before:text-color-020" },
    { className: "max-md:h-[6.4rem]", className2: "border-color-035 text-color-035 bg-clr-57", className3: "before:content-[''] before:text-color-035" }
];
const Tile5_styles = [
    { className: "text-primary [text-shadow:var(--clr-59)_0px_0px_10px]", className2: "before:content-[''] before:text-primary" },
    { className: "text-muted-foreground", className2: "text-primary before:content-[''] before:text-primary" },
    { className: "text-muted-foreground", className2: "text-color-020 before:content-[''] before:text-color-020" },
    { className: "text-color-033", className2: "before:content-[''] before:text-color-033" },
    { className: "text-color-052", className2: "before:content-[''] before:text-color-052" }
];

export default function Page() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [activeNavTab, setActiveNavTab] = useState<"lobby" | "deposit" | "cashout" | "ledger">("lobby");
  const [heroSlide, setHeroSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<"ALL" | "hot" | "new">("ALL");
  const [expandedRule, setExpandedRule] = useState<number | null>(null);
  const [selectedGame, setSelectedGame] = useState<MediaCardData | null>(null);
  const [transactions, setTransactions] = useState<LedgerEntry[]>(INITIAL_TRANSACTIONS);
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    const action = new URLSearchParams(window.location.search).get("action");
    if (action === "login" || action === "signup" || action === "freeplay" || action === "deposit" || action === "cashout" || action === "refer") {
      setActiveModal(action);
    }
  }, []);

  const filteredGames = useMemo(() => {
    return MediaCard_data.map((item, index) => ({ item, index })).filter(({ item }) => {
      if (showFavoritesOnly && !favorites.includes(item.title)) return false;
      if (categoryFilter !== "ALL" && item.text.toLowerCase() !== categoryFilter) return false;
      if (searchQuery.trim() && !item.title.toLowerCase().includes(searchQuery.trim().toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [searchQuery, favorites, showFavoritesOnly, categoryFilter]);

  const openModal = (kind: ModalKind) => {
    setSidebarOpen(false);
    if (kind === "deposit") setActiveNavTab("deposit");
    else if (kind === "cashout") setActiveNavTab("cashout");
    else if (kind === "ledger") setActiveNavTab("ledger");
    setActiveModal(kind);
  };

  const goToLobby = () => {
    setSidebarOpen(false);
    setActiveModal(null);
    setActiveNavTab("lobby");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleFavorite = (title: string) => {
    setFavorites((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const openSupportChat = () => {
    setSidebarOpen(false);
    window.dispatchEvent(new Event("chari:open-chat"));
  };

  const currentSlide = HERO_SLIDES[heroSlide] ?? HERO_SLIDES[0];

  return (
    <>
      <img className="inset-0 w-full h-full block fixed z-0 min-w-0 overflow-clip object-cover pointer-events-none" data-cid="n1" height="800" id="particles-canvas" src="/assets/cloned/images/3e47a2fd96de.png" width="1280" alt="" />
      <div className="h-full block fixed top-0 inset-x-0 z-0 min-w-0 pointer-events-none" data-cid="n2" />
      <div className="block" data-cid="n3" />
      <div className="block" data-cid="n4" />
      <div className="h-full min-h-screen flex relative z-1 max-lg:pb-[4.8rem]" data-cid="n5">
        <div className="h-full block fixed top-0 inset-x-0 z-1 opacity-65 min-w-0 overflow-hidden pointer-events-none" data-cid="n6" aria-hidden="true">
          <span className="w-1.5 h-3 block absolute -top-2.5 left-[2.4rem] opacity-[0.602549] text-color-003 text-[0.5625rem] leading-[0.6875rem] [animation-name:christmas-snow-fall] [animation-duration:6s] [animation-timing-function:linear] [animation-iteration-count:infinite] pointer-events-none max-md:left-[11.3px] md:max-lg:left-[1.4375rem]" data-cid="n7">
            ❄
          </span>
          <span className="w-2 h-3.5 block absolute -top-2.5 left-64 opacity-[0.281448] text-color-003 text-[0.6875rem] leading-3.5 [animation-name:christmas-snow-fall] [animation-duration:7.8s] [animation-timing-function:linear] [animation-delay:0.7s] [animation-iteration-count:infinite] pointer-events-none max-md:left-[4.6875rem] md:max-lg:left-[9.6rem]" data-cid="n8">
            ❄
          </span>
          <span className="w-2.5 h-[1.0625rem] block absolute -top-2.5 left-[29.6rem] opacity-[0.551348] text-color-003 text-sm leading-4 [animation-name:christmas-snow-fall] [animation-duration:9.6s] [animation-timing-function:linear] [animation-delay:1.4s] [animation-iteration-count:infinite] pointer-events-none max-md:left-[8.675rem] md:max-lg:left-[17.7625rem]" data-cid="n9">
            ❄
          </span>
          <span className="w-[0.6875rem] h-5 block absolute -top-2.5 left-[43.2rem] opacity-[0.141589] text-color-003 [animation-name:christmas-snow-fall] [animation-duration:11.4s] [animation-timing-function:linear] [animation-delay:2.1s] [animation-iteration-count:infinite] pointer-events-none max-md:left-[202.5px] md:max-lg:left-[414.7px]" data-cid="n10">
            ❄
          </span>
          <span className="w-1.5 h-3 block absolute -top-2.5 left-[56.8rem] opacity-[0.27139] text-color-003 text-[0.5625rem] leading-[0.6875rem] [animation-name:christmas-snow-fall] [animation-duration:13.2s] [animation-timing-function:linear] [animation-delay:2.8s] [animation-iteration-count:infinite] pointer-events-none max-md:left-[266.3px] md:max-lg:left-[545.3px]" data-cid="n11">
            ❄
          </span>
          <span className="w-2 h-3.5 block absolute -top-2.5 left-[70.4rem] opacity-[0.210392] text-color-003 text-[0.6875rem] leading-3.5 [animation-name:christmas-snow-fall] [animation-duration:6s] [animation-timing-function:linear] [animation-delay:3.5s] [animation-iteration-count:infinite] pointer-events-none max-md:left-82.5 md:max-lg:left-[42.2375rem]" data-cid="n12">
            ❄
          </span>
          <span className="w-2.5 h-[1.0625rem] block absolute -top-2.5 left-16 opacity-[0.703771] text-color-003 text-sm leading-4 [animation-name:christmas-snow-fall] [animation-duration:7.8s] [animation-timing-function:linear] [animation-delay:4.2s] [animation-iteration-count:infinite] pointer-events-none max-md:left-[1.175rem] md:max-lg:left-[2.4rem]" data-cid="n13">
            ❄
          </span>
          <span className="w-[0.6875rem] h-5 block absolute -top-2.5 left-[17.6rem] opacity-[0.894485] text-color-003 [animation-name:christmas-snow-fall] [animation-duration:9.6s] [animation-timing-function:linear] [animation-delay:4.9s] [animation-iteration-count:infinite] pointer-events-none max-md:left-[82.5px] md:max-lg:left-[10.5625rem]" data-cid="n14">
            ❄
          </span>
          <span className="w-1.5 h-3 block absolute -top-2.5 left-[31.2rem] opacity-[0.840133] text-color-003 text-[0.5625rem] leading-[0.6875rem] [animation-name:christmas-snow-fall] [animation-duration:11.4s] [animation-timing-function:linear] [animation-iteration-count:infinite] pointer-events-none max-md:left-[146.3px] md:max-lg:left-[299.5px]" data-cid="n15">
            ❄
          </span>
          <span className="w-2 h-3.5 block absolute -top-2.5 left-[44.8rem] opacity-[0.121658] text-color-003 text-[0.6875rem] leading-3.5 [animation-name:christmas-snow-fall] [animation-duration:13.2s] [animation-timing-function:linear] [animation-delay:0.7s] [animation-iteration-count:infinite] pointer-events-none max-md:left-52.5 md:max-lg:left-[26.875rem]" data-cid="n16">
            ❄
          </span>
          <span className="w-2.5 h-[1.0625rem] block absolute -top-2.5 left-[58.4rem] opacity-[0.822157] text-color-003 text-sm leading-4 [animation-name:christmas-snow-fall] [animation-duration:6s] [animation-timing-function:linear] [animation-delay:1.4s] [animation-iteration-count:infinite] pointer-events-none max-md:left-[17.1125rem] md:max-lg:left-[35.0375rem]" data-cid="n17">
            ❄
          </span>
          <span className="w-[0.6875rem] h-5 block absolute -top-2.5 left-288 opacity-[0.450377] text-color-003 [animation-name:christmas-snow-fall] [animation-duration:7.8s] [animation-timing-function:linear] [animation-delay:2.1s] [animation-iteration-count:infinite] pointer-events-none max-md:left-[337.5px] md:max-lg:left-[43.2rem]" data-cid="n18">
            ❄
          </span>
          <span className="w-1.5 h-3 block absolute -top-2.5 left-[5.6rem] opacity-[0.688603] text-color-003 text-[0.5625rem] leading-[0.6875rem] [animation-name:christmas-snow-fall] [animation-duration:9.6s] [animation-timing-function:linear] [animation-delay:2.8s] [animation-iteration-count:infinite] pointer-events-none max-md:left-[26.3px] md:max-lg:left-[3.3625rem]" data-cid="n19">
            ❄
          </span>
          <span className="w-2 h-3.5 block absolute -top-2.5 left-[19.2rem] opacity-[0.257172] text-color-003 text-[0.6875rem] leading-3.5 [animation-name:christmas-snow-fall] [animation-duration:11.4s] [animation-timing-function:linear] [animation-delay:3.5s] [animation-iteration-count:infinite] pointer-events-none max-md:left-22.5 md:max-lg:left-[184.3px]" data-cid="n20">
            ❄
          </span>
          <span className="w-2.5 h-[1.0625rem] block absolute -top-2.5 left-[32.8rem] opacity-[0.371212] text-color-003 text-sm leading-4 [animation-name:christmas-snow-fall] [animation-duration:13.2s] [animation-timing-function:linear] [animation-delay:4.2s] [animation-iteration-count:infinite] pointer-events-none max-md:left-[9.6125rem] md:max-lg:left-[314.9px]" data-cid="n21">
            ❄
          </span>
          <span className="w-[0.6875rem] h-5 block absolute -top-2.5 left-[46.4rem] opacity-43 text-color-003 [animation-name:christmas-snow-fall] [animation-duration:6s] [animation-timing-function:linear] [animation-delay:4.9s] [animation-iteration-count:infinite] pointer-events-none max-md:left-[217.5px] md:max-lg:left-[27.8375rem]" data-cid="n22">
            ❄
          </span>
          <span className="w-1.5 h-3 block absolute -top-2.5 left-240 opacity-[0.196983] text-color-003 text-[0.5625rem] leading-[0.6875rem] [animation-name:christmas-snow-fall] [animation-duration:7.8s] [animation-timing-function:linear] [animation-iteration-count:infinite] pointer-events-none max-md:left-[281.3px] md:max-lg:left-144" data-cid="n23">
            ❄
          </span>
          <span className="w-2 h-3.5 block absolute -top-2.5 left-[73.6rem] opacity-[0.48272] text-color-003 text-[0.6875rem] leading-3.5 [animation-name:christmas-snow-fall] [animation-duration:9.6s] [animation-timing-function:linear] [animation-delay:0.7s] [animation-iteration-count:infinite] pointer-events-none max-md:left-[21.5625rem] md:max-lg:left-[706.5px]" data-cid="n24">
            ❄
          </span>
        </div>
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-[1500] bg-black/75 backdrop-blur-xs lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}
        <aside
          className={`w-70 h-full border-r border-solid border-r-color-025 flex fixed top-0 left-0 z-100 min-w-0 pt-[1.15rem] pb-8 px-4 flex-col gap-[0.95rem] overflow-x-hidden overflow-y-auto bg-[#060916]/95 [backdrop-filter:blur(20px)] shadow-[var(--clr-5)_4px_0px_25px_0px] transition-transform duration-300 ease-out max-lg:z-[2000] ${
            sidebarOpen ? "translate-x-0" : "max-lg:-translate-x-full lg:translate-x-0"
          }`}
          data-cid="n25"
        >
          <div className="h-[3.2875rem] border-b border-solid border-b-color-054 flex mb-1 pb-[0.85rem] justify-between items-center" data-cid="n26">
            <div onClick={goToLobby} className="h-9.5 flex items-center gap-[0.65rem] cursor-pointer" data-cid="n27" data-component="button" role="button">
              <div className="w-9.5 h-9.5 border-2 border-solid border-primary block rounded-[50%] shrink-0 overflow-hidden bg-color-002 shadow-[var(--clr-6)_0px_0px_14px_0px]" data-cid="n28">
                <img className="w-full h-8.5 inline overflow-clip object-contain" data-cid="n29" data-component="image" alt="Chari Jackpot" src="/assets/cloned/images/03420b094205.png" />
              </div>
              <div className="h-[30.5px] flex flex-col" data-cid="n30">
                <span className="block text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-[1.0625rem] font-black leading-[1.1875rem] tracking-[0.5px]" data-cid="n31">
                  {"CHARI "}
                  <span className="inline text-primary" data-cid="n32">
                    JACKPOT
                  </span>
                </span>
                <span className="block text-muted-foreground text-[0.625rem] font-bold leading-3 tracking-[1.19px]" data-cid="n33">
                  VIP CASINO SERVICE
                </span>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="hidden min-w-0 text-muted-foreground hover:text-color-004 [font-family:Arial] text-[1.625rem] leading-[1.625rem] text-center cursor-pointer max-lg:block" data-cid="n34" aria-label="Close sidebar" type="button">
              ×
            </button>
          </div>
          <button
            type="button"
            onClick={() => openModal("freeplay")}
            className="w-full text-left h-17.5 border border-solid border-color-048 flex py-3 px-[0.85rem] rounded-[14px] justify-between items-center shadow-[var(--color-014)_0px_0px_15px_0px] cursor-pointer"
            style={{ backgroundImage: "linear-gradient(135deg, var(--color-054) 0%, var(--clr-7) 100%)" }}
            data-cid="n35"
          >
            <div className="h-11 flex items-center gap-[0.65rem]" data-cid="n36">
              <div className="w-8 h-8 flex rounded-[10px] justify-center items-center shrink-0 text-primary bg-color-025" data-cid="n37">
                <i className="block [font-family:'Font_Awesome_6_Free'] font-black leading-4 before:content-[''] before:text-primary before:text-base before:font-black before:leading-4" data-cid="n38" />
              </div>
              <div className="h-11 block" data-cid="n39">
                <div className="block text-primary text-sm font-black leading-4" data-cid="n40">
                  CLAIM $3.00 FREEPLAY
                </div>
                <div className="block text-muted-foreground text-[0.6875rem] leading-3.5" data-cid="n41">
                  Instant signup bonus • No deposit
                </div>
              </div>
            </div>
            <i className="block text-primary [font-family:'Font_Awesome_6_Free'] text-xs font-black leading-3 before:content-[''] before:text-primary before:text-xs before:font-black before:leading-3" data-cid="n42" />
          </button>
          <div className="h-[14.05rem] flex flex-col gap-[0.4rem]" data-cid="n43">
            <button onClick={() => openModal("deposit")} className={`h-[2.6625rem] border border-solid flex py-[0.65rem] px-[0.85rem] rounded-xl justify-between items-center [font-family:Arial] text-sm font-bold leading-[0.9375rem] text-left cursor-pointer ${activeNavTab === "deposit" ? "border-primary text-primary bg-color-014" : "border-clr-8 text-color-004"}`} data-cid="n44" data-component="button" type="button">
              <div className="h-[0.9375rem] flex items-center gap-[0.65rem]" data-cid="n45">
                <i className="block text-primary [font-family:'Font_Awesome_6_Free'] font-black leading-[0.875rem] before:content-[''] before:text-primary before:text-sm before:font-black before:leading-[0.875rem] before:text-left" data-cid="n46" />
                <span className="block" data-cid="n47">
                  Deposit Coins
                </span>
              </div>
              <span className="border border-solid border-color-006 block py-[0.15rem] px-[0.45rem] rounded-[999px] text-color-006 text-[0.625rem] font-extrabold leading-[0.6875rem] bg-color-026" data-cid="n48">
                ⚡ INSTANT
              </span>
            </button>
            <button onClick={() => openModal("cashout")} className={`h-[2.5375rem] border border-solid flex py-[0.65rem] px-[0.85rem] rounded-xl justify-between items-center [font-family:Arial] text-sm font-bold leading-[0.9375rem] text-left cursor-pointer ${activeNavTab === "cashout" ? "border-primary text-primary bg-color-014" : "border-clr-8 text-color-004"}`} data-cid="n49" data-component="button" type="button">
              <div className="h-[0.9375rem] flex items-center gap-[0.65rem]" data-cid="n50">
                <i className="block text-color-020 [font-family:'Font_Awesome_6_Free'] font-black leading-[0.875rem] before:content-[''] before:text-color-020 before:text-sm before:font-black before:leading-[0.875rem] before:text-left" data-cid="n51" />
                <span className="block" data-cid="n52">
                  Cashout / Withdraw
                </span>
              </div>
              <span className="border border-solid border-color-020 block py-[0.15rem] px-[0.45rem] rounded-[999px] text-color-020 text-[0.625rem] font-extrabold leading-[0.6875rem] bg-color-053" data-cid="n53">
                5-15 MIN
              </span>
            </button>
            <button onClick={goToLobby} className={`border border-solid flex py-[0.65rem] px-[0.85rem] rounded-xl justify-between items-center [font-family:Arial] text-sm font-bold leading-[0.9375rem] text-left cursor-pointer ${activeNavTab === "lobby" ? "border-primary text-primary bg-color-014" : "border-clr-8 text-color-004"}`} data-cid="n54" data-component="button" type="button">
              <div className="flex items-center gap-[0.65rem]" data-cid="n55">
                <i className="block [font-family:'Font_Awesome_6_Free'] font-black leading-[0.875rem] before:content-[''] before:text-primary before:text-sm before:font-black before:leading-[0.875rem] before:text-left" data-cid="n56" />
                <span className="block" data-cid="n57">
                  Games Lobby
                </span>
              </div>
            </button>
            <button onClick={() => openModal("ledger")} className={`h-[2.3625rem] border border-solid flex py-[0.65rem] px-[0.85rem] rounded-xl justify-between items-center [font-family:Arial] text-sm font-bold leading-[0.9375rem] text-left cursor-pointer ${activeNavTab === "ledger" ? "border-primary text-primary bg-color-014" : "border-clr-8 text-color-004"}`} data-cid="n58" data-component="button" type="button">
              <div className="h-[0.9375rem] flex items-center gap-[0.65rem]" data-cid="n59">
                <i className="block [font-family:'Font_Awesome_6_Free'] font-black leading-[0.875rem] before:content-[''] before:text-foreground before:text-sm before:font-black before:leading-[0.875rem] before:text-left" data-cid="n60" />
                <span className="block" data-cid="n61">
                  Transaction History
                </span>
              </div>
            </button>
            <button onClick={() => openModal("refer")} className="border border-solid border-clr-8 flex py-[0.65rem] px-[0.85rem] rounded-xl justify-between items-center [font-family:Arial] text-sm font-bold leading-[0.9375rem] text-left text-color-004 cursor-pointer" data-cid="n62" data-component="button" type="button">
              <div className="flex items-center gap-[0.65rem]" data-cid="n63">
                <i className="block text-color-033 [font-family:'Font_Awesome_6_Free'] font-black leading-[0.875rem] before:content-[''] before:text-color-033 before:text-sm before:font-black before:leading-[0.875rem] before:text-left" data-cid="n64" />
                <span className="block" data-cid="n65">
                  {"Refer & Earn"}
                </span>
              </div>
              <span className="border border-solid border-color-033 block py-[0.15rem] px-[0.45rem] rounded-[999px] text-color-033 text-[0.625rem] font-extrabold leading-[0.6875rem] bg-clr-9" data-cid="n66">
                VIP
              </span>
            </button>
          </div>
          <div className="h-[7.6375rem] border-t border-solid border-t-border flex mt-auto pt-[0.85rem] flex-col gap-[0.65rem]" data-cid="n67">
            <div className="h-[6.725rem] border border-solid border-border block p-3 rounded-[14px] bg-clr-10" data-cid="n68">
              <div className="h-7.5 flex items-center gap-[0.65rem]" data-cid="n69">
                <div className="w-7 h-7 flex rounded-lg justify-center items-center text-color-052 text-[0.9375rem] leading-[1.1875rem] bg-clr-11" data-cid="n70">
                  <i className="block [font-family:'Font_Awesome_6_Brands'] leading-[0.9375rem] before:content-[''] before:text-color-052 before:text-[0.9375rem] before:leading-[0.9375rem]" data-cid="n71" />
                </div>
                <div className="h-7.5 block" data-cid="n72">
                  <div className="block text-color-004 text-[0.8125rem] font-extrabold leading-4" data-cid="n73">
                    Chari Jackpot App
                  </div>
                  <div className="block text-muted-foreground text-[0.6875rem] leading-3.5 whitespace-nowrap" data-cid="n74">
                    Install APK on your device
                  </div>
                </div>
              </div>
              <div className="block mt-[0.45rem] max-lg:h-[2.775rem]" data-cid="n75">
                <button onClick={() => openModal("install")} className="w-full h-[2.775rem] flex py-[0.45rem] px-[0.6rem] rounded-xl justify-center items-center gap-[0.4rem] text-color-002 [font-family:Outfit,_'Russo_One',_sans-serif] text-xs font-extrabold leading-[0.9375rem] tracking-[0.47px] text-center uppercase shadow-[var(--clr-6)_0px_0px_20px_0px] cursor-pointer" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-12) 0%, var(--clr-13) 100%)" }} data-cid="n76" data-component="button" title={"Install App on Android & iOS"} type="button">
                  <i className="block [font-family:'Font_Awesome_6_Free'] font-black leading-[0.75rem] before:content-[''] before:text-color-002 before:text-xs before:font-black before:leading-[0.75rem] before:tracking-[0.47px] before:text-center" data-cid="n77" />
                  {"Install App (Android & iOS)"}
                </button>
              </div>
            </div>
          </div>
        </aside>
        <div className="w-full min-h-screen flex relative isolate min-w-0 ml-70 flex-col flex-1 max-lg:ml-0" data-cid="n78">
          <div className="h-full block absolute top-0 inset-x-0 z-0 min-w-0 overflow-hidden pointer-events-none" data-cid="n79" aria-hidden="true">
            <img className="inset-0 w-full h-full block absolute overflow-clip object-cover object-[50%_22%] transform-[matrix(1.03,0,0,1.03,0,0)] pointer-events-none" data-cid="n80" data-component="image" alt="" src="/assets/cloned/images/12d0752a20c2.jpg" />
            <div className="h-full block absolute top-0 inset-x-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(var(--clr-14) 0%, var(--clr-15) 42%, var(--clr-16) 68%, var(--background) 88%)" }} data-cid="n81" />
            <div className="h-full block absolute top-0 inset-x-0 opacity-85 [mix-blend-mode:screen] [background-size:auto,_auto] [background-position:0%_0%,_0%_0%] [background-repeat:repeat,_repeat] [background-clip:border-box,_border-box] [background-origin:padding-box,_padding-box] [background-attachment:scroll,_scroll] [-webkit-background-clip:border-box,_border-box] pointer-events-none" style={{ backgroundImage: "radial-gradient(90% 55% at 50% 0px, var(--clr-17) 0%, var(--clr-8) 58%), radial-gradient(50% 40% at 100% 30%, var(--clr-18) 0%, var(--clr-8) 55%)" }} data-cid="n82" />
          </div>
          <header className="w-full h-[3.225rem] border-b border-solid border-b-color-054 block sticky top-0 z-1000 py-[0.6rem] px-4 bg-clr-19 [backdrop-filter:blur(20px)] max-lg:h-[3.6375rem]" data-cid="n83">
            <div className="h-full flex px-2 justify-between items-center gap-2" data-cid="n84">
              <div className="h-full flex items-center gap-[0.65rem]" data-cid="n85">
                <button onClick={() => setSidebarOpen((prev) => !prev)} className="w-9 h-9 border border-solid border-color-047 hidden min-w-0 rounded-[10px] justify-center items-center shrink-0 text-primary [font-family:Arial] leading-4.5 text-center bg-border cursor-pointer max-lg:flex" data-cid="n86" aria-label="Toggle navigation menu" aria-expanded={sidebarOpen} title={"Toggle Menu & Accounts"} type="button">
                  <i className="inline-block [font-family:'Font_Awesome_6_Free'] font-black leading-4 max-lg:block before:content-[''] before:text-primary before:text-base before:font-black before:leading-4 before:text-center" data-cid="n87" />
                </button>
                <div onClick={goToLobby} className="hidden min-w-0 items-center shrink-0 gap-[0.6rem] cursor-pointer max-lg:flex" data-cid="n88">
                  <div className="w-9.5 h-9.5 border-2 border-solid border-primary block rounded-[50%] shrink-0 overflow-hidden bg-color-002 shadow-[var(--clr-6)_0px_0px_15px_0px]" data-cid="n89">
                    <img className="w-full h-full inline overflow-clip object-contain max-lg:h-8.5" data-cid="n90" alt="Chari Jackpot" src="/assets/cloned/images/03420b094205.png" />
                  </div>
                  <div className="flex flex-col" data-cid="n91">
                    <span className="block min-w-0 text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-xl font-black leading-5.5 tracking-[0.6px] whitespace-nowrap text-nowrap max-md:text-[0.9375rem] max-md:leading-[1.0625rem] max-md:tracking-[0.46px]" data-cid="n92">
                      {"CHARI "}
                      <span className="inline-block [background-clip:text] [-webkit-background-clip:text] [-webkit-text-fill-color:var(--clr-8)]" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-20) 0%, var(--primary) 50%, var(--clr-21) 100%)" }} data-cid="n93">
                    JACKPOT
                      </span>
                    </span>
                    <div className="flex min-w-0 items-center gap-[0.35rem] text-muted-foreground text-[0.6875rem] leading-3.5 max-md:hidden" data-cid="n94">
                      <span className="w-2 h-2 block min-w-0 rounded-[50%] bg-color-006 shadow-[var(--clr-22)_0px_0px_0px_0px] [animation-name:pulseLive] [animation-duration:1.5s] [animation-iteration-count:infinite] md:max-lg:shadow-[var(--color-026)_0px_0px_0px_6.21884px]" data-cid="n95" />
                      <span className="block min-w-0" data-cid="n96">
                        CASINO
                      </span>
                    </div>
                  </div>
                </div>
                <div className="h-[1.9rem] border border-solid border-color-025 flex py-[6.7px] px-[0.85rem] rounded-full items-center gap-2 text-color-004 text-[0.8125rem] font-extrabold leading-[0.9375rem] tracking-[0.62px] bg-surface max-lg:hidden" data-cid="n97">
                  <span className="w-[0.4375rem] h-[0.4375rem] block rounded-[50%] bg-color-006 shadow-[var(--color-006)_0px_0px_8px_0px]" data-cid="n98" />
                  <i className="block text-primary [font-family:'Font_Awesome_6_Free'] text-sm font-black leading-[0.875rem] before:content-[''] before:text-primary before:text-sm before:font-black before:leading-[0.875rem] before:tracking-[0.62px] max-lg:before:tracking-[inherit]" data-cid="n99" />
                  <span className="block" data-cid="n100">
                    SWEEPSTAKES LOBBY
                  </span>
                </div>
              </div>
              <nav className="flex items-center gap-2 max-lg:hidden" data-cid="n101" data-component="nav">
                {Tile_data.map((d, i) => {
                  const tabKeys = ["lobby", "deposit", "cashout", "ledger"] as const;
                  const tabKey = tabKeys[i];
                  return (
                    <Tile
                      key={i}
                      d={d}
                      cids={Tile_cids[i]}
                      styles={Tile_styles[i]}
                      active={activeNavTab === tabKey}
                      onClick={() => {
                        if (tabKey === "lobby") goToLobby();
                        else openModal(tabKey);
                      }}
                    />
                  );
                })}
              </nav>
              <div className="flex items-center shrink-0 gap-[0.45rem]" data-cid="n110">
                <a className="border border-solid border-color-031 flex py-[6.7px] px-[0.65rem] rounded-[10px] items-center gap-[0.35rem] text-clr-23 text-xs font-extrabold leading-3.5 cursor-pointer max-lg:hidden" style={{ backgroundImage: "linear-gradient(135deg, var(--color-024) 0%, var(--clr-24) 100%)" }} data-cid="n111" data-component="link" href="/download-app" title="Download Android App APK">
                  <i className="block text-color-052 [font-family:'Font_Awesome_6_Brands'] text-sm font-normal leading-[0.875rem] before:content-[''] before:text-color-052 before:text-sm before:leading-[0.875rem]" data-cid="n112" />
                  <span className="block" data-cid="n113">
                    APP
                  </span>
                </a>
                <div className="flex items-center gap-[0.4rem]" data-cid="n114">
                  <button onClick={() => openModal("login")} className="h-[1.9rem] border border-solid border-surface-2 flex py-[6.7px] px-3 rounded-[10px] justify-center items-center gap-2 [font-family:Outfit,_'Russo_One',_sans-serif] text-xs font-extrabold leading-[0.9375rem] text-center bg-surface cursor-pointer" data-cid="n115" data-component="button" type="button">
                    {user ? user : "LOG IN"}
                  </button>
                  <button onClick={() => openModal("signup")} className="h-[1.775rem] flex py-[6.7px] px-[0.85rem] rounded-[10px] justify-center items-center gap-[0.6rem] text-color-002 [font-family:Outfit,_'Russo_One',_sans-serif] text-xs font-black leading-[0.9375rem] tracking-[0.47px] text-center uppercase whitespace-nowrap text-nowrap shadow-[var(--clr-6)_0px_0px_20px_0px] cursor-pointer" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-12) 0%, var(--clr-13) 100%)" }} data-cid="n116" data-component="button" type="button">
                    SIGN UP
                  </button>
                </div>
              </div>
            </div>
          </header>
          <div className="flex relative z-1 min-w-0 flex-col flex-1" data-cid="n117">
            <div className="h-full block relative" data-cid="n118">
              <main className="h-full block w-full max-w-360 mx-auto pt-4 pb-10 px-5 flex-1 max-lg:pt-[0.35rem] max-lg:pb-8 max-lg:px-[0.6rem]" data-cid="n119">
                <div className="block" data-cid="n120">
                  <div className="flex mt-1 mb-[0.85rem] flex-col gap-[0.65rem] max-lg:mt-[0.1rem] max-lg:mb-[0.4rem] max-lg:gap-[0.4rem]" data-cid="n121">
                    <div className="flex px-2 flex-wrap justify-between items-center gap-2" data-cid="n122">
                      <div className="h-4.5 flex items-center gap-[0.55rem]" data-cid="n123">
                        <span className="w-2.5 h-2.5 flex relative" data-cid="n124">
                          <span className="w-2.5 h-2.5 block absolute top-0 left-0 opacity-0 min-w-0 rounded-[50%] bg-color-006 [animation-name:ping] [animation-duration:1.5s] [animation-timing-function:cubic-bezier(0,_0,_0.2,_1)] [animation-iteration-count:infinite]" data-cid="n125" />
                          <span className="w-2.5 h-2.5 block relative rounded-[50%] bg-color-006" data-cid="n126" />
                        </span>
                        <span className="h-4.5 block text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-sm font-black leading-4.5 tracking-[0.56px]" data-cid="n127">
                          {"LIVE APPROVED "}
                          <span className="inline-block [background-clip:text] [-webkit-background-clip:text] [-webkit-text-fill-color:var(--clr-8)]" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-20) 0%, var(--primary) 50%, var(--clr-21) 100%)" }} data-cid="n128">
                            CASHOUT STREAM
                          </span>
                        </span>
                      </div>
                      <span className="h-3.5 flex items-center gap-[0.35rem] text-muted-foreground text-[0.6875rem] leading-3.5" data-cid="n129">
                        <i className="block text-color-006 [font-family:'Font_Awesome_6_Free'] font-black leading-[0.6875rem] before:content-[''] before:text-color-006 before:text-[0.6875rem] before:font-black before:leading-[0.6875rem]" data-cid="n130" />
                        {" Verified 24/7 Redemptions"}
                      </span>
                    </div>
                    <div className="h-[4.8rem] border border-solid border-color-024 block relative py-[0.65rem] rounded-2xl overflow-hidden bg-clr-25 shadow-[var(--clr-26)_0px_0px_20px_0px_inset]" data-cid="n131">
                      <div className="w-10 h-full block absolute top-0 z-3 pointer-events-none" style={{ backgroundImage: "linear-gradient(90deg, var(--color-016) 0%, var(--clr-8) 100%)" }} data-cid="n132" />
                      <div className="w-10 h-full block absolute top-0 right-0 z-3 pointer-events-none" style={{ backgroundImage: "linear-gradient(270deg, var(--color-016) 0%, var(--clr-8) 100%)" }} data-cid="n133" />
                      <div className="w-max h-[3.375rem] flex gap-[0.85rem] pr-[0.85rem] will-change-transform [animation-name:marqueeLoop] [animation-duration:28s] [animation-timing-function:linear] [animation-iteration-count:infinite] hover:[animation-play-state:paused]" data-cid="n134">
                        {[...Tile2_data, ...Tile2_data].map((d, idx) => {
                          const i = idx % Tile2_data.length;
                          return (
                            <Tile2
                              key={`${idx}-${d.text}`}
                              d={d}
                              cids={Tile2_cids[i % Tile2_cids.length]}
                              styles={Tile2_styles[i % Tile2_styles.length]}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="h-59.5 border border-solid border-color-028 block relative mt-2 mb-[0.65rem] rounded-2xl overflow-hidden shadow-[var(--clr-30)_0px_0px_0px_1px,var(--clr-31)_0px_16px_48px_0px,var(--clr-32)_0px_0px_40px_0px] max-md:h-[152.5px] max-lg:mt-[0.3rem] max-lg:mb-[0.45rem] max-lg:rounded-xl md:max-lg:h-43.5" data-cid="n196">
                    <div className="w-full h-full grid relative max-h-59 items-stretch grid-cols-[1.778fr_1fr] grid-rows-[236px] overflow-hidden aspect-[7/2] transform-[none] max-lg:max-h-43 max-md:grid-rows-[150.5px] max-lg:aspect-[2.35/1] max-lg:grid-cols-[1.632fr_1fr] md:max-lg:opacity-[0.777899] md:max-lg:grid-rows-[172px] md:max-lg:transform-[matrix(1,0,0,1,0.274622,0)]" data-cid="n197">
                      <div className="border-l border-solid border-l-border flex z-1 py-[0.35rem] pr-2 pl-[0.2rem] justify-center items-center col-start-2 row-start-1 overflow-hidden max-lg:py-1 max-lg:pr-[0.35rem] max-lg:pl-[0.15rem]" style={{ backgroundImage: "linear-gradient(var(--clr-33) 0%, var(--clr-34) 100%)" }} data-cid="n198">
                        <img className="w-[20.8125rem] h-[11.6875rem] block max-w-full max-h-full overflow-clip object-contain [filter:drop-shadow(var(--clr-27)_0px_6px_18px)] max-md:w-[7.8125rem] max-md:h-[4.4375rem] md:max-lg:w-41 md:max-lg:h-41" data-cid="n199" data-component="image" alt="" src="/assets/cloned/images/12d0752a20c2.jpg" />
                      </div>
                      <div className="block relative z-1 self-stretch col-start-1 row-start-1 pointer-events-none" data-cid="n200" />
                      <div className="h-59 flex relative z-2 max-w-full py-5 px-[1.35rem] flex-col justify-center self-stretch col-start-1 row-start-1 max-md:h-[150.5px] max-lg:py-2 max-lg:px-[0.55rem] md:max-lg:h-43" data-cid="n201">
                        <div className="block mb-2 max-lg:mb-[0.2rem]" data-cid="n202">
                          <span className="border border-solid border-primary inline py-[0.2rem] px-[0.55rem] rounded-lg text-primary text-[0.6875rem] font-extrabold leading-3.5 tracking-[0.54px] uppercase bg-color-014 shadow-[var(--color-025)_0px_0px_15px_0px]" data-cid="n203">
                            <i className="inline-block mr-[0.3rem] [font-family:'Font_Awesome_6_Free'] font-black leading-[0.6875rem] before:content-[''] before:text-primary before:text-[0.6875rem] before:font-black before:leading-[0.6875rem] before:tracking-[0.54px]" data-cid="n204" />
                            {currentSlide.badge}
                          </span>
                        </div>
                        <h1 className="block mb-[0.35rem] text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-[2rem] font-black leading-[2.3125rem] tracking-[0.64px] max-lg:mb-[0.2rem] max-lg:text-[1.0625rem] max-lg:leading-[1.1875rem] max-lg:tracking-[0.34px]" data-cid="n205" data-component="heading">
                          {currentSlide.title}
                        </h1>
                        <p className="block max-w-162.5 mb-[0.85rem] text-muted-foreground text-sm leading-[1.25rem] max-lg:h-[0.9rem] max-lg:mb-[0.45rem] max-lg:overflow-hidden max-lg:text-xs max-lg:leading-[0.875rem] max-lg:line-clamp-1" data-cid="n206">
                          {currentSlide.subtitle}
                        </p>
                        <div className="flex flex-wrap gap-2" data-cid="n207">
                          <button onClick={() => openModal(currentSlide.modal)} className="flex py-[0.6rem] px-[1.15rem] rounded-xl justify-center items-center gap-[0.6rem] text-color-002 [font-family:Outfit,_'Russo_One',_sans-serif] text-[0.8125rem] font-extrabold leading-4 tracking-[0.51px] text-center uppercase shadow-[var(--clr-6)_0px_0px_20px_0px] cursor-pointer max-lg:py-1.5 max-lg:px-[0.85rem] max-lg:text-xs max-lg:leading-[0.9375rem] max-lg:tracking-[0.46px]" data-cid="n208" data-component="button" type="button">
                            <i className="block [font-family:'Font_Awesome_6_Free'] font-black leading-[0.8125rem] max-lg:leading-[0.75rem] before:content-[''] before:text-color-002 before:text-[0.8125rem] before:font-black before:leading-[0.8125rem] before:tracking-[0.51px] before:text-center max-lg:before:text-xs max-lg:before:leading-[0.75rem] max-lg:before:tracking-[0.46px]" data-cid="n209" />
                            {currentSlide.cta}
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="w-8.5 h-1.5 flex absolute right-3 bottom-2 z-10 gap-1" data-cid="n210">
                      {[0, 1, 2].map((idx) => (
                        <button
                          key={idx}
                          onClick={() => setHeroSlide(idx)}
                          className={`h-1.5 block rounded-[999px] text-color-002 [font-family:Arial] text-[0.8125rem] leading-[0.9375rem] text-center cursor-pointer transition-all ${
                            heroSlide === idx ? "w-3.5 bg-primary" : "w-1.5 bg-clr-35"
                          }`}
                          data-cid={idx === 0 ? "n211" : idx === 1 ? "n212" : "n213"}
                          data-component="button"
                          aria-label={`Slide ${idx + 1}`}
                          type="button"
                        />
                      ))}
                    </div>
                  </div>
                  <button onClick={() => openModal("offers")} className="w-full h-[4.175rem] border border-solid border-color-028 flex relative mb-[0.55rem] py-[0.65rem] px-[0.85rem] rounded-[14px] items-center gap-3 overflow-hidden text-color-002 [font-family:Arial] text-[0.8125rem] leading-[0.9375rem] text-left shadow-[var(--clr-36)_0px_10px_28px_0px] cursor-pointer max-md:h-[7.675rem] max-lg:py-[0.55rem] max-lg:px-[0.65rem] max-lg:flex-wrap max-lg:gap-[0.45rem] md:max-lg:h-[3.725rem]" style={{ backgroundImage: "linear-gradient(115deg, var(--clr-37) 0%, var(--clr-38) 55%, var(--clr-39) 100%)" }} data-cid="n215" data-component="button" type="button">
                    <span className="w-full h-full block absolute top-0 left-0 opacity-35 min-w-0 [background-size:auto,_auto] [background-position:0%_0%,_0%_0%] [background-repeat:repeat,_repeat] [background-clip:border-box,_border-box] [background-origin:padding-box,_padding-box] [background-attachment:scroll,_scroll] [-webkit-background-clip:border-box,_border-box] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 12% 50%, var(--clr-40) 0%, var(--clr-8) 45%), radial-gradient(circle at 88% 50%, var(--clr-41) 0%, var(--clr-8) 42%)" }} data-cid="n216" aria-hidden="true" />
                    <span className="flex relative z-1 shrink-0 gap-[0.35rem]" data-cid="n217" aria-hidden="true">
                      {Tile3_data.map((d, i) => <Tile3 key={i} d={d} cids={Tile3_cids[i]} />)}
                    </span>
                    <span className="flex relative z-1 min-w-0 flex-col flex-1 gap-[0.2rem]" data-cid="n221">
                      <span className="block text-clr-43 text-[0.625rem] font-black leading-[0.6875rem] tracking-[0.69px]" data-cid="n222">
                        🎄 HOLIDAY LIVE
                      </span>
                      <span className="block text-color-004 text-sm font-extrabold leading-[1.125rem] max-md:text-[0.8125rem] max-md:leading-[1rem]" data-cid="n223">
                        Pick your Santa match — up to 150% deposit bonus
                      </span>
                    </span>
                    <span className="block relative z-1 py-[6.7px] px-[0.8rem] rounded-[999px] shrink-0 text-clr-44 text-[0.6875rem] font-black leading-3 tracking-[0.44px]" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-45), var(--clr-46))" }} data-cid="n224">
                      VIEW OFFERS
                    </span>
                  </button>
                  <button onClick={() => openModal("refer")} className="w-full border-2 border-outset border-color-002 hidden text-color-002 [font-family:Arial] text-[0.8125rem] leading-[0.9375rem] text-center bg-clr-47 cursor-default max-lg:h-14.5 max-lg:border max-lg:border-solid max-lg:border-clr-48 max-lg:flex max-lg:mt-[0.15rem] max-lg:mb-[0.55rem] max-lg:py-3 max-lg:px-[0.8rem] max-lg:rounded-[14px] max-lg:items-center max-lg:gap-[0.65rem] max-lg:text-color-004 max-lg:text-left max-lg:shadow-[var(--clr-49)_0px_8px_24px_0px] max-lg:cursor-pointer max-lg:bg-[initial]" data-cid="n225" type="button">
                    <div className="w-9 h-9 border border-solid border-color-007 flex rounded-[10px] justify-center items-center shrink-0 text-color-020 text-base leading-4.5 bg-color-053 max-lg:w-7.5 max-lg:h-7.5 max-lg:text-sm max-lg:leading-[inherit]" data-cid="n226">
                      <i className="block min-w-0 [font-family:'Font_Awesome_6_Free'] font-black leading-4 max-lg:leading-[0.875rem] before:content-[''] before:text-color-020 before:text-base before:font-black before:leading-4 before:text-center max-lg:before:text-sm max-lg:before:leading-[0.875rem] max-lg:before:text-left" data-cid="n227" />
                    </div>
                    <div className="flex flex-col flex-1 gap-[0.2rem] max-lg:h-8 max-lg:min-w-0" data-cid="n228">
                      <span className="block min-w-0 py-0.5 px-[0.4rem] rounded-md text-color-020 text-[0.625rem] font-black leading-[0.6875rem] tracking-[0.6px] bg-clr-50" data-cid="n229">
                        {"REFER & EARN"}
                      </span>
                      <span className="block min-w-0 overflow-hidden text-foreground text-[0.8125rem] whitespace-nowrap text-nowrap max-lg:h-3.5 max-lg:text-xs max-lg:leading-3.5" data-cid="n230">
                        {"Invite friends and earn "}
                        <strong className="inline text-color-004 font-bold" data-cid="n231">
                          referral cash
                        </strong>
                      </span>
                    </div>
                    <span className="inline max-lg:block max-lg:py-[0.35rem] max-lg:px-[0.7rem] max-lg:rounded-[999px] max-lg:shrink-0 max-lg:text-clr-51 max-lg:text-[0.6875rem] max-lg:font-black max-lg:leading-3 max-lg:tracking-[0.44px] max-lg:bg-color-020" data-cid="n232">
                      OPEN
                    </span>
                  </button>
                  <div className="h-15.5 grid mt-1 mb-4 gap-3 grid-cols-3 grid-rows-[62px] max-lg:h-[3.6rem] max-lg:flex max-lg:mt-[0.15rem] max-lg:mb-2 max-lg:pb-1 max-lg:gap-2 max-lg:grid-cols-[repeat(auto-fit,_minmax(280px,_1fr))] max-lg:overflow-auto max-lg:grid-rows-[initial]" data-cid="n233">
                    <div onClick={() => openModal("freeplay")} className="h-15.5 border border-solid border-border flex relative py-3 px-4 rounded-[14px] items-center gap-3 overflow-hidden bg-color-051 cursor-pointer max-lg:h-[3.35rem] max-lg:py-[0.55rem] max-lg:px-3 max-lg:rounded-xl max-lg:shrink-0 max-lg:basis-[240px] max-lg:gap-[0.55rem]" data-cid="n234" data-component="button" role="button">
                      <div className="w-9 h-9 border border-solid border-color-043 flex rounded-[10px] justify-center items-center shrink-0 text-color-006 bg-color-026 max-lg:w-7.5 max-lg:h-7.5 max-lg:text-sm max-lg:leading-4" data-cid="n235">
                        <i className="block [font-family:'Font_Awesome_6_Free'] font-black leading-4 max-lg:leading-[0.875rem] before:content-[''] before:text-color-006 before:text-base before:font-black before:leading-4 max-lg:before:text-sm max-lg:before:leading-[0.875rem]" data-cid="n236" />
                      </div>
                      <div className="h-[2.1875rem] flex min-w-0 flex-col flex-1 gap-[0.2rem] max-lg:h-8.5" data-cid="n237">
                        <span className="block py-0.5 px-[0.4rem] rounded-md text-color-006 text-[0.625rem] font-black leading-3 tracking-[0.6px] bg-clr-52" data-cid="n238">
                          TASK BONUS
                        </span>
                        <span className="h-4 block overflow-hidden text-[0.8125rem] leading-4 whitespace-nowrap text-nowrap max-lg:h-[0.9375rem] max-lg:text-xs max-lg:leading-[0.9375rem]" data-cid="n239">
                          {"Claim "}
                          <strong className="inline text-color-004 font-bold" data-cid="n240">
                            $3.00 Freeplay
                          </strong>
                          {" (No Deposit)"}
                        </span>
                      </div>
                      <i className="block text-muted-foreground [font-family:'Font_Awesome_6_Free'] text-xs font-black leading-3 before:content-[''] before:text-muted-foreground before:text-xs before:font-black before:leading-3" data-cid="n241" />
                    </div>
                    <div onClick={() => openModal("deposit")} className="h-15.5 border border-solid border-border flex relative py-3 px-4 rounded-[14px] items-center gap-3 overflow-hidden bg-color-051 cursor-pointer max-lg:h-[3.35rem] max-lg:py-[0.55rem] max-lg:px-3 max-lg:rounded-xl max-lg:shrink-0 max-lg:basis-[240px] max-lg:gap-[0.55rem]" data-cid="n242" data-component="button" role="button">
                      <div className="w-9 h-9 border border-solid border-color-047 flex rounded-[10px] justify-center items-center shrink-0 text-primary bg-color-014 max-lg:w-7.5 max-lg:h-7.5 max-lg:text-sm max-lg:leading-4" data-cid="n243">
                        <i className="block [font-family:'Font_Awesome_6_Free'] font-black leading-4 max-lg:leading-[0.875rem] before:content-[''] before:text-primary before:text-base before:font-black before:leading-4 max-lg:before:text-sm max-lg:before:leading-[0.875rem]" data-cid="n244" />
                      </div>
                      <div className="h-[2.1875rem] flex min-w-0 flex-col flex-1 gap-[0.2rem] max-lg:h-8.5" data-cid="n245">
                        <span className="block py-0.5 px-[0.4rem] rounded-md text-primary text-[0.625rem] font-black leading-3 tracking-[0.6px] bg-color-054" data-cid="n246">
                          MATCH BONUS
                        </span>
                        <span className="h-4 block overflow-hidden text-[0.8125rem] leading-4 whitespace-nowrap text-nowrap max-lg:h-[0.9375rem] max-lg:text-xs max-lg:leading-[0.9375rem]" data-cid="n247">
                          <strong className="inline text-color-004 font-bold" data-cid="n248">
                            100% Instant Match
                          </strong>
                          {" on Deposits"}
                        </span>
                      </div>
                      <i className="block text-muted-foreground [font-family:'Font_Awesome_6_Free'] text-xs font-black leading-3 before:content-[''] before:text-muted-foreground before:text-xs before:font-black before:leading-3" data-cid="n249" />
                    </div>
                    <div onClick={() => openModal("refer")} className="h-15.5 border border-solid border-border flex relative py-3 px-4 rounded-[14px] items-center gap-3 overflow-hidden bg-color-051 cursor-pointer max-lg:hidden" data-cid="n250" data-component="button" role="button">
                      <div className="w-9 h-9 border border-solid border-color-007 flex rounded-[10px] justify-center items-center shrink-0 text-color-020 bg-color-053" data-cid="n251">
                        <i className="block [font-family:'Font_Awesome_6_Free'] font-black leading-4 before:content-[''] before:text-color-020 before:text-base before:font-black before:leading-4 max-lg:before:text-sm max-lg:before:leading-[0.875rem]" data-cid="n252" />
                      </div>
                      <div className="h-[2.1875rem] flex min-w-0 flex-col flex-1 gap-[0.2rem]" data-cid="n253">
                        <span className="block py-0.5 px-[0.4rem] rounded-md text-color-020 text-[0.625rem] font-black leading-3 tracking-[0.6px] bg-clr-50" data-cid="n254">
                          VIP REWARDS
                        </span>
                        <span className="h-4 block overflow-hidden text-[0.8125rem] leading-4 whitespace-nowrap text-nowrap" data-cid="n255">
                          {"Earn "}
                          <strong className="inline text-color-004 font-bold" data-cid="n256">
                            Friend Referral
                          </strong>
                          {" Cash"}
                        </span>
                      </div>
                      <i className="block text-muted-foreground [font-family:'Font_Awesome_6_Free'] text-xs font-black leading-3 before:content-[''] before:text-muted-foreground before:text-xs before:font-black before:leading-3" data-cid="n257" />
                    </div>
                  </div>
                  <div className="flex my-3 flex-col gap-5 max-lg:my-1 max-lg:gap-2" data-cid="n258">
                    <div className="flex flex-col gap-4" data-cid="n259">
                      <div className="flex flex-wrap items-center gap-[0.65rem]" data-cid="n260">
                        <div className="w-full block relative min-w-55 flex-1" data-cid="n261">
                          <i className="w-3.5 h-[0.85rem] block absolute top-[19.7px] left-3.5 text-muted-foreground [font-family:'Font_Awesome_6_Free'] text-sm font-black leading-[0.875rem] transform-[matrix(1,0,0,1,0,-6.79688)] before:content-[''] before:text-muted-foreground before:text-sm before:font-black before:leading-[0.875rem]" data-cid="n262" />
                          <input
                            className="w-full h-[2.4375rem] border border-solid border-border inline-block py-[0.7rem] pr-4 pl-[2.4rem] rounded-[14px] overflow-clip text-color-004 [font-family:Arial] text-sm leading-[0.9375rem] bg-clr-53 cursor-text"
                            data-cid="n263"
                            data-component="input"
                            placeholder="Search games by title..."
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowFavoritesOnly((prev) => !prev)}
                          className={`w-[8.825rem] h-[2.4rem] border border-solid flex py-[0.7rem] px-[0.95rem] rounded-[14px] items-center gap-[0.4rem] [font-family:Arial] text-[0.8125rem] font-extrabold leading-3.5 text-center whitespace-nowrap text-nowrap cursor-pointer ${
                            showFavoritesOnly
                              ? "border-primary text-primary bg-color-014"
                              : "border-surface-2 text-muted-foreground bg-surface"
                          }`}
                          data-cid="n264"
                          data-component="button"
                        >
                          <i className="block [font-family:'Font_Awesome_6_Free'] font-black leading-[0.8125rem] before:content-[''] before:text-muted-foreground before:text-[0.8125rem] before:font-black before:leading-[0.8125rem] before:text-center" data-cid="n265" />
                          {`FAVORITES (${favorites.length})`}
                        </button>
                      </div>
                      <div className="flex pb-[0.35rem] gap-[0.45rem] overflow-auto" data-cid="n266">
                        {(["ALL", "hot", "new"] as const).map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setCategoryFilter(cat)}
                            className={`border border-solid block py-[0.6rem] px-5 rounded-xl shrink-0 [font-family:Outfit,_'Russo_One',_sans-serif] text-[0.8125rem] font-extrabold leading-4 text-center uppercase whitespace-nowrap text-nowrap cursor-pointer max-md:py-2 max-md:px-[0.9rem] max-md:rounded-[10px] max-md:text-xs max-md:leading-[0.9375rem] ${
                              categoryFilter === cat
                                ? "border-primary text-color-005 shadow-[var(--color-047)_0px_4px_18px_0px]"
                                : "border-border text-muted-foreground bg-surface"
                            }`}
                            style={
                              categoryFilter === cat
                                ? { backgroundImage: "linear-gradient(135deg, var(--clr-20) 0%, var(--primary) 50%, var(--clr-21) 100%)" }
                                : undefined
                            }
                            data-cid="n267"
                            data-component="button"
                          >
                            {cat === "ALL" ? "ALL" : cat === "hot" ? "🔥 HOT" : "✨ NEW"}
                          </button>
                        ))}
                      </div>
                    </div>
                    {filteredGames.length > 0 ? (
                      <div className="grid gap-5 grid-cols-4 max-md:gap-3 max-md:grid-cols-2 md:max-lg:grid-cols-3" data-cid="n268">
                        {filteredGames.map(({ item, index }) => (
                          <MediaCard
                            key={item.title}
                            d={item}
                            cids={MediaCard_cids[index]}
                            styles={MediaCard_styles[index]}
                            isFavorite={favorites.includes(item.title)}
                            onToggleFavorite={() => toggleFavorite(item.title)}
                            onPlay={() => {
                              setSelectedGame(item);
                              openModal("play");
                            }}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="p-8 rounded-2xl border border-border bg-surface text-center space-y-3">
                        <p className="text-sm text-muted-foreground">No games matched your current filter.</p>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery("");
                            setShowFavoritesOnly(false);
                            setCategoryFilter("ALL");
                          }}
                          className="px-4 py-2 rounded-xl bg-primary text-color-002 text-xs font-black uppercase cursor-pointer"
                        >
                          Reset Filters
                        </button>
                      </div>
                    )}
                  </div>
                  <CashoutProofs />
                  <section className="flex mt-10 mb-8 flex-col gap-[0.85rem]" data-cid="n611">
                    <div className="flex px-2 flex-wrap justify-between items-center gap-2" data-cid="n612">
                      <div className="flex items-center gap-[0.65rem]" data-cid="n613">
                        <div className="w-9 h-9 shrink-0 border border-solid border-color-046 flex rounded-[10px] justify-center items-center text-primary bg-color-014" data-cid="n614">
                          <i className="block [font-family:'Font_Awesome_6_Free'] font-black leading-4 before:content-[''] before:text-primary before:text-base before:font-black before:leading-4" data-cid="n615" />
                        </div>
                        <div className="block" data-cid="n616">
                          <h3 className="block text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-lg font-black leading-[1.4375rem] tracking-[0.74px]" data-cid="n617" data-component="heading">
                            {"PLATFORM RULES & "}
                            <span className="inline-block [background-clip:text] [-webkit-background-clip:text] [-webkit-text-fill-color:var(--clr-8)]" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-20) 0%, var(--primary) 50%, var(--clr-21) 100%)" }} data-cid="n618">
                              MINIMUM CASHOUT MULTIPLIERS
                            </span>
                          </h3>
                          <p className="block text-muted-foreground text-xs leading-[0.9375rem]" data-cid="n619">
                            Click any section below to review deposit terms, minimum withdrawal multipliers, and bonus guidelines
                          </p>
                        </div>
                      </div>
                      <span className="h-6 border border-solid border-color-025 block py-1 px-[0.65rem] rounded-[20px] text-primary text-[0.6875rem] font-bold leading-3.5 bg-color-014" data-cid="n620">
                        <i className="inline-block mr-1 [font-family:'Font_Awesome_6_Free'] font-black leading-[0.6875rem] before:content-[''] before:text-primary before:text-[0.6875rem] before:font-black before:leading-[0.6875rem]" data-cid="n621" />
                        {" Tap to Expand"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-[0.65rem]" data-cid="n622">
                      {Tile4_data.map((d, i) => (
                        <Tile4
                          key={i}
                          d={d}
                          cids={Tile4_cids[i]}
                          styles={Tile4_styles[i]}
                          expanded={expandedRule === i}
                          onToggle={() => setExpandedRule((prev) => (prev === i ? null : i))}
                        />
                      ))}
                    </div>
                  </section>
                </div>
              </main>
            </div>
          </div>
        </div>
        <nav className="border-t border-solid border-t-color-054 hidden fixed bottom-0 inset-x-0 z-9999 min-w-0 py-[0.45rem] px-[0.4rem] justify-around items-center bg-color-023 shadow-[var(--clr-58)_0px_-10px_30px_0px] max-lg:h-[50.3px] max-lg:flex" data-cid="n663">
          {Tile5_data.map((d, i) => {
            const bottomActions = [
              goToLobby,
              () => openModal("deposit"),
              () => openModal("cashout"),
              () => openModal("refer"),
              () => openModal("install"),
            ];
            const bottomTabKeys = ["lobby", "deposit", "cashout", null, null] as const;
            return (
              <Tile5
                key={i}
                d={d}
                cids={Tile5_cids[i]}
                styles={Tile5_styles[i]}
                active={bottomTabKeys[i] !== null && activeNavTab === bottomTabKeys[i]}
                onClick={bottomActions[i]}
              />
            );
          })}
          <button onClick={openSupportChat} className="flex py-[0.15rem] px-[0.1rem] rounded-lg flex-col items-center flex-1 gap-[0.15rem] text-color-020 [font-family:Arial] text-[0.625rem] font-bold leading-[0.6875rem] text-center cursor-pointer max-lg:h-[2.1875rem] max-lg:min-w-0" data-cid="n679" type="button">
            <div className="block relative min-w-0" data-cid="n680">
              <i className="inline-block [font-family:'Font_Awesome_6_Free'] text-[1.0625rem] font-black leading-[1.0625rem] before:content-[''] before:text-color-020 before:text-[1.0625rem] before:font-black before:leading-[1.0625rem] before:text-center" data-cid="n681" />
            </div>
            <span className="block min-w-0 max-w-full overflow-hidden whitespace-nowrap text-nowrap" data-cid="n682">
              Support
            </span>
          </button>
        </nav>
      </div>
      <WelcomePopups onClaimBonus={() => openModal("deposit")} />
      <ActionModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        onSwitchModal={(kind) => setActiveModal(kind)}
        selectedGame={selectedGame}
        games={MediaCard_data}
        transactions={transactions}
        onAddTransaction={(entry) => setTransactions((prev) => [entry, ...prev])}
        user={user}
        onAuthSuccess={(username) => setUser(username)}
      />
    </>
  );
}
