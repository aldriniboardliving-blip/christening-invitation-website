# Adreil Eiden — Christening Invitation

A static Next.js invitation site with personalized ninong/ninang links.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export into ./out
npm run lint
npm run typecheck
```

All family content (names, venues, dates, photos) lives in
`src/config/invitation.ts`.

## Godparent responses

When a ninong or ninang presses **Yes, I would be honored** or **Sorry, I
cannot accept**, the answer is:

1. shown immediately in a confirmation card,
2. saved in the guest's `localStorage` so the card survives a reload, and
3. appended to the family's Google Spreadsheet for monitoring.

The site is a static export (`output: "export"`), so there is no Next.js server
to host an API route. Delivery goes through a small **Google Apps Script Web
App** bound to the spreadsheet — no server, no API keys in the bundle.

```
Browser ──POST text/plain JSON──▶ Apps Script /exec ──appendRow()──▶ Google Sheet
```

### Configure it

1. Follow [`google-apps-script/README.md`](./google-apps-script/README.md) to
   add `Code.gs` to the spreadsheet and deploy it as a Web App.
2. Give the site the resulting `/exec` URL in **one** of two places:

   **Recommended — `public/godparent-endpoint.json`** (committed, works on any
   host, editable directly on GitHub):

   ```json
   {
     "endpoint": "https://script.google.com/macros/s/<deployment-id>/exec"
   }
   ```

   **Or a build-time variable** (`NEXT_PUBLIC_GODPARENT_RESPONSE_ENDPOINT`) in
   `.env` for local builds, and in the Vercel project settings for the live
   site — `.env` is gitignored, so Vercel does not read it.

   The JSON file is used only when the variable is empty.

3. Redeploy. Without an endpoint the buttons still work and the answer is
   stored on the device only; the confirmation card says so.

### Safety

- The script is write-only: it appends rows and never returns guest data.
- The sheet stays private and is never published to the web.
- Retries are idempotent — every answer carries a `Response ID` and the script
  ignores an id it has already written, so a flaky connection cannot duplicate
  a row.
