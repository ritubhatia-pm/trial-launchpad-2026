# Prototype controls and feedback

## Share links

- Add `?prototype=1` to any prototype URL to show prototype controls.
- Add `&comments=1` to open directly in comment placement mode.
- Use **Copy clean link** to share the prototype without controls.
- Use **Copy review link** to share the current screen with controls.

Comments are grouped by prototype version and named screen. Pins from one screen do not appear on another screen.

## Google Sheet setup (one time, about 3 minutes)

1. Create a new Google Sheet, for example **Trial Launchpad prototype comments**.
2. Open **Extensions > Apps Script**.
3. Replace the editor contents with [`scripts/google-sheet-comments.gs`](../scripts/google-sheet-comments.gs) and save.
4. Select **Deploy > New deployment**, then choose the type **Web app**.
5. Set **Execute as** to **Me** and **Who has access** to **Anyone**.
6. Select **Deploy**, authorize the script, and copy the **Web app URL** (ends in `/exec`).
7. Put the URL in `.env.production`:

   ```text
   VITE_COMMENTS_SHEET_URL=https://script.google.com/macros/s/your-deployment-id/exec
   ```

8. Run `npm run build` and publish. The published site uses the committed `dist/`, so the URL must be present at build time.

Every comment lands as a row in the **Comments** tab: author, comment, screen, target text, and page URL. Deleted comments stay in the sheet with a `deleted_at` time.

## How it behaves

- Reviewers enter a display name once. Their browser gets a random reviewer ID.
- Everyone with a review link sees all comments for the screen; pins refresh every 15 seconds.
- Reviewers can edit or delete only comments made from their own browser.
- This is light protection for a feedback prototype, not authentication. Anyone with the Apps Script URL can add rows.
- Without `VITE_COMMENTS_SHEET_URL`, comments are saved in the current browser only and the comment panel says so.

## Updating the script

After changing the Apps Script code, use **Deploy > Manage deployments > Edit > New version** so the same URL keeps working.
