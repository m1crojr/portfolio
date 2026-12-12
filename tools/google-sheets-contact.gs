/* Contact form -> Google Sheet.
   Paste this into Extensions > Apps Script of the sheet that should collect the answers, then
   Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.
   Copy the web app URL (it ends in /exec) into settings.sheetEndpoint in assets/js/content.js.
   The URL only lets people add a row; it gives no read access to the sheet. */

const SHEET_NAME = "Contact";
const COLUMNS = ["Received", "Need", "Other", "Project size", "Role", "WhatsApp", "Name", "Page"];
const FIELDS = ["need", "other", "size", "role", "whatsapp", "name", "page"];
const MAX_LENGTH = 300;

function sheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/* a leading = + - or @ would run as a formula in the sheet, so it is quoted */
function clean_(value) {
  const text = String(value || "").slice(0, MAX_LENGTH);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function doPost(e) {
  const params = (e && e.parameter) || {};
  if (!params.whatsapp) {
    return ContentService.createTextOutput("missing number");
  }
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet_().appendRow([new Date()].concat(FIELDS.map((f) => clean_(params[f]))));
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}
