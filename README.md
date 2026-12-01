# RealTrack

A private, local-first, mobile single-page price watchlist. No framework, account, analytics, or third-party JS. The initial watchlist is empty.

## Open on iPhone

Open [RealTrack](https://samueldovgin.github.io/Real-Real-Tracker/) in Safari, tap Share, then choose Add to Home Screen. Enable Open as Web App if shown. After the first online visit, the interface and saved history can open offline. Safari and the home-screen app may store their watchlists separately. Use export and import to move a watchlist.

GitHub Pages serves the files from `main` at `/ (root)`. Keep browser session captures and private watchlist backups outside the repository.

## Use
- `+`: paste a The RealReal product link. RealTrack decodes recognized Base36 suffixes locally, including for links already on your watchlist. For example, `xsttw` becomes `56772356`. You can also enter a numeric product ID manually. Use **Record** to log a price at any time.
- `Refresh`: one request for active listings with numeric IDs, after you enable permitted access in Menu → API settings. The query includes name, designer, URL, image, prices, availability and obsession count. It also asks for condition, description, attributes (size, color, measurements and condition notes), category, return policy and any current promotion. No background requests or retries.
- The RealReal returned HTTP 403 to a CORS preflight from the GitHub Pages origin on November 28, 2026. Direct refresh is currently blocked there. The GraphQL query was checked against the supplied schema and still needs a live test from an allowed origin. The condition and detail fields match the ones The RealReal's own product-page and quick-view queries request (checked December 1, 2026).
- If live refresh fails, use `Menu → Import GraphQL response` for permitted data you already obtained. It accepts a product list (`data.products.edges`) or a single product (`data.product`, the shape of product-page and quick-view responses). Supply the observation date/time. You can also enter a price manually using `Record` below each listing. Existing history is not overwritten on failed refresh. A missing response ID is not assumed to be sold. If a response reports an error alongside usable data, the prices and details it returned are still saved and the error is shown.
- Each successful snapshot is retained with its UTC timestamp. Charts show the last observation for each local calendar day (dates use the viewing device's timezone); horizontally scroll older points. The digest's **Price drops** section compares today's most recent price to the last observed earlier calendar day and displays the baseline date. Same-day refreshes keep that baseline.
- Tap a listing to see every saved observation, newest first, with its exact local timestamp, price, change since the preceding observation, and any other fields recorded at the time. Open the original listing or archive it from the same panel.
- The same panel shows **Condition & details** once a refresh or import includes them. These include the condition grade and notes, size, color, measurements and other attributes, the description, category, return policy and any promotion. The card shows the condition grade beside the SKU. A later response that leaves a field out keeps the saved value. An ended promotion clears.
- A **Promotion** is an extra, temporary offer The RealReal applies to that one item, on top of any markdown. It shows the offer, the item's price with it, and the checkout code if one is needed, for example "Extra 20% Off: $292.00 with code …". Most items have none. A markdown ("Now 25% off") is different: it's already in the current price. Because promotions are rare and short-lived, every refresh or import records the promotion it saw on that observation. Ended promotions therefore stay in the listing's history, and the AI deal check lists them with the dates they were seen.
- **Menu → Copy AI deal check** opens two options side by side. Each copies one block of text: instructions for an AI assistant plus every active, unsold listing with its price history, condition, details and up to five photos.
  - **One by one:** the assistant researches one listing per reply, in depth. Reply "continue" for the next.
  - **All at once:** every listing comes back in one reply, researched just as deeply. It takes longer and works best in the assistant's deep research mode.

  Paste the text into Gemini, ChatGPT or Claude with web search on. The assistant grades each price from S to F against sold prices for comparable items, with links.
  - Comps are labeled by tier: exact model, same brand in a similar style, or other brands. Fair value comes from the exact model whenever any sales exist.
  - A new-with-tags sale is a ceiling for a used item, and a worn one is a floor.
  - Each listing carries two Poshmark sold-listings search links, one for brand and name and one for the brand alone, because eBay's sold filter needs a login. The links are ready-made because AI browsers often refuse links they build themselves.
  - With only a new-with-tags sale, the assistant sizes the discount for wear from real used sales instead of guessing.
  - Price targets include the markdown from RealReal's original price needed to reach them.
  - When the listing text and photos disagree, the photos win.
  - Confidence depends on how many sales of the exact model it found, and Low is a last resort.

  If automatic copying is blocked, the dialog shows the text to copy. Each copy remembers when it was made. The next copy includes each listing's price at that time and marks listings added since. It also asks the assistant to note price changes and show how grades and rankings moved. Pasting shares your listings and desired prices with that AI service. See [AI-DEAL-CHECK-PLAN.md](AI-DEAL-CHECK-PLAN.md).
- Every listing's panel has an **AI deep dive** button next to **Archive**, including archived and sold listings. It copies a prompt that researches just that item exhaustively. The prompt aims for at least five exact-model comps, three of them sold, and looks for the exact piece's earlier listings and original retail. It grades the price on the same S-to-F scale and gives the price that would earn a B, an A and an S. For a sold listing, it grades the last price before the sale to show whether it was worth it. If copying is blocked, the deal check dialog shows the text to copy. A deep dive doesn't change the date the next full deal check compares against.
- To track a target, enter a **Desired price** in the listing details and tap **Save**. Every daily drop for an active, unsold item appears under **Price drops**. Drops at or below the desired price get a star. Other items at or below their target appear under **Desired prices met**. To clear a target, empty the field and save.
- Confirmed sales show a **Sold** badge on the listing and appear at the top of the daily digest until archived or confirmed available again. Use **Archive** on the sold card or digest alert to open the standard confirmation.
- Archive removes an item from the active watchlist and refreshes while retaining its history. Use **Restore** on the listing row in **Menu → Archive** or in its history.
- To try the sold flow, load [the sold-listing demo](realtrack-demo-sold-listing.json) through **Menu → Import backup (merge)**. The demo uses a sample ID and a sale observation with no new price.
- Export all data as JSON and import on another device. Import matches by product ID or listing link and merges by observation timestamp, keeping newer archive/metadata state and the latest desired price change. Permission is local and not transferred. Backups may contain personal shopping interests; keep them private.

## Data/storage
LocalStorage key `realtrack.v1`. All saved prices are integer USD cents. The app keeps all successful observations. Condition and item details are stored once per listing with the time they were saved, not per observation, and are included in backups. When merging, the newer details win, and an older out-of-order import only fills empty fields. Promotions are also kept on each observation. The time of the last AI deal check copy is stored and backed up too, and merging keeps the later one. Browser storage can be cleared or evicted on iOS and has capacity limits. Export regular backups. No cloud synchronization. Images load directly from the RealReal image host when online; image files are not included in backups. Listing links open The RealReal in a new tab when a valid URL is known.

## Limitations
- Live API batch limits and reliability remain unverified.
- No automatic tracking, push notification, or price predictions. Digest is an in-app notification.
- The Base36 URL format is inferred from captured listings. When using a detected ID, GraphQL refresh and import require the response to include a matching listing URL before saving prices. If a link has an unrecognized suffix, enter its numeric ID manually or use **Record**. Images are populated when included in a GraphQL response.
- Daily boundaries follow the viewing device timezone. Importing across timezones may shift a snapshot's day.
- Shop-page product cards return only the condition grade, size, color and gender as attributes. Product-page and quick-view responses add the description, measurements and condition notes. Until a live refresh is tested, it's unverified which set the watchlist's product list query returns.
- The RealReal shows a "Press & Hold" bot check on product pages to automated browsers, so an AI assistant may not be able to open listing links. The deal check sends the saved details for that reason.
