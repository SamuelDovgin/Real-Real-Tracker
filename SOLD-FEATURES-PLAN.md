# Sold listings, archive shortcuts, and digest alerts

## Sold label on listings

- Show a high-contrast **Sold** badge over the listing thumbnail on the active watchlist. Keep it visible when the image is missing or fails to load. Use readable text and include the status in the accessible listing label.
- Give the entire sold watchlist card a light red background and a soft red border so it stands out while scrolling.
- Show **Sold** beside the listing name in Archive and in the history dialog. Keep the last recorded price and chart visible for reference.
- Base the badge and digest on the same availability history. A confirmed sale remains visible through manual price entries or responses that omit availability. A later, explicitly available observation clears it. Verify the source’s sale-specific availability values against the schema or a permitted response fixture before implementation. Missing listings, failed refreshes, and generic unavailability should leave the existing sale status alone.

## One-tap access to Archive and Restore

- Add a visible **Archive** button to each active sold card, outside the button that opens history. One tap opens the same confirmation used in listing history. Confirming moves the listing to Archive, removes it from future refreshes, and preserves its complete history.
- Keep **Restore** visible on each row in **Menu → Archive** and add the same action to archived listing history. One tap returns the listing to the watchlist. Its last confirmed availability and history carry over, and it becomes eligible for refresh again.
- Route both actions through the existing archive state update. Update the card, Archive count, and digest together after a successful save. Leave the current view and listing state intact if saving fails.

## Sold alerts at the top of the daily digest

- Add a **Sold items** section at the very top of the daily digest, above **Price drops**, whenever there is an active sold listing. Show the listing name and a direct **Archive** button that opens the shared confirmation. Tapping the listing name jumps to its watchlist card.
- Show one alert per active sold listing, with the most recently detected sales first. Keep alerts visible across days until the listing is archived or confirmed available again. Restoring a listing that is still sold brings its alert back.
- Keep the existing daily price-drop baseline and price-drop count. Hide the sold section when it is empty and omit currently sold listings from the price-drop list so they appear only once in the digest.

## Implementation notes

`index.html` already saves availability on priced observations from live refresh and GraphQL import. The current response parser skips entries without a valid final price. Support verified availability-only observations so a sold listing can be flagged even if its final price is missing. Keep their timestamps in history and backups, and use only priced observations for charts, last price, and price-drop comparisons. Existing backups with availability on priced observations should work without manual edits. Preserve the URL match required for IDs inferred from listing links.

Reuse the existing archive confirmation in `renderHistory()` and the existing state update in `changeArchive()`. Render the sold section ahead of the current price-drop heading in the daily digest. Verify the card and digest actions are separate from their listing links and remain easy to tap on a narrow iPhone viewport.

## Acceptance checks

- A confirmed sale from refresh or import shows a badge and one alert above price drops, including when the response has no final price. A manual price entry, a repeated sold observation, or an out-of-order older import leaves the current sold state and first observed sale time intact unless the import supplies earlier evidence for that same sold period.
- A missing response ID, an unverified listing, a failed refresh, or generic unavailability cannot create a sold alert. A later explicit availability observation clears the badge and alert. A subsequent confirmed sale starts a new sold period.
- The card and digest shortcuts open the normal confirmation. Cancel leaves the listing in place. Confirm removes it from the watchlist and digest while retaining its history in Archive. Restore from either Archive view returns it in one tap, with the badge and alert if it is still sold.
- Existing backups still load, new backups preserve availability-only observations, and price history and daily price drops continue to use priced observations. The Sold badge stays readable with a missing image and on a narrow screen.
