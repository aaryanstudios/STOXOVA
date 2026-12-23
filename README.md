# STOXOVA

STOXOVA is an educational NSE/BSE market dashboard and personal portfolio tracker.

## Shared market-data model

- Every signed-in market user reads the same public snapshot from `data/market-quotes.json`.
- STOXOVA does **not** automatically fetch market quotes from Yahoo Finance, public CORS relays, or other unapproved quote services.
- The owner imports four official CSV files in the Market page: NSE cash-equity bhavcopy, BSE cash-equity bhavcopy, NSE index history containing the canonical NIFTY 50 row, and BSE index history containing the canonical SENSEX row.
- All four files must use the same trading date. The current importer requires the data to be at least 30 calendar days old and validates dates, exchange identifiers, symbols and positive prices.
- The imports form a temporary browser-session draft. The owner can download a single `market-quotes.json` file and upload it to this repository at `data/market-quotes.json`.
- The shared file is loaded by signed-in market users. Publishing a new file changes the market dataset for everyone after the Pages deployment updates.
- The export control is gated until a parent/guardian has verified written permission that covers public display and redistribution on STOXOVA. Do not publish the data or tick the confirmation without that permission.
- The shared snapshot is historical closing data with a 30+ day delay. It is **not live, intraday or a streaming feed**. Every displayed quote must retain its actual data date.
- No prices are generated when a record is missing or fails validation. Missing quotes remain unavailable.

See [MARKET_DATA_MANUAL_PUBLISH.md](MARKET_DATA_MANUAL_PUBLISH.md) for the owner workflow.

## Charts and portfolio

- Stock detail charts use only the official historical files already published under `data/history/`. If the archive has no data for a selected symbol or range, the chart reports that history is unavailable rather than falling back to an unofficial service.
- Multi-day portfolio performance requires a shared, permission-cleared historical archive. Until that is published, STOXOVA does not estimate portfolio history.
- A 30+ day-old shared market snapshot is too old to be used as a current portfolio valuation. Manual price marks and cost-basis values remain clearly identified rather than being replaced with stale quotes.

## Accounts and guest access

- Signed-in users save watchlists, completed portfolio transactions, manual price marks and dashboard preferences to their own Firestore account document.
- Guest mode remains temporary and does not unlock the Markets or Top Gainers/Losers pages.
- Shared market quotes are repository data, not private account data.

## Deployment

The frontend is hosted as a static GitHub Pages site. Commit an updated `data/market-quotes.json` to the `main` branch to publish a new shared dataset. GitHub Pages does not run a streaming backend.

## Important

STOXOVA is an educational information and portfolio-recording tool. It does not place, route or execute exchange orders and does not provide investment advice. Public market-data distribution must comply with the applicable exchange and provider agreements and regulations.
