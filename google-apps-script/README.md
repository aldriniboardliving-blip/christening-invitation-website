# Ninong / Ninang response collector (Google Apps Script)

The invitation is a **static export** (`output: "export"` in `next.config.ts`),
so the site has no Next.js server that could host an API route. Instead the
browser posts each answer straight to a Google Apps Script Web App that is
bound to your spreadsheet. Apps Script appends the row, so the sheet is the
database and there is no server to maintain.

```
Browser ──POST text/plain JSON──▶ Apps Script /exec ──appendRow()──▶ Google Sheet
```

## 1. Add the script to your spreadsheet

1. Open your spreadsheet:
   <https://docs.google.com/spreadsheets/d/1f6UOrK6CF73G0jAwM8s4EDNXl1b0bJp5UaYDuowoF5I/edit>
2. **Extensions → Apps Script**.
3. Delete the sample `myFunction`, then paste the contents of
   [`Code.gs`](./Code.gs) into the editor and save.

## 2. Create the `Responses` tab

1. In the editor, choose the `setup` function from the function dropdown.
2. Click **Run** and approve the permission prompt (Google shows a
   "Google hasn't verified this app" warning — click **Advanced → Go to …
   (unsafe)**; this is your own script, not a third-party app).
3. Back in the spreadsheet a `Responses` tab now has its header row.

## 3. Deploy the Web App

1. In the editor: **Deploy → New deployment**.
2. Select type **Web app**.
3. Set:
   - **Description:** `Christening responses v1`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
     (`Anyone` is required so guests who are not signed in to Google can post.
     The URL is unguessable and the script only appends rows.)
4. Click **Deploy**, then copy the **Web app URL**. It ends with `/exec`.

> If you later change `Code.gs`, use **Deploy → Manage deployments → Edit
> (pencil) → Version: New version → Deploy**. Editing the code alone does not
> update the live URL.

## 4. Point the site at the deployment

The site runs on Vercel and builds from Git. A local `.env` file is **not**
committed, so the live build never sees it. Use the committed runtime file
instead — it works on any host and needs no dashboard configuration:

**`public/godparent-endpoint.json`**

```json
{
  "endpoint": "https://script.google.com/macros/s/AKfy…/exec"
}
```

Commit/push (or edit the file directly on GitHub) and the site rebuilds. Because
the endpoint is read at runtime, you can also change it later without touching
the build.

If you prefer an environment variable, set
`NEXT_PUBLIC_GODPARENT_RESPONSE_ENDPOINT` in **both** your local `.env` and
**Vercel → Settings → Environment Variables**, then redeploy. The JSON file is
tried only when the variable is empty.

Local build check:

```bash
npm run build
```

## 5. Verify

- Open the `/exec` URL in a browser. You should see
  `{"ok":true,"received":0}`.
- Open a personalized invitation, press **Yes, I would be honored**, and check
  the `Responses` tab. A row should appear within a second or two.
- Open the same link in a private window and answer again — a second row
  appears, as expected (each guest device is a separate response).

## What the sheet receives

| Column | Example |
| --- | --- |
| Received At (server) | `2026-12-20 14:02:11` |
| Name | `Aries Lindres` |
| Role | `Ninong` |
| Answer | `Accepted` / `Declined` |
| Baby | `Adreil Eiden B. Vacal` |
| Responded At (device) | `2026-12-20T06:02:10.884Z` |
| Invitation Link | `https://…/invitation/aries-lindres/` |
| Response ID | UUID, used to ignore retries |

## Privacy notes

- Only the guest's name, role, answer, and the link they opened are stored.
  No email addresses, no IP addresses, no cookies.
- The sheet stays private; it is never published. Only you can open it.
- The endpoint URL is public in the page bundle. That is unavoidable for a
  static site, so the script is deliberately write-only: `doGet` returns a
  count, never any guest data.
- Formula injection is neutralised before writing (`=`, `+`, `-`, `@` are
  prefixed with `'`).
