# STOXOVA — manual shared market-data publishing

This workflow creates one shared dated quote file for STOXOVA. It does not fetch or poll market prices automatically.

## Before you publish

A parent or guardian must verify the written terms for the exact NSE and BSE data products and confirm that the terms permit public display and redistribution on the STOXOVA website. A delay by itself does not prove redistribution rights. If permission is not confirmed, do not tick the rights confirmation in STOXOVA and do not publish the file.

The current importer also enforces a minimum 30-calendar-day data lag. That is a technical safeguard, not a substitute for the applicable agreement or legal review.

## Import the source files

1. Sign in to STOXOVA and open **Markets**.
2. Choose **Equity bhavcopy** and **NSE**, then click **Import official CSV** and select the NSE cash-equity CSV.
3. Choose **Equity bhavcopy** and **BSE**, then import the BSE cash-equity CSV.
4. Choose **Index history** and **NSE**, then import the NSE index-history CSV containing the canonical **NIFTY 50** row.
5. Choose **Index history** and **BSE**, then import the BSE index-history CSV containing the canonical **SENSEX** row.
6. All four source files must refer to the exact same trading date and be at least 30 calendar days old. If the date differs, clear the draft and start again with matching files.

The browser validates recognized columns, a single date per file, exchange identifiers, canonical benchmark names and positive prices. Equity imports are limited to recognized cash-equity records. The import creates a temporary draft in the current browser session; it is not yet public.

## Export and publish the shared file

1. Have the parent/guardian complete the public-display and redistribution permission check described above.
2. Only after written permission is verified, tick the confirmation in the Market page.
3. Click **Download shared file**. The browser downloads `market-quotes.json`.
4. Open the STOXOVA GitHub repository and upload the downloaded file, replacing `data/market-quotes.json`.
5. Commit the replacement to `main`.
6. After GitHub Pages has deployed the commit, signed-in STOXOVA users can click **Load shared quotes**. The same repository file is used for every signed-in market user.

Do not commit temporary CSV files, private credentials or any `.env` file.

## What visitors see

- Prices are dated historical closing values, not live or intraday quotes.
- The data date is displayed with each quote.
- Invalid or missing prices stay unavailable; STOXOVA does not invent replacements.
- The current shared file is read once when a signed-in user opens the app, or when they manually load the shared file.
- There is no background polling of exchange quote providers.
- Guest mode still does not unlock the Markets and Top Gainers/Losers pages.
- Portfolio performance history remains unavailable until a separate, permission-cleared multi-day historical archive is published. A single snapshot is not enough to construct an accurate historical chart.

## Current repository state

`data/market-quotes.json` is intentionally empty and has `status: awaiting_authorization` until the required public-display and redistribution permissions have been verified.
