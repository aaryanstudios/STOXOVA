# FinSim India

FinSim India is an educational NSE/BSE market dashboard and personal portfolio tracker.

## Current quote-data behaviour

- The public snapshot loader reads `data/market-quotes.json`. The current repository snapshot is disabled with `status=awaiting_authorization` and contains zero quotes.
- The automatic public snapshot workflow is designed for historical exchange data at least **31 calendar days old**. It is not a real-time or intraday feed.
- The snapshot builder collects NSE and BSE cash-equity records from their exchange bhavcopies and adds available NSE historical index-report rows (including NIFTY 50) and the BSE SENSEX benchmark record.
- The browser-side Yahoo Finance/CORS-relay quote and history fallbacks have been removed. FinSim does not make public quote requests through unofficial relays.
- Company history and portfolio performance read only from the published exchange-history archive. They remain unavailable until eligible historical data has been approved and published; they are not continuously streaming intraday charts.
- NSE symbols and BSE scrip codes are kept exchange-specific. No prices are fabricated when a source is missing.

## Review of the community API link

The API at [0xramm/Indian-Stock-Market-API](https://github.com/0xramm/Indian-Stock-Market-API) is **not connected to the public FinSim site**.

Its current documented routes provide stock search, symbol lists, and latest REST quote snapshots (`/stock` and `/stock/list`). The current router does not expose a WebSocket/SSE stream or a historical OHLC/candlestick endpoint. It therefore cannot, by itself, deliver continuously updating charts or full intraday portfolio history.

The project says it obtains data through Yahoo Finance. Yahoo's own [market-data coverage and provider notice](https://help.yahoo.com/kb/SLN2310.html) says Yahoo Finance information must not be redistributed. That page lists India NSE (.NS) as real-time and BSE (.BO) as 15-minute delayed. A code repository's stated software licence does not grant rights to redistribute the market data returned by its upstream provider.

For these reasons, this community API is not an appropriate production source for a public website unless the necessary written data-display and redistribution rights are independently confirmed. See [MARKET_DATA_API_SETUP.md](MARKET_DATA_API_SETUP.md) for the technical review.

## What a genuinely live build requires

1. A provider agreement that explicitly permits public display/redistribution on FinSim India for the exchanges and instruments shown.
2. A private backend that keeps provider credentials off the public HTML and JavaScript.
3. A streaming endpoint (WebSocket or SSE) for quote updates and a historical OHLCV endpoint for chart candles.
4. Exchange-specific symbols, provider timestamps, and clear `live`, `delayed`, or `historical` status for each quote.
5. Portfolio valuation recalculated from incoming authorised quotes, with per-user holdings and transaction history kept separate.

GitHub Pages is static hosting; it does not run a persistent streaming backend.

## Enable the public historical snapshot workflow

The workflow remains disabled until the repository owner has confirmed that the applicable exchange/data-provider terms and written public-display permissions cover this website and its educational use.

1. Review [MARKET_DATA_SETUP.md](MARKET_DATA_SETUP.md).
2. Confirm the relevant rights for both NSE and BSE with the data provider/exchange.
3. In GitHub, open **Settings → Secrets and variables → Actions → Variables**.
4. Add the repository variable `FINSIM_MARKET_DATA_AUTHORIZED` with value `true` only after the rights are confirmed.
5. Run **Actions → Update 31+ day delayed market data** once to test the pipeline.

The workflow publishes `data/market-quotes.json` to GitHub Pages after the NSE and BSE cash-equity row-count thresholds and index checks pass. The site rechecks that archive while open. This is a delayed historical snapshot, not a live backend. The public website does not currently have a provider agreement, backend endpoint, or streaming market-data connection configured.

## Account data and guest mode

- Signed-in users save their watchlist, completed portfolio transactions, manual prices, market-data metadata, and dashboard/chart preferences to their own Cloud Firestore account document.
- The same signed-in account can load its saved data on another device.
- Guest workspaces are temporary and are not written to local storage or Firestore. Reloading or leaving discards guest changes.
- Firestore must be created and the owner-only rules deployed once. Follow [FIREBASE_ACCOUNT_STORAGE_SETUP.md](FIREBASE_ACCOUNT_STORAGE_SETUP.md).

The Settings page includes default exchange, theme, accent, layout density, chart preferences, watchlist preferences, and accessibility controls.

## Deployment

The frontend is a static GitHub Pages application. Open the repository's **Settings → Pages** to confirm the Pages source/branch and deployment status.

## Important

FinSim India is an educational information and portfolio-recording tool. It does not place, route or execute exchange orders and does not provide investment advice. Public market-data distribution must comply with the applicable exchange and provider agreements and regulations.
