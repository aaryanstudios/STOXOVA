# STOXOVA market data setup

STOXOVA uses a **manually published shared snapshot**. The previous automatic quote-workflow instructions no longer apply.

Read [MARKET_DATA_MANUAL_PUBLISH.md](MARKET_DATA_MANUAL_PUBLISH.md) for the exact workflow.

- Shared source file: `data/market-quotes.json`
- Input: four official CSV files (NSE equity, BSE equity, NSE index history, BSE index history) for one matching trading date.
- Data-age check: at least 30 calendar days.
- Publishing: download the validated JSON from the app, then replace the repository file and commit to `main`.
- Audience: the same shared file is loaded by all signed-in users who have access to Markets.
- Updates: manual only; STOXOVA does not poll external quote providers.
- Status: the repository file remains empty with `status: awaiting_authorization` until written public-display and redistribution permission has been confirmed by a parent/guardian.

A 30-day lag is not a substitute for the applicable exchange/data-provider permission. Do not publish exchange data unless the applicable written terms allow the proposed public display and redistribution.
