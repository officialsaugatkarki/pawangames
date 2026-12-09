"use client";

import { useMemo, useState } from "react";
import "./ditto.css";
import NavLink from "./components/nav-link";
import Tile from "./components/tile";
import MediaCard from "./components/media-card";
import SubpageMobileMenu from "../components/subpage-mobile-menu";
const NavLink_data = [
    { href: "/games", label: "Games" },
    { href: "/blog", label: "Blog" },
    { href: "/how-to-play", label: "How to Play" },
    { href: "/download-app", label: "Download App" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" }
];
const Tile_data = [
    { style: { backgroundImage: "linear-gradient(135deg, var(--primary), var(--clr-62))" }, label: "All" },
    { label: "Sweepstakes Games" },
    { label: "Freeplay & Bonuses" },
    { label: "App Guides" },
    { label: "Cashout & Payment" },
    { label: "Gaming Strategies" }
];
const MediaCard_data = [
    { alt: "Best Sweepstakes Casinos with Fast Cash App & Zelle Cashouts (2026 Guide)", imgSrc: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", text: "Cashout & Payment", text2: "October 1, 2026 • 5 min read", title: "Best Sweepstakes Casinos with Fast Cash App & Zelle Cashouts (2026 Guide)", description: "A comprehensive 2026 player guide exploring the fastest payout methods for online sweepstakes casinos. Compare Cash App, Zelle, Venmo, and Crypto cashout speeds, redemption rules, and learn how to claim your $3 freeplay registration bonus on Chari Jackpot." },
    { alt: "How to Choose a Sweepstakes Game That Suits Your Playing Style", imgSrc: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", text: "Sweepstakes Games", text2: "August 31, 2026 • 5 min read", title: "How to Choose a Sweepstakes Game That Suits Your Playing Style", description: "Learn how to choose a sweepstakes game that matches your playing style — from game type and pace to features, budget, and responsible play tips." },
    { alt: "Top 7 Sweepstakes Games with Instant Cashouts in 2026 (GameVault, Juwa, Vegas Sweeps)", imgSrc: "/assets/cloned/images/3879fbbbc3c1.png", text: "Sweepstakes Games", text2: "August 24, 2026 • 6 min read", title: "Top 7 Sweepstakes Games with Instant Cashouts in 2026 (GameVault, Juwa, Vegas Sweeps)", description: "Discover the highest paying sweepstakes casino games in 2026. Learn how GameVault, Juwa, and Vegas Sweeps deliver instant cashouts on Chari Jackpot." },
    { alt: "How to Claim Freeplay Bonuses & Cash Out Instantly on Chari Jackpot", imgSrc: "/assets/cloned/images/053139d5a578.jpg", text: "Freeplay & Bonuses", text2: "August 22, 2026 • 4 min read", title: "How to Claim Freeplay Bonuses & Cash Out Instantly on Chari Jackpot", description: "A step-by-step beginner guide to claiming $3 freeplay bonuses, loading funds, and cashing out instant winnings on Chari Jackpot." },
    { alt: "Chari Jackpot APK Download & iOS App Installation Guide", imgSrc: "/assets/cloned/images/c5b68f9439ce.png", text: "App Guides", text2: "August 18, 2026 • 5 min read", title: "Chari Jackpot APK Download & iOS App Installation Guide", description: "Learn how to download the official Chari Jackpot Android APK and setup the iOS Progressive Web App (PWA) for 1-click mobile access." },
    { alt: "Sweepstakes Casinos vs Traditional Online Gambling: Why Players Are Switching", imgSrc: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", text: "Gaming Strategies", text2: "August 12, 2026 • 5 min read", title: "Sweepstakes Casinos vs Traditional Online Gambling: Why Players Are Switching", description: "Understand the legal, financial, and accessibility advantages of online sweepstakes gaming over traditional offshore casinos." }
];
const NavLink_cids: string[][] = [
    ["n14", "n15", "n16"],
    ["n17", "n18", "n19"],
    ["n20", "n21", "n22"],
    ["n23", "n24", "n25"],
    ["n26", "n27", "n28"],
    ["n29", "n30", "n31"]
];
const Tile_cids: string[][] = [
    ["n56"],
    ["n57"],
    ["n58"],
    ["n59"],
    ["n60"],
    ["n61"]
];
const MediaCard_cids: string[][] = [
    ["n75", "n76", "n77", "n78", "n79", "n80", "n81", "n82", "n83", "n84"],
    ["n85", "n86", "n87", "n88", "n89", "n90", "n91", "n92", "n93", "n94"],
    ["n95", "n96", "n97", "n98", "n99", "n100", "n101", "n102", "n103", "n104"],
    ["n105", "n106", "n107", "n108", "n109", "n110", "n111", "n112", "n113", "n114"],
    ["n115", "n116", "n117", "n118", "n119", "n120", "n121", "n122", "n123", "n124"],
    ["n125", "n126", "n127", "n128", "n129", "n130", "n131", "n132", "n133", "n134"]
];
const NavLink_styles = [
    { className: "border-clr-8 text-color-003", className2: "text-color-007 before:content-[''] before:text-color-007" },
    { className: "border-color-013 text-primary bg-color-024", className2: "before:content-[''] before:text-primary" },
    { className: "border-clr-8 text-color-003", className2: "text-color-007 before:content-[''] before:text-color-007" },
    { className: "border-clr-8 text-color-003", className2: "text-color-007 before:content-[''] before:text-color-007" },
    { className: "border-clr-8 text-color-003", className2: "text-color-007 before:content-[''] before:text-color-007" },
    { className: "border-clr-8 text-color-003", className2: "text-color-007 before:content-[''] before:text-color-007" }
];
const Tile_styles = [
    { className: "border-primary text-color-002" },
    { className: "border-border text-color-036 bg-surface" },
    { className: "border-border text-color-036 bg-surface" },
    { className: "border-border text-color-036 bg-surface" },
    { className: "border-border text-color-036 bg-surface" },
    { className: "border-border text-color-036 bg-surface" }
];
const MediaCard_styles = [
    { className: "h-[30.725rem]", className2: "w-[8.0625rem]", className3: "h-[19.975rem]" },
    { className: "h-[30.725rem] max-md:h-[26.9rem]", className2: "w-[8.5625rem]", className3: "h-[19.975rem] max-md:h-[16.15rem]" },
    { className: "h-[30.725rem] max-lg:h-[26.9rem]", className2: "w-[8.5625rem]", className3: "h-[19.975rem] max-lg:h-[16.15rem]" },
    { className: "h-[26.9rem] max-md:h-[25.625rem]", className2: "w-32.5", className3: "h-[16.15rem] max-md:h-[14.875rem]" },
    { className: "h-[26.9rem] max-md:h-[25.3625rem] md:max-lg:h-[25.625rem]", className2: "w-[5.1875rem]", className3: "h-[16.15rem] max-md:h-[14.6125rem] md:max-lg:h-[14.875rem]" },
    { className: "h-[26.9rem] md:max-lg:h-[25.625rem]", className2: "w-[7.6875rem]", className3: "h-[16.15rem] md:max-lg:h-[14.875rem]" }
];

export default function Page() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredArticles = useMemo(() => {
    return MediaCard_data.map((item, index) => ({ item, index })).filter(({ item }) => {
      if (selectedCategory !== "All" && item.text !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        if (
          !item.title.toLowerCase().includes(q) &&
          !item.description.toLowerCase().includes(q) &&
          !item.text.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <>
      <main className="h-full min-h-screen block bg-color-005" data-cid="n1">
        <header className="h-[3.6375rem] border-b border-solid border-b-accent block sticky top-0 z-1000 py-[0.6rem] px-4 bg-color-023 [backdrop-filter:blur(20px)]" data-cid="n2">
          <div className="h-9.5 flex max-w-310 mx-auto justify-between items-center gap-3" data-cid="n3">
            <a className="h-9.5 flex items-center shrink-0 gap-[0.6rem] text-color-010 cursor-pointer" data-cid="n4" data-component="link" href="/">
              <div className="w-9.5 h-9.5 border-2 border-solid border-primary block rounded-[50%] shrink-0 overflow-hidden bg-color-002 shadow-[var(--clr-6)_0px_0px_15px_0px]" data-cid="n5">
                <img className="w-full h-8.5 inline overflow-clip object-contain" data-cid="n6" data-component="image" alt="Chari Jackpot" src="/assets/cloned/images/03420b094205.png" />
              </div>
              <div className="flex flex-col" data-cid="n7">
                <span className="block text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-[1.1875rem] font-black leading-[1.3125rem] tracking-[0.58px] whitespace-nowrap text-nowrap max-md:text-[0.9375rem] max-md:leading-[1.0625rem] max-md:tracking-[0.46px]" data-cid="n8">
                  {"CHARI "}
                  <span className="inline-block [background-clip:text] [-webkit-background-clip:text] [-webkit-text-fill-color:var(--clr-8)]" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-20) 0%, var(--primary) 50%, var(--clr-21) 100%)" }} data-cid="n9">
                    JACKPOT
                  </span>
                </span>
                <div className="flex items-center gap-[0.35rem] text-muted-foreground text-[0.625rem] leading-[0.8125rem]" data-cid="n10">
                  <span className="w-2 h-2 block rounded-[50%] bg-color-006 shadow-[var(--color-026)_0px_0px_0px_5.91995px] [animation-name:pulseLive] [animation-duration:1.5s] [animation-iteration-count:infinite] max-md:shadow-[var(--clr-60)_0px_0px_0px_7.62456px] md:max-lg:shadow-[var(--clr-8)_0px_0px_0px_0.0257523px] 2xl:shadow-[var(--clr-8)_0px_0px_0px_0.00960032px]" data-cid="n11" />
                  <span className="block" data-cid="n12">
                    CASINO HUB
                  </span>
                </div>
              </div>
            </a>
            <nav className="flex items-center gap-[0.4rem] max-lg:hidden" data-cid="n13" data-component="nav">
              {NavLink_data.map((d, i) => <NavLink key={i} d={d} cids={NavLink_cids[i]} styles={NavLink_styles[i]} />)}
            </nav>
            <div className="w-[262.3px] h-[2.025rem] flex items-center shrink-0 gap-[0.6rem] max-lg:hidden" data-cid="n32">
              <a className="h-[2.025rem] border border-solid border-surface-2 flex py-[0.45rem] px-[0.85rem] rounded-xl justify-center items-center gap-[0.4rem] [font-family:Outfit,_'Russo_One',_sans-serif] text-[0.8125rem] font-bold leading-4 bg-surface cursor-pointer" data-cid="n33" data-component="link" href="/?action=login">
                <i className="block [font-family:'Font_Awesome_6_Free'] font-black leading-[0.8125rem] before:content-[''] before:text-foreground before:text-[0.8125rem] before:font-black before:leading-[0.8125rem]" data-cid="n34" />
                <span className="block" data-cid="n35">
                  Login
                </span>
              </a>
              <a className="w-[10.6375rem] h-[1.9rem] flex py-[0.45rem] px-[0.95rem] rounded-xl justify-center items-center gap-[0.4rem] text-color-002 [font-family:Outfit,_'Russo_One',_sans-serif] text-[0.8125rem] font-extrabold leading-4 tracking-[0.52px] uppercase whitespace-nowrap text-nowrap shadow-[var(--clr-6)_0px_0px_20px_0px] cursor-pointer" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-12) 0%, var(--clr-13) 100%)" }} data-cid="n36" data-component="link" href="/?action=signup">
                <i className="block [font-family:'Font_Awesome_6_Free'] font-black leading-[0.8125rem] before:content-[''] before:text-color-002 before:text-[0.8125rem] before:font-black before:leading-[0.8125rem] before:tracking-[0.52px]" data-cid="n37" />
                <span className="block" data-cid="n38">
                  Get $3 Freeplay
                </span>
              </a>
            </div>
            <div className="hidden min-w-0 items-center gap-2 max-lg:flex" data-cid="n39">
              <a className="flex py-[0.4rem] px-3 rounded-xl justify-center items-center gap-[0.3rem] text-color-002 [font-family:Outfit,_'Russo_One',_sans-serif] text-xs font-extrabold leading-[0.9375rem] tracking-[0.48px] uppercase whitespace-nowrap text-nowrap shadow-[var(--clr-6)_0px_0px_20px_0px] cursor-pointer max-lg:h-7" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-12) 0%, var(--clr-13) 100%)" }} data-cid="n40" href="/?action=signup">
                <i className="block min-w-0 [font-family:'Font_Awesome_6_Free'] font-black leading-3 before:content-[''] before:text-color-002 before:text-xs before:font-black before:leading-3 before:tracking-[0.48px]" data-cid="n41" />
                <span className="block min-w-0" data-cid="n42">
                  $3 Freeplay
                </span>
              </a>
              <SubpageMobileMenu />
            </div>
          </div>
        </header>
        <div className="block max-w-270 mx-auto pt-8 px-5" data-cid="n45">
          <section className="block mb-10 text-center" data-cid="n46">
            <span className="inline text-primary text-sm font-extrabold leading-4 tracking-[1.36px] uppercase" data-cid="n47">
              CHARI JACKPOT GAMING BLOG
            </span>
            <h1 className="block mt-[0.4rem] mb-[0.8rem] [font-family:Outfit,_'Russo_One',_sans-serif] text-[2.375rem] font-black leading-12 tracking-[1.54px] uppercase" data-cid="n48" data-component="heading">
              <span className="inline-block [background-clip:text] [-webkit-background-clip:text] [-webkit-text-fill-color:var(--clr-8)]" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-20) 0%, var(--primary) 50%, var(--clr-21) 100%)" }} data-cid="n49">
                {"SWEEPSTAKES GUIDES &"}
              </span>
              {" "}
              <span className="inline-block [background-clip:text] [-webkit-background-clip:text] [-webkit-text-fill-color:var(--clr-8)]" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-61) 0%, var(--color-020) 50%, var(--clr-56) 100%)" }} data-cid="n50">
                WINNING STRATEGIES
              </span>
            </h1>
            <p className="block max-w-170 mb-6 mx-auto text-color-001 leading-[1.625rem]" data-cid="n51">
              Stay updated with the latest sweepstakes casino strategies, instant cashout tips, freeplay promos, and game guides for GameVault, Juwa 777, and Vegas Sweeps.
            </p>
            <div className="block relative max-w-120 mb-6 mx-auto" data-cid="n52">
              <i className="w-4 h-4 block absolute top-[22.3px] left-4 text-muted-foreground [font-family:'Font_Awesome_6_Free'] font-black leading-4 transform-[matrix(1,0,0,1,0,-8)] before:content-[''] before:text-muted-foreground before:text-base before:font-black before:leading-4 before:text-center" data-cid="n53" />
              <input
                className="w-full h-[2.8125rem] border border-solid border-accent inline-block py-[0.8rem] pr-4 pl-[2.8rem] rounded-[30px] overflow-clip text-color-004 [font-family:Arial] text-[0.9375rem] leading-[1.0625rem] text-start bg-surface cursor-text"
                data-cid="n54"
                data-component="input"
                placeholder="Search articles, games, bonuses..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap justify-center gap-2" data-cid="n55">
              {Tile_data.map((d, i) => (
                <Tile
                  key={i}
                  d={d}
                  cids={Tile_cids[i]}
                  styles={Tile_styles[i]}
                  active={selectedCategory === d.label}
                  onClick={() => setSelectedCategory(d.label)}
                />
              ))}
            </div>
          </section>
          <section className="block mb-12" data-cid="n62">
            <div className="h-[375.5px] border border-solid border-primary grid rounded-3xl grid-cols-[519px_519px_0px] grid-rows-[373.5px] overflow-hidden bg-color-009 shadow-[var(--clr-63)_0px_12px_40px_0px] max-md:h-[737.3px] max-md:grid-rows-[260px_475.312px] max-md:grid-cols-1 md:max-lg:h-[28.3625rem] md:max-lg:grid-rows-[451.8px] md:max-lg:grid-cols-2" data-cid="n63">
              <div className="h-[373.5px] min-h-65 block relative overflow-hidden max-md:h-65 md:max-lg:h-[28.2375rem]" data-cid="n64">
                <img className="w-full h-[23.3125rem] inline overflow-clip object-cover max-md:h-65 md:max-lg:h-113" data-cid="n65" data-component="image" alt={"Best Sweepstakes Casinos with Fast Cash App & Zelle Cashouts (2026 Guide)"} src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" />
                <span className="w-[9.6875rem] h-[1.4375rem] block absolute top-4 left-4 py-1 px-2.5 rounded-xl text-color-002 text-xs font-black leading-[0.9375rem] uppercase bg-primary" data-cid="n66">
                  FEATURED SPOTLIGHT
                </span>
              </div>
              <div className="h-[373.5px] flex p-8 flex-col justify-center max-md:h-[475.3px] md:max-lg:h-[28.2375rem]" data-cid="n67">
                <span className="block mb-[0.4rem] text-color-007 text-[0.8125rem] font-bold leading-[0.9375rem]" data-cid="n68">
                  {"Cashout & Payment • 5 min read"}
                </span>
                <h2 className="block mb-[0.8rem] text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-2xl font-extrabold leading-[1.9375rem] tracking-[0.48px]" data-cid="n69" data-component="heading">
                  {"Best Sweepstakes Casinos with Fast Cash App & Zelle Cashouts (2026 Guide)"}
                </h2>
                <p className="block mb-5 text-color-036 text-[0.9375rem] leading-[1.5rem]" data-cid="n70">
                  A comprehensive 2026 player guide exploring the fastest payout methods for online sweepstakes casinos. Compare Cash App, Zelle, Venmo, and Crypto cashout speeds, redemption rules, and learn how to claim your $3 freeplay registration bonus on Chari Jackpot.
                </p>
                <a className="w-[218.9px] h-11 flex py-3 px-6 rounded-xl justify-center items-center gap-[0.6rem] text-color-002 [font-family:Outfit,_'Russo_One',_sans-serif] font-extrabold tracking-[0.64px] text-center uppercase shadow-[var(--clr-6)_0px_0px_20px_0px] cursor-pointer" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-12) 0%, var(--clr-13) 100%)" }} data-cid="n71" data-component="link" href="/blog/best-sweepstakes-casinos-fast-cash-app-zelle-cashouts">
                  Read Full Guide →
                </a>
              </div>
            </div>
          </section>
          <section className="block mb-12" data-cid="n72">
            <h2 className="block mb-6 text-primary [font-family:Outfit,_'Russo_One',_sans-serif] text-[1.375rem] font-extrabold leading-7 tracking-[0.45px]" data-cid="n73" data-component="heading">
              Latest Gaming Articles
            </h2>
            <div className="grid gap-6 grid-cols-[repeat(auto-fit,_minmax(330px,_1fr))]" data-cid="n74">
              {filteredArticles.map(({ item, index }) => (
                <MediaCard key={item.title} d={item} cids={MediaCard_cids[index]} styles={MediaCard_styles[index]} />
              ))}
            </div>
          </section>
          <section className="border border-solid border-primary block py-10 px-8 rounded-3xl text-center [backdrop-filter:blur(20px)]" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-63), var(--clr-64))" }} data-cid="n135">
            <h2 className="block mb-[0.6rem] text-color-004 [font-family:Outfit,_'Russo_One',_sans-serif] text-[1.8125rem] font-black leading-9 tracking-[0.58px]" data-cid="n136" data-component="heading">
              Claim $3 Freeplay Bonus Today
            </h2>
            <p className="block max-w-150 mb-6 mx-auto text-color-001 text-[0.9375rem] leading-[1.5rem]" data-cid="n137">
              Ready to test your skill on GameVault or Juwa? Register now on Chari Jackpot and request your $3 freeplay signup bonus instantly!
            </p>
            <a className="inline-flex py-[0.85rem] px-8 rounded-xl justify-center items-center gap-[0.6rem] text-color-002 [font-family:Outfit,_'Russo_One',_sans-serif] font-extrabold tracking-[0.64px] uppercase shadow-[var(--clr-6)_0px_0px_20px_0px] cursor-pointer" style={{ backgroundImage: "linear-gradient(135deg, var(--clr-12) 0%, var(--clr-13) 100%)" }} data-cid="n138" data-component="link" href="/?action=signup">
              {"REGISTER & CLAIM FREEPLAY"}
            </a>
          </section>
        </div>
      </main>
    </>
  );
}
