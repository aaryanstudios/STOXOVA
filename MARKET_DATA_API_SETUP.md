# STOXOVA — market data setup

STOXOVA now uses a **manually published shared market snapshot**. This project does not automatically poll Yahoo Finance or any other third-party quote service.

## Shared file

The website reads:

`data/market-quotes.json`

That file is shared by all signed-in users who can access the Markets pages. It is not copied into each user's private account.

## Create a shared snapshot

Follow [MARKET_DATA_MANUAL_PUBLISH.md](MARKET_DATA_MANUAL_PUBLISH.md).

The in-app import flow expects four CSVs from one common trading date:

1. NSE cash-equity bhavcopy.
2. BSE cash-equity bhavcopy.
3. NSE index-history CSV containing the canonical NIFTY 50 row.
4. BSE index-history CSV containing the canonical SENSEX row.

Each file is parsed and validated in the browser. The current importer requires a minimum 30-calendar-day lag. The export is disabled until the user confirms that a parent/guardian has verified written permission for public display and redistribution.

When permitted, the website downloads `market-quotes.json`. Upload that file to this repository, replacing `data/market-quotes.json`, and commit it to `main`. The page then loads the same snapshot for all signed-in market users.

## Snapshot fields

The file includes:

- `schemaVersion`
- `status`
- `publicDisplayRightsConfirmed`
- `dataDate`
- `lagDays`
- `quoteCount`
- `quotes[]` with key, exchange, instrument type, symbol, name, closing price, prior close, change, change percent and source.
- `generatedAt` and `updateMode`

The browser checks the rights flag, date, lag, record count, exchange-specific keys, canonical index identities and positive prices before rendering quotes.

## What this does not provide

- No live or intraday quotes.
- No WebSocket/SSE streaming.
- No automatic market polling.
- No guarantee that every exchange instrument class is covered.
- No multi-day portfolio performance until a separate official historical archive is published.

Never put provider credentials or private API keys in `index.html`, public JSON or GitHub. Public market-data display and redistribution require the applicable written permissions.
