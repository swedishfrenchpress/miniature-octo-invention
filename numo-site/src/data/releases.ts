/**
 * Numo release entries.
 *
 * Add new entries at the TOP of the `releases` array. The first entry is
 * rendered as the featured "latest" release; everything below appears in
 * the earlier-releases timeline.
 *
 * Tone: merchant-first. Highlight the 2–4 things a shop owner would actually
 * care about. Skip deep technical notes, refactors, and CI changes — those
 * live on GitHub. Every entry auto-links to the full notes.
 *
 * Images: drop files into `/public/releases/` (or reuse existing assets in
 * `/public/`) and reference them by path. `width` / `height` are the
 * intrinsic pixel dimensions — they feed Next.js's Image optimizer and lock
 * the layout before the asset loads.
 */

export type ReleaseImage = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type ReleaseHighlight = {
  title: string;
  body: string;
  /** Optional image shown beneath this highlight's body. */
  image?: ReleaseImage;
  /** Optional second image, stacked beneath the first. */
  secondImage?: ReleaseImage;
};

export type Release = {
  /** Semver-like tag without the leading "v", e.g. "1.4". */
  version: string;
  /** ISO date — YYYY-MM-DD. */
  date: string;
  /** Editorial title — tell the story, don't describe the commit. */
  title: string;
  /** One or two punchy sentences under the title. */
  summary: string;
  /** Optional cover image shown beneath the summary, full content-column width. */
  heroImage?: ReleaseImage;
  /** Optional deeper breakdown of what changed (merchant-facing only). */
  highlights?: ReleaseHighlight[];
  /** Optional per-release download override. Defaults to the GitHub releases page. */
  downloadUrl?: string;
};

/** Every release links here for the unabridged, commit-level changelog. */
export const FULL_RELEASE_NOTES_URL =
  "https://github.com/cashubtc/Numo/releases";

export const releases: Release[] = [
  {
    version: "1.11",
    date: "2026-12-07",
    title: "Take cards with Stripe",
    summary:
      "Connect your own Stripe account to take contactless cards, Apple Pay, and Google Pay on the same Android device. Plus a cleaner payment screen, automatic brightness for QR codes, and restored support for 32-bit terminals.",
    heroImage: {
      src: "/releases/v1.11/hero.png",
      alt: "Numo v1.11 release artwork showing Numo and Stripe app icons beside a handheld till taking a contactless card payment",
      width: 1920,
      height: 1080,
    },
    downloadUrl: "https://github.com/cashubtc/Numo/releases/tag/v1.11",
    highlights: [
      {
        title: "Stripe Tap to Pay, no card reader",
        body: "Connect your Stripe account after onboarding or in Settings under Card payments, with guided restricted-key setup and a built-in check before turning cards on. Any Android 13 or newer device with NFC can take contactless cards, phones, and watches. Card sales settle directly to Stripe, stay separate from your Cashu wallet, and show up in Activity, receipts, webhooks, and CSV exports.",
        image: {
          src: "/releases/v1.11/stripe-setup.png",
          alt: "Numo v1.11 Connect Stripe key screen and Check setup screen reading Ready to take cards",
          width: 1920,
          height: 1080,
        },
      },
      {
        title: "A\u00a0cleaner payment screen",
        body: "Checkout now leads with the amount on top and exact sats underneath, followed by a rounded QR code, a tap-to-pay indicator, and a Pay with card button when Stripe is connected. Bitcoin NFC taps and card taps share the same tap and result screens, start faster, and recover cleanly if interrupted.",
        image: {
          src: "/releases/v1.11/checkout.png",
          alt: "Numo v1.11 payment screen showing the amount on top, a rounded QR code, a tap indicator, and a Pay with card button",
          width: 1920,
          height: 1080,
        },
      },
      {
        title: "Automatic brightness for QR codes",
        body: "Numo turns screen brightness up while a payment QR code is on screen so customer cameras read it straight away, then restores your brightness as soon as you leave. On by default, with a toggle in Settings under Theme, then Display.",
      },
      {
        title: "Back on older handheld terminals",
        body: "Restored native support for 32-bit Android point-of-sale devices, along with layout fixes that keep the amount visible on compact screens like the Sunmi V2s when an offline or NFC banner appears.",
      },
      {
        title: "Plus",
        body: "Consistent bottom sheets and text weights across the app, steadier colors when Android forces dark mode, and stable releases that now publish to Zapstore automatically.",
      },
    ],
  },
  {
    version: "1.10",
    date: "2026-11-13",
    title: "Arkoor and in-app updates",
    summary:
      "Take Arkoor and Lightning from one QR code, and update Numo without leaving the app. Plus a clear view of what works offline, and Activity and Sales that finally match.",
    heroImage: {
      src: "/releases/v1.10/hero.png",
      alt: "Numo v1.10 release artwork showing the unified QR, app updates, offline banner, and Activity filters",
      width: 1920,
      height: 1080,
    },
    downloadUrl: "https://github.com/cashubtc/Numo/releases/tag/v1.10",
    highlights: [
      {
        title: "Arkoor and Lightning, one QR code",
        body: "If your mint supports Arkoor, one QR code now offers both. Activity and CSV exports show which one the customer used.",
        image: {
          src: "/releases/v1.10/arkoor.png",
          alt: "Numo v1.10 payment screen with one QR code for Cashu, Lightning, and Arkoor",
          width: 1920,
          height: 1080,
        },
      },
      {
        title: "Update without leaving Numo",
        body: "Check for a new release from the home screen or in Settings under About. Downloads resume if they drop, and nothing installs mid-payment.",
        image: {
          src: "/releases/v1.10/updates.png",
          alt: "Numo v1.10 App updates screen showing version 1.10 available",
          width: 1920,
          height: 1080,
        },
      },
      {
        title: "Offline, spelled out",
        body: "A connection indicator shows what still works. A pending Lightning payment can be confirmed once you’re back online. New charges still need internet.",
        image: {
          src: "/releases/v1.10/offline-1.png",
          alt: "Numo v1.10 keypad with an Offline banner reading New charges need internet",
          width: 1920,
          height: 1080,
        },
        secondImage: {
          src: "/releases/v1.10/offline-2.png",
          alt: "Numo v1.10 offline explainer listing what needs internet and what works offline",
          width: 1920,
          height: 1080,
        },
      },
      {
        title: "Activity and Sales agree",
        body: "Totals match across both, with tips shown separately. Filter Activity by status or date, and tap any sale for its details.",
        image: {
          src: "/releases/v1.10/filters.png",
          alt: "Numo v1.10 Activity screen filtered by Paid and Last 7 days",
          width: 1920,
          height: 1080,
        },
      },
      {
        title: "Plus",
        body: "Security fixes for PIN entry and wallet restore, and Lightning payments that wait out a slow mint.",
      },
    ],
  },
  {
    version: "1.9",
    date: "2026-09-21",
    title: "A clearer Numo, from first tap to final token.",
    summary:
      "Numo gets a refreshed interface, easier mint discovery, animated QR exports for large Cashu tokens, and a new welcome experience that shows merchants what they can do before setup begins.",
    heroImage: {
      src: "/releases/v1.9/hero.png",
      alt: "Numo v1.9 release artwork showing the sales dashboard on a phone",
      width: 1200,
      height: 675,
    },
    downloadUrl: "https://github.com/cashubtc/Numo/releases/tag/v1.9",
    highlights: [
      {
        title: "A fresh look throughout Numo",
        body: "Material 3 styling and consistent icons bring a more unified experience in light and dark mode. Settings now has search, clearer groups, and current-value summaries, while redesigned detail screens better accommodate large text and tablets.",
        image: {
          src: "/releases/v1.9/catalog-and-theme.png",
          alt: "Numo v1.9 showing the faster catalog flow and new theme picker",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "Find the right mint in the app",
        body: "Search Nostr for Cashu mints, review their profiles, and see community recommendations and ratings before adding one to Numo.",
      },
      {
        title: "Large tokens, one scannable flow",
        body: "Withdrawal tokens that exceed a single QR code’s capacity now play as animated QR codes. Choose slow, normal, or fast, or tap the code to expand it full screen for easier scanning.",
        image: {
          src: "/releases/v1.9/animated-qr.png",
          alt: "Numo v1.9 animated QR export with slow, normal, and fast speed controls",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "A better welcome for merchants",
        body: "A new animated introduction shows product checkout, tap-to-pay, automatic withdrawals, and sales insights before guiding new users into wallet setup. Numo also now speaks German.",
        image: {
          src: "/releases/v1.9/onboarding.png",
          alt: "Numo v1.9 animated onboarding experience for merchants",
          width: 1200,
          height: 675,
        },
      },
    ],
  },
  {
    version: "1.8",
    date: "2026-07-20",
    title: "More units. A\u00a0safer way back.",
    summary:
      "Numo now works in any base unit supported by your mint, with that unit carried through every sale, receipt, report, and export. Android wallets can also back up encrypted recovery data to Google, and the fiat currency picker is faster to scan.",
    heroImage: {
      src: "/releases/v1.8/hero.png",
      alt: "Numo v1.8 release artwork showing the point-of-sale keypad",
      width: 1200,
      height: 675,
    },
    downloadUrl: "https://github.com/cashubtc/Numo/releases/tag/v1.8",
    highlights: [
      {
        title: "Price and sell in your mint’s unit",
        body: "Choose a base unit in mint settings, and Numo uses it across payment requests, received payments, tips, catalog pricing, receipts, transaction history, insights, and CSV exports. Custom units turn off fiat conversion; recognized fiat units keep their standard formatting. Numo also skips Lightning mints that don’t support the active unit.",
        image: {
          src: "/releases/v1.8/custom-unit.png",
          alt: "Numo mint settings with a dialog for selecting sat or usd as the base unit",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "An encrypted way back on Android",
        body: "Opt in to back up your encrypted seed phrase and mint list to your Google account, protected by a separate recovery password of at least 12 characters. The backup refreshes whenever your recovery data changes and can restore your wallet on a new device. Android cloud backup and a device screen lock must be enabled, and Numo can’t recover a forgotten recovery password.",
        image: {
          src: "/releases/v1.8/android-recovery.png",
          alt: "Numo Security and Privacy and encrypted device backup screens",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "Currencies you can spot faster",
        body: "Fiat currencies now come with circular flag avatars, plus a code-based fallback where no suitable flag exists. Removing the pinned Preferred Currency header leaves more room for the searchable list.",
      },
    ],
  },
  {
    version: "1.7",
    date: "2026-06-11",
    title: "BTCPay Server arrives",
    summary:
      "Numo now connects directly to BTCPay Server. It generates invoices, accepts Lightning or Cashu, and syncs your Point-of-Sale inventory automatically. Plus a fix for NFC taps that were triggering Apple Pay on nearby iPhones, and broader support for mints that don’t speak Lightning.",
    downloadUrl: "https://github.com/cashubtc/Numo/releases/tag/v1.7",
    highlights: [
      {
        title: "Your BTCPay store, connected",
        body: "Link Numo to your BTCPay Server and it takes over invoicing: generating the request, watching for settlement, and accepting payment in Lightning or Cashu. Your Point-of-Sale items, prices, and photos import automatically, and every sale posts back to BTCPay to keep your stock count honest.",
      },
      {
        title: "No more surprise Apple Pay",
        body: "Numo could accidentally trigger the Apple Pay prompt on a nearby iPhone just by listening for NFC. That’s fixed. Numo stays quiet until your customer actually taps to pay.",
      },
      {
        title: "Works with mints that skip Lightning",
        body: "If your mint doesn’t support BOLT11 invoices, Numo now detects that automatically and routes the sale through Cashu instead. No more dead end on the Lightning tab.",
      },
      {
        title: "Plus",
        body: "Itemized CSV exports that break out every item in the basket, layout fixes for Sunmi V2s terminals, and product photos that no longer rotate sideways.",
      },
    ],
  },
  {
    version: "1.6",
    date: "2026-05-22",
    title: "A new look, top to bottom",
    summary:
      "Numo gets an app-wide redesign: a refreshed design system, rebuilt components, and redrawn screens across every flow. Plus a running log of your wallet activity, a nudge to put your shop on the Bitcoin map, and auto-withdrawals that stop failing before they start.",
    downloadUrl: "https://github.com/cashubtc/Numo/releases/tag/v1.6",
    highlights: [
      {
        title: "Redesigned, end to end",
        body: "An app-wide refresh: a new design system, refined components, and redrawn screens across the entire app. Everything you already do, cleaner to look at and easier to read.",
      },
      {
        title: "A record of everything your wallet does",
        body: "Numo now keeps a running log of your wallet activity, so you can trace transactions and wallet events and see exactly what happened, and when.",
      },
      {
        title: "Put your shop on the map",
        body: "A new onboarding banner invites you to add your location to BTCMap, the open directory of places that take Bitcoin, so nearby customers can find you.",
      },
      {
        title: "Auto-withdrawals that don’t bounce",
        body: "Your auto-withdraw threshold is now checked against your Lightning address’s minimum before it runs. Sweeps to your wallet stop failing on amounts that were too small to send.",
      },
    ],
  },
  {
    version: "1.5",
    date: "2026-05-02",
    title: "Built from the floor",
    summary:
      "Tap2Pay no longer drops on retry or when the app comes back from the background. The transaction history gets a sales dashboard, real filters, and receipts you can read in place. Plus fiat rates that work in Latin America, and Numo in Korean and Japanese.",
    heroImage: {
      src: "/releases/v1.5/hero.jpg",
      alt: "Numo v1.5 release",
      width: 1200,
      height: 675,
    },
    highlights: [
      {
        title: "Taps that don’t drop",
        body: "NFC now survives retries and survives the app coming back from the background. And when you’re offline, Numo won’t let you generate a payment request your customer can’t pay.",
        image: {
          src: "/releases/v1.5/nfc.jpg",
          alt: "Numo v1.5 — NFC and payment reliability",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "A sales dashboard",
        body: "Open it from your transaction history. See what sold today, this week, or this month, broken out by item.",
        image: {
          src: "/releases/v1.5/sales-summary.jpg",
          alt: "Numo v1.5 — sales summary dashboard",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "Filters in your activity",
        body: "Filter the history by settled or pending. Narrow to any date range. Tap a payment to read its full receipt without leaving the screen.",
        image: {
          src: "/releases/v1.5/activity-filter.jpg",
          alt: "Numo v1.5 — activity filter with All, Completed, and Pending tabs",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "Fiat rates that work in LATAM",
        body: "Exchange rates moved from Coinbase to Yadio.io. For Latin American merchants, that means rates that keep working in countries where Coinbase is blocked. Numo also now ships in Korean and Japanese.",
        image: {
          src: "/releases/v1.5/fiat-rates.jpg",
          alt: "Numo v1.5 — better fiat rates",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "Plus",
        body: "Set ecash or Lightning as your default, and Numo opens straight to it.",
      },
    ],
  },
  {
    version: "1.4",
    date: "2026-04-17",
    title: "Every currency, a cleaner start",
    summary:
      "Price your items in any local currency, walk through a redesigned first-run experience, and pick a language that actually sticks.",
    heroImage: {
      src: "/releases/v1.4/hero.jpg",
      alt: "Numo v1.4 release",
      width: 1200,
      height: 675,
    },
    highlights: [
      {
        title: "All fiat currencies supported",
        body: "Set your prices in any local currency. Numo converts to sats behind the scenes.",
        image: {
          src: "/releases/v1.4/currencies.jpg",
          alt: "Numo v1.4 — supports all fiat currencies",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "Redesigned onboarding",
        body: "A short explainer carousel walks new merchants through mint selection, so you know what you’re picking before you pick it.",
        image: {
          src: "/releases/v1.4/onboarding.jpg",
          alt: "Numo v1.4 — redesigned onboarding flow",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "Language stays put",
        body: "Pick your language once. Numo remembers it across relaunches.",
        image: {
          src: "/releases/v1.4/language.jpg",
          alt: "Numo v1.4 — language selection",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "Plus",
        body: "Edge-to-edge UI across payment, settings, and withdraw flows; tip-screen fixes; dark-mode QR codes; updated terms and privacy dialogs; faster mint-icon loading.",
      },
    ],
  },
  {
    version: "1.3",
    date: "2026-03-26",
    title: "Label every payment. Export everything.",
    summary:
      "Tag each transaction with a label right from the POS. Export your activity as a clean spreadsheet. And a single QR code now pays with ecash or Lightning. Your customers stop picking.",
    heroImage: {
      src: "/releases/v1.3/hero.jpg",
      alt: "Numo v1.3 release — activity screen showing payments received and a withdrawal",
      width: 1200,
      height: 675,
    },
    highlights: [
      {
        title: "Unified BIP321 URI",
        body: "One QR code that works with ecash or Lightning. No more picking which payment method your customer is using.",
        image: {
          src: "/releases/v1.3/bip321.jpg",
          alt: "BIP321 URI support — Numo payment screen with a unified QR code",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "Tag every transaction",
        body: "Label each payment directly from the POS. Keep track of what every transaction was for. No need to leave the app.",
        image: {
          src: "/releases/v1.3/tags.jpg",
          alt: "Tag every transaction with a label — shop tags for Farmer’s Market, Catering Deposit, Patio Tab, Inventory Raw Milk, Food Truck",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "Export to a spreadsheet",
        body: "One tap, clean CSV. No more copy-pasting transactions into your bookkeeping.",
        image: {
          src: "/releases/v1.3/csv.jpg",
          alt: "Export your payment activity to Excel — Numo notification showing 32 transactions exported",
          width: 1200,
          height: 675,
        },
      },
      {
        title: "New transaction details",
        body: "Tap any payment in your history to see the full context: amount, time, label, and how it settled.",
      },
    ],
  },
  {
    version: "1.2",
    date: "2026-03-13",
    title: "You feel the tap now",
    summary:
      "Tap-to-pay gets a bespoke animation with haptic feedback, so you and your customer both know the moment a payment clears. Plus fixes to receipt printing and inventory CSV.",
    highlights: [
      {
        title: "Haptic tap animation",
        body: "A custom NFC animation with a processing state and a vibration on success. No more squinting to check whether the tap worked.",
      },
      {
        title: "Token withdrawals in history",
        body: "Every Cashu token you cash out is now recorded alongside payments received.",
      },
      {
        title: "CSV export for inventory",
        body: "Move your item catalog and VAT data between devices with a proper import/export round-trip.",
      },
      {
        title: "Printed receipts cleaned up",
        body: "Thermal printer output now formats correctly across currencies.",
      },
    ],
  },
  {
    version: "1.1",
    date: "2026-03-03",
    title: "Webhooks arrive",
    summary:
      "Connect Numo to your own server, BTCPay, or shop system via webhooks. Plus CSV export for your item catalog and three new Scandinavian currencies.",
    highlights: [
      {
        title: "Webhooks",
        body: "Send payment events to any URL. Pair Numo with your existing back-office, inventory app, or BTCPay store.",
      },
      {
        title: "Export your menu",
        body: "CSV export for the item catalog: back it up, edit in a spreadsheet, or move it to a second device.",
      },
      {
        title: "DKK, SEK, NOK",
        body: "Danish krone, Swedish krona, and Norwegian krone join the supported currency list.",
      },
    ],
  },
  {
    version: "1.0",
    date: "2026-02-23",
    title: "Numo launches",
    summary:
      "The first public build of Numo is live. Accept Bitcoin payments with a tap on any NFC-enabled Android. No platform custody. No subscription.",
    highlights: [
      {
        title: "Tap-to-pay with Cashu ecash",
        body: "NFC payments via NDEF. Customers pay by holding their phone to yours.",
      },
      {
        title: "Lightning fallback",
        body: "Switch to the Lightning tab for a BOLT11 QR code, so customers without an ecash wallet still pay.",
      },
      {
        title: "Automatic payouts from day one",
        body: "Withdraw manually to your own wallet, or set an automatic threshold to sweep sales out of your mint to your Lightning address.",
      },
      {
        title: "Merchant tools",
        body: "Item catalogs with pre-selectable items, persistent baskets, and payment history. Built in.",
      },
    ],
  },
];
