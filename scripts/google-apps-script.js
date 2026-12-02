/**
 * Deploy this as a Google Apps Script web app bound to your spreadsheet.
 *
 * Setup:
 * 1. Create a spreadsheet with three tabs: "Waitlist", "Newsletter" and "Contact"
 * 2. Waitlist headers (row 1): Timestamp | Name | Email | Phone | City
 * 3. Newsletter headers (row 1): Timestamp | Email
 * 4. Contact headers (row 1): Timestamp | Name | Email | Phone | I am a | Message | Page
 * 5. Extensions -> Apps Script -> paste this file -> Deploy -> New deployment -> Web app
 *    (or Manage deployments -> edit the existing one -> Version: New version, to keep the same URL)
 * 6. Execute as: Me | Who has access: Anyone
 * 7. Copy the web app URL into GOOGLE_SHEETS_WEB_APP_URL in .env.local
 */

function getISTTimestamp() {
  return Utilities.formatDate(new Date(), "Asia/Kolkata", "dd/MM/yyyy, HH:mm:ss") + " IST";
}

var SHEETS = { waitlist: "Waitlist", newsletter: "Newsletter", contact: "Contact" };

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var params = e.parameter;
    var sheetName = SHEETS[params.sheet];
    if (!sheetName) return json({ success: false, error: "Unknown sheet: " + params.sheet });

    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = spreadsheet.getSheetByName(sheetName);
    if (!sheet && sheetName === "Contact") {
      // Create the Contact tab the first time it's needed.
      sheet = spreadsheet.insertSheet("Contact");
      sheet.appendRow(["Timestamp", "Name", "Email", "Phone", "I am a", "Message", "Page"]);
    }
    if (!sheet) return json({ success: false, error: "Sheet not found: " + sheetName });

    var ts = params.timestamp || getISTTimestamp();
    if (sheetName === "Waitlist") {
      sheet.appendRow([ts, params.name || "", params.email || "", params.phone || "", params.city || ""]);
    } else if (sheetName === "Contact") {
      sheet.appendRow([
        ts,
        params.name || "",
        params.email || "",
        params.phone || "",
        params.role || "",
        params.message || "",
        params.page || "",
      ]);
    } else {
      sheet.appendRow([ts, params.email || ""]);
    }

    return json({ success: true });
  } catch (error) {
    return json({ success: false, error: String(error) });
  }
}
