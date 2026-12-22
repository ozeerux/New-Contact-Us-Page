/**
 * Farabi Clinics — website leads → Google Sheet
 *
 * 1. Open the leads Google Sheet → Extensions → Apps Script → paste this file.
 * 2. Deploy → New deployment → type "Web app" → Execute as: Me → Who has access: Anyone → Deploy.
 * 3. Copy the web-app URL and set it as NEXT_PUBLIC_LEADS_ENDPOINT
 *    (in .env.local for localhost, and in Netlify → Site settings → Environment variables), then rebuild.
 *
 * Each form submission adds one row to the "Website Leads" tab.
 * Status / Result / Notes are left empty for the sales team.
 */
const SHEET = "Website Leads";
const HEADERS = ["Date", "Source", "Campaign", "Ad name", "Name", "Phone", "Region", "Service", "Language", "Page", "Status", "Result", "Notes"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || "{}");
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
    if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
    sh.appendRow([d.date, d.source, d.campaign, d.ad, d.name, "'" + d.phone, d.region, d.service, d.lang, d.page, "", "", ""]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
