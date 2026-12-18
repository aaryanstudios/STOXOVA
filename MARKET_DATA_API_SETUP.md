# FinSim India — market quote/API configuration

This file explains how to enable genuine market quotes. **It does not contain an API key.**
Never commit a real provider key to this public repository or put one in `index.html`.

## 1. Existing built-in delayed quote feed

FinSim already has a historical quote loader that reads:

`data/market-quotes.json`

The repository currently has this feed disabled: `status=awaiting_authorization` and `quoteCount=0`. That is why the site can show dashes. The quote loader and manual historical CSV importer have been kept intact. The old browser-side Yahoo Finance/CORS-relay quote and chart fallbacks are now disabled; the public site will not display those unofficial responses.

The existing exchange-snapshot workflow is for historical closing prices with a minimum 31-calendar-day lag. It is **not a live/intraday feed**, and it does not require an API key.

To enable it, the repository owner must first confirm that the applicable NSE and BSE data-sharing/public-display rights cover this public educational website. After that confirmation:

1. Open the repository on GitHub.
2. Go to **Settings → Secrets and variables → Actions → Variables**.
3. Add the repository variable `FINSIM_MARKET_DATA_AUTHORIZED` with value `true`.
4. Open **Actions → Update 31+ day delayed market data** and run the workflow.
5. Check `data/market-quotes.json` after the workflow completes. The site should only show prices when the file contains a valid dated quote snapshot.

Do not set the authorization variable unless the required rights have actually been confirmed.

## 2. Review of the linked Indian Stock Market API

Repository: [0xramm/Indian-Stock-Market-API](https://github.com/0xramm/Indian-Stock-Market-API)

I inspected its current README and source router. It documents these routes:

- `GET /search?q=...`
- `GET /stock?symbol=...`
- `GET /stock/list?symbols=...`
- `GET /symbols`

The stock routes return latest quote/fundamental snapshots. The current source router does **not** define a WebSocket or SSE streaming route, nor a historical OHLC/candlestick route. It is therefore insufficient on its own for streaming market charts or full intraday portfolio performance.

The repository states that its data comes from Yahoo Finance. Yahoo's [official market coverage page](https://help.yahoo.com/kb/SLN2310.html) says: **“You must not redistribute information displayed on or provided by Yahoo Finance.”** It also lists India NSE (.NS) as real-time and BSE (.BO) as 15-minute delayed. A third-party API wrapper or a software-code licence does not override the upstream data provider's terms.

The current worker source also sets only a JSON content-type header in its response helper; it does not add an `Access-Control-Allow-Origin` header. A browser request from the FinSim GitHub Pages origin would need an appropriately configured CORS response from the API host. This is an additional integration issue, not the main data-rights issue.

**Decision:** This Yahoo-backed API is not connected to FinSim. The browser-side Yahoo/CORS-relay fallbacks have been removed. Do not reconnect it to the public site unless written public-display/redistribution rights are confirmed. Do not label its responses “live” without checking the quote timestamp and the exchange's actual delay.

## 3. Requirements for a true live provider

A production provider/backend for FinSim must supply all of the following:

- Explicit permission for public display and redistribution on this website for both NSE and BSE and the instrument types shown.
- A quote snapshot endpoint for initial page load.
- A WebSocket or SSE stream for continuous price updates.
- Historical OHLCV candles at the chart intervals FinSim offers (for example, 1-minute, 5-minute, 15-minute, and daily).
- Index data for NIFTY 50 and SENSEX, with provider timestamps and clear exchange identifiers.
- Rate limits and usage rights that cover all public visitors.

GitHub Pages is static hosting. Keep provider credentials on a private backend and let the browser call only your own backend. The backend should verify the provider response, preserve exchange/symbol identifiers and timestamps, and return only fields the provider agreement permits.

Example server-side environment-variable names:

```dotenv
MARKET_DATA_PROVIDER=your_licensed_provider
MARKET_DATA_API_BASE_URL=https://provider.example/api
MARKET_DATA_API_KEY=replace_with_your_private_key
```

These are placeholders, not a working provider account or a valid API key. Store real credentials in your backend host's secret manager. Never commit the real `.env` file or place provider secrets in HTML, JavaScript, or public JSON.

## 4. Quote and portfolio integrity

- Missing quotes remain unavailable; FinSim must not fill them with made-up prices.
- Display the provider timestamp and whether the quote is live, delayed, or historical.
- Keep NSE and BSE identifiers distinct.
- Recalculate holdings and portfolio value whenever an authorised quote update arrives.
- Build historical performance from actual dated prices and the user's recorded transactions; do not create historical points by interpolating or inventing prices.
- Confirm redistribution/display rights for every instrument class and exchange before publishing a public feed.
