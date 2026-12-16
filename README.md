> 📈 **free trading signals — daily picks** — [subscribe here](https://194-242-56-10.sslip.io/m/gh)

# 纸上美股 · E-Equity

A Chinese-first US stock and ETF paper trading tool aimed at beginners. It covers the basics — buying, selling, and so on — and includes common metrics like PE and EPS, plain-language explanations of those metrics, and a getting-started guide. Runs on Windows and iPhone, and keeps accounts on the local device.

[Debug and verification report](docs/DEBUG_AUDIT_2026-11-08.md) · [English](README.en.md) · [使用说明](使用说明.md) · [Contributing guide](CONTRIBUTING.md) · [MIT license](LICENSE)

![Windows trading workspace using clearly labeled demo quotes](docs/screenshots/desktop.png)

## What it does

- A Windows desktop app, plus a browser interface on the same machine.
- An iPhone web app that can be added to the Home Screen in Safari and run standalone.
- Set your own virtual starting capital, buy and sell, fractional shares, watchlist, positions, and P&L.
- Intraday and historical closing-price charts that show when the quote was sourced and when it was read.
- PE, EPS (TTM), market cap, PB, dividend yield, and 52-week high/low; a quick summary of the key metrics, where you can open any one to see its source, period, and explanation.
- For ETFs, fund assets, annual expense ratio, and distribution yield are shown separately, as reported by the source.
- A standalone "beginner tutorial": nine lessons, guided walkthroughs using Apple/Microsoft/Intel, comprehension questions, valuation-assumption exercises, and learning progress stored on the device.
- Metrics link straight to the matching lesson, and the four-step walkthrough is still there. The tutorial explains what the data means, where it comes from, which period it covers, and what its limits are — it gives no buy or sell ratings.
- Handles regular trading sessions, daylight saving time, holidays, and early closes by New York trading date.
- Accounts are stored on your device; move them with a JSON backup, and export the trade log as CSV.
- Reading core quotes requires no brokerage account and no API key.

This is paper trading software. Public quotes may be delayed, and fills are simplified calculations based on the quote that was read, so they won't necessarily match a broker's execution or the market exactly. It currently doesn't model commissions, slippage, partial fills, dividends, splits, margin, or options; the trading calendar covers 2026–2028.

## Using it directly

On Windows, download `E-Equity-Setup-版本-x64.exe` from the repository's **Releases** page, quit the old version, and install. Existing accounts carry over; each release comes with a SHA-256 checksum.

Try the mobile version online: [纸上美股 iPhone](https://e-equity-iphone.outstandinghome1.chatgpt.site). In Safari, open the Share menu → Add to Home Screen. The account is stored in IndexedDB for the current browser/site, so export a backup before clearing site data. Different deployment URLs and different devices don't sync automatically.

![iPhone interface using clearly labeled demo quotes](docs/screenshots/mobile.png)

## Running locally

You need **Node.js 22.13+** and npm; Node.js 24 is recommended. The Windows installer bundles its own runtime, so ordinary users don't need Node.js.

```sh
npm ci
npm run web
```

Open `http://127.0.0.1:17653` in your browser. To start the Windows desktop app in development:

```sh
npm start
```

The desktop app and the local web app share the same default account directory, so don't run both at once. Use `EEQUITY_DATA_DIR` to point at a separate account directory.

The public source includes a **hand-maintained catalog of 22 common symbols**; the catalog itself contains no quotes. The tutorial also includes a few dated, sourced teaching snapshots, which are not used as fallback data for live quotes or simulated fills. Optionally refresh the full catalog, then sync the mobile version:

```sh
npm run symbols:update
npm run sync:mobile
```

The update needs access to Nasdaq Trader; catalog coverage changes with upstream, and prices are never made up when the API is unavailable.

## Mobile development and self-hosting

```sh
npm ci --prefix iphone
npm run dev --prefix iphone
```

Open the local address the terminal prints. To build and preview production locally:

```sh
npm run build --prefix iphone
npm run start --prefix iphone
```

The first run generates a local config that carries no site identity. When deploying to your own Cloudflare/Sites site, use your own config; the original author's site identity isn't included in the public source. See [deployment notes](docs/DEPLOYMENT.md) for details.

## Verification and packaging

```sh
npm run check
npm test
npm run test:mobile
npm run dist
```

The mobile tests require `npm ci --prefix iphone` first. The Windows installer is written to `release/`; Windows packaging should run on Windows. The first install or build may download Electron/NSIS. The repository provides cross-platform automated tests, a mobile build check, and a tag-triggered Windows Release workflow.

Regression tests cover money precision, concurrent orders, duplicate requests, backup restore, market holidays, unavailable quotes, New York time encoding, daylight saving time, trading dates, pre-market and after-hours sessions, early closes, repeated clicks, and chart x-axes. Public tests use synthetic quotes. Documentation screenshots likewise use clearly labeled demo quotes and can be rebuilt with `npm run screenshots`; no personal accounts are shown.

## Data and privacy

Quotes come from Nasdaq's public web endpoints, and catalog updates come from Nasdaq Trader. Neither offers this project any guarantee of stability, real-time delivery, or complete coverage, and both can be affected by region, rate limits, and format changes. Intraday sampled prices are not the same as daily OHLC bars, nor are they a complete record of individual trades.

Desktop accounts are stored in the local E-Equity data directory; mobile accounts live in browser IndexedDB. Quote requests send the ticker symbol, and the public web host may still keep ordinary access logs. Accounts, capital, and the trade ledger are never uploaded as part of quote requests.

The project code is MIT-licensed; third-party code, services, and market data fall under their own terms, and the code license grants no right to redistribute market data. See [third-party notices](THIRD_PARTY_NOTICES.md) and [market data notes](docs/MARKET_DATA.md). This project is not affiliated with Nasdaq, Yahoo, or any broker.

## Contributing

Issues, improvements to the Chinese-language experience, quote adapters, and tests are all welcome. When reporting a quote problem, include the ticker, the New York trading date, the source time, the time you read it, and reproducible steps; blur personal information in screenshots. Don't upload account backups or tokens in an issue. For security issues, see [SECURITY.md](SECURITY.md).

---

### 📡 Daily signals

- free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
- [Get the picks →](https://194-242-56-10.sslip.io/m/gh)
