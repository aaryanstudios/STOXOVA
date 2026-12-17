# FinSim India — account data sync setup

FinSim saves each signed-in user's personal app data in Cloud Firestore. Guest workspaces are session-only: they are held in memory and discarded when the page is closed or refreshed. Guest data is not written to local storage or Firestore.

## What is saved for signed-in accounts

The app writes one private document per Firebase Authentication UID:

`users/{uid}`

The document contains the user's watchlist, completed portfolio transactions, manual price entries, market-data import metadata, and dashboard/chart/settings preferences. Portfolio performance is recalculated from the saved transactions and available price history.

Quote caches are not saved as account data because they are market snapshots and may become stale. FinSim reloads market data separately.

Existing per-user local account data from earlier FinSim versions is imported into Firestore the first time a signed-in user opens the updated app and the Firestore document does not exist. That old local account record is removed only after the Firestore save succeeds. Guest records are not migrated.

## One-time Firebase setup

1. Open the Firebase Console: https://console.firebase.google.com/
2. Select the existing project **finsim-india-d3498**.
3. Open **Build → Firestore Database** and create the database if one does not exist yet. Choose the production mode option.
4. In a terminal opened at the FinSim repository folder, make sure Firebase CLI is installed and signed in:
   `firebase login`
5. Deploy the included owner-only rules:
   `firebase deploy --only firestore:rules --project finsim-india-d3498`
6. Open FinSim India, sign in with Google or GitHub, and wait for the account to load. Make a small preference change or add a watchlist item, then reload the site to verify the data returns.

The repository includes `firebase.json` and `firestore.rules`. The rules allow an authenticated user to access only `users/{their-own-UID}`; they block public reads and cross-account access.

## Important behaviour

- Signed-in users: account data and preferences are saved to Firestore and loaded again on sign-in, including on another device using the same account.
- Guest users: changes exist only for the current page session. Reloading or leaving discards them.
- If Firestore has not been created, the SDK cannot load, or the security rules have not been deployed, FinSim shows a storage error and does not overwrite existing cloud account data.
- Firestore data is private to the authenticated UID under the provided rules. Do not loosen these rules to public read/write.
- The Firebase web configuration in `index.html` identifies the project; it is not a substitute for Firestore security rules.

## Clear account data

The Settings page's **Clear account data** action deletes the signed-in user's Firestore document. For a guest, it clears only the current in-memory session.
