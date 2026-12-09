import "./globals.css";
import "./ditto-chrome.css";
import type { ReactNode } from "react";
import { SITE_ORIGIN } from "../lib/site";
import LiveChatWidget from "./components/live-chat-widget";

export const metadata = {
  "metadataBase": new URL(SITE_ORIGIN || "http://localhost:3000"),
  "title": "Chari Jackpot - Sweepstakes Casino & Cashout",
  "description": "Play top online sweepstakes casino games (GameVault, Juwa, Vegas Sweeps). Get $3 freeplay signup bonus, instant 24/7 cashouts, and mobile APK download!",
  "keywords": [
    "Chari Jackpot",
    "Sweepstakes Casino",
    "GameVault 777",
    "Juwa Casino",
    "Vegas Sweeps",
    "Instant Cashout Casino",
    "Freeplay Casino Bonus",
    "Sweepstakes APK Download",
    "Play GameVault Online"
  ],
  "robots": "index, follow",
  "alternates": {
    "canonical": "https://charijackpot.com/"
  },
  "openGraph": {
    "title": "Chari Jackpot - Sweepstakes Casino & Cashout",
    "description": "Play top sweepstakes games, grab $3 freeplay bonus, and redeem instant 24/7 cashouts.",
    "type": "website",
    "siteName": "Chari Jackpot",
    "url": "https://charijackpot.com",
    "images": [
      "https://charijackpot.com/chari_jackpot_banner.png"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Chari Jackpot - Sweepstakes Casino",
    "description": "Instant 24/7 Cashouts & Freeplay Signup Bonus on GameVault, Juwa & Vegas Sweeps.",
    "images": [
      "https://charijackpot.com/chari_jackpot_banner.png"
    ]
  },
  "icons": {
    "icon": [
      {
        "url": "/assets/cloned/images/03420b094205.png",
        "type": "image/png"
      },
      {
        "url": "/assets/cloned/images/2ab3862a49c4.ico",
        "type": "image/x-icon",
        "sizes": "256x256"
      },
      {
        "url": "/assets/cloned/images/03420b094205.png",
        "type": "image/png",
        "sizes": "192x192"
      },
      {
        "url": "/assets/cloned/images/03420b094205.png",
        "type": "image/png",
        "sizes": "512x512"
      }
    ],
    "shortcut": [
      {
        "url": "/assets/cloned/images/03420b094205.png"
      }
    ],
    "apple": [
      {
        "url": "/assets/cloned/images/03420b094205.png"
      },
      {
        "url": "/assets/cloned/images/03420b094205.png",
        "type": "image/png",
        "sizes": "180x180"
      }
    ]
  },
  "manifest": "/assets/cloned/manifest/1669892ba63f.json"
};
export const viewport = {
  "width": "device-width",
  "initialScale": 1,
  "themeColor": "#04050b"
};


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={"en"}>
      <head>
        <script
          key="ditto-json-ld-0"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://charijackpot.com/#organization\",\"name\":\"Chari Jackpot\",\"url\":\"https://charijackpot.com\",\"logo\":\"https://charijackpot.com/chari_jackpot_logo.png\",\"sameAs\":[\"https://charijackpot.com\"]},{\"@type\":\"WebSite\",\"@id\":\"https://charijackpot.com/#website\",\"url\":\"https://charijackpot.com\",\"name\":\"Chari Jackpot\",\"description\":\"Premier Online Sweepstakes Casino Platform\",\"publisher\":{\"@id\":\"https://charijackpot.com/#organization\"}}]}" }}
        />
        <script
          key="ditto-json-ld-1"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: "[{\"@context\":\"https://schema.org\",\"@type\":\"Product\",\"name\":\"Chari Jackpot Sweepstakes Casino\",\"image\":\"https://charijackpot.com/chari_jackpot_banner.png\",\"description\":\"Play GameVault 777, Juwa, Vegas Sweeps & Orion Stars with instant 24/7 cashouts and $3 freeplay signup bonus.\",\"offers\":{\"@type\":\"Offer\",\"price\":\"0.00\",\"priceCurrency\":\"USD\",\"availability\":\"https://schema.org/InStock\",\"seller\":{\"@type\":\"Organization\",\"name\":\"Chari Jackpot\"}}},{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"Is Chari Jackpot a legal sweepstakes casino platform?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Yes, Chari Jackpot operates as a promotional online sweepstakes casino platform under legal No Purchase Necessary sweepstakes regulations across North America.\"}},{\"@type\":\"Question\",\"name\":\"How do I claim my $3 signup freeplay bonus?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Create a free Chari Jackpot account. Once logged in, open the Freeplay section in your lobby, choose GameVault or Juwa, and request your freeplay game account credentials.\"}},{\"@type\":\"Question\",\"name\":\"How fast are cashout redemptions on Chari Jackpot?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Our finance desk operates 24/7. Cashouts requested via Cash App, Venmo, Zelle, PayPal, or Crypto are processed within 5 to 15 minutes.\"}}]}]" }}
        />
      </head>
      <body className="cn0" data-cid="n0">
        {children}
        <LiveChatWidget />
      </body>
    </html>
  );
}
