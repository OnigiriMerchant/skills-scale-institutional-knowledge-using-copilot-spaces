/**
 * AI Onboarding Express — internal hosting via Google Apps Script.
 *
 * Serves the self-contained platform to people in your Google Workspace
 * organization, and (optionally) collects participants' progress passports
 * into a Google Sheet you own.
 *
 * SETUP (see README.md for the full step-by-step):
 *   1. In this Apps Script project, create an HTML file named exactly: index
 *      and paste the entire contents of onboarding/dist/index.html into it.
 *   2. Optional progress collection: create a Google Sheet, copy the long ID
 *      from its URL (docs.google.com/spreadsheets/d/<THIS_PART>/edit),
 *      and paste it below.
 *   3. Deploy > New deployment > Web app
 *        Execute as:      Me
 *        Who has access:  Anyone within [your organization]
 */

// Optional: paste your collection Sheet ID between the quotes.
// Leave empty to disable collection (participants copy-paste instead).
var SHEET_ID = '';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('AI Onboarding Express')
    // Required so the page can be embedded inside a Google Sites page.
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Called from the platform's "Submit to facilitator" button.
 * Appends one row per submission: timestamp, submitter email, passport text.
 * The button only appears when the page is served by this script.
 */
function submitPassport(text) {
  if (!SHEET_ID) {
    throw new Error('Collection is not configured (SHEET_ID is empty).');
  }
  if (typeof text !== 'string' || !text.trim()) {
    throw new Error('Empty submission.');
  }
  // Keep rows sane even if something unexpected is sent.
  var clean = text.substring(0, 10000);
  // Within the same Workspace org, this identifies who submitted.
  var email = '';
  try { email = Session.getActiveUser().getEmail() || ''; } catch (e) { /* leave blank */ }
  SpreadsheetApp.openById(SHEET_ID)
    .getSheets()[0]
    .appendRow([new Date(), email, clean]);
  return 'ok';
}
