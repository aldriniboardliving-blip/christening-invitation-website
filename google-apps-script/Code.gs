/**
 * Adreil Eiden's christening — ninong/ninang response collector.
 *
 * This script turns a Google Spreadsheet into a tiny write-only API for the
 * static invitation site. The browser posts one JSON answer per guest and this
 * script appends a row. Nothing is ever read back to the guest.
 *
 * Setup (once): see `google-apps-script/README.md`.
 */

/** Optional. Set only when this script is NOT bound to the spreadsheet. */
const SPREADSHEET_ID = "";

/** Tab that receives the answers. Created on first use. */
const SHEET_NAME = "Responses";

const HEADER_ROW = [
  "Received At (server)",
  "Name",
  "Role",
  "Answer",
  "Baby",
  "Responded At (device)",
  "Invitation Link",
  "Response ID",
];

/** Column index (1-based) of the idempotency key. */
const RESPONSE_ID_COLUMN = 8;

/**
 * Run this once from the Apps Script editor to create and format the tab.
 */
function setup() {
  const sheet = getSheet_();

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADER_ROW);
  }

  sheet.setFrozenRows(1);
  sheet
    .getRange(1, 1, 1, HEADER_ROW.length)
    .setFontWeight("bold")
    .setBackground("#f1efe6");
  sheet.autoResizeColumns(1, HEADER_ROW.length);
}

/** Health check: open the /exec URL in a browser to confirm the deployment. */
function doGet() {
  const sheet = getSheet_();

  return json_({
    ok: true,
    received: Math.max(sheet.getLastRow() - 1, 0),
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(30 * 1000);
  } catch (err) {
    return json_({ ok: false, error: "busy" });
  }

  try {
    const payload = readPayload_(e);

    if (!payload) {
      return json_({ ok: false, error: "invalid payload" });
    }

    const sheet = getSheet_();

    // A retried request must never create a second row.
    if (hasResponseId_(sheet, payload.responseId)) {
      return json_({ ok: true, duplicate: true });
    }

    sheet.appendRow([
      new Date(),
      payload.name,
      payload.role,
      payload.answer,
      payload.baby,
      payload.respondedAt,
      payload.invitationUrl,
      payload.responseId,
    ]);

    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function readPayload_(e) {
  const raw = e && e.postData && e.postData.contents;

  if (!raw) return null;

  let data;

  try {
    data = JSON.parse(raw);
  } catch (err) {
    return null;
  }

  if (!data || typeof data !== "object") return null;

  const answer =
    data.response === "accepted"
      ? "Accepted"
      : data.response === "declined"
        ? "Declined"
        : "";

  const name = clean_(data.name, 120);

  if (!answer || !name) return null;

  return {
    responseId: clean_(data.responseId, 80),
    name: name,
    role: clean_(data.role, 40),
    answer: answer,
    baby: clean_(data.babyName, 120),
    respondedAt: clean_(data.respondedAt, 40),
    invitationUrl: clean_(data.invitationUrl, 500),
  };
}

/** Trim, cap the length, and neutralise spreadsheet formula injection. */
function clean_(value, maxLength) {
  if (value === null || value === undefined) return "";

  let text = String(value)
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    .slice(0, maxLength);

  if (/^[=+\-@]/.test(text)) {
    text = "'" + text;
  }

  return text;
}

function hasResponseId_(sheet, responseId) {
  if (!responseId) return false;

  const lastRow = sheet.getLastRow();

  if (lastRow < 2) return false;

  const ids = sheet
    .getRange(2, RESPONSE_ID_COLUMN, lastRow - 1, 1)
    .getValues();

  return ids.some((row) => row[0] === responseId);
}

function getSheet_() {
  const spreadsheet = getSpreadsheet_();

  return (
    spreadsheet.getSheetByName(SHEET_NAME) ||
    spreadsheet.insertSheet(SHEET_NAME)
  );
}

function getSpreadsheet_() {
  if (SPREADSHEET_ID) {
    return SpreadsheetApp.openById(SPREADSHEET_ID);
  }

  const active = SpreadsheetApp.getActiveSpreadsheet();

  if (!active) {
    throw new Error(
      "Bind this script to the spreadsheet, or set SPREADSHEET_ID at the top of the file.",
    );
  }

  return active;
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
