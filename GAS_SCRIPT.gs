// ── BACKEND BUILD STAMP ─────────────────────────────────────────────────────
// Bump this string on every push to GAS_SCRIPT.gs and returned via
// getAppSettings so the app's Settings page can show which backend build is
// actually LIVE. Pushing this file to GitHub does NOT update the running
// script — that always requires a manual Deploy → New Deployment in the Apps
// Script editor. Comparing this value against the date below is the fastest
// way to tell whether a fix (e.g. the navVisibility KNOWN_TABS fix) is really
// deployed or just sitting un-deployed in source.
const GAS_BUILD = 'not stamped'; // the deploy Action replaces this line with the deploy date/time and commit on every release

// Litterae: messages between anyone with an Access Level ("Litterae" sheet)
const MSGS_ID = '1y0Rx6RAouhsN_mQs9mwlPtZBSt_CS2ezKncmwsodZVY';

// ── SHEET IDs ────────────────────────────────────────────────────────────────
const SITES_ID  = '1fs9T_fhevN-6_NgaDV941-RaQMC5mF52yc8eDitgsJc';
const HUMANS_ID = '19s6gQeFJWeVcAezkE1Lg6MJcZ3C8-h-IdWmZUDT5cHk';
const CFILTERS_ID = '1j-1huz-pHeJZG93uOh6SkU_EA6KwuoppowpBPmPfnV8'; // "Ranger Rover Filters" (tabs: Main Filter, Sheets)
const CHORES_ID = '13PV1ahdjdelyT3iaZRmpunqKmIb8NjsNOs6Hw_Jw1Yo';
const PLANTS_ID = '1FFhvdCupYlTJnPQIyGwWDRmHtuhqKFi2whK9BgjSdHk';
const THREADS_ID = '1Kbo6dWwrIq5EHyeGc5dhJrnBcj9ptTUTbvNCaXif6xU'; // Threads folder > Threads sheet (tab "Threads": ID, Name, Content)
const MEMOS_ID  = '13Sx_kJejX0gJ3FtnlCtnizr9Bjcna-ekvKe9q0U85ug';
const MASTER_SCHOOLS_ID = '1j1vjThg9FV0dj-qMP3RM8T_Lr-ujR2r6vANqhMPoFm8'; // full LA-area schools database used by "Add New Site" search

// ── FORMS (Operations > Forms) ────────────────────────────────────────────────
const FORMS_ID        = '1H0Mc9kX6XQElVMkq_ALUexEMlof6sAMYiUir8MpObEE'; // "Rover Forms" spreadsheet
const FORMS_TAB        = 'Forms';
const FORMS_PDF_FOLDER = '1yEYFzstRy9JC3N6zYWBnYqzyeguFpI_4'; // "PDF DERIVED FROM" folder
// Each form instance (row) tracks its own most-recently generated PDF, rather
// than a separate growing log — regenerating overwrites these two columns.
const FORMS_PDF_URL_COL  = 'PDF Generated';
const FORMS_PDF_DATE_COL = 'PDF Generated Date';

// Forms-sheet columns that are Yes/No questions, in the same order as the
// {{Q1_YESBOX}}/{{Q1_NOBOX}} .. {{Q6_YESBOX}}/{{Q6_NOBOX}} tokens in the template doc.
const FORMS_YESNO_COLS = [
  "Does the project involve campus greening (tree planting, gardens, etc)?",
  "Does the project impact asbestos or lead-containing materials (such as paint)?",
  "Does the project involve sustainable products or technologies?",
  "Does the project use chemicals or involve playground equipment?",
  "Does the project require OEHS environmental review?",
  "Does the project impact emerging technologies systems or products not covered by the District's current specifications?"
];
// Forms-sheet columns that map to {{Token}} merge fields in the template body.
// Values are the plain token text (no braces) — matching is done via
// _tokenPattern() below, which tolerates case differences, stray whitespace,
// and a missing brace, since Tomas hand-edits these templates directly now.
const FORMS_TEXT_COL_TOKENS = {
  'School':              'SchoolName',
  'Principal':           'PrincipalName',
  'CPM':                 'CPMName',
  'Date of Event':       'DateOfEvent',
  'Project Proponent':   'ProjectProponent',
  'Project Description': 'ProjectDescription',
  // Independent Contractor Agreement (Forms tab columns Tomas added for this form) —
  // 'Date' is the shared generic column, filled in per-instance same as any other field.
  'Date':                'Date',
  'RANGER NAME':         'RANGER NAME',
  'RANGER ADDRESS':      'RANGER ADDRESS',
  'START DATE':          'START DATE',
  'END DATE':            'END DATE',
  'UNIT COST':           'UNIT COST',
  'FULL DAY UNIT COST':  'FULL DAY UNIT COST',
  'RANGER EMAIL':        'RANGER EMAIL',
  'Ranger Number':       'RANGER NUMBER'
};

// Forms tab columns that belong ONLY to a specific template's fill-out screen —
// used by the frontend to show a filtered field set per templateName instead of
// every column in the shared Forms tab. Templates not listed here (e.g. Project
// Approval Tracking Sheet) keep the old "show every textCol" behavior.
const FORMS_TEMPLATE_FIELDS = {
  'Independent Contractor Agreement': [
    'Form Name', 'Date', 'RANGER NAME', 'RANGER EMAIL', 'RANGER ADDRESS',
    'START DATE', 'END DATE', 'Ranger Number', 'UNIT COST', 'FULL DAY UNIT COST',
    'Send Record to', 'Email note'
  ]
};

// Fields prompted for ONCE before a Data > People bulk "Send a Form Record"
// batch creates its records, rather than left blank per-record for someone
// to fill in N times afterward. Templates not listed here skip this step
// entirely and create records immediately (old behavior).
const FORMS_BULK_SHARED_FIELDS = {
  'Independent Contractor Agreement': ['START DATE', 'END DATE', 'Email note']
};

// ── DRIVE FOLDER IDs (images) ─────────────────────────────────────────────────
const SITES_IMG_FOLDER  = '1ShOd2m9UzPjuftceOeL2MdeYvkug4haU';
const HUMANS_IMG_FOLDER = '1PsqHbWRwurrVEpwhT-iRNGhjlf9jPgUx';
const CHORES_IMG_FOLDER = '1f_B10hFEsPg5WUHwpcbS86lq2EcPu_si';
const SCHEDULES_FOLDER  = '1QJ9PxuI9o1MoBd-_89B36xP4NSwa4KpN';
const ITEM_IMG_FOLDER   = '1cbPd2FInZJvZY2pDiWBmwDRd4u_H-PlB'; // "Item Images" (parent)
// One subfolder per Items All image column: Image 1 -> "Item Images 1", Image 2 -> "Item Images 2", Image 3 -> "Item Images 3"
const ITEM_IMG_FOLDERS  = ['1qcKSbRCk7QtH_9CKS8rhRmxTfNRHxq4q', '1V8QbP-5uqLzPtFX718hVdJVoSjPMNil8', '1vsf3Bt4e7LT5ocVaP2ZTIZGbQqw3WPdf'];
const INFO_SHEET_ID     = '14Z6I1lPXGlI83NKo1ko7KX1S8GqxDCajv6EbQTyS690'; // "Information Files" tracking sheet (ID, Name, Description, Type 1, Type 2, Type 3)
const PROJECTS_ID       = '1i0cUEIzd8M_5LXSvc8NgDcUeGPYEuCJYRCSOqhNjYcg'; // Project Rover sheet, tab "Projects"
const INFO_FILES_FOLDER = '1x8zbWU-t4KJHtNuoj5VqpBtvcJRdMHDI'; // Items All > "Link to information file"
// Inside it: "Static Documents" and "Dynamic Documents", each with a "Templates" subfolder
// (templates are for copying and are never listed in the app). The folder a doc sits in
// is what makes it static or dynamic.
const INFO_STATIC_FOLDER  = '1X5ElYK0ryJCAxiLSn0AkV3E9eeCOYM4E';
const INFO_DYNAMIC_FOLDER = '1pUC83rJHyV_zpHL2g_JTb-cVIDGFXP1j';
// Starter docs ("Templates" folders): Enrich LA letterhead. The dynamic one also carries the Tokens sidebar script.
const INFO_STATIC_TEMPLATE  = '1gUkeytAmtv1fZqjrYnkbxX9UpmPjkofHj-9KIQV5akI';
const INFO_DYNAMIC_TEMPLATE = '1zcMZ2yPPicl118gX-_rzOp4SnLr2ruNZmHd11LMQ5eI';

// ── DRIVE FOLDER IDs (sensitive Ranger documents) ─────────────────────────────
// These folders are intentionally NOT set to "anyone with link" — files stay
// restricted to whoever the folder is already shared with (see
// handleUploadHumanDoc). The script writes into them under its own "Execute
// as: Me" identity, so end users never get Drive-level access.
const HUMANS_W9_FOLDER       = '1bGprCIDIYBoRd0-gXBD6EVlAwV-BbRii';
const HUMANS_TB_FOLDER       = '1JJgJAWD3GK-IXUjSIfh5_edO1Uv9tcW0';
const HUMANS_CONTRACT_FOLDER = '1xYFUnpOzVMM1_QpFmy2rsXOqHMUTQ8nF';
const HUMANS_MANDATED_FOLDER = '184w8NRzJ6b7c3oUjU7Jr2NiUmRhXUDaG'; // Humans Mandated Reporter Training
const HUMANS_DOC_TYPE_MAP = {
  'W9':             { folder: HUMANS_W9_FOLDER,       col: 'W9',              label: 'W9' },
  'TBTest':         { folder: HUMANS_TB_FOLDER,       col: 'TB Test',         label: 'TBTest' },
  'RangerContract': { folder: HUMANS_CONTRACT_FOLDER, col: 'Ranger Contract', label: 'RangerContract' },
  'MandatedReporter': { folder: HUMANS_MANDATED_FOLDER, col: 'Mandated Reporter Training', label: 'MandatedReporter' }
};

// Human-facing filenames for Main Image / W9 / TB Test / Ranger Contract:
// "<FirstLast><FieldLabel><M-d-yyyy>" e.g. "JennyJonesW98-20-2026.pdf" —
// slashes in the requested "8/20/2026" format aren't legal in filenames, so
// dashes are used instead. Non-alphanumeric characters in the name are
// stripped so the file always lands with a clean, predictable name.
function _humanFileNamePrefix(firstName, lastName) {
  var raw = String(firstName || '').trim() + String(lastName || '').trim();
  return raw.replace(/[^A-Za-z0-9]/g, '') || 'Human';
}
function _humanFileDateStamp() {
  return Utilities.formatDate(new Date(), Session.getScriptTimeZone() || 'America/Los_Angeles', 'M-d-yyyy');
}

// ── IMAGE COLUMNS per sheet ───────────────────────────────────────────────────
const SITES_IMG_COLS  = ['Main Image','Image 2','Image 3',
                          'Helpful Image 1','Helpful Image 2','Helpful Before Image'];
const HUMANS_IMG_COLS = ['Main Image'];
const CHORES_IMG_COLS = ['Helpful Image 1'];

// Maps a path prefix to its Drive folder ID
const IMG_PREFIX_MAP = {
  'Sites_Images/':  SITES_IMG_FOLDER,
  'Humans_Images/': HUMANS_IMG_FOLDER,
  'Chores_Images/': CHORES_IMG_FOLDER,
  'Chores_Files_/': CHORES_IMG_FOLDER
};

// ── BLOCKED COLUMNS ───────────────────────────────────────────────────────────
const BLOCKED_H = ['Comments', 'Rating 1', 'Rating 2', 'Rating 3', 'Password'];
const BLOCKED_S = ['Comments', 'AI Summary', 'AI Status', 'AI Summary Date', 'AI Summary Hash'];

// Password itself stays blocked (see BLOCKED_H) but the Data > People "All Active"
// filter needs to know whether someone has a password recorded at all, without
// ever exposing the value — so readSheet() converts it into a boolean flag.
const HUMANS_FLAG_COLS = { 'Password': 'Has Password' };

// ── PLANT FIELD CONFIG ────────────────────────────────────────────────────────
const PLANT_CARD_FIELDS = [
  'Common Name', 'Botanical Name', 'Plant type',
  'Color', 'Sun', 'Water', 'Flowering season', 'Main Image'
];
const PLANT_SEARCH_FIELDS = [
  'Common Name', 'Botanical Name', 'Alternative names',
  'Color', 'Special uses', 'Plant type'
];

// ── TEAM EMAIL SEARCH (Gmail API via service-account domain-wide delegation) ──
// Level-1-only feature: searches across enrichla.org team mailboxes for any
// thread involving a given contact email (e.g. a principal). Requires the
// service-account JSON key to be stored in Script Properties under 'gmail_sa_key'.
const GMAIL_SEARCH_TEAM_EMAILS = [
  'mauravelasco@enrichla.org',
  'recruit@enrichla.org',
  'team@enrichla.org',
  'tomasogrady@enrichla.org',
  'hillarywilliams@enrichla.org',
  'catrinaestrada@enrichla.org',
  'invoices@enrichla.org',
  'johannarecalde@enrichla.org',
  'alexaleshire@enrichla.org'
];



// ── ONE-TIME MIGRATION: Site Names → Site Keys in Chores and Humans sheets ──
// Runs on every doGet until the Script Property 'migration_site_keys_v1' = 'done'.
// Safe to re-run (idempotent): already-converted Keys are left unchanged.
function migrateSiteNamesToKeys() {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('migration_site_keys_v1') === 'done') return;

  try {
    // Build Name → Key map from Sites sheet
    var sitesData = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites').getDataRange().getValues();
    var sh = sitesData[0];
    var ski = sh.indexOf('Key');   // col A
    var sni = sh.indexOf('Name');  // col B
    if (ski === -1 || sni === -1) return;

    var nameToKey = {};
    var allKeys   = {};
    for (var r = 1; r < sitesData.length; r++) {
      var k = String(sitesData[r][ski] || '').trim();
      var n = String(sitesData[r][sni] || '').trim();
      if (k) allKeys[k] = true;
      if (k && n) nameToKey[n.toLowerCase()] = k;
    }

    // ── Migrate Chores sheet: Site column ────────────────────────────────────
    var choresSheet = SpreadsheetApp.openById(CHORES_ID).getSheetByName('Chores');
    var choresData  = choresSheet.getDataRange().getValues();
    var ch = choresData[0];
    var csi = ch.indexOf('Site');
    if (csi > -1) {
      for (var cr = 1; cr < choresData.length; cr++) {
        var val = String(choresData[cr][csi] || '').trim();
        if (!val) continue;
        if (allKeys[val]) continue; // already a Key — skip
        var resolved = nameToKey[val.toLowerCase()];
        if (resolved) {
          choresSheet.getRange(cr + 1, csi + 1).setValue(resolved);
          Logger.log('Chores migration: row ' + (cr+1) + ' "' + val + '" → "' + resolved + '"');
        }
      }
    }

    // ── Migrate Humans sheet: School column ──────────────────────────────────
    var humansSheet = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans');
    var humansData  = humansSheet.getDataRange().getValues();
    var hh = humansData[0];
    var hsi = hh.indexOf('School');
    if (hsi > -1) {
      for (var hr = 1; hr < humansData.length; hr++) {
        var hval = String(humansData[hr][hsi] || '').trim();
        if (!hval) continue;
        // School can hold multiple comma-separated names — handle each part
        var parts   = hval.split(/[,\n]+/).map(function(x){ return x.trim(); }).filter(Boolean);
        var updated = parts.map(function(p) {
          if (allKeys[p]) return p; // already a Key
          return nameToKey[p.toLowerCase()] || p; // resolve or leave as-is
        });
        var newVal = updated.join(', ');
        if (newVal !== hval) {
          humansSheet.getRange(hr + 1, hsi + 1).setValue(newVal);
          Logger.log('Humans migration: row ' + (hr+1) + ' "' + hval + '" → "' + newVal + '"');
        }
      }
    }

    props.setProperty('migration_site_keys_v1', 'done');
    Logger.log('Migration migration_site_keys_v1 complete.');
  } catch(e) {
    Logger.log('Migration error: ' + e.message);
    // Do NOT set 'done' — will retry next load
  }
}

// ── ONE-TIME MIGRATION: add Operations financial columns to Sites sheet ──────
// Runs on every doGet until the Script Property 'migration_ops_cols_v1' = 'done'.
// Safe to re-run (idempotent): only appends headers that don't already exist.
function ensureOperationsColumns() {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('migration_ops_cols_v1') === 'done') return;

  try {
    var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites');
    var lastCol = sheet.getLastColumn();
    var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    var needed = ['Adjustment', 'Ranger Program Units', 'Total Cost', 'Quote Number',
                  'Unit Description', 'PO Number', 'Financial Notes', 'Amount Owed',
                  'Amount Paid', 'Other Notes', 'Status'];
    var toAdd = needed.filter(function(h) { return headers.indexOf(h) === -1; });
    if (toAdd.length) {
      sheet.getRange(1, lastCol + 1, 1, toAdd.length).setValues([toAdd]);
      Logger.log('ensureOperationsColumns: added ' + toAdd.join(', '));
    }
    props.setProperty('migration_ops_cols_v1', 'done');
  } catch (e) {
    Logger.log('ensureOperationsColumns error: ' + e.message);
    // Do NOT set 'done' — will retry next load
  }
}

// ── ONE-TIME MIGRATION: add ranger home-geocode cache columns to Humans sheet ──
// Adds 'Home LatLng' (cached "lat,lng") and 'Home LatLng Src' (the exact address
// string that was geocoded to produce it, used to detect when an address has
// changed and needs re-geocoding). Runs lazily — only when the Smart Map's
// Rangers layer is first used — so it never slows down normal doGet loads.
function ensureRangerLatLngColumns(sheet) {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('migration_ranger_latlng_cols_v1') === 'done') return;
  try {
    var lastCol = sheet.getLastColumn();
    var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    var needed = ['Home LatLng', 'Home LatLng Src'];
    var toAdd = needed.filter(function(h) { return headers.indexOf(h) === -1; });
    if (toAdd.length) {
      sheet.getRange(1, lastCol + 1, 1, toAdd.length).setValues([toAdd]);
      Logger.log('ensureRangerLatLngColumns: added ' + toAdd.join(', '));
    }
    props.setProperty('migration_ranger_latlng_cols_v1', 'done');
  } catch (e) {
    Logger.log('ensureRangerLatLngColumns error: ' + e.message);
    // Do NOT set 'done' — will retry next call
  }
}

// ── SMART MAP: Rangers layer ────────────────────────────────────────────────
// Geocodes each ranger's home address (Street Address, City, State, Zip Code,
// Country — falling back to just Zip Code + Country when no street address is
// on file) and caches the result directly on the Humans sheet so repeat loads
// are instant reads instead of repeat geocode calls. Only re-geocodes a row
// when its address text has actually changed since the last cache write.
// Processes new/changed addresses in bounded batches (GEOCODE_BATCH_LIMIT) to
// stay well inside the Apps Script execution time limit; the client calls
// again (using the returned "remaining" count) until every row is cached.
var GEOCODE_BATCH_LIMIT = 40;
var RANGER_ROLE_CATS = {
  'master ranger':  'master_ranger',
  'garden keeper':  'garden_keeper',
  'applicant':      'ranger_applicant',
  'past':           'ranger_past',
  'ranger':         'ranger'
};
function _rangerRoleCategory(roleText) {
  var r = String(roleText || '').toLowerCase();
  if (r.indexOf('master ranger') > -1)     return 'master_ranger';
  if (r.indexOf('garden keeper') > -1)     return 'garden_keeper';
  if (r.indexOf('did not work out') > -1)  return 'ranger_applicant_did_not_work_out';
  if (r.indexOf('onboarding') > -1)        return 'ranger_onboarding';
  if (r.indexOf('offered') > -1)           return 'ranger_offered';
  if (r.indexOf('applicant') > -1)         return 'ranger_applicant';
  if (r.indexOf('past') > -1)              return 'ranger_past';
  if (r.indexOf('ranger') > -1)            return 'ranger';
  return '';
}

function handleGetRangerLocations(p) {
  try {
    var sheet = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans');
    ensureRangerLatLngColumns(sheet);

    var data = sheet.getDataRange().getValues();
    var headers = data[0];
    var idx = {};
    headers.forEach(function(h, i) { idx[h] = i; });

    var out = [];
    var toGeocode = [];

    for (var r = 1; r < data.length; r++) {
      var row = data[r];
      var roleText = (idx['Role'] !== undefined ? row[idx['Role']] : '') + ' ' +
                      (idx['Role Additional'] !== undefined ? row[idx['Role Additional']] : '');
      var cat = _rangerRoleCategory(roleText);
      if (!cat) continue;

      var street  = idx['Street Address'] !== undefined ? String(row[idx['Street Address']] || '').trim() : '';
      var city    = idx['City']           !== undefined ? String(row[idx['City']]           || '').trim() : '';
      var state   = idx['State']          !== undefined ? String(row[idx['State']]          || '').trim() : '';
      var zip     = idx['Zip Code']       !== undefined ? String(row[idx['Zip Code']]        || '').trim() : '';
      var country = idx['Country']        !== undefined ? String(row[idx['Country']]         || '').trim() : '';

      var addr;
      if (street) {
        addr = [street, city, state, zip, country].filter(function(x){return x;}).join(', ');
      } else if (zip) {
        addr = [zip, country || 'USA'].filter(function(x){return x;}).join(', ');
      } else {
        continue; // nothing usable to geocode
      }

      var email = idx['Email'] !== undefined ? String(row[idx['Email']] || '').trim() : '';
      var fn = idx['First Name'] !== undefined ? row[idx['First Name']] : '';
      var ln = idx['Last Name']  !== undefined ? row[idx['Last Name']]  : '';
      var name = (String(fn || '') + ' ' + String(ln || '')).trim();
      if (!name) name = (idx['Name'] !== undefined ? String(row[idx['Name']] || '') : '') || email;

      var cachedLL  = idx['Home LatLng']     !== undefined ? String(row[idx['Home LatLng']]     || '').trim() : '';
      var cachedSrc = idx['Home LatLng Src'] !== undefined ? String(row[idx['Home LatLng Src']] || '').trim() : '';

      if (cachedLL && cachedSrc === addr) {
        var parts = cachedLL.split(',');
        if (parts.length === 2) {
          var clat = parseFloat(parts[0]), clng = parseFloat(parts[1]);
          if (!isNaN(clat) && !isNaN(clng)) {
            out.push({ email: email, name: name, role: cat, lat: clat, lng: clng });
            continue;
          }
        }
      }
      toGeocode.push({ rowNum: r + 1, addr: addr, email: email, name: name, cat: cat });
    }

    var batch = toGeocode.slice(0, GEOCODE_BATCH_LIMIT);
    if (batch.length) {
      var geocoder = Maps.newGeocoder();
      batch.forEach(function(item) {
        try {
          var res = geocoder.geocode(item.addr);
          if (res && res.status === 'OK' && res.results && res.results.length) {
            var loc = res.results[0].geometry.location;
            sheet.getRange(item.rowNum, idx['Home LatLng'] + 1).setValue(loc.lat + ',' + loc.lng);
            sheet.getRange(item.rowNum, idx['Home LatLng Src'] + 1).setValue(item.addr);
            out.push({ email: item.email, name: item.name, role: item.cat, lat: loc.lat, lng: loc.lng });
          }
        } catch (geoErr) {
          Logger.log('Geocode failed for "' + item.addr + '": ' + geoErr.message);
        }
      });
    }

    return { ok: true, locations: out, remaining: Math.max(0, toGeocode.length - batch.length) };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

// Geocodes/returns just the requesting person's own home location — used for
// the "My Home" marker on the regular Map tab. Deliberately scoped to one
// email (unlike handleGetRangerLocations, which returns every ranger's home
// address for the admin-only Smart Map) so a Level 3 user calling this from
// the regular map never receives anyone else's address.
function handleGetMyLocation(p) {
  try {
    var email = String(p.email || '').trim().toLowerCase();
    if (!email) return { ok: false, error: 'Missing email' };

    var sheet = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans');
    ensureRangerLatLngColumns(sheet);
    var data    = sheet.getDataRange().getValues();
    var headers = data[0];
    var idx = {};
    headers.forEach(function(h, i) { idx[h] = i; });
    if (idx['Email'] === undefined) return { ok: false, error: 'Email column not found' };

    for (var r = 1; r < data.length; r++) {
      var row = data[r];
      if (String(row[idx['Email']] || '').trim().toLowerCase() !== email) continue;

      var street  = idx['Street Address'] !== undefined ? String(row[idx['Street Address']] || '').trim() : '';
      var city    = idx['City']           !== undefined ? String(row[idx['City']]           || '').trim() : '';
      var state   = idx['State']          !== undefined ? String(row[idx['State']]          || '').trim() : '';
      var zip     = idx['Zip Code']       !== undefined ? String(row[idx['Zip Code']]        || '').trim() : '';
      var country = idx['Country']        !== undefined ? String(row[idx['Country']]         || '').trim() : '';

      var addr;
      if (street) {
        addr = [street, city, state, zip, country].filter(function(x){return x;}).join(', ');
      } else if (zip) {
        addr = [zip, country || 'USA'].filter(function(x){return x;}).join(', ');
      } else {
        return { ok: false, error: 'No address on file' };
      }

      var cachedLL  = idx['Home LatLng']     !== undefined ? String(row[idx['Home LatLng']]     || '').trim() : '';
      var cachedSrc = idx['Home LatLng Src'] !== undefined ? String(row[idx['Home LatLng Src']] || '').trim() : '';
      if (cachedLL && cachedSrc === addr) {
        var parts = cachedLL.split(',');
        if (parts.length === 2) {
          var clat = parseFloat(parts[0]), clng = parseFloat(parts[1]);
          if (!isNaN(clat) && !isNaN(clng)) return { ok: true, lat: clat, lng: clng, address: addr };
        }
      }

      try {
        var geocoder = Maps.newGeocoder();
        var res = geocoder.geocode(addr);
        if (res && res.status === 'OK' && res.results && res.results.length) {
          var loc = res.results[0].geometry.location;
          sheet.getRange(r + 1, idx['Home LatLng'] + 1).setValue(loc.lat + ',' + loc.lng);
          sheet.getRange(r + 1, idx['Home LatLng Src'] + 1).setValue(addr);
          return { ok: true, lat: loc.lat, lng: loc.lng, address: addr };
        }
        return { ok: false, error: 'Could not geocode address' };
      } catch (geoErr) {
        return { ok: false, error: geoErr.message };
      }
    }
    return { ok: false, error: 'Person not found' };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

// ── LIVE SYNC ────────────────────────────────────────────────────────────────
// The app polls doGet?type=ver every ~20s. That call reads 4 tiny Script
// Properties and nothing else, so it returns fast. Each value is a timestamp
// (ms) of the last change to that data set. When a number changes, the app
// fetches ONLY that data set (type=sites / chores / humans) or reloads Subs.
//
// Versions are bumped two ways:
//   1. Instantly, at the end of doPost, for any write made through the app.
//   2. Within ~1 minute, by liveSyncWatch() (time trigger), for edits made
//      OUTSIDE the app: typing in the sheet, AppSheet, Johanna's sync
//      scripts, other GAS triggers. It checks each file's Drive "last
//      updated" time first (cheap), and only then hashes the relevant tabs,
//      so Activity-log writes in the Sites file don't cause false refreshes.
// The trigger installs itself on the first type=ver call (no manual step).
var LIVE_SCOPES = ['sites', 'humans', 'chores', 'subs', 'msgs'];
var LIVE_FILES = [
  { key: 'sites',  id: SITES_ID,  scopes: { sites: ['Sites'] } },
  { key: 'subbook', id: SUB_BOOK_ID, scopes: { subs: ['Subs', 'Sub Volunteers', 'Reschedules', 'Reschedule Options', 'Sub Availability', 'Calendar', 'Interviews', 'Interview Slots', 'Applicant Log', 'Incoming'] } },
  { key: 'humans', id: HUMANS_ID, scopes: { humans: ['Humans', 'Roles'] } },
  { key: 'chores', id: CHORES_ID, scopes: { chores: ['Chores'] } }
];
var LIVE_ACTION_SCOPES = {
  sendMessage: ['msgs'], replyMessage: ['msgs'], markMessage: ['msgs'],
  addHuman: ['humans'], addRole: ['humans'], saveRoleRow: ['humans'], addRoleRow: ['humans'], deleteRoleRow: ['humans'], deleteHuman: ['humans', 'sites'], savePosition: ['humans'],
  uploadHumanImage: ['humans'], uploadHumanDoc: ['humans'], removeHumanFile: ['humans'],
  saveComments: ['humans'], publicSmsOptIn: ['humans'], publicApply: ['humans'],
  emailChangeApply: ['humans', 'sites', 'chores', 'subs'], clearRangerFromSites: ['sites'],
  reassignChore: ['chores'], closeChore: ['chores'], updateChore: ['chores'],
  addChore: ['chores'], uploadChoreImage: ['chores'], saveChore: ['chores'], deleteChore: ['chores'],
  uploadSiteImage: ['sites'], uploadSiteSchedule: ['sites'], removeSiteSchedule: ['sites'],
  createSite: ['sites'], deleteSite: ['sites'],
  requestSub: ['subs'], approveSub: ['subs'], volunteerSub: ['subs'], assignSub: ['subs'], cancelSub: ['subs'], deleteSubs: ['subs'], createReschedule: ['subs'], cancelReschedule: ['subs'],
  publicRescheduleChoose: ['subs'], publicRescheduleSuggest: ['subs'],
  acceptRescheduleSuggestion: ['subs'], saveSubAvailability: ['subs'], saveCalItem: ['subs'],
  createInterview: ['subs'], cancelInterview: ['subs'], completeInterview: ['subs'], sendInterviewDetails: ['subs'], sendApplicantInfo: ['subs'], shiftToReschedule: ['subs'], acceptInterviewSuggestion: ['subs'],
  publicInterviewChoose: ['subs'], publicInterviewSuggest: ['subs'], publicInterviewDecline: ['subs'], publicApplicantReply: ['subs'],
  publicContact: ['subs'], ingestIncoming: ['subs'], setIncomingStatus: ['subs']
};

// Online now (v11.47): each open app's heartbeat records "seen at" in the
// script cache (no sheet reads). Levels 1-2 ask for the list (who=1).
function _presenceBeat(me, want) {
  var c = CacheService.getScriptCache(), now = Date.now(), map = {};
  var read = function() { try { return JSON.parse(c.get('rr_presence') || '{}') || {}; } catch (x) { return {}; } };
  map = read();
  me = String(me || '').trim().toLowerCase();
  if (me && me.indexOf('@') > 0 && (!map[me] || now - map[me] > 30000)) {
    var lock = LockService.getScriptLock();
    if (lock.tryLock(1500)) {
      try {
        map = read();
        map[me] = now;
        Object.keys(map).forEach(function(k) { if (now - map[k] > 600000) delete map[k]; });
        c.put('rr_presence', JSON.stringify(map), 21600);
      } finally { lock.releaseLock(); }
    }
  }
  if (!want) return null;
  return Object.keys(map).filter(function(k) { return now - map[k] < 300000; })
    .map(function(k) { return { e: k, t: map[k] }; });
}

function _liveGetVersions() {
  var props = PropertiesService.getScriptProperties();
  var out = { ok: true, live: 1, serverTime: Date.now() };
  LIVE_SCOPES.forEach(function(k) { out[k] = Number(props.getProperty('rr_ver_' + k) || 0); });
  // Force Sign-Out token rides on the heartbeat so open apps react within ~20s
  try { var st = JSON.parse(props.getProperty('app_settings') || '{}'); if (st.forceLogoutToken) out.flt = String(st.forceLogoutToken); } catch (e) {}
  return out;
}

function bumpLiveVersion(scopes) {
  if (!scopes || !scopes.length) return;
  try {
    var props = PropertiesService.getScriptProperties();
    var now = String(Date.now());
    var set = {};
    scopes.forEach(function(k) { set['rr_ver_' + k] = now; });
    props.setProperties(set, false);
    try { CacheService.getScriptCache().remove('rr_vblob'); if (scopes.indexOf('humans') > -1) CacheService.getScriptCache().remove('sess_users'); } catch (eC) {}
  } catch (e) { Logger.log('bumpLiveVersion failed: ' + e.message); }
}

// Which data sets a doPost action changes. Default (no action) = handleSaveEdit.
function _liveScopesForAction(p) {
  if (!p) return [];
  if (!p.action) return [p.sheet === 'Humans' ? 'humans' : 'sites'];
  return LIVE_ACTION_SCOPES[p.action] || [];
}

function _liveHashTabs(ss, tabs) {
  var parts = [];
  tabs.forEach(function(t) {
    var sh = ss.getSheetByName(t);
    parts.push(t + ':' + (sh ? JSON.stringify(sh.getDataRange().getValues()) : '-'));
  });
  return Utilities.base64Encode(
    Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, parts.join('|'), Utilities.Charset.UTF_8));
}

// Time trigger (every minute). Detects edits made outside the app.
function liveSyncWatch() {
  try { _igPollMaybe(); } catch (eIg) { Logger.log('ig poll: ' + eIg.message); }
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(2000)) return;
  try {
    var props = PropertiesService.getScriptProperties();
    LIVE_FILES.forEach(function(f) {
      try {
        var lu = DriveApp.getFileById(f.id).getLastUpdated().getTime();
        var seen = Number(props.getProperty('rr_lu_' + f.key) || 0);
        if (lu <= seen) return;                       // file untouched since last check
        props.setProperty('rr_lu_' + f.key, String(lu));
        var ss = SpreadsheetApp.openById(f.id);
        Object.keys(f.scopes).forEach(function(scope) {
          var hash = _liveHashTabs(ss, f.scopes[scope]);
          if (hash === props.getProperty('rr_hash_' + scope)) return;  // e.g. only Activity log changed
          props.setProperty('rr_hash_' + scope, hash);
          var ver = Number(props.getProperty('rr_ver_' + scope) || 0);
          // If the app already bumped this scope at/after the file's last edit,
          // that change came through the app — no second bump needed.
          if (lu > ver + 5000) bumpLiveVersion([scope]);
        });
      } catch (e) { Logger.log('liveSyncWatch ' + f.key + ': ' + e.message); }
    });
  } finally { lock.releaseLock(); }
}

// Safe to run by hand from the editor; also runs automatically once.
function installLiveSyncTrigger() {
  ScriptApp.getProjectTriggers().forEach(function(t) {
    if (t.getHandlerFunction() === 'liveSyncWatch') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('liveSyncWatch').timeBased().everyMinutes(1).create();
  PropertiesService.getScriptProperties().setProperty('livesync_trigger_v1', String(Date.now()));
}

function _liveEnsureTrigger() {
  try {
    var props = PropertiesService.getScriptProperties();
    if (props.getProperty('livesync_trigger_v1')) return;
    var lock = LockService.getScriptLock();
    if (!lock.tryLock(3000)) return;
    try {
      if (props.getProperty('livesync_trigger_v1')) return;
      installLiveSyncTrigger();
    } finally { lock.releaseLock(); }
  } catch (e) { Logger.log('live trigger install failed: ' + e.message); }
}


// ── SPEED: ready-made payload cache + per-viewer slimming (v12.32) ───────────────────────────────────────────
// The big sheet reads (Sites, Chores, Humans+Roles) are stored gzipped in the script cache, keyed by the same
// "live version" counters the app already uses, so a change (from the app, or an outside edit caught within a
// minute) makes the next request rebuild it. A 5 minute cap protects against any write that does not bump a version.
// ?fresh=1 (manual refresh) always rebuilds.
function _payloadCached(scope, fresh, builder) {
  var cache = CacheService.getScriptCache(), mk = 'pcm_' + scope, ver = '0';
  try { ver = String(PropertiesService.getScriptProperties().getProperty('rr_ver_' + scope) || '0'); } catch (e0) {}
  if (!fresh) {
    try {
      var meta = cache.get(mk);
      if (meta) {
        var m = JSON.parse(meta);
        if (m.v === ver && m.n > 0) {
          var keys = []; for (var i = 0; i < m.n; i++) keys.push('pcd_' + scope + '_' + i);
          var got = cache.getAll(keys), b64 = '', ok = true;
          for (var j = 0; j < keys.length; j++) { if (!got[keys[j]]) { ok = false; break; } b64 += got[keys[j]]; }
          if (ok) return JSON.parse(Utilities.ungzip(Utilities.newBlob(Utilities.base64Decode(b64), 'application/x-gzip')).getDataAsString());
        }
      }
    } catch (e1) { Logger.log('payload cache read ' + scope + ': ' + e1.message); }
  }
  var data = builder();
  try {
    var gz = Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(JSON.stringify(data), 'application/json', 'p.json')).getBytes());
    var CH = 90000, n = Math.ceil(gz.length / CH);
    if (n > 0 && n <= 20) {
      var put = {}; for (var k = 0; k < n; k++) put['pcd_' + scope + '_' + k] = gz.substr(k * CH, CH);
      cache.putAll(put, 21600);
      cache.put(mk, JSON.stringify({ v: ver, n: n }), 21600);
    }
  } catch (e2) { Logger.log('payload cache write ' + scope + ': ' + e2.message); }
  return data;
}
// Level 3 field staff (not 2.5 Garden Makers) only need their own schools in full. Other schools keep what the
// Available / Future / All Active views use, minus contacts, long details and the heavy images.
var L3_STRIP_OTHER_SITES = ['Site Details', 'Other Contacts', 'Teachers', 'Principal', 'School Administrative Assistant',
  'Main Contact 1', 'Main Contact 2', 'Main Contact 3', 'Plant Manager', 'CPM', 'Helpful Image 1', 'Helpful Image 2',
  'Helpful Before Image', 'Image 2', 'Image 3', 'Principal Email Raw', 'Principal First Name Raw', 'Principal Last Name Raw', 'Schedule'];
var L3_STRIP_ALL_SITES = ['Financial Notes', 'Other Notes', 'Total Cost', 'Amount Owed', 'Amount Paid', 'Adjustment', 'Quote Number', 'Unit Description'];
function _l3Viewer(me, humansPack) {
  me = String(me || '').trim().toLowerCase();
  if (!me || me.indexOf('@') < 1) return null;
  var hs = (humansPack && humansPack.humans) || [];
  for (var i = 0; i < hs.length; i++) {
    if (String(hs[i]['Email'] || '').trim().toLowerCase() !== me) continue;
    var lv = parseFloat(hs[i]['Access Level']); if (!(lv > 0)) lv = 3;
    return { email: me, l3: lv >= 3 };
  }
  return null;
}
function _siteOwnedBy(row, me) {
  return ['Ranger 1', 'Ranger 2', 'Garden Keeper'].some(function(c) { return String(row[c] || '').trim().toLowerCase() === me; });
}
function _slimSitesForL3(sites, me) {
  return sites.map(function(r) {
    var o = {}, own = _siteOwnedBy(r, me);
    Object.keys(r).forEach(function(k) {
      if (L3_STRIP_ALL_SITES.indexOf(k) > -1) return;
      if (!own && L3_STRIP_OTHER_SITES.indexOf(k) > -1) return;
      o[k] = r[k];
    });
    return o;
  });
}
function _slimChoresForL3(chores, sites, me) {
  var keys = {};
  sites.forEach(function(r) { if (_siteOwnedBy(r, me)) keys[String(r['Key'] || '')] = true; });
  return chores.filter(function(c) {
    return keys[String(c.Site || '')] || String(c['Assigned to'] || '').trim().toLowerCase() === me || String(c['Asked by'] || '').trim().toLowerCase() === me;
  });
}
// Heartbeat: answered from a 15 second cache, so the 20 second ping is nearly free.
function _liveVersionsFast() {
  var c = CacheService.getScriptCache();
  try { var hit = c.get('rr_vblob'); if (hit) { var o = JSON.parse(hit); o.serverTime = Date.now(); return o; } } catch (e) {}
  _liveEnsureTrigger();
  var out = _liveGetVersions();
  try { c.put('rr_vblob', JSON.stringify(out), 15); } catch (e2) {}
  return out;
}

// ── doGet ─────────────────────────────────────────────────────────────────────
function doGet(e) {
  // v12.166: signed-in apps read through POST (action 'read') so the sign-in key never sits in a web address.
  // A plain GET proves nothing about who is asking, so once the changeover is over it gets no data.
  var q = (e && e.parameter) || {};
  if (!_authEnforced()) return respond(_readData(q.type, q.fresh === '1', q.me, q.who === '1', null));
  if (q.type === 'ver') {
    var ver = _liveVersionsFast();
    if (q.me) ver.flt = String(Date.now()); // a copy of the app from before v12.166: send it to the sign-in screen and the new version
    return respond(ver);
  }
  return respond(_authNeeded());
}

// me = the verified person ({ email, lvl }) or null (only during the changeover, when meQ is the unverified email)
function _readData(type, fresh, meQ, wantWho, me) {
  type = type || 'all';
  if (me) { meQ = me.email; wantWho = wantWho && me.lvl <= 2; }

  // Live-sync heartbeat — must stay tiny and fast (no sheet reads).
  if (type === 'ver') {
    var verOut = _liveVersionsFast();
    try {
      var who = _presenceBeat(meQ, wantWho);
      if (who) verOut.online = who;
    } catch (px) {}
    return verOut;
  }

  // One-time migration: convert Site Names → Keys in Chores + Humans sheets
  migrateSiteNamesToKeys();
  // One-time migration: add Operations financial columns to Sites sheet
  ensureOperationsColumns();

  // type=core   → Sites + Chores only  (fast first paint)
  // type=sites  → Sites only           (live sync)
  // type=chores → Chores only          (live sync)
  // type=humans → Humans + Roles only  (loaded in background)
  // (default)   → everything           (backward-compatible / cache warm-up)

  function _sitesAll()  { return _payloadCached('sites',  fresh, function() { return readSheet(SITES_ID, 'Sites', BLOCKED_S, SITES_IMG_COLS, getFolderIndex(SITES_IMG_FOLDER)); }); }
  function _choresAll() { return _payloadCached('chores', fresh, function() { return getOpenChores(getFolderIndex(CHORES_IMG_FOLDER)); }); }
  function _humansPack() { return _payloadCached('humans', fresh, function() { return { humans: readSheet(HUMANS_ID, 'Humans', BLOCKED_H, HUMANS_IMG_COLS, getFolderIndex(HUMANS_IMG_FOLDER), HUMANS_FLAG_COLS), roles: getRoles() }; }); }
  function _viewer() { if (me) return { email: me.email, l3: me.lvl >= 3 }; return meQ ? _l3Viewer(meQ, _humansPack()) : null; }
  function _sitesFor(v)  { var all = _sitesAll();  return (v && v.l3) ? _slimSitesForL3(all, v.email) : all; }
  function _choresFor(v) { var all = _choresAll(); return (v && v.l3) ? _slimChoresForL3(all, _sitesAll(), v.email) : all; }

  if (type === 'sites') {
    return { sites: _sitesFor(_viewer()) };
  }

  if (type === 'chores') {
    return { chores: _choresFor(_viewer()) };
  }

  if (type === 'core') {
    var vC = _viewer();
    return { sites: _sitesFor(vC), humans: [], roles: [], chores: _choresFor(vC) };
  }

  if (type === 'humans') {
    var hp = _humansPack();
    return { humans: hp.humans, roles: hp.roles };
  }

  // 'all' - full payload (backward compat)
  var vA = _viewer(), hpA = _humansPack();
  return { sites: _sitesFor(vA), humans: hpA.humans, roles: hpA.roles, chores: _choresFor(vA) };
}


// ── doPost ────────────────────────────────────────────────────────────────────
// Wrapper: route the request, then bump live-sync versions for successful writes.
function doPost(e) {
  var out = _doPostRoute(e);
  try {
    var p = JSON.parse(e.postData.contents);
    var scopes = _liveScopesForAction(p);
    if (scopes.length) {
      var res = JSON.parse(out.getContent() || '{}');
      if (!res || res.ok !== false) bumpLiveVersion(scopes);
    }
  } catch (err) { /* never let live sync break a save */ }
  return out;
}

function _doPostRoute(e) {
  try {
    var p = JSON.parse(e.postData.contents);
    var me = _authGate(p);
    if (me && me.stop) return respond(me.stop);
    if (p.action === 'read') return respond(_readData(p.type, p.fresh === '1', p.me, p.who === '1', me));

    switch (p.action) {

      // ── PLANTS ──────────────────────────────────────────────────────────────
      case 'searchPlants': return respond(handleSearchPlants(p.query));
      case 'getPlant':     return respond(handleGetPlant(p.rowIndex));
      case 'getTopPlants': return respond(handleGetTopPlants());
      case 'logPlantView': return respond(handleLogPlantView(p));

      // ── AUTH ─────────────────────────────────────────────────────────────────
      case 'checkEmail':     return respond(handleCheckEmail(p));
      case 'setPassword':    return respond(handleSetPassword(p));
      case 'auth':           return respond(handleAuth(p));
      case 'forgotPassword': return respond(handleForgotPassword(p));

      // ── HUMANS / ROLES ───────────────────────────────────────────────────────
      case 'addHuman': return respond(handleAddHuman(p));
      case 'addRole':  return respond(handleAddRole(p));

      // ── MESSAGES (in-app only, Access Level 1-2) ─────────────────────────────
      case 'getMessages':  return respond(handleGetMessages(p));
      case 'sendMessage':  return respond(handleSendMessage(p));
      case 'replyMessage': return respond(handleReplyMessage(p));
      case 'markMessage':  return respond(handleMarkMessage(p));

      // ── CUSTOM FILTERS (saved name lists, Access Level 1-2) ──────────────────
      case 'getCustomFilters':   return respond(handleGetCustomFilters(p));
      case 'saveCustomFilter':   return respond(handleSaveCustomFilter(p));
      case 'deleteCustomFilter': return respond(handleDeleteCustomFilter(p));

      // ── WEBSITE (public site content; Level 1, and Level 2 if switched on) ────
      case 'getWebsite':         return respond(handleGetWebsite(p));
      case 'saveWebsite':        return respond(handleSaveWebsite(p));
      case 'deleteWebsite':      return respond(handleDeleteWebsite(p));
      case 'orderWebsite':       return respond(handleOrderWebsite(p));
      case 'uploadWebsitePhoto': return respond(handleUploadWebsitePhoto(p));
      case 'websiteThumb':       return respond(handleWebsiteThumb(p));
      case 'publicWebsiteFeed':  return respond(handlePublicWebsiteFeed(p)); // the public site; only what is switched on

      // ── CHORES ───────────────────────────────────────────────────────────────
      case 'reassignChore':  return respond(handleReassignChore(p));
      case 'closeChore':     return respond(handleCloseChore(p));
      case 'updateChore':    return respond(handleUpdateChore(p));
      case 'addChore':       return respond(handleAddChore(p));
      case 'uploadChoreImage': return respond(handleUploadChoreImage(p));
      case 'saveChore':      return respond(handleSaveChore(p));
      case 'deleteChore':    return respond(handleDeleteChore(p));
      case 'getSelfProfile': return respond(handleGetSelfProfile(p));
      case 'getRangerLocations': return respond(handleGetRangerLocations(p));
      case 'getMyLocation':      return respond(handleGetMyLocation(p));
      case 'uploadSiteImage':  return respond(handleUploadSiteImage(p));
      case 'uploadHumanImage': return respond(handleUploadHumanImage(p));
      case 'uploadHumanDoc':   return respond(handleUploadHumanDoc(p));
      case 'removeHumanFile':  return respond(handleRemoveHumanFile(p));
      case 'uploadSiteSchedule': return respond(handleUploadSiteSchedule(p));
      case 'removeSiteSchedule': return respond(handleRemoveSiteSchedule(p));

      // ── PUBLIC SMS CONSENT PAGE (no login; token-verified) ───────────────────
      case 'publicSmsOptInStatus': return respond(handlePublicSmsOptInStatus(p));
      case 'publicSmsOptIn':       return respond(handlePublicSmsOptIn(p));

      // ── ACTIVITY FEED ────────────────────────────────────────────────────────
      case 'getActivity': return respond(handleGetActivity());
      case 'logActivity':  return respond(handleLogActivity(p));

      // ── NOTES ────────────────────────────────────────────────────────────────
      case 'getNotes':  return respond(handleGetNotes(p));
      case 'saveNotes': return respond(handleSaveNotes(p));

      // ── APP SETTINGS (control panel) ─────────────────────────────────────────
      case 'getAppSettings':  return respond(handleGetAppSettings(me));
      case 'saveAppSettings': return respond(handleSaveAppSettings(p));
      case 'forceLogoutAll':  return respond(handleForceLogoutAll(p));

      // ── ADD NEW SITE (search master schools DB + create row) ─────────────────
      case 'searchMasterSchools': return respond(handleSearchMasterSchools(p));
      case 'createSite':          return respond(handleCreateSite(p));
      case 'geocodeSite':         return respond(handleGeocodeSite(p));
      case 'deleteSite':          return respond(handleDeleteSite(p));
      case 'getSchoolDistricts':  return respond(handleGetSchoolDistricts());
      case 'getSiteTypes':        return respond(handleGetSiteTypes());

      // ── DELETE HUMAN ─────────────────────────────────────────────────────────
      case 'deleteHuman':   return respond(handleDeleteHuman(p));
      case 'getComments':   return respond(handleGetComments(p));
      case 'getAiSummaries':  return respond(handleGetAiSummaries(p));
      case 'refreshAiSummary': return respond(handleRefreshAiSummary(p));
      case 'getRangerActivity': return respond(handleGetRangerActivity(p));
      case 'runAiSummaries':  return respond(handleRunAiSummaries(p));
      case 'aiSummaryStatus': return respond(handleAiSummaryStatus(p));
      case 'askRover':        return respond(handleAskRover(p));
      case 'askRoverHints':   return respond(handleAskRoverHints(p));
      case 'askRoverHintOff': return respond(handleAskRoverHintOff(p));
      case 'saveComments':  return respond(handleSaveComments(p));

      // ── PROGRAMS (Items All → Operations edit card dropdown) ────────────────
      case 'getPrograms':   return respond(handleGetPrograms());
      case 'addProgram':    return respond(handleAddProgram(p));

      // ── PRICES (Data tab → Items All, Type 3 = "Our Prices") ─────────────────
      case 'getBackendVersion': return respond({ ok: true, build: GAS_BUILD });
      case 'getPrices':     return respond(handleGetPrices());
      case 'addPriceItem':  return respond(handleAddPriceItem(p));
      case 'updatePriceItem': return respond(handleUpdatePriceItem(p));

      // ── ITEMS (Data tab → Items All, all rows) ───────────────────────────────
      // ── THREADS (garden facts; Threads sheet) ────────────────────────────────
      case 'getThreads':    return respond(handleGetThreads());
      case 'addThread':     return respond(handleAddThread(p));
      case 'updateThread':  return respond(handleUpdateThread(p));
      case 'deleteThread':  return respond(handleDeleteThread(p));
      case 'getProjects':   return respond(handleGetProjects());
      case 'addProject':    return respond(handleAddProject(p));
      case 'updateProject': return respond(handleUpdateProject(p));
      case 'deleteProject': return respond(handleDeleteProject(p));
      // ── ACCOUNTING / QUOTES (v12.09; Levels 1-2, checked server-side) ────────────
      case 'acctGetData':      return respond(handleAcctGetData(p));
      case 'acctGetQuote':     return respond(handleAcctGetQuote(p));
      case 'acctCreateQuote':  return respond(handleAcctCreateQuote(p));
      case 'acctUpdateQuote':  return respond(handleAcctUpdateQuote(p));
      case 'acctRenameQuote':  return respond(handleAcctRenameQuote(p));
      case 'acctBuildPdf':     return respond(handleAcctBuildPdf(p));
      case 'acctSendQuote':    return respond(handleAcctSendQuote(p));
      case 'acctQuoteContacts': return respond(handleAcctQuoteContacts(p));
      case 'acctBatchRecipients': return respond(handleAcctBatchRecipients(p));
      case 'acctSendQuoteMulti': return respond(handleAcctSendQuoteMulti(p));
      case 'acctMsgTemplates': return respond(handleAcctMsgTemplates(p));
      case 'cleanEmailText':   return respond(handleCleanEmailText(p));
      case 'acctAddQuoteItem': return respond(handleAcctAddQuoteItem(p));
      case 'acctDeleteQuote':  return respond(handleAcctDeleteQuote(p));
      case 'acctGetPdf':       return respond(handleAcctGetPdf(p));
      case 'acctMarkSent':     return respond(handleAcctMarkSent(p));
      case 'acctDraftEmail':   return respond(handleAcctDraftEmail(p));
      case 'acctApproveQuote': return respond(handleAcctApproveQuote(p));
      case 'acctSearchPoEmail': return respond(handleAcctSearchPoEmail(p));
      case 'acctPoEmailPreview': return respond(handleAcctPoEmailPreview(p));
      case 'acctPoDocPreview': return respond(handleAcctPoDocPreview(p));
      case 'acctSetStatus':    return respond(handleAcctSetStatus(p));
      case 'getRolesAdmin': return respond(handleGetRolesAdmin());
      case 'saveRoleRow':   return respond(handleSaveRoleRow(p));
      case 'addRoleRow':    return respond(handleAddRoleRow(p));
      case 'deleteRoleRow': return respond(handleDeleteRoleRow(p));
      case 'getDocText':    return respond(handleGetDocText(p));
      case 'getItems':      return respond(handleGetItems());
      case 'addItem':       return respond(handleAddItem(p));
      case 'updateItem':    return respond(handleUpdateItem(p));
      case 'getInfoFiles':  return respond(handleGetInfoFiles());
      case 'uploadInfoFile':  return respond(handleUploadInfoFile(p));
      case 'uploadItemImage': return respond(handleUploadItemImage(p));
      case 'updateInfoFile':  return respond(handleUpdateInfoFile(p));
      case 'updateInfoFileTypes': return respond(handleUpdateInfoFileTypes(p));
      case 'replaceInfoFile': return respond(handleReplaceInfoFile(p));
      case 'refreshDynamicDocs': return respond(handleRefreshDynamicDocs(p));
      case 'createDocFromTemplate': return respond(handleCreateDocFromTemplate(p));
      case 'getMsgTemplates':  return respond(handleGetMsgTemplates(p));
      case 'saveMsgTemplate':  return respond(handleSaveMsgTemplate(p));
      case 'getDocTemplates': return respond(handleGetDocTemplates());
      case 'duplicateInfoFile': return respond(handleDuplicateInfoFile(p));
      case 'deleteInfoFile': return respond(handleDeleteInfoFile(p));

      // ── RANGER RATES (People add/edit → Items All, Type 2 = "Ranger Rate") ───
      case 'getRangerRates': return respond(handleGetRangerRates());

      // ── CASCADE EMAIL CHANGE ─────────────────────────────────────────────────
      case 'cascadeEmail': return respond(handleCascadeEmail(p));
      case 'emailChangePreview': return respond(handleEmailChangePreview(p));
      case 'emailChangeApply':   return respond(handleEmailChangeApply(p));

      // ── CLEAR RANGER/GARDEN KEEPER ASSIGNMENTS (role changed away from active Ranger) ──
      case 'clearRangerFromSites': return respond(handleClearRangerFromSites(p));

      // ── REACH / MEMOS ────────────────────────────────────────────────────────
      case 'sendMemo':      return respond(handleSendMemo(p));
      case 'listMemos':     return respond(handleListMemos(p));
      case 'sendMailMerge': return respond(handleSendMailMerge(p));
      case 'uploadReachFile': return respond(handleUploadReachFile(p));
      case 'sendTwilioSms': return respond(handleSendTwilioSms(p));

      // ── TEAM EMAIL SEARCH (level 1 only) ─────────────────────────────────────
      case 'searchTeamEmails':    return respond(handleSearchTeamEmails(p));
      case 'searchMyMailContacts': return respond(handleSearchMyMailContacts(p));
      case 'requestEmailForward': return respond(handleRequestEmailForward(p));

      // ── FORMS (Operations > Forms) ────────────────────────────────────────────
      case 'getForms':          return respond(handleGetForms());
      case 'getFormTemplates':  return respond(handleGetFormTemplates());
      case 'createFormInstance':return respond(handleCreateFormInstance(p));
      case 'getSitesForForms':  return respond(handleGetSitesForForms());
      case 'saveFormAnswers':   return respond(handleSaveFormAnswers(p));
      case 'generateFormPdf':   return respond(handleGenerateFormPdf(p));
      case 'emailFormPdf':      return respond(handleEmailFormPdf(p));
      case 'sendFormPdfByRule': return respond(handleSendFormPdfByRule(p));
      case 'getActiveRangersForForms': return respond(handleGetActiveRangersForForms());

      // ── SUB (substitute Ranger) ─────────────────────────────────────────────
      case 'getSubs':      return respond(handleGetSubs(p));
      case 'requestSub':   return respond(handleRequestSub(p));
      case 'approveSub':   return respond(handleApproveSub(p));
      case 'volunteerSub': return respond(handleVolunteerSub(p));
      case 'assignSub':    return respond(handleAssignSub(p));
      case 'cancelSub':    return respond(handleCancelSub(p));
      case 'deleteSubs':   return respond(handleDeleteSubs(p));
      case 'createReschedule': return respond(handleCreateReschedule(p));
      case 'cancelReschedule': return respond(handleCancelReschedule(p));
      case 'acceptRescheduleSuggestion': return respond(handleAcceptRescheduleSuggestion(p));
      case 'saveSubAvailability': return respond(handleSaveSubAvailability(p));
      case 'saveCalItem':         return respond(handleSaveCalItem(p));
      // public (school staff, no login) - token = Reschedule ID + Option ID
      case 'publicRescheduleInfo':    return respond(handlePublicRescheduleInfo(p));
      case 'publicRescheduleChoose':  return respond(handlePublicRescheduleChoose(p));
      case 'publicRescheduleSuggest': return respond(handlePublicRescheduleSuggest(p));

      // ── INTERVIEW SCHEDULER (v11.98) - staff actions need Level 1-2; public ones are token-based ──
      case 'getInterviews':             return respond(handleGetInterviews(p));
      case 'getInterviewerData':        return respond(handleGetInterviewerData(p));
      case 'setInterviewer':            return respond(handleSetInterviewer(p));
      case 'saveAvailability':          return respond(handleSaveAvailability(p));
      case 'deleteAvailability':        return respond(handleDeleteAvailability(p));
      case 'acctListRecords':           return respond(handleAcctListRecords(p));
      case 'acctPoList':                return respond(handleAcctPoList(p));
      case 'acctPoScan':                return respond(handleAcctPoScan(p));
      case 'acctPoConfirm':             return respond(handleAcctPoConfirm(p));
      case 'acctPoDismiss':             return respond(handleAcctPoDismiss(p));
      case 'acctPoDaily':               return respond(handleAcctPoDaily(p));
      case 'acctPoSenders':             return respond(handleAcctPoSenders(p));
      case 'acctPoDelete':              return respond(handleAcctPoDelete(p));
      case 'acctPoRestore':             return respond(handleAcctPoRestore(p));
      case 'acctPoInvoice':             return respond(handleAcctPoInvoice(p));
      case 'acctInvUpdate':             return respond(handleAcctInvUpdate(p));
      case 'acctInvDelete':             return respond(handleAcctInvDelete(p));
      case 'acctSetupForms':            return respond(handleAcctSetupForms(p));
      case 'createInterview':           return respond(handleCreateInterview(p));
      case 'cancelInterview':           return respond(handleCancelInterview(p));
      case 'completeInterview':         return respond(handleCompleteInterview(p));
      case 'sendInterviewDetails':      return respond(handleSendInterviewDetails(p));
      case 'sendApplicantInfo':         return respond(handleSendApplicantInfo(p));
      case 'getPublicMedia':            return respond(handleGetPublicMedia(p));
      case 'uploadPublicMedia':         return respond(handleUploadPublicMedia(p));
      case 'publicMediaStart':          return respond(handlePublicMediaStart(p));
      case 'publicMediaChunk':          return respond(handlePublicMediaChunk(p));
      case 'updatePublicMedia':         return respond(handleUpdatePublicMedia(p));
      case 'deletePublicMedia':         return respond(handleDeletePublicMedia(p));
      case 'shiftToReschedule':         return respond(handleShiftToReschedule(p));
      case 'getApplicantLog':           return respond(handleGetApplicantLog(p));
      case 'getApplicantProgress':      return respond(handleGetApplicantProgress(p));
      case 'acceptInterviewSuggestion': return respond(handleAcceptInterviewSuggestion(p));
      case 'checkInterviewConflicts':   return respond(handleCheckInterviewConflicts(p));
      case 'publicApplicantReply':      return respond(handlePublicApplicantReply(p));
      case 'publicContact':             return respond(handlePublicContact(p));
      case 'ingestIncoming':            return respond(handleIngestIncoming(p));
      case 'getIncoming':               return respond(handleGetIncoming(p));
      case 'saveInstagram':             return respond(handleSaveInstagram(p));
      case 'instagramStatus':           return respond(handleInstagramStatus(p));
      case 'instagramFeed':             return respond(handleInstagramFeed(p));
      case 'setIncomingStatus':         return respond(handleSetIncomingStatus(p));
      case 'publicInterviewInfo':       return respond(handlePublicInterviewInfo(p));
      case 'publicInterviewChoose':     return respond(handlePublicInterviewChoose(p));
      case 'publicQuoteInfo':           return respond(handlePublicQuoteInfo(p));
      case 'publicQuoteRespond':        return respond(handlePublicQuoteRespond(p));
      case 'publicInterviewSuggest':    return respond(handlePublicInterviewSuggest(p));
      case 'publicInterviewDecline':    return respond(handlePublicInterviewDecline(p));

      // ── HR / HIRING (public job postings + application form, no login) ─────
      case 'publicGetPositions': return respond(handlePublicGetPositions(p));
      case 'publicApply':        return respond(handlePublicApply(p));
      case 'getPositions':       return respond(handleGetPositions(p));
      case 'savePosition':       return respond(handleSavePosition(p));
      case 'deletePosition':     return respond(handleDeletePosition(p));

      // ── DEFAULT: save edit ───────────────────────────────────────────────────
      default:
        if (p.action) return respond({ ok: false, error: 'Unknown action' });
        return respond(handleSaveEdit(p));
    }

  } catch (err) {
    return respond({ ok: false, error: err.message });
  }
}


// ── Twilio Bulk SMS ───────────────────────────────────────────────────────────
// Called by Reach tab "Send via Twilio" button.
// Payload: { action:'sendTwilioSms', sid, keySid, keySecret, from,
//            messages:[{to, body}], actor }
// Auth: Twilio API Key (keySid:keySecret) with Account SID in URL.
// Logs one sent text to the Memos sheet (Type 'SMS'; To = phone number) so Ladybug can see Reach texts too
function _logSmsToMemos(toNum, body, actor, category) {
  var ss = SpreadsheetApp.openById(MEMOS_ID);
  var sheet = ss.getSheetByName('Memos');
  if (!sheet) {
    sheet = ss.insertSheet('Memos');
    sheet.appendRow(['ID','Subject','Time+Date','To','From','CC','BCC','Message','Category','Type']);
    sheet.setFrozenRows(1);
  }
  sheet.appendRow([Utilities.getUuid(), 'Text message', new Date(), String(toNum || ''), actor, '', '', String(body || ''), category, 'SMS']);
}

function handleSendTwilioSms(payload) {
  var sid      = payload.sid       || '';
  var keySid   = payload.keySid    || '';
  var keySec   = payload.keySecret || '';
  var from     = payload.from      || '';
  var messages = payload.messages  || [];

  // Fall back to Script Properties if credentials not in payload
  var props = PropertiesService.getScriptProperties();
  if (!sid)    sid    = props.getProperty('twilio_sid')        || '';
  if (!keySid) keySid = props.getProperty('twilio_key_sid')    || '';
  if (!keySec) keySec = props.getProperty('twilio_key_secret') || '';
  if (!from)   from   = props.getProperty('twilio_from')       || '';
  // Ensure E.164 format
  if (from && from.charAt(0) !== '+') from = '+' + from;
  if (!sid || !keySid || !keySec || !from)
    return { ok: false, error: 'Missing Twilio credentials' };
  if (!messages.length)
    return { ok: false, error: 'No messages to send' };

  // Basic auth = base64(keySid:keySecret); Account SID goes in the URL
  var auth   = Utilities.base64Encode(keySid + ':' + keySec);
  var apiUrl = 'https://api.twilio.com/2010-04-01/Accounts/' + sid + '/Messages.json';

  var sent = 0, failed = 0, errors = [];

  messages.forEach(function(m) {
    var toNumbers = Array.isArray(m.to) ? m.to : [m.to];
    toNumbers.forEach(function(toNum) {
      if (!toNum) return;
      try {
        var resp = UrlFetchApp.fetch(apiUrl, {
          method: 'post',
          headers: { 'Authorization': 'Basic ' + auth },
          payload: { To: toNum, From: from, Body: m.body },
          muteHttpExceptions: true
        });
        var code = resp.getResponseCode();
        if (code >= 200 && code < 300) {
          sent++;
          try { _logSmsToMemos(toNum, m.body, payload.actor || '', payload.category || ''); } catch (le) {}
        } else {
          failed++;
          errors.push(toNum + ': HTTP ' + code + ' — ' +
            resp.getContentText().substring(0, 120));
        }
      } catch(e) {
        failed++;
        errors.push(toNum + ': ' + e.message);
      }
    });
  });

  // Log to Activity sheet
  try {
    logActivity(payload.actor || '', 'Sent SMS', 'Reach', 'sms',
      'Sent ' + sent + ' SMS, ' + failed + ' failed. Recipients: ' + messages.length);
  } catch(e) {}

  return { ok: true, sent: sent, failed: failed, errors: errors };
}

// ── TEAM EMAIL SEARCH (Gmail API, service-account impersonation) ────────────
// Reads service-account creds from Script Property 'gmail_sa_key' (paste the
// full downloaded JSON key file contents as the property value — do NOT hardcode
// it here). Requires domain-wide delegation to be authorized in the Workspace
// Admin console for the 'https://www.googleapis.com/auth/gmail.readonly' scope.
function _gmailSaCreds() {
  var raw = PropertiesService.getScriptProperties().getProperty('gmail_sa_key');
  if (!raw) throw new Error('Missing gmail_sa_key Script Property');
  return JSON.parse(raw);
}

// Mints a short-lived Gmail-readonly access token, impersonating subjectEmail
// (one of the team mailboxes), via a signed JWT exchanged at Google's OAuth endpoint.
function _gmailImpersonatedToken(subjectEmail) {
  var creds = _gmailSaCreds();
  var now = Math.floor(Date.now() / 1000);
  var header   = { alg: 'RS256', typ: 'JWT' };
  var claimSet = {
    iss:   creds.client_email,
    scope: 'https://www.googleapis.com/auth/gmail.readonly',
    aud:   'https://oauth2.googleapis.com/token',
    exp:   now + 3600,
    iat:   now,
    sub:   subjectEmail
  };
  function b64(obj) {
    return Utilities.base64EncodeWebSafe(JSON.stringify(obj)).replace(/=+$/, '');
  }
  var toSign = b64(header) + '.' + b64(claimSet);
  var sigBytes = Utilities.computeRsaSha256Signature(toSign, creds.private_key);
  var signature = Utilities.base64EncodeWebSafe(sigBytes).replace(/=+$/, '');
  var jwt = toSign + '.' + signature;

  var resp = UrlFetchApp.fetch('https://oauth2.googleapis.com/token', {
    method: 'post',
    contentType: 'application/x-www-form-urlencoded',
    payload: {
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt
    },
    muteHttpExceptions: true
  });
  var body = JSON.parse(resp.getContentText());
  if (!body.access_token) {
    throw new Error('Token error for ' + subjectEmail + ': ' + resp.getContentText().substring(0, 200));
  }
  return body.access_token;
}

// Searches every mailbox in GMAIL_SEARCH_TEAM_EMAILS for messages involving
// contactEmail. Skips any mailbox that errors (e.g. delegation not yet propagated)
// rather than failing the whole request. Returns newest-first.
// Gmail API's `snippet` (and sometimes header) fields come back with HTML
// entities already baked in (e.g. an apostrophe as literal "&#39;"). Treating
// that as plain text — as we were — makes it show up as literal "&#39;" to a
// human reader instead of an actual apostrophe. Decode once at the source so
// every downstream consumer (the modal, the forward-request email) gets real text.
function _decodeHtmlEntities(s) {
  if (!s) return s;
  return String(s)
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, function(_, code) { return String.fromCharCode(parseInt(code, 10)); })
    .replace(/&amp;/g, '&'); // must be last, or it double-unescapes "&amp;lt;" etc.
}

function _gmailSearchTeamMailboxes(contactEmail, requesterEmail, maxPerMailbox) {
  maxPerMailbox = maxPerMailbox || 4;
  var results = [];
  requesterEmail = (requesterEmail || '').trim().toLowerCase();

  GMAIL_SEARCH_TEAM_EMAILS.forEach(function(mailbox) {
    try {
      var token = _gmailImpersonatedToken(mailbox);
      var q = encodeURIComponent(contactEmail);
      var listUrl = 'https://gmail.googleapis.com/gmail/v1/users/me/messages?q=' + q + '&maxResults=' + maxPerMailbox;
      var listResp = UrlFetchApp.fetch(listUrl, {
        headers: { Authorization: 'Bearer ' + token },
        muteHttpExceptions: true
      });
      var listData = JSON.parse(listResp.getContentText());
      if (!listData.messages) return;

      listData.messages.forEach(function(m) {
        var msgUrl = 'https://gmail.googleapis.com/gmail/v1/users/me/messages/' + m.id +
          '?format=metadata' +
          '&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=To' +
          '&metadataHeaders=Cc&metadataHeaders=Bcc&metadataHeaders=Date' +
          '&metadataHeaders=Message-Id';
        var msgResp = UrlFetchApp.fetch(msgUrl, {
          headers: { Authorization: 'Bearer ' + token },
          muteHttpExceptions: true
        });
        var msg = JSON.parse(msgResp.getContentText());
        var headers = {};
        (msg.payload && msg.payload.headers || []).forEach(function(h) { headers[h.name] = h.value; });

        results.push({
          mailbox:   mailbox,
          threadId:  m.threadId,
          messageId: headers['Message-Id'] || headers['Message-ID'] || '',
          subject:   _decodeHtmlEntities(headers.Subject || '(no subject)'),
          from:      _decodeHtmlEntities(headers.From || ''),
          to:        _decodeHtmlEntities(headers.To || ''),
          cc:        _decodeHtmlEntities(headers.Cc || ''),
          bcc:       _decodeHtmlEntities(headers.Bcc || ''),
          date:      headers.Date || '',
          snippet:   _decodeHtmlEntities(msg.snippet || ''),
          labelIds:  msg.labelIds || []
        });
      });
    } catch (err) {
      results.push({ mailbox: mailbox, error: String(err) });
    }
  });

  // Cross-reference: build a map of the REQUESTER's own copies (by Message-ID),
  // so a message that landed in someone else's mailbox but was ALSO sent to/cc'd
  // to the requester can link to the requester's own copy instead — which
  // reliably opens, since they're always signed into their own account.
  var ownCopyByMsgId = {};
  results.forEach(function(r) {
    if (r.error || !r.messageId) return;
    if (r.mailbox === requesterEmail) {
      ownCopyByMsgId[r.messageId] = { threadId: r.threadId, labelIds: r.labelIds };
    }
  });
  results.forEach(function(r) {
    if (r.error) return;
    var participants = ((r.from || '') + ' ' + (r.to || '') + ' ' + (r.cc || '') + ' ' + (r.bcc || '')).toLowerCase();
    r.viewerIsParticipant = !!requesterEmail && participants.indexOf(requesterEmail) !== -1;
    if (r.mailbox !== requesterEmail && r.messageId && ownCopyByMsgId[r.messageId]) {
      r.ownCopyThreadId = ownCopyByMsgId[r.messageId].threadId;
      r.ownCopyLabelIds = ownCopyByMsgId[r.messageId].labelIds;
    }
  });

  results.sort(function(a, b) { return new Date(b.date) - new Date(a.date); });
  return results;
}

// Payload: { action:'searchTeamEmails', contactEmail, accessLevel, actor }
// Level 1 always allowed. Level 2 allowed ONLY if the admin has explicitly
// opted level 2 into 'team_email_search_btn' via the Nav Visibility Control
// Panel — checked here server-side (not just hidden client-side), since this
// exposes team members' inbox content.
// Level 1 always authorized. Level 2 only if explicitly opted in via the
// Nav Visibility Control Panel ('team_email_search_btn' for that level).
// Anything else: not authorized. Shared by both handleSearchTeamEmails and
// handleRequestEmailForward since they expose/act on the same sensitive data.
function _teamEmailFeatureAuthorized(accessLevel) {
  if (accessLevel > 2) return false;
  if (accessLevel === 1) return true;
  try {
    var raw = PropertiesService.getScriptProperties().getProperty('app_settings');
    var settings = raw ? JSON.parse(raw) : {};
    var lvl2 = (settings.navVisibility && settings.navVisibility['2']) || [];
    return lvl2.indexOf('team_email_search_btn') !== -1;
  } catch (e) {
    return false;
  }
}

// ── FIND A PERSON IN MY EMAIL (Add Person helper) ───────────────────────────
// Payload: { action:'searchMyMailContacts', q:'peter ruff', actor }
// Searches ONLY the signed-in user's own mailbox (never anyone else's) for
// messages whose From/To/Cc involve the typed name, then returns the distinct
// people found as { email, name, first, last, count, lastDate } so the Add
// Person form can fill itself in. Server-side guards: the actor must be one of
// the team mailboxes that have delegation, AND must be Access Level 1 or 2 in
// the Humans sheet (the client-sent level is not trusted).
function _splitAddressList(s) {
  var out = [], cur = '', inQ = false, depth = 0;
  for (var i = 0; i < s.length; i++) {
    var ch = s.charAt(i);
    if (ch === '"') inQ = !inQ;
    if (!inQ && ch === '<') depth++;
    if (!inQ && ch === '>') depth--;
    if (ch === ',' && !inQ && depth <= 0) { out.push(cur); cur = ''; } else { cur += ch; }
  }
  if (cur.trim()) out.push(cur);
  return out;
}

function _parseAddress(raw) {
  raw = _decodeHtmlEntities(String(raw || '')).trim();
  var m = raw.match(/<([^>]+)>/);
  var email = (m ? m[1] : raw).trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  var name = m ? raw.replace(/<[^>]+>/, '') : '';
  name = name.replace(/^["'\s]+|["'\s]+$/g, '').replace(/\s+/g, ' ').trim();
  if (name.toLowerCase() === email) name = '';
  return { email: email, name: name };
}

function _splitPersonName(name) {
  name = (name || '').trim();
  if (!name) return { first: '', last: '' };
  if (name.indexOf(',') !== -1) {            // "Ruffler, Peter"
    var p = name.split(',');
    return { first: p.slice(1).join(' ').trim().split(' ')[0] || '', last: p[0].trim() };
  }
  var parts = name.split(' ');
  if (parts.length === 1) return { first: parts[0], last: '' };
  return { first: parts[0], last: parts.slice(1).join(' ') };
}

function handleSearchMyMailContacts(p) {
  var actor = String(p.actor || '').trim().toLowerCase();
  if (!actor || GMAIL_SEARCH_TEAM_EMAILS.map(function(e){return e.toLowerCase();}).indexOf(actor) === -1) {
    return { ok: false, error: 'Email search is not enabled for your mailbox.' };
  }
  // Verify access level from the sheet, not from the client.
  var hs = getHumansSheet().getDataRange().getValues();
  var ei = hs[0].indexOf('Email'), ai = hs[0].indexOf('Access Level');
  var lvl = 3;
  for (var r = 1; r < hs.length; r++) {
    if (String(hs[r][ei]).trim().toLowerCase() === actor) { lvl = parseFloat(hs[r][ai]); if (!(lvl > 0)) lvl = 3; break; }
  }
  if (lvl > 2) return { ok: false, error: 'Not authorized' };

  var q = String(p.q || '').replace(/["()<>:\\]/g, ' ').replace(/\s+/g, ' ').trim();
  if (q.length < 2) return { ok: false, error: 'Type at least 2 letters.' };
  var tokens = q.toLowerCase().split(' ').filter(Boolean);

  try {
    var token = _gmailImpersonatedToken(actor);
    var auth = { Authorization: 'Bearer ' + token };
    var gq = '(from:(' + q + ') OR to:(' + q + ') OR cc:(' + q + '))';
    var listResp = UrlFetchApp.fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages?q=' +
      encodeURIComponent(gq) + '&maxResults=30', { headers: auth, muteHttpExceptions: true });
    var listData = JSON.parse(listResp.getContentText());
    if (listData.error) return { ok: false, error: 'Gmail: ' + (listData.error.message || 'search failed') };
    var msgs = listData.messages || [];
    if (!msgs.length) return { ok: true, results: [] };

    var reqs = msgs.map(function(m) {
      return { url: 'https://gmail.googleapis.com/gmail/v1/users/me/messages/' + m.id +
        '?format=metadata&metadataHeaders=From&metadataHeaders=To&metadataHeaders=Cc&metadataHeaders=Reply-To&metadataHeaders=Date',
        headers: auth, muteHttpExceptions: true };
    });
    var resps = UrlFetchApp.fetchAll(reqs);   // parallel — much faster than one-by-one

    var people = {};
    resps.forEach(function(resp) {
      var msg; try { msg = JSON.parse(resp.getContentText()); } catch (e) { return; }
      var hd = {};
      (msg.payload && msg.payload.headers || []).forEach(function(h) { hd[h.name.toLowerCase()] = h.value; });
      var when = Number(msg.internalDate || 0);
      ['from', 'to', 'cc', 'reply-to'].forEach(function(k) {
        if (!hd[k]) return;
        _splitAddressList(hd[k]).forEach(function(raw) {
          var a = _parseAddress(raw);
          if (!a || a.email === actor) return;
          if (/(^|[._-])(no-?reply|donotreply|mailer-daemon|notifications?)@/.test(a.email)) return;
          var hay = (a.name + ' ' + a.email).toLowerCase();
          for (var t = 0; t < tokens.length; t++) if (hay.indexOf(tokens[t]) === -1) return;
          var e = people[a.email] || (people[a.email] = { email: a.email, name: '', count: 0, lastDate: 0 });
          e.count++;
          if (when > e.lastDate) e.lastDate = when;
          if (a.name && a.name.length > e.name.length) e.name = a.name;   // keep the fullest display name seen
        });
      });
    });

    var list = Object.keys(people).map(function(k) { return people[k]; });
    list.sort(function(a, b) { return (b.count - a.count) || (b.lastDate - a.lastDate); });
    list = list.slice(0, 8).map(function(e) {
      var n = _splitPersonName(e.name);
      return { email: e.email, name: e.name, first: n.first, last: n.last, count: e.count,
               lastDate: e.lastDate ? Utilities.formatDate(new Date(e.lastDate), 'America/Los_Angeles', 'M/d/yyyy') : '' };
    });
    return { ok: true, results: list };
  } catch (err) {
    return { ok: false, error: String(err.message || err) };
  }
}

function handleSearchTeamEmails(p) {
  var accessLevel = parseInt(p.accessLevel || '3');
  if (!_teamEmailFeatureAuthorized(accessLevel)) return { ok: false, error: 'Not authorized' };
  var contactEmail = (p.contactEmail || '').trim().toLowerCase();
  if (!contactEmail || contactEmail.indexOf('@') === -1) {
    return { ok: false, error: 'Missing or invalid contactEmail' };
  }
  try {
    var results = _gmailSearchTeamMailboxes(contactEmail, p.actor || p.requesterEmail || '');
    return { ok: true, results: results };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

// Mirrors _gmailFolderFor on the frontend — "#all/" (All Mail) excludes Spam
// and Trash, so a message actually sitting in either would silently fail to
// open. Pick the folder that matches where the message actually lives.
function _gmailFolderFor(labelIds) {
  var l = labelIds || [];
  if (l.indexOf('TRASH') !== -1) return 'trash';
  if (l.indexOf('SPAM') !== -1) return 'spam';
  if (l.indexOf('DRAFT') !== -1) return 'drafts';
  if (l.indexOf('SENT') !== -1 && l.indexOf('INBOX') === -1) return 'sent';
  return 'all';
}

// Payload: { action:'requestEmailForward', mailbox, threadId, subject, from, date,
//            snippet, labelIds, contactEmail, requesterEmail, requesterName, accessLevel }
// Sends an email TO the mailbox owner (via the script's own authorized Gmail
// send — same mechanism as Memos/Reach) asking them to forward the specific
// thread to the requester. Sent as real HTML with an actual <a href> tag —
// a plain-text URL immediately followed by a signature line was getting
// mangled by some mail clients' auto-linkification (grabbing trailing text
// into the same "link"). An explicit anchor tag has no such ambiguity.
function handleRequestEmailForward(p) {
  var accessLevel = parseInt(p.accessLevel || '3');
  if (!_teamEmailFeatureAuthorized(accessLevel)) return { ok: false, error: 'Not authorized' };

  var mailbox   = (p.mailbox || '').trim().toLowerCase();
  var threadId  = (p.threadId || '').trim();
  var requester = (p.requesterEmail || '').trim().toLowerCase();
  if (!mailbox || mailbox.indexOf('@') === -1) return { ok: false, error: 'Missing mailbox' };
  if (!requester || requester.indexOf('@') === -1) return { ok: false, error: 'Missing requester email' };

  var requesterName = p.requesterName || requester;
  var subjectLine = 'Could you forward this email? — Ranger Rover';
  var gmailLink = threadId
    ? 'https://mail.google.com/mail/?authuser=' + encodeURIComponent(mailbox) + '#' + _gmailFolderFor(p.labelIds) + '/' + encodeURIComponent(threadId)
    : '';

  // Fields may already be HTML-entity-decoded (via _decodeHtmlEntities in
  // _gmailSearchTeamMailboxes) if they came from a fresh search result, but
  // decode defensively here too in case a caller passes raw values.
  var subjectTxt = _decodeHtmlEntities(p.subject || '(no subject)');
  var fromTxt    = _decodeHtmlEntities(p.from || '');
  var toTxt      = _decodeHtmlEntities(p.to || '');
  var ccTxt      = _decodeHtmlEntities(p.cc || '');
  var snippetTxt = _decodeHtmlEntities(p.snippet || '');

  var plainBody =
    requesterName + ' is looking into ' + (p.contactEmail || 'a contact') + ' in Ranger Rover and found a matching ' +
    'email in your inbox, but can\'t open it directly.\n\n' +
    'Could you forward it to ' + requester + ' when you get a chance?\n\n' +
    'Subject: ' + subjectTxt + '\n' +
    (fromTxt ? 'From: ' + fromTxt + '\n' : '') +
    (toTxt ? 'To: ' + toTxt + '\n' : '') +
    (ccTxt ? 'Cc: ' + ccTxt + '\n' : '') +
    (p.date ? 'Date: ' + p.date + '\n' : '') +
    (snippetTxt ? '\nPreview: "' + snippetTxt + '"\n' : '') +
    (gmailLink ? '\nOpen it here: ' + gmailLink + '\n' : '') +
    '\nThanks!\n— Sent automatically by Ranger Rover on behalf of ' + requesterName;

  function _esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  var htmlBody =
    '<p>' + _esc(requesterName) + ' is looking into <strong>' + _esc(p.contactEmail || 'a contact') +
    '</strong> in Ranger Rover and found a matching email in your inbox, but can&#39;t open it directly.</p>' +
    '<p>Could you forward it to <strong>' + _esc(requester) + '</strong> when you get a chance?</p>' +
    '<p><strong>Subject:</strong> ' + _esc(subjectTxt) + '<br>' +
    (fromTxt ? '<strong>From:</strong> ' + _esc(fromTxt) + '<br>' : '') +
    (p.date ? '<strong>Date:</strong> ' + _esc(p.date) + '<br>' : '') +
    '</p>' +
    (snippetTxt ? '<p><em>Preview:</em> &ldquo;' + _esc(snippetTxt) + '&rdquo;</p>' : '') +
    (gmailLink ? '<p><a href="' + gmailLink + '">Open it here</a></p>' : '') +
    '<p>Thanks!<br>— Sent automatically by Ranger Rover on behalf of ' + _esc(requesterName) + '</p>';

  try {
    _sendMail(mailbox, subjectLine, plainBody, {
      replyTo: requester,
      name: 'Ranger Rover',
      htmlBody: htmlBody
    });
    try {
      logActivity(requester, 'requested email forward', mailbox, 'human',
        'Re: "' + subjectTxt + '" (about ' + (p.contactEmail || '') + ')');
    } catch (e) {}
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

// ── IMAGE RESOLUTION ──────────────────────────────────────────────────────────

/**
 * Enumerates all files in a Drive folder and returns a { filename: fileId } map.
 * Cached in CacheService for 1 hour. Falls back to ScriptProperties if > 100 KB.
 */
function getFolderIndex(folderId) {
  var cacheKey = 'fdr_' + folderId;
  var cache    = CacheService.getScriptCache();
  var cached   = cache.get(cacheKey);
  if (cached) {
    try { return JSON.parse(cached); } catch(e) {}
  }

  var map = {};
  try {
    var files = DriveApp.getFolderById(folderId).getFiles();
    while (files.hasNext()) {
      var f = files.next();
      map[f.getName()] = f.getId();
    }
  } catch(e) {
    Logger.log('getFolderIndex error [' + folderId + ']: ' + e.message);
  }

  var json = JSON.stringify(map);
  try {
    cache.put(cacheKey, json, 3600);
  } catch(e) {
    try { PropertiesService.getScriptProperties().setProperty(cacheKey, json); } catch(e2) {}
  }
  return map;
}

/**
 * Converts a relative image path (e.g. "Sites_Images/foo.jpg") to a
 * public lh3.googleusercontent.com URL.
 */
function resolveImage(path, folderMap) {
  if (!path || typeof path !== 'string') return '';
  var p = path.trim();
  if (!p) return '';
  if (p.startsWith('http')) return p;

  var folderId = null, filename = null;
  var prefixes = Object.keys(IMG_PREFIX_MAP);
  for (var i = 0; i < prefixes.length; i++) {
    if (p.startsWith(prefixes[i])) {
      folderId = IMG_PREFIX_MAP[prefixes[i]];
      filename = p.slice(prefixes[i].length);
      break;
    }
  }
  if (!folderId || !filename) return '';

  // Fast path: pre-built map
  if (folderMap && folderMap[filename]) {
    return 'https://lh3.googleusercontent.com/d/' + folderMap[filename];
  }

  // Slow path: live lookup for new files not yet in the cached index
  var ck = 'drv_' + folderId + '_' + filename.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 150);
  var cache = CacheService.getScriptCache();
  var cv = cache.get(ck);
  if (cv !== null) return cv;

  var url = '';
  try {
    var hits = DriveApp.getFolderById(folderId).getFilesByName(filename);
    if (hits.hasNext()) {
      url = 'https://lh3.googleusercontent.com/d/' + hits.next().getId();
    }
  } catch(e) {}
  try { cache.put(ck, url, 21600); } catch(e) {}
  return url;
}


// ── PLANTS ────────────────────────────────────────────────────────────────────

function getPlantSheet() {
  return SpreadsheetApp.openById(PLANTS_ID).getSheetByName('Plants');
}

function handleSearchPlants(query) {
  if (!query || query.trim().length < 2) {
    return { plants: [], query: query || '' };
  }

  var q        = query.trim().toLowerCase();
  var cacheKey = 'ps_' + q.replace(/[^a-z0-9]/g, '_').substring(0, 40);
  var cache    = CacheService.getScriptCache();
  var cached   = cache.get(cacheKey);
  if (cached) return JSON.parse(cached);

  var sheet   = getPlantSheet();
  var allData = sheet.getDataRange().getValues();
  var headers = allData[0];

  var cardIdx   = {};
  PLANT_CARD_FIELDS.forEach(function(h) { cardIdx[h] = headers.indexOf(h); });
  var searchIdx = PLANT_SEARCH_FIELDS.map(function(h) { return headers.indexOf(h); });

  var plants = [];
  for (var r = 1; r < allData.length; r++) {
    var row = allData[r];
    if (!row[cardIdx['Common Name']]) continue;
    var hit = searchIdx.some(function(ci) {
      return ci >= 0 && String(row[ci]).toLowerCase().indexOf(q) >= 0;
    });
    if (!hit) continue;
    var card = { _rowIndex: r };
    PLANT_CARD_FIELDS.forEach(function(h) {
      card[h] = cardIdx[h] >= 0 ? (row[cardIdx[h]] || '') : '';
    });
    plants.push(card);
    if (plants.length >= 40) break;
  }

  var result = { plants: plants, query: q };
  try { cache.put(cacheKey, JSON.stringify(result), 3600); } catch(ex) {}
  return result;
}

function handleGetPlant(rowIndex) {
  var sheet   = getPlantSheet();
  var allData = sheet.getDataRange().getValues();
  var headers = allData[0];
  var row     = allData[rowIndex] || [];
  var plant   = {};
  headers.forEach(function(h, i) {
    plant[h || ('_col' + i)] = row[i] !== undefined ? row[i] : '';
  });
  var puIdx = headers.indexOf('Plant Page URL');
  if (puIdx >= 0) {
    plant['Plant Page URL'] = row[puIdx + 1] ? String(row[puIdx + 1]) : '';
  }
  return { plant: plant };
}


// ── PLANTS: MOST-USED LIST ────────────────────────────────────────────────────
// Every time someone opens a plant's detail, the app calls logPlantView. Counts live
// on a "PlantViews" tab in the Plants spreadsheet (auto-created). The Plants page then
// opens with the 20 most-viewed plants (ties → most recently viewed) instead of an
// empty search box. Until enough views exist it is padded with "starter" plants.
// Keyed by Common + Botanical name, so it survives duplicate cleanup / row moves.
function _plantKey(common, botanical) {
  return (String(common || '').trim() + '|' + String(botanical || '').trim()).toLowerCase();
}
function _plantViewsSheet() {
  var ss = SpreadsheetApp.openById(PLANTS_ID);
  var sh = ss.getSheetByName('PlantViews');
  if (!sh) {
    sh = ss.insertSheet('PlantViews');
    sh.appendRow(['Key', 'Common Name', 'Botanical Name', 'Views', 'Last Viewed', 'Last Viewed By']);
    sh.setFrozenRows(1);
  }
  return sh;
}
function handleLogPlantView(p) {
  var common = String(p.common || '').trim(), bot = String(p.botanical || '').trim();
  if (!common && !bot) return { ok: false, error: 'Missing plant' };
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(5000);
    var sh = _plantViewsSheet(), key = _plantKey(common, bot);
    var last = sh.getLastRow(), row = -1;
    if (last > 1) {
      var keys = sh.getRange(2, 1, last - 1, 1).getValues();
      for (var i = 0; i < keys.length; i++) { if (keys[i][0] === key) { row = i + 2; break; } }
    }
    var now = new Date();
    if (row === -1) sh.appendRow([key, common, bot, 1, now, p.actor || '']);
    else {
      var views = Number(sh.getRange(row, 4).getValue()) || 0;
      sh.getRange(row, 4, 1, 3).setValues([[views + 1, now, p.actor || '']]);
    }
    CacheService.getScriptCache().remove('topPlants');
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
  finally { try { lock.releaseLock(); } catch (e2) {} }
}
function handleGetTopPlants() {
  var cache = CacheService.getScriptCache();
  var hit = cache.get('topPlants');
  if (hit) { try { return JSON.parse(hit); } catch (e) {} }
  var views = [];
  try {
    var vs = _plantViewsSheet(), vl = vs.getLastRow();
    if (vl > 1) views = vs.getRange(2, 1, vl - 1, 5).getValues();
  } catch (e) {}
  views = views.filter(function(v) { return v[0]; }).sort(function(a, b) {
    return (Number(b[3]) - Number(a[3])) || (new Date(b[4]) - new Date(a[4]));
  });
  var sheet = getPlantSheet(), all = sheet.getDataRange().getValues(), headers = all[0];
  var cardIdx = {};
  PLANT_CARD_FIELDS.forEach(function(h) { cardIdx[h] = headers.indexOf(h); });
  var ci = cardIdx['Common Name'], bi = headers.indexOf('Botanical Name'), imgI = cardIdx['Main Image'];
  var byKey = {};
  for (var r = 1; r < all.length; r++) {
    if (!all[r][ci]) continue;
    var k = _plantKey(all[r][ci], all[r][bi]);
    if (byKey[k] === undefined) byKey[k] = r;
  }
  function cardAt(r) {
    var row = all[r], card = { _rowIndex: r };
    PLANT_CARD_FIELDS.forEach(function(h) { card[h] = cardIdx[h] >= 0 ? (row[cardIdx[h]] || '') : ''; });
    return card;
  }
  var plants = [], used = {};
  for (var i = 0; i < views.length && plants.length < 20; i++) {
    var rr = byKey[views[i][0]];
    if (rr === undefined || used[views[i][0]]) continue;
    used[views[i][0]] = true;
    var c = cardAt(rr); c._views = Number(views[i][3]) || 0;
    plants.push(c);
  }
  var tracked = plants.length;
  // Starter picks: first plants that have a photo, until real usage fills the list.
  for (var s2 = 1; s2 < all.length && plants.length < 20; s2++) {
    if (!all[s2][ci] || !(imgI > -1 && String(all[s2][imgI] || '').trim())) continue;
    var sk = _plantKey(all[s2][ci], all[s2][bi]);
    if (used[sk]) continue;
    used[sk] = true;
    var sc = cardAt(s2); sc._starter = true;
    plants.push(sc);
  }
  var result = { ok: true, plants: plants, tracked: tracked };
  try { cache.put('topPlants', JSON.stringify(result), 600); } catch (e) {}
  return result;
}


// ── AUTH HANDLERS ─────────────────────────────────────────────────────────────

function getHumansSheet() {
  return SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans');
}

function getConsentSalt() {
  var props = PropertiesService.getScriptProperties();
  var salt = props.getProperty('CONSENT_TOKEN_SALT');
  if (!salt) {
    salt = Utilities.getUuid() + '-' + Utilities.getUuid();
    props.setProperty('CONSENT_TOKEN_SALT', salt);
  }
  return salt;
}

function computeConsentToken(email) {
  var salt = getConsentSalt();
  var raw  = String(email).trim().toLowerCase() + '|' + salt;
  var digestBytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, raw);
  var hex = digestBytes.map(function(b) {
    var v = (b < 0 ? b + 256 : b).toString(16);
    return v.length === 1 ? '0' + v : v;
  }).join('');
  return hex.substring(0, 24);
}

function ensureHumansConsentCols(sheet) {
  var lastCol = sheet.getLastColumn();
  var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
  var toAdd = [];
  if (headers.indexOf('SMS Consent') === -1) toAdd.push('SMS Consent');
  if (headers.indexOf('SMS Consent Date') === -1) toAdd.push('SMS Consent Date');
  if (toAdd.length) {
    sheet.getRange(1, lastCol + 1, 1, toAdd.length).setValues([toAdd]);
  }
}

function humansData() {
  var sheet = getHumansSheet();
  ensureHumansConsentCols(sheet);
  var data  = sheet.getDataRange().getValues();
  return { sheet: sheet, data: data, h: data[0] };
}

// ── SIGN-IN KEYS (v12.166) ───────────────────────────────────────────────────
// Signing in returns a key (tk). The app sends it with every request and the server works out from it who is asking.
// Any email or access level inside a request is ignored and replaced with what the Humans sheet says about that person.
// A key looks like email~time~signature. Only this script can sign one. It stops working when the person's password
// changes, when they lose their Access Level, after Force Sign-Out, or after AUTH_DAYS.
var AUTH_DAYS = 180;
var AUTH_GRACE_MS = 10 * 60 * 1000; // after the first release, time for the new app to publish before old copies are turned away

// The only actions anyone may call without signing in: the sign-in screen itself and the public web pages.
var AUTH_PUBLIC = {
  checkEmail: 1, auth: 1, setPassword: 1, forgotPassword: 1,
  publicSmsOptInStatus: 1, publicSmsOptIn: 1, publicRescheduleInfo: 1, publicRescheduleChoose: 1, publicRescheduleSuggest: 1,
  publicInterviewInfo: 1, publicInterviewChoose: 1, publicInterviewSuggest: 1, publicInterviewDecline: 1, publicApplicantReply: 1,
  publicContact: 1, publicQuoteInfo: 1, publicQuoteRespond: 1, publicGetPositions: 1, publicApply: 1,
  publicWebsiteFeed: 1, // checks its own key
  ingestIncoming: 1 // checks its own secret
};
var AUTH_SELF = { getNotes: 1, saveNotes: 1, getSelfProfile: 1, getMyLocation: 1, askRover: 1 }; // p.email is always the person asking
var AUTH_LEADERS = { getRangerLocations: 1, sendTwilioSms: 1, deleteSite: 1, createSite: 1, clearRangerFromSites: 1, cascadeEmail: 1 }; // Level 1-2 screens only

function _authNeeded() { return { ok: false, authRequired: true, error: 'Please sign in again.' }; }

// { secret, epoch, flt }
function _authCfg() {
  var c = CacheService.getScriptCache();
  try { var hit = c.get('sess_cfg'); if (hit) return JSON.parse(hit); } catch (e) {}
  var props = PropertiesService.getScriptProperties(), secret = props.getProperty('auth_secret');
  if (!secret) {
    var lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      secret = props.getProperty('auth_secret');
      if (!secret) {
        secret = Utilities.getUuid() + Utilities.getUuid();
        props.setProperty('auth_epoch', String(Date.now()));
        props.setProperty('auth_secret', secret);
      }
    } finally { lock.releaseLock(); }
  }
  var flt = 0;
  try { flt = Number(JSON.parse(props.getProperty('app_settings') || '{}').forceLogoutToken) || 0; } catch (e2) {}
  var cfg = { secret: secret, epoch: Number(props.getProperty('auth_epoch')) || 0, flt: flt };
  try { c.put('sess_cfg', JSON.stringify(cfg), 300); } catch (e3) {}
  return cfg;
}
function _authEnforced() { return Date.now() > _authCfg().epoch + AUTH_GRACE_MS; }

// { email: [access level, password fingerprint] } for everyone who has an Access Level
function _authUsers(fresh) {
  var c = CacheService.getScriptCache();
  if (!fresh) { try { var hit = c.get('sess_users'); if (hit) return JSON.parse(hit); } catch (e) {} }
  var d = humansData(), ei = d.h.indexOf('Email'), pi = d.h.indexOf('Password'), ai = d.h.indexOf('Access Level'), out = {};
  for (var r = 1; r < d.data.length; r++) {
    var em = String(d.data[r][ei] || '').trim().toLowerCase(), lv = parseFloat(d.data[r][ai]);
    if (!em || !(lv >= 1) || out[em]) continue;
    out[em] = [lv, String(d.data[r][pi] || '').slice(0, 24)];
  }
  try { c.put('sess_users', JSON.stringify(out), 300); } catch (e2) {}
  return out;
}

function _authSign(email, t, pw) {
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(email + '|' + t + '|' + pw, _authCfg().secret));
}
function _authMint(email) {
  email = String(email || '').trim().toLowerCase();
  var u = _authUsers(true)[email];
  if (!u || !u[1]) return '';
  var t = Date.now();
  return encodeURIComponent(email) + '~' + t + '~' + _authSign(email, t, u[1]);
}
// Returns { email, lvl } or null
function _authCheck(tk) {
  var m = /^(.+)~(\d{10,16})~([\w=-]{20,})$/.exec(String(tk || ''));
  if (!m) return null;
  var email, t = Number(m[2]);
  try { email = decodeURIComponent(m[1]); } catch (e) { return null; }
  if (t < _authCfg().flt || Date.now() - t > AUTH_DAYS * 86400000) return null;
  var u = _authUsers(false)[email];
  if (!u || !u[1] || _authSign(email, t, u[1]) !== m[3]) return null;
  return { email: email, lvl: u[0] };
}

// Runs before every request. Returns the verified person, null (public page, or changeover), or { stop: reply }.
function _authGate(p) {
  var pub = Object.prototype.hasOwnProperty.call(AUTH_PUBLIC, String(p.action || ''));
  if (pub) { ['actor', 'accessLevel', 'level', 'requesterEmail', 'actorEmail'].forEach(function (k) { delete p[k]; }); return null; }
  var me = _authCheck(p.tk);
  delete p.tk;
  if (!me) return _authEnforced() ? { stop: _authNeeded() } : null;

  // Who is asking and what they may do come from the key, never from the request.
  var lvl = me.lvl > 2 && me.lvl < 3 ? 3 : Math.floor(me.lvl); // 2.5 (Garden Maker) has always counted as 3 here
  p.actor = me.email; p.accessLevel = lvl; p.level = lvl;
  ['requesterEmail', 'actorEmail', 'fromEmail', 'closedBy'].forEach(function (k) { if (p[k] !== undefined) p[k] = me.email; });
  if (p.updates && p.updates._logActor !== undefined) p.updates._logActor = me.email;
  if (AUTH_SELF[p.action]) p.email = me.email;

  var no = function (msg) { return { stop: { ok: false, error: msg } }; };
  if (me.lvl > 2 && AUTH_LEADERS[p.action]) return no('Only Access Level 1-2 can do this.');

  if (p.action === 'saveAppSettings' && lvl !== 1) {
    if (lvl !== 2) return no('Only Access Level 1 can change settings.');
    // Level 2 may save the shared Operations notes and nothing else
    var cur = {}; try { cur = JSON.parse(PropertiesService.getScriptProperties().getProperty('app_settings') || '{}'); } catch (e) {}
    cur.opsNotes = (p.settings || {}).opsNotes;
    p.settings = cur; delete p.updateNavVisibility; delete p.gasUrl;
  }
  if (p.action === 'sendTwilioSms') ['sid', 'keySid', 'keySecret', 'from'].forEach(function (k) { delete p[k]; }); // always the saved account

  // People: Rangers can change only their own card, and nobody can hand out more access than they have
  var mine = String((p.action ? p.email : p.key) || '').trim().toLowerCase() === me.email;
  if (me.lvl > 2 && !mine && ['uploadHumanImage', 'uploadHumanDoc', 'removeHumanFile'].indexOf(p.action) > -1) return no('You can only change your own card.');
  var cells = p.action === 'addHuman' ? (p.data = p.data || {}) : !p.action && p.sheet === 'Humans' ? (p.updates = p.updates || {}) : null;
  if (cells) {
    if (me.lvl > 2 && p.action !== 'addHuman' && !mine) return no('You can only change your own card.');
    delete cells['Password'];
    if (me.lvl > 2) ['Access Level', 'Ranger Number', '1 Unit ( Half Day ) Cost', '2 Unit ( Full Day ) Cost', 'Comments', 'Rating 1', 'Rating 2', 'Rating 3'].forEach(function (k) { delete cells[k]; });
    else if (cells['Access Level'] !== undefined) {
      var want = String(cells['Access Level']).trim(), them = p.action === 'addHuman' ? null : _authUsers(true)[String(p.key || '').trim().toLowerCase()];
      if (want !== '' && !(parseFloat(want) >= me.lvl)) return no('You can not give someone more access than you have.');
      if (them && them[0] < me.lvl) return no('Only someone at their access level or higher can change this.');
    }
  }
  return me;
}

// ── Passwords ──
function _authRow(email) {
  email = String(email || '').trim().toLowerCase();
  if (!email) return null;
  var d = humansData(), ei = d.h.indexOf('Email'), pi = d.h.indexOf('Password'), ai = d.h.indexOf('Access Level'),
      fi = d.h.indexOf('First Name'), li = d.h.indexOf('Last Name');
  for (var r = 1; r < d.data.length; r++) {
    var x = d.data[r];
    if (String(x[ei]).trim().toLowerCase() !== email) continue;
    return { email: email, cell: d.sheet.getRange(r + 1, pi + 1), pw: x[pi] == null ? '' : String(x[pi]), lvl: parseFloat(x[ai]) || 0, // 2.5 = Garden Maker
             name: (String(x[fi]) + ' ' + String(x[li])).trim() };
  }
  return null;
}
// Counts tries in the script cache. Returns true once the limit is passed.
function _authTooMany(key, max, secs) {
  var c = CacheService.getScriptCache(), n = Number(c.get(key) || 0) + 1;
  c.put(key, String(n), secs);
  return n > max;
}

function handleCheckEmail(p) {
  var u = _authRow(p.email);
  if (!u) return { found: false };
  if (!(u.lvl >= 1)) return { found: true, noAccess: true };
  return { found: true, hasPassword: u.pw !== '' };
}

function handleAuth(p) {
  var u = _authRow(p.email);
  if (!u) return { ok: false, error: 'Email not found' };
  var key = 'pwtry_' + u.email, c = CacheService.getScriptCache();
  if (Number(c.get(key) || 0) >= 10) return { ok: false, error: 'Too many tries. Wait 15 minutes, or tap Forgot password.' };
  if (!u.pw || u.pw !== String(p.passwordHash || '')) { _authTooMany(key, 10, 900); return { ok: false, error: 'Incorrect password' }; }
  if (!(u.lvl >= 1)) return { ok: false, error: "You don't have access to this app." };
  c.remove(key);
  return { ok: true, name: u.name, accessLevel: u.lvl, tk: _authMint(u.email) };
}

// Emails a 6-digit code. Used for a first password and for a forgotten one. The old password keeps working until a new one is set.
function handleForgotPassword(p) {
  var u = _authRow(p.email);
  if (!u || !(u.lvl >= 1)) return { ok: false, error: 'Email not found' };
  if (_isAliasEmail(u.email)) return { ok: false, error: 'This account has no real email address, so a code can not be sent. Please contact Tomas.' };
  if (_authTooMany('pwsend_' + u.email, 5, 3600)) return { ok: false, error: 'Too many codes sent. Please try again in an hour.' };
  var code = ('000000' + (parseInt(Utilities.getUuid().replace(/-/g, '').slice(0, 8), 16) % 1000000)).slice(-6);
  _sendMailApp(u.email, 'Ranger Rover code: ' + code,
    'Your Ranger Rover code is ' + code + '\n\n' +
    'Type it into the app to choose your password. It works for 20 minutes.\n\n' +
    'If you did not ask for this, you can ignore this email. Your password has not changed.\n\n' +
    'https://tomasogrady-hub.github.io/ranger-rover\n\n— Enrich LA');
  var c = CacheService.getScriptCache();
  c.put('pwcode_' + u.email, code, 1200); c.remove('pwcodetry_' + u.email);
  return { ok: true };
}

function handleSetPassword(p) {
  var u = _authRow(p.email);
  if (!u || !(u.lvl >= 1)) return { ok: false, error: 'Email not found' };
  if (!/^[0-9a-f]{64}$/.test(String(p.passwordHash || ''))) return { ok: false, error: 'Please choose a password.' };
  var c = CacheService.getScriptCache(), ck = 'pwcode_' + u.email, code = c.get(ck);
  if (!code) return { ok: false, error: 'That code has expired. Go back and ask for a new one.' };
  if (_authTooMany('pwcodetry_' + u.email, 5, 1200)) { c.remove(ck); return { ok: false, error: 'Too many tries. Go back and ask for a new code.' }; }
  if (String(p.code || '').replace(/\D/g, '') !== code) return { ok: false, error: 'That code is not right. Check the newest email from us.' };
  u.cell.setValue(String(p.passwordHash));
  SpreadsheetApp.flush();
  c.removeAll([ck, 'pwcodetry_' + u.email, 'pwtry_' + u.email]);
  if (!u.pw) logActivity(u.email, 'first sign-in', u.name, 'person', 'Level ' + u.lvl);
  return { ok: true, name: u.name, accessLevel: u.lvl, tk: _authMint(u.email) };
}


// ── HUMANS / ROLES HANDLERS ───────────────────────────────────────────────────

// Resolves a Sites "School" value (which may be a Key or a raw typed Name) to
// its display Name, for activity-log purposes.
function _siteNameForAddedHuman(schoolValue) {
  if (!schoolValue) return '';
  try {
    var data = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites').getDataRange().getValues();
    var headers = data[0];
    var keyIdx  = headers.indexOf('Key');
    var nameIdx = headers.indexOf('Name');
    if (keyIdx === -1) keyIdx = 0;
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][keyIdx]) === schoolValue || (nameIdx !== -1 && String(data[i][nameIdx]) === schoolValue)) {
        return nameIdx !== -1 ? String(data[i][nameIdx] || schoolValue) : schoolValue;
      }
    }
  } catch (e) {}
  return schoolValue;
}

function handleAddHuman(p) {
  var sheet   = getHumansSheet();
  var allData = sheet.getDataRange().getValues();
  var headers = allData[0];
  var emailIdx = headers.indexOf('Email');
  // Server-side duplicate guard
  if (emailIdx !== -1 && p.data['Email']) {
    var incomingEmail = String(p.data['Email']).toLowerCase().trim();
    for (var r = 1; r < allData.length; r++) {
      if (String(allData[r][emailIdx]).toLowerCase().trim() === incomingEmail) {
        return { ok: false, duplicate: true, error: 'Email already exists: ' + p.data['Email'] };
      }
    }
  }
  sheet.appendRow(headers.map(function(h) { return p.data[h] || ''; }));
  var _displayName = String(
    p.data['Name'] ||
    (String(p.data['First Name']||'') + ' ' + String(p.data['Last Name']||'')).trim() ||
    p.data['Email'] || ''
  );
  var _personEmail = String(p.data['Email']||'');
  var _role        = String(p.data['Role']||'');
  var _siteName    = _siteNameForAddedHuman(String(p.data['School']||''));
  // detail stores "email — role — site" so the client can hotlink to the NEW
  // person (not the actor who added them) while still showing role AND site.
  logActivity(p.actor||_personEmail||'', 'added person', _displayName, 'person',
    _personEmail + (_role ? (' — ' + _role) : '') + (_siteName ? (' — ' + _siteName) : ''));
  return { ok: true };
}

function handleAddRole(p) {
  // Only access levels 1–2 (admin/ops) may add new roles. Level 3 (field rangers) can
  // still select from existing roles, they just can't create new ones. This mirrors the
  // client-side gating in index.html (canManageRoles()) but is enforced here too since
  // the client can't be trusted alone.
  var accessLevel = parseInt(p.accessLevel || '3');
  if (accessLevel > 2) return { ok: false, error: 'Not authorized' };

  var roleName = String(p.role || '').trim();
  if (!roleName) return { ok: false, error: 'Role name is required' };

  var sheet = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Roles')
           || SpreadsheetApp.openById(HUMANS_ID).insertSheet('Roles');
  var headers  = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0];
  var roleIdx  = headers.indexOf('Role');
  var nameCol  = roleIdx === -1 ? 0 : roleIdx;

  // Case-insensitive, trimmed duplicate check — "Ranger", "ranger ", and "RANGER" are
  // all treated as the same role so the sheet doesn't accumulate near-duplicates.
  var data = sheet.getDataRange().getValues();
  var lowerName = roleName.toLowerCase();
  for (var r = 1; r < data.length; r++) {
    var existing = String(data[r][nameCol] || '').trim().toLowerCase();
    if (existing && existing === lowerName) {
      return { ok: true, alreadyExists: true }; // silently no-op; treat as success
    }
  }

  if (roleIdx === -1) {
    sheet.appendRow([roleName]);
  } else {
    var row = headers.map(function(h) {
      if (h === 'Role')     return roleName;
      if (h === 'Category') return p.category || '';
      return '';
    });
    sheet.appendRow(row);
  }
  return { ok: true };
}


// ── CHORE HANDLERS ────────────────────────────────────────────────────────────

function handleReassignChore(p) {
  var sheet = SpreadsheetApp.openById(CHORES_ID).getSheetByName('Chores');
  var data  = sheet.getDataRange().getValues(), h = data[0];
  var ii    = h.indexOf('ID'), ai = h.indexOf('Assigned to');
  for (var r = 1; r < data.length; r++) {
    if (String(data[r][ii]) !== String(p.choreId)) continue;
    sheet.getRange(r + 1, ai + 1).setValue(p.newAssignee);
    return { ok: true };
  }
  return { ok: false, error: 'Chore not found' };
}

function handleCloseChore(p) {
  var sheet = SpreadsheetApp.openById(CHORES_ID).getSheetByName('Chores');
  var data  = sheet.getDataRange().getValues(), h = data[0];
  var ii    = h.indexOf('ID'), si = h.indexOf('Status'), di = h.indexOf('Date Closed');
  for (var r = 1; r < data.length; r++) {
    if (String(data[r][ii]) !== String(p.choreId)) continue;
    sheet.getRange(r + 1, si + 1).setValue('Closed');
    if (di > -1) sheet.getRange(r + 1, di + 1).setValue(new Date());
    logActivity(p.actor||'', 'closed chore',
      String(data[r][ii]||''), 'chore',
      String(data[r][h.indexOf('Task')]||'') + ' — ' + String(data[r][h.indexOf('Site')]||''));
    return { ok: true };
  }
  return { ok: false, error: 'Chore not found' };
}

function handleUpdateChore(p) {
  var sheet = SpreadsheetApp.openById(CHORES_ID).getSheetByName('Chores');
  var data  = sheet.getDataRange().getValues(), h = data[0];
  var ii    = h.indexOf('ID');
  for (var r = 1; r < data.length; r++) {
    if (String(data[r][ii]) !== String(p.choreId)) continue;
    var task_uc = String(data[r][h.indexOf('Task')]||'');
    var site_uc = String(data[r][h.indexOf('Site')]||'');
    Object.keys(p.updates).forEach(function(col) {
      var ci = h.indexOf(col);
      if (ci < 0) ci = _choreColLoose(h, col);
      if (ci > -1) sheet.getRange(r + 1, ci + 1).setValue(p.updates[col]);
    });
    if ((p.updates['Status'] || '').toLowerCase() === 'closed') {
      var di = h.indexOf('Date Closed');
      if (di > -1) sheet.getRange(r + 1, di + 1).setValue(new Date());
    }
    var imgCols2 = ['Helpful Image 1','Helpful Image 2','Helpful Image 3'];
    var updatedCols = Object.keys(p.updates)
      .filter(function(c){ return imgCols2.indexOf(c) === -1; }).join(', ');
    if (updatedCols) logActivity(p.actor||'', 'updated chore', String(data[r][ii]||''), 'chore', task_uc + ' — ' + site_uc);
    return { ok: true };
  }
  return { ok: false, error: 'Chore not found' };
}

// Case/space-tolerant header lookup for Chores (e.g. 'Importance' vs 'importance ')
function _choreColLoose(h, col) {
  var want = String(col).trim().toLowerCase();
  for (var i = 0; i < h.length; i++) if (String(h[i]).trim().toLowerCase() === want) return i;
  return -1;
}

function handleAddChore(p) {
  var sheet   = SpreadsheetApp.openById(CHORES_ID).getSheetByName('Chores');
  var headers = sheet.getDataRange().getValues()[0];
  var newId   = Utilities.base64Encode(
    Utilities.computeDigest(Utilities.DigestAlgorithm.MD5,
      String(Date.now()) + String(Math.random()))
  ).substring(0, 8).replace(/[+/=]/g, 'x');

  // Guard: ensure Site column stores a Key, not a Name.
  // If the client sent a name (longer than 9 chars or not found in allKeys), resolve it.
  var siteVal = String(p.data['Site'] || '').trim();
  if (siteVal) {
    var sitesSheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites');
    var sd = sitesSheet.getDataRange().getValues(), sh = sd[0];
    var ski = sh.indexOf('Key'), sni = sh.indexOf('Name');
    var allKeys = {}, nameToKey = {};
    for (var sr = 1; sr < sd.length; sr++) {
      var k = ski > -1 ? String(sd[sr][ski] || '').trim() : '';
      var n = sni > -1 ? String(sd[sr][sni] || '').trim() : '';
      if (k) allKeys[k] = true;
      if (k && n) nameToKey[n.toLowerCase()] = k;
    }
    if (!allKeys[siteVal]) {
      // Not a known Key — try to resolve as a Name
      var resolved = nameToKey[siteVal.toLowerCase()];
      if (resolved) {
        p.data['Site'] = resolved;
      } else if (ski > -1 && sni > -1) {
        // The school exists by Name but its Key cell is blank (v11.54): create a Key so the
        // chore can be attached, and save it back to the Sites sheet.
        for (var sr2 = 1; sr2 < sd.length; sr2++) {
          if (String(sd[sr2][sni] || '').trim().toLowerCase() !== siteVal.toLowerCase()) continue;
          if (String(sd[sr2][ski] || '').trim()) continue;
          var chars = 'abcdefghijklmnopqrstuvwxyz0123456789', nk = '';
          do { nk = ''; for (var ci2 = 0; ci2 < 7; ci2++) nk += chars.charAt(Math.floor(Math.random() * chars.length)); } while (allKeys[nk]);
          sitesSheet.getRange(sr2 + 1, ski + 1).setValue(nk);
          p.data['Site'] = nk;
          break;
        }
      }
      // If still unresolvable, leave as-is (best effort)
    }
  }

  var row = headers.map(function(h) {
    if (h === 'Timestamp') return new Date();
    if (h === 'ID')        return newId;
    if (h === 'Status')    return p.data['Status'] || 'Open';
    if (p.data[h] !== undefined) return p.data[h];
    var hk = String(h).trim().toLowerCase();
    var mk = Object.keys(p.data).filter(function(k){ return String(k).trim().toLowerCase() === hk; })[0];
    return mk !== undefined ? p.data[mk] : '';
  });
  sheet.appendRow(row);
  logActivity(p.actor||p.data['Asked by']||'', 'added chore',
    String(newId||''), 'chore',
    String(p.data['Task']||'') + ' — ' + String(p.data['Site']||''));
  return { ok: true, id: newId, siteKey: p.data['Site'] };
}

function handleUploadChoreImage(p) {
  try {
    var decoded  = Utilities.base64Decode(p.base64);
    // Normalise MIME: lh3 cannot serve HEIC; force JPEG if needed
    var safeMime = (p.mimeType && !/heic|heif/i.test(p.mimeType) && p.mimeType !== 'application/octet-stream') ? p.mimeType : 'image/jpeg';
    var safeName = (p.filename || 'chore.jpg').replace(/\.(heic|heif)$/i, '.jpg');
    var blob     = Utilities.newBlob(decoded, safeMime, safeName);
    var folder  = DriveApp.getFolderById(CHORES_IMG_FOLDER);
    var file    = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    var url = 'https://lh3.googleusercontent.com/d/' + file.getId();
    if (p.choreId) {
      var sheet      = SpreadsheetApp.openById(CHORES_ID).getSheetByName('Chores');
      var data       = sheet.getDataRange().getValues(), h = data[0];
      var ii         = h.indexOf('ID');
      var siteColIdx = h.indexOf('Site');
      var imgColName = p.imageCol || 'Helpful Image 1';
      var imgCol     = h.indexOf(imgColName);
      if (imgCol === -1) imgCol = h.indexOf('Helpful Image 1');
      for (var r = 1; r < data.length; r++) {
        if (String(data[r][ii]) === String(p.choreId) && imgCol > -1) {
          sheet.getRange(r + 1, imgCol + 1).setValue(url);
          logActivity(p.actor||'', 'uploaded photo',
            String(data[r][h.indexOf('Task')]||p.choreId), 'chore',
            siteColIdx > -1 ? String(data[r][siteColIdx]||'') : '');
          break;
        }
      }
    }
    return { ok: true, url: url };
  } catch(e) {
    return { ok: false, error: e.message };
  }
}

function handleSaveChore(p) {
  var sheet = SpreadsheetApp.openById(CHORES_ID).getSheetByName('Chores');
  var data  = sheet.getDataRange().getValues(), h = data[0];
  var ii    = h.indexOf('ID');
  for (var r = 1; r < data.length; r++) {
    if (String(data[r][ii]) !== String(p.choreId)) continue;
    Object.keys(p.updates).forEach(function(col) {
      var ci = h.indexOf(col);
      if (ci < 0) ci = _choreColLoose(h, col);
      if (ci > -1) sheet.getRange(r + 1, ci + 1).setValue(p.updates[col]);
    });
    return { ok: true };
  }
  return { ok: false, error: 'Chore not found' };
}

function handleDeleteChore(p) {
  var sheet = SpreadsheetApp.openById(CHORES_ID).getSheetByName('Chores');
  var data  = sheet.getDataRange().getValues(), h = data[0];
  var ii    = h.indexOf('ID');
  for (var r = 1; r < data.length; r++) {
    if (String(data[r][ii]) === String(p.choreId)) {
      var task_dc = String(data[r][h.indexOf('Task')]||'');
      var site_dc = String(data[r][h.indexOf('Site')]||'');
      sheet.deleteRow(r + 1);
      logActivity(p.actor||'', 'deleted chore', String(p.choreId||''), 'chore', task_dc + ' — ' + site_dc);
      return { ok: true };
    }
  }
  return { ok: false, error: 'Chore not found' };
}

function handleGetSelfProfile(p) {
  var d  = humansData();
  var ei = d.h.indexOf('Email');
  for (var r = 1; r < d.data.length; r++) {
    if (String(d.data[r][ei]).toLowerCase() !== p.email.toLowerCase()) continue;
    var profile = {};
    d.h.forEach(function(k, i) {
      if (k === 'Password' || k === 'Rating 1' || k === 'Rating 2' || k === 'Rating 3') return;
      profile[k] = d.data[r][i] !== undefined ? d.data[r][i] : '';
    });
    profile.consentToken = computeConsentToken(p.email);
    return { ok: true, profile: profile };
  }
  return { ok: false, error: 'Profile not found' };
}


// ── PUBLIC SMS CONSENT (opt-in web page, no login required) ──────────────────
// Called from the public sms-opt-in.html page. Two ways to reach this page:
//  1. From the app's My Profile screen — includes ?email=&token= so the page
//     can be pre-filled; token is verified if present.
//  2. Directly (e.g. embedded on enrichla.org) — email + mobile are blank and
//     the ranger types them in. No token in this case; the email must match
//     an existing row in the Humans sheet before consent is recorded.
function handlePublicSmsOptIn(p) {
  var email = String(p.email || '').trim().toLowerCase();
  var mobile = String(p.mobile || '').trim();
  var token = String(p.token || '').trim();
  if (!email) return { ok: false, error: 'Please enter your email address.' };
  if (token && token !== computeConsentToken(email)) {
    return { ok: false, error: 'Invalid or expired link' };
  }

  var d  = humansData();
  var ei = d.h.indexOf('Email');
  var mi = d.h.indexOf('Mobile');
  var ci = d.h.indexOf('SMS Consent');
  var di = d.h.indexOf('SMS Consent Date');
  var fi = d.h.indexOf('First Name');
  var li = d.h.indexOf('Last Name');

  for (var r = 1; r < d.data.length; r++) {
    if (String(d.data[r][ei]).toLowerCase() !== email) continue;
    var consentBool = (p.consent === true || p.consent === 'true');
    if (mobile) d.sheet.getRange(r + 1, mi + 1).setValue(mobile);
    d.sheet.getRange(r + 1, ci + 1).setValue(consentBool ? 'TRUE' : 'FALSE');
    d.sheet.getRange(r + 1, di + 1).setValue(new Date());
    return {
      ok: true,
      consent: consentBool,
      name: (String(d.data[r][fi] || '') + ' ' + String(d.data[r][li] || '')).trim()
    };
  }
  return { ok: false, error: "We couldn't find that email in our records. Please check with your program administrator." };
}

// Lightweight lookup so the public page can pre-fill name/mobile/consent
// when opened from the app's My Profile link (email + token both present).
// Not used for the blank/manual-entry flow.
function handlePublicSmsOptInStatus(p) {
  var email = String(p.email || '').trim().toLowerCase();
  var token = String(p.token || '').trim();
  if (!email || !token) return { ok: false, error: 'Missing email or token' };
  if (token !== computeConsentToken(email)) return { ok: false, error: 'Invalid or expired link' };

  var d  = humansData();
  var ei = d.h.indexOf('Email');
  var mi = d.h.indexOf('Mobile');
  var ci = d.h.indexOf('SMS Consent');
  var fi = d.h.indexOf('First Name');
  var li = d.h.indexOf('Last Name');

  for (var r = 1; r < d.data.length; r++) {
    if (String(d.data[r][ei]).toLowerCase() !== email) continue;
    return {
      ok: true,
      name: (String(d.data[r][fi] || '') + ' ' + String(d.data[r][li] || '')).trim(),
      mobile: String(d.data[r][mi] || ''),
      consent: String(d.data[r][ci] || '').trim().toUpperCase() === 'TRUE'
    };
  }
  return { ok: false, error: 'User not found' };
}


// ── SITE / HUMAN IMAGE UPLOADS ────────────────────────────────────────────────

function handleUploadSiteImage(p) {
  try {
    var colMap = { 'MainImage': 'Main Image', 'HelpImg1': 'Helpful Image 1', 'HelpImg2': 'Helpful Image 2',
                   'Image2': 'Image 2', 'Image3': 'Image 3', 'HelpBeforeImg': 'Helpful Before Image' };
    var colName = colMap[p.fieldKey];
    var lookupVal = p.siteKey || p.siteName;

    // Look up the row first so the uploaded filename can carry the real site name + column name
    var sheet, data, h, ki2, ni, ci, targetRow = -1, rowKey = '', rowName = '';
    if (lookupVal && colName) {
      sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites');
      data  = sheet.getDataRange().getValues();
      h     = data[0];
      ki2   = h.indexOf('Key');
      ni    = h.indexOf('Name');
      ci    = h.indexOf(colName);
      for (var r = 1; r < data.length; r++) {
        var rk = ki2 > -1 ? String(data[r][ki2]).trim() : '';
        var rn = ni  > -1 ? String(data[r][ni]).trim()  : '';
        if ((rk === String(lookupVal).trim() || rn === String(lookupVal).trim())) {
          targetRow = r; rowKey = rk; rowName = rn;
          break;
        }
      }
    }

    var decoded  = Utilities.base64Decode(p.base64);
    var safeMime = (p.mimeType && !/heic|heif/i.test(p.mimeType) && p.mimeType !== 'application/octet-stream') ? p.mimeType : 'image/jpeg';
    var ext      = /png/i.test(safeMime) ? '.png' : '.jpg';
    var stamp    = Utilities.formatDate(new Date(), Session.getScriptTimeZone() || 'America/Los_Angeles', 'yyyyMMdd_HHmmss');
    var safeName = (rowName || lookupVal || 'Site') + '.' + (colName || p.fieldKey || 'Image') + '.' + stamp + ext;

    var blob = Utilities.newBlob(decoded, safeMime, safeName);
    var folder = DriveApp.getFolderById(SITES_IMG_FOLDER);
    var file  = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    var url   = 'https://lh3.googleusercontent.com/d/' + file.getId();

    if (targetRow > -1 && ci > -1) {
      sheet.getRange(targetRow + 1, ci + 1).setValue(url);
      // Record who uploaded it and when, in a companion "<Column> Info" column (auto-created if missing)
      var infoCol = colName + ' Info';
      var infoCi  = h.indexOf(infoCol);
      if (infoCi === -1) {
        infoCi = h.length;
        sheet.getRange(1, infoCi + 1).setValue(infoCol);
        h.push(infoCol);
      }
      var infoVal = (p.actor || '') + '|' + new Date().toISOString();
      sheet.getRange(targetRow + 1, infoCi + 1).setValue(infoVal);
      logActivity(p.actor||'', 'uploaded photo', rowKey||lookupVal, 'site', rowName + ' — ' + colName);
    }
    return { ok: true, url: url };
  } catch(e) {
    return { ok: false, error: e.message };
  }
}

// Converts an uploaded schedule file (PDF / DOCX / image) to a temporary
// Google Doc via the Advanced "Drive API" Service (v3) — requesting the
// Google Docs mimeType is what triggers the conversion in v3 (unlike v2,
// there's no separate "convert" flag), and ocrLanguage turns on OCR so
// scanned PDFs/photos still yield text. Pulls the plain text out, then
// deletes the temp Doc. Requires the Drive API Advanced Service (v3) to be
// enabled on this Apps Script project (Editor -> Services -> + -> Drive
// API -> version v3). Throws if that service isn't enabled; callers wrap
// this in try/catch so a missing service degrades to "no extracted text"
// instead of failing the whole upload.
function _extractTextFromDriveFile(fileId) {
  var resource = { name: 'temp_schedule_extract_' + fileId, mimeType: MimeType.GOOGLE_DOCS };
  var sourceBlob = DriveApp.getFileById(fileId).getBlob();
  var converted = Drive.Files.create(resource, sourceBlob, { ocrLanguage: 'en' });
  try {
    return DocumentApp.openById(converted.id).getBody().getText();
  } finally {
    try { DriveApp.getFileById(converted.id).setTrashed(true); } catch (e2) { /* best-effort cleanup */ }
  }
}

// Uploads a class Schedule for a Site (PDF/DOCX/image). Saved to the
// dedicated SCHEDULES_FOLDER as "<Site Name> Schedule <year>.<ext>", the
// Drive link is written to the "Schedule" column, and — best effort — the
// file's text is extracted and written to "Schedule Contents" so the
// schedule is searchable/readable without opening the file. Lookup follows
// the same Name-primary/Key-fallback pattern as site photo uploads (Name
// is the reliable identifier across platforms, incl. iOS WKWebView).
function handleUploadSiteSchedule(p) {
  try {
    if (!p.base64) return { ok: false, error: 'Missing file' };
    var lookupVal = p.siteName || p.siteKey;
    if (!lookupVal) return { ok: false, error: 'Missing site' };

    var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites');
    var data  = sheet.getDataRange().getValues();
    var h     = data[0];
    var ki    = h.indexOf('Key');
    var ni    = h.indexOf('Name');
    var sci   = h.indexOf('Schedule');
    var scci  = h.indexOf('Schedule Contents');
    if (sci === -1)  return { ok: false, error: 'Column "Schedule" not found on Sites sheet' };
    if (scci === -1) return { ok: false, error: 'Column "Schedule Contents" not found on Sites sheet' };

    var targetRow = -1, rowKey = '', rowName = '';
    for (var r = 1; r < data.length; r++) {
      var rn = ni > -1 ? String(data[r][ni] || '').trim() : '';
      var rk = ki > -1 ? String(data[r][ki] || '').trim() : '';
      if ((rn && rn === String(lookupVal).trim()) || (rk && rk === String(lookupVal).trim())) {
        targetRow = r; rowKey = rk; rowName = rn;
        break;
      }
    }
    if (targetRow === -1) return { ok: false, error: 'Site not found: ' + lookupVal };

    var decoded  = Utilities.base64Decode(p.base64);
    var mime     = (p.mimeType && p.mimeType !== 'application/octet-stream') ? p.mimeType : 'application/pdf';
    var safeMime = /heic|heif/i.test(mime) ? 'image/jpeg' : mime;
    var ext = '.pdf';
    if (/wordprocessingml|msword/i.test(mime)) ext = '.docx';
    else if (/png/i.test(mime)) ext = '.png';
    else if (/jpe?g/i.test(mime)) ext = '.jpg';
    else if (!/pdf/i.test(mime) && p.filename && /\.[a-z0-9]+$/i.test(p.filename)) ext = p.filename.match(/\.[a-z0-9]+$/i)[0];

    var year     = Utilities.formatDate(new Date(), Session.getScriptTimeZone() || 'America/Los_Angeles', 'yyyy');
    var safeName = (rowName || lookupVal) + ' Schedule ' + year + ext;

    var blob   = Utilities.newBlob(decoded, safeMime, safeName);
    var folder = DriveApp.getFolderById(SCHEDULES_FOLDER);
    var file   = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    var url    = file.getUrl();

    sheet.getRange(targetRow + 1, sci + 1).setValue(url);

    // Best-effort text extraction — never fails the upload if it breaks
    // (e.g. Advanced "Drive API" Service not yet enabled on this project).
    var extractedText = '';
    try {
      extractedText = _extractTextFromDriveFile(file.getId());
      sheet.getRange(targetRow + 1, scci + 1).setValue(extractedText);
    } catch (extractErr) {
      Logger.log('handleUploadSiteSchedule: text extraction failed: ' + extractErr.message);
    }

    logActivity(p.actor || '', 'uploaded schedule', rowKey || lookupVal, 'site', rowName + ' — Schedule');
    return { ok: true, url: url, contents: extractedText };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

// Removes a Site's Schedule: trashes the underlying Drive file (best-effort)
// and clears both the "Schedule" and "Schedule Contents" cells.
function handleRemoveSiteSchedule(p) {
  try {
    var lookupVal = p.siteName || p.siteKey;
    if (!lookupVal) return { ok: false, error: 'Missing site' };

    var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites');
    var data  = sheet.getDataRange().getValues();
    var h     = data[0];
    var ki    = h.indexOf('Key');
    var ni    = h.indexOf('Name');
    var sci   = h.indexOf('Schedule');
    var scci  = h.indexOf('Schedule Contents');

    var targetRow = -1, rowKey = '', rowName = '', currentUrl = '';
    for (var r = 1; r < data.length; r++) {
      var rn = ni > -1 ? String(data[r][ni] || '').trim() : '';
      var rk = ki > -1 ? String(data[r][ki] || '').trim() : '';
      if ((rn && rn === String(lookupVal).trim()) || (rk && rk === String(lookupVal).trim())) {
        targetRow = r; rowKey = rk; rowName = rn;
        currentUrl = sci > -1 ? String(data[r][sci] || '') : '';
        break;
      }
    }
    if (targetRow === -1) return { ok: false, error: 'Site not found: ' + lookupVal };

    if (currentUrl) {
      try {
        var fid = _extractDriveId(currentUrl);
        if (fid) DriveApp.getFileById(fid).setTrashed(true);
      } catch (delErr) {
        Logger.log('handleRemoveSiteSchedule: could not trash file: ' + delErr.message);
      }
    }
    if (sci > -1)  sheet.getRange(targetRow + 1, sci + 1).setValue('');
    if (scci > -1) sheet.getRange(targetRow + 1, scci + 1).setValue('');

    logActivity(p.actor || '', 'removed schedule', rowKey || lookupVal, 'site', rowName + ' — Schedule');
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

function handleUploadHumanImage(p) {
  try {
    // Look up the person first so the filename can carry their real name
    // instead of the phone/camera's generic filename.
    var firstName = '', lastName = '', targetRow = -1, sheet, data, h, ei, mi;
    if (p.email) {
      sheet = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans');
      data  = sheet.getDataRange().getValues();
      h     = data[0];
      ei    = h.indexOf('Email');
      mi    = h.indexOf('Main Image');
      var fni = h.indexOf('First Name'), lni = h.indexOf('Last Name');
      for (var r = 1; r < data.length; r++) {
        if (String(data[r][ei]).toLowerCase() === p.email.toLowerCase()) {
          targetRow = r;
          firstName = fni > -1 ? String(data[r][fni] || '') : '';
          lastName  = lni > -1 ? String(data[r][lni] || '') : '';
          break;
        }
      }
    }

    var decoded  = Utilities.base64Decode(p.base64);
    var safeMime = p.mimeType || 'image/jpeg';
    var ext      = /png/i.test(safeMime) ? '.png' : '.jpg';
    var safeName = _humanFileNamePrefix(firstName, lastName) + 'MainImage' + _humanFileDateStamp() + ext;

    var blob = Utilities.newBlob(decoded, safeMime, safeName);
    var folder  = DriveApp.getFolderById(HUMANS_IMG_FOLDER);
    var file    = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    var url = 'https://lh3.googleusercontent.com/d/' + file.getId();
    if (targetRow > -1 && mi > -1) {
      sheet.getRange(targetRow + 1, mi + 1).setValue(url);
    }
    return { ok: true, url: url };
  } catch(e) {
    return { ok: false, error: e.message };
  }
}

// Uploads a W-9 / TB Test / Ranger Contract for a Ranger. Unlike site/human
// photos, these files are NOT set to "anyone with link" — they land in a
// restricted Drive folder and inherit that folder's sharing, so only people
// Tomas has already shared the folder with can open them. The script writes
// the file under its own identity ("Execute as: Me" deployment), so end
// users never receive Drive-level permissions themselves.
function handleUploadHumanDoc(p) {
  try {
    var docInfo = HUMANS_DOC_TYPE_MAP[p.docType];
    if (!docInfo) return { ok: false, error: 'Unknown docType: ' + p.docType };
    if (!p.email) return { ok: false, error: 'Missing email' };

    var sheet = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans');
    var data  = sheet.getDataRange().getValues();
    var h     = data[0];
    var ei    = h.indexOf('Email');
    var ci    = h.indexOf(docInfo.col);
    var fni   = h.indexOf('First Name'), lni = h.indexOf('Last Name');
    if (ei === -1) return { ok: false, error: 'Email column not found' };
    if (ci === -1) {
      // Auto-create the column at the end of the header row (e.g. the
      // Mandated Reporter Training column the first time one is uploaded).
      ci = h.length;
      sheet.getRange(1, ci + 1).setValue(docInfo.col);
    }

    // Look up the person first so the filename can carry their real name.
    var targetRow = -1, firstName = '', lastName = '';
    for (var r = 1; r < data.length; r++) {
      if (String(data[r][ei]).toLowerCase().trim() === String(p.email).toLowerCase().trim()) {
        targetRow = r;
        firstName = fni > -1 ? String(data[r][fni] || '') : '';
        lastName  = lni > -1 ? String(data[r][lni] || '') : '';
        break;
      }
    }
    if (targetRow === -1) return { ok: false, error: 'Person not found: ' + p.email };

    var decoded  = Utilities.base64Decode(p.base64);
    var mime     = p.mimeType || 'application/pdf';
    var ext      = /pdf/i.test(mime) ? '.pdf' : '.jpg';
    var safeMime = /heic|heif/i.test(mime) ? 'image/jpeg' : mime;
    var safeName = _humanFileNamePrefix(firstName, lastName) + docInfo.label + _humanFileDateStamp() + ext;

    var blob   = Utilities.newBlob(decoded, safeMime, safeName);
    var folder = DriveApp.getFolderById(docInfo.folder);
    var file   = folder.createFile(blob);
    var url    = file.getUrl();

    // Grant view access to THIS ONE FILE ONLY for the ranger it belongs to —
    // not to the folder. The folder itself stays restricted to admins, so a
    // ranger can open their own document via this link but can't browse the
    // folder or see anyone else's. Wrapped in try/catch so a rare sharing
    // restriction (e.g. a workspace policy) doesn't fail the whole upload —
    // the file still saves and admins can still see it either way.
    var sharedWithOwner = true;
    try {
      if (_isAliasEmail(p.email)) throw new Error('placeholder email');
      file.addViewer(p.email);
    } catch (shareErr) {
      sharedWithOwner = false;
      Logger.log('handleUploadHumanDoc: could not share file with ' + p.email + ': ' + shareErr.message);
    }

    sheet.getRange(targetRow + 1, ci + 1).setValue(url);
    var displayName = (firstName + ' ' + lastName).trim() || p.email;
    logActivity(p.actor || '', 'uploaded ' + docInfo.col, displayName, 'person', docInfo.col);
    return { ok: true, url: url, sharedWithOwner: sharedWithOwner };
  } catch(e) {
    return { ok: false, error: e.message };
  }
}

// Removes a previously-uploaded Main Image / W9 / TB Test / Ranger Contract:
// trashes the underlying Drive file (best-effort — a missing/already-trashed
// file won't fail the whole operation) and clears the sheet cell. Reuses
// _extractDriveId (defined further down, in the Forms section) to pull the
// file ID back out of whichever URL format that column was saved in.
var HUMANS_REMOVABLE_FILE_COLS = {
  'MainImage':      'Main Image',
  'W9':             'W9',
  'TBTest':         'TB Test',
  'RangerContract': 'Ranger Contract',
  'MandatedReporter': 'Mandated Reporter Training'
};
function handleRemoveHumanFile(p) {
  try {
    var col = HUMANS_REMOVABLE_FILE_COLS[p.fieldKey];
    if (!col) return { ok: false, error: 'Unknown fieldKey: ' + p.fieldKey };
    if (!p.email) return { ok: false, error: 'Missing email' };

    var sheet = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans');
    var data  = sheet.getDataRange().getValues();
    var h     = data[0];
    var ei    = h.indexOf('Email');
    var ci    = h.indexOf(col);
    var fni   = h.indexOf('First Name'), lni = h.indexOf('Last Name');
    if (ei === -1) return { ok: false, error: 'Email column not found' };
    if (ci === -1) return { ok: false, error: 'Column "' + col + '" not found on Humans sheet' };

    var targetRow = -1, currentUrl = '', firstName = '', lastName = '';
    for (var r = 1; r < data.length; r++) {
      if (String(data[r][ei]).toLowerCase().trim() === String(p.email).toLowerCase().trim()) {
        targetRow  = r;
        currentUrl = String(data[r][ci] || '');
        firstName  = fni > -1 ? String(data[r][fni] || '') : '';
        lastName   = lni > -1 ? String(data[r][lni] || '') : '';
        break;
      }
    }
    if (targetRow === -1) return { ok: false, error: 'Person not found: ' + p.email };

    var fileId = _extractDriveId(currentUrl);
    if (fileId) {
      try {
        DriveApp.getFileById(fileId).setTrashed(true);
      } catch (delErr) {
        Logger.log('handleRemoveHumanFile: could not trash file ' + fileId + ': ' + delErr.message);
      }
    }

    sheet.getRange(targetRow + 1, ci + 1).setValue('');
    var displayName = (firstName + ' ' + lastName).trim() || p.email;
    logActivity(p.actor || '', 'removed ' + col, displayName, 'person', col);
    return { ok: true };
  } catch(e) {
    return { ok: false, error: e.message };
  }
}


// ── SAVE EDIT ─────────────────────────────────────────────────────────────────

var SITE_EMAIL_COLS  = ['Ranger 1','Ranger 2','Principal','School Administrative Assistant',
                        'Main Contact 1','Main Contact 2','Main Contact 3',
                        'Plant Manager','CPM','Teachers','Other Contacts','Garden Keeper'];
var CHORE_EMAIL_COLS = ['Asked by','Asked of','Assigned to'];

function handleCascadeEmail(p) {
  return { ok: false, error: 'Please update the app, then use Change email on the person card' };
}

// ── CHANGE A PERSON'S EMAIL EVERYWHERE (v12.150) ───────────────────────────
// Email is the Humans key. Preview lists every place it is recorded; Apply logs each
// place to the "Email Changes" tab of the Humans sheet first, then rewrites it.
var EMAIL_LOG_TAB = 'Email Changes';
var EMAIL_IN_CODE = ['tomasogrady@enrichla.org','alexaleshire@enrichla.org','catrinaestrada@enrichla.org',
  'hillarywilliams@enrichla.org','invoices@enrichla.org','johannarecalde@enrichla.org',
  'mauravelasco@enrichla.org','recruit@enrichla.org','team@enrichla.org'];
function _emailBooks_() {
  return [['Ranger Rover (Sites)', SITES_ID], ['Humans', HUMANS_ID], ['Chores', CHORES_ID],
    ['Memos', MEMOS_ID], ['Threads', THREADS_ID], ['Forms', FORMS_ID], ['Information Files', INFO_SHEET_ID],
    ['Projects', PROJECTS_ID], ['Sub and Interviews', SUB_BOOK_ID], ['Human Resources', HR_ID],
    ['Public Media', PUBMEDIA_SHEET_ID], ['Accounting', ACCT_ID],
    ['Ranger Rover Filters', CFILTERS_ID],
    ['Rover Operations', '1YuklT3wHwxZ7PISqCPJeqNQaqQgiOew0bGtimYfz0qk']];
}
// Whole addresses only. File paths like Humans_Images/<email>.Main Image.jpg are left alone so photos keep working.
function _emailSwap_(text, oldE, newE) {
  var esc = oldE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  var re = new RegExp('(^|[^A-Za-z0-9._%+\\-/])' + esc + '(?![A-Za-z0-9_\\-]|\\.[A-Za-z0-9])', 'gi');
  return String(text).replace(re, function(m, before) { return before + newE; });
}
function _emailScan_(oldE, newE) {
  var hits = [], failed = [], newSeen = 0;
  var labelCols = ['Name','Site Name','Task','RANGER NAME','Applicant Name','Form Name','Title','Site','First Name','ID'];
  _emailBooks_().forEach(function(b) {
    try {
      SpreadsheetApp.openById(b[1]).getSheets().forEach(function(sh) {
        var tab = sh.getName();
        if (tab === EMAIL_LOG_TAB || sh.getLastRow() < 1) return;
        var data = sh.getDataRange().getValues(), head = data[0], formulas = null;
        for (var r = 0; r < data.length; r++) {
          for (var c = 0; c < data[r].length; c++) {
            var v = data[r][c];
            if (typeof v !== 'string' || v.indexOf('@') === -1) continue;
            if (v.toLowerCase().indexOf(newE) > -1) newSeen++;
            var after = _emailSwap_(v, oldE, newE);
            if (after === v) continue;
            if (!formulas) formulas = sh.getDataRange().getFormulas();
            var label = '';
            for (var i = 0; i < labelCols.length && !label; i++) {
              var li = head.indexOf(labelCols[i]);
              if (li > -1) label = String(data[r][li] || '');
            }
            hits.push({ book: b[0], id: b[1], tab: tab, row: r + 1, col: c + 1,
              column: String(head[c] || ('Column ' + (c + 1))), label: label.slice(0, 80),
              before: v, after: after, formula: !!formulas[r][c] });
          }
        }
      });
    } catch (e) { failed.push(b[0] + ': ' + e.message); }
  });
  return { hits: hits, failed: failed, newSeen: newSeen };
}
function _emailCheck_(p) {
  var oldE = String(p.oldEmail || '').trim().toLowerCase();
  var newE = String(p.newEmail || '').trim().toLowerCase();
  var actor = String(p.actor || '').trim().toLowerCase();
  if (!oldE || !newE || !actor) return { error: 'Missing email' };
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(newE)) return { error: 'That new email is not a valid address' };
  if (oldE === newE) return { error: 'The new email is the same as the old one' };
  var d = humansData();
  var ei = d.h.indexOf('Email'), ai = d.h.indexOf('Access Level'), pi = d.h.indexOf('Password');
  var me = null, target = null, taken = false;
  for (var r = 1; r < d.data.length; r++) {
    var e = String(d.data[r][ei] || '').trim().toLowerCase();
    if (e === actor) me = d.data[r];
    if (e === oldE) target = d.data[r];
    if (e === newE) taken = true;
  }
  if (taken && target) return { error: 'Another person already uses ' + newE + '. Two people cannot share an email.' };
  if (!me) return { error: 'Your own record was not found. Sign out and in again.' };
  var myLvl = parseFloat(me[ai]) || 99;
  if (actor !== oldE) {
    if (myLvl > 2) return { error: 'You can only change your own email' };
    var theirLvl = target ? (parseFloat(target[ai]) || 99) : 99;
    if (theirLvl < myLvl) return { error: 'Only someone at their access level or higher can change this email' };
  }
  return { oldE: oldE, newE: newE, actor: actor, password: String(me[pi] || '') };
}
function handleEmailChangePreview(p) {
  var c = _emailCheck_(p);
  if (c.error) return { ok: false, error: c.error };
  var s = _emailScan_(c.oldE, c.newE);
  return { ok: true, failed: s.failed, newSeen: s.newSeen, inCode: EMAIL_IN_CODE.indexOf(c.oldE) > -1,
    places: s.hits.map(function(x) { return { book: x.book, tab: x.tab, column: x.column, label: x.label, formula: x.formula }; }) };
}
function handleEmailChangeApply(p) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { ok: false, error: 'Busy, try again in a minute' };
  try {
    var c = _emailCheck_(p);
    if (c.error) return { ok: false, error: c.error };
    if (!c.password || String(p.passwordHash || '') !== c.password) return { ok: false, error: 'Your password is not correct' };
    var s = _emailScan_(c.oldE, c.newE);
    if (s.failed.length) return { ok: false, error: 'Nothing was changed. Could not open: ' + s.failed.join('; ') };

    // 1. Write the record BEFORE changing anything
    var ss = SpreadsheetApp.openById(HUMANS_ID);
    var log = ss.getSheetByName(EMAIL_LOG_TAB);
    if (!log) {
      log = ss.insertSheet(EMAIL_LOG_TAB);
      log.appendRow(['When','Change ID','Changed By','Old Email','New Email','Spreadsheet','Tab','Cell','Column','Row','Value Before','Value After','Result']);
    }
    var when = new Date(), changeId = Utilities.getUuid().slice(0, 8);
    function clip(v) { v = String(v).slice(0, 45000); return /^[=+\-]/.test(v) ? "'" + v : v; }
    var rows = s.hits.map(function(x) {
      return [when, changeId, c.actor, c.oldE, c.newE, x.book, x.tab, _colLetter_(x.col) + x.row, x.column, clip(x.label), clip(x.before), clip(x.after), 'pending'];
    });
    var start = log.getLastRow() + 1;
    if (rows.length) log.getRange(start, 1, rows.length, rows[0].length).setValues(rows);
    SpreadsheetApp.flush();

    // 2. The Humans key goes first. If it fails, nothing else is touched.
    var order = s.hits.map(function(x, i) { return i; });
    function isKey(i) { var x = s.hits[i]; return x.id === HUMANS_ID && x.tab === 'Humans' && x.column === 'Email'; }
    order.sort(function(a, b) { return (isKey(b) ? 1 : 0) - (isKey(a) ? 1 : 0); });
    var results = s.hits.map(function() { return ['not changed']; });
    var sheets = {}, changed = 0, problems = [], stop = false;
    order.forEach(function(i) {
      if (stop) return;
      var x = s.hits[i], where = x.book + ' > ' + x.tab + ' > ' + x.column + (x.label ? ' (' + x.label + ')' : '');
      if (x.formula) { results[i] = ['formula, not changed']; problems.push(where + ' is a formula'); return; }
      try {
        var k = x.id + '|' + x.tab;
        if (!sheets[k]) sheets[k] = SpreadsheetApp.openById(x.id).getSheetByName(x.tab);
        sheets[k].getRange(x.row, x.col).setValue(x.after);
        SpreadsheetApp.flush();
        results[i] = ['changed']; changed++;
      } catch (e) {
        results[i] = ['FAILED: ' + e.message]; problems.push(where + ': ' + e.message);
        if (isKey(i)) stop = true;
      }
    });
    if (rows.length) log.getRange(start, 13, rows.length, 1).setValues(results);
    if (stop) return { ok: false, error: 'Nothing was changed. The Humans sheet refused the new email: ' + problems.join('; ') };

    // 3. Saved script settings that mention the old address
    try {
      var props = PropertiesService.getScriptProperties(), all = props.getProperties();
      Object.keys(all).forEach(function(k) {
        var nk = _emailSwap_(k, c.oldE, c.newE), nv = _emailSwap_(all[k], c.oldE, c.newE);
        if (nk === k && nv === all[k]) return;
        props.setProperty(nk, nv);
        if (nk !== k) props.deleteProperty(k);
      });
    } catch (e2) { problems.push('Script settings: ' + e2.message); }

    try { logActivity(c.actor === c.oldE ? c.newE : c.actor, 'changed email', c.newE, 'person', changed + ' places updated'); } catch (e3) {}
    try { CacheService.getScriptCache().remove('sess_users'); } catch (e4) {}
    return { ok: true, changed: changed, problems: problems, changeId: changeId, tk: c.actor === c.oldE ? _authMint(c.newE) : '' };
  } finally { lock.releaseLock(); }
}
function _colLetter_(n) { var s = ''; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; }

// ── CLEAR RANGER / GARDEN KEEPER ASSIGNMENTS ────────────────────────────────
// Called when a person's Role is changed away from active Ranger duty (e.g. to
// "Ranger Applicant" or "Ranger Past"). Scans the Sites sheet for that email in
// Ranger 1, Ranger 2, or Garden Keeper and blanks both the email and Name
// columns so the site no longer shows a ranger who is no longer active. Returns
// the list of affected schools (and which role(s) were cleared on each) so the
// client can show the admin exactly what changed.
var RANGER_ROLE_COLS = [
  { emailCol: 'Ranger 1',       nameCol: 'Ranger 1 Name',       label: 'Ranger 1' },
  { emailCol: 'Ranger 2',       nameCol: 'Ranger 2 Name',       label: 'Ranger 2' },
  { emailCol: 'Garden Keeper',  nameCol: 'Garden Keeper Name',  label: 'Garden Keeper' }
];
function handleClearRangerFromSites(p) {
  var email = String((p && p.email) || '').trim().toLowerCase();
  if (!email) return { ok: false, error: 'email required' };

  var sheet   = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites');
  var data    = sheet.getDataRange().getValues();
  var headers = data[0];
  var ni      = headers.indexOf('Name');

  var colIdx = RANGER_ROLE_COLS.map(function (c) {
    return { emailCi: headers.indexOf(c.emailCol), nameCi: headers.indexOf(c.nameCol), label: c.label };
  });

  var affected = []; // [{name, roles:[...]}]
  for (var r = 1; r < data.length; r++) {
    var clearedRoles = [];
    colIdx.forEach(function (c) {
      if (c.emailCi === -1) return;
      var cell = String(data[r][c.emailCi] || '').trim().toLowerCase();
      if (cell !== email) return;
      sheet.getRange(r + 1, c.emailCi + 1).setValue('');
      if (c.nameCi > -1) sheet.getRange(r + 1, c.nameCi + 1).setValue('');
      clearedRoles.push(c.label);
    });
    if (clearedRoles.length) {
      affected.push({ name: ni > -1 ? String(data[r][ni] || '') : '', roles: clearedRoles });
    }
  }

  if (affected.length) {
    var subjDetail = affected.map(function (a) { return a.name + ' (' + a.roles.join(', ') + ')'; }).join('; ');
    logActivity(p.actor || '', 'role change cleared ranger assignment', email, 'person', subjDetail);
  }

  return { ok: true, affectedSites: affected };
}

// ── ADD NEW SITE ──────────────────────────────────────────────────────────────
// Searches the full LA-area schools master database (separate spreadsheet, not
// the Sites sheet) by Name substring, so a user adding a new site can find and
// auto-fill it instead of typing everything by hand.
function handleSearchMasterSchools(p) {
  var q = String((p && p.query) || '').trim().toLowerCase();
  if (q.length < 2) return { ok: true, results: [] };
  var sheet = SpreadsheetApp.openById(MASTER_SCHOOLS_ID).getSheets()[0];
  var data  = sheet.getDataRange().getValues();
  var headers = data[0];
  var ni = headers.indexOf('Name');
  if (ni === -1) return { ok: false, error: 'Name column not found in master schools database.' };
  var out = [];
  for (var r = 1; r < data.length && out.length < 30; r++) {
    var nm = String(data[r][ni] || '');
    if (nm.toLowerCase().indexOf(q) === -1) continue;
    var obj = {};
    headers.forEach(function (h, i) { if (h) obj[h] = data[r][i]; });
    out.push(obj);
  }
  return { ok: true, results: out };
}

// Creates a brand-new row in the Sites sheet — either from a selected master-
// database school (data pre-mapped by the client) or a bare Name for a manual
// "can't find your school" entry. Generates a fresh 7-char Key (col A), the
// same reliable ID scheme every other Sites row lookup depends on.
// ── v12.143: school map coordinates (Sites "Siteslatlong") ───────────────────
// Rows written by this script (Add New School, Edit Site) do not fire the sheet's onEdit geocoder, so a school added by hand had no coordinates
// and the quote location map opened on the wrong place. These helpers geocode the address when a school is created or its address changes.
function _siteHdr_(headers, nm) { var l = String(nm).toLowerCase(); for (var i = 0; i < headers.length; i++) { if (String(headers[i]).trim().toLowerCase() === l) return i; } return -1; }
function _siteAddrOf_(headers, row) {
  function v(nm) { var i = _siteHdr_(headers, nm); return i > -1 ? String(row[i] === null || row[i] === undefined ? '' : row[i]).trim() : ''; }
  var full = v('Full Address');
  if (full) return full;
  var street = v('Street Address'), tail = [v('City'), v('State'), v('Zip Code')].filter(String).join(' ');
  return [street, tail].filter(String).join(', ');
}
function _siteGeocode_(addr) {
  addr = String(addr || '').trim(); if (!addr) return '';
  try {
    var res = Maps.newGeocoder().setRegion('us').geocode(addr);
    if (res && res.status === 'OK' && res.results && res.results.length) { var l = res.results[0].geometry.location; return l.lat + ',' + l.lng; }
  } catch (e) { Logger.log('_siteGeocode_: ' + e.message); }
  return '';
}
// Geocode on demand for one school (quote location map): by Key or Name. Writes Siteslatlong when it was empty.
function handleGeocodeSite(p) {
  try {
    var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites'), data = sheet.getDataRange().getValues(), h = data[0];
    var ki = _siteHdr_(h, 'Key'), ni = _siteHdr_(h, 'Name'), li = _siteHdr_(h, 'Siteslatlong');
    if (li === -1) return { ok: false, error: 'Siteslatlong column not found.' };
    var key = String(p.key || '').trim(), nm = String(p.name || '').trim().toLowerCase();
    for (var r = 1; r < data.length; r++) {
      var hit = (key && ki > -1 && String(data[r][ki] || '').trim() === key) || (nm && ni > -1 && String(data[r][ni] || '').trim().toLowerCase() === nm);
      if (!hit) continue;
      var cur = String(data[r][li] || '').trim();
      if (cur) return { ok: true, latlng: cur };
      var ll = _siteGeocode_(_siteAddrOf_(h, data[r]));
      if (!ll) return { ok: false, error: 'Could not find this address on the map. Check the school address.' };
      sheet.getRange(r + 1, li + 1).setValue(ll);
      return { ok: true, latlng: ll };
    }
    return { ok: false, error: 'School not found.' };
  } catch (e) { return { ok: false, error: e.message }; }
}
// Run once from the Apps Script editor to fill Siteslatlong for every school that has an address but no coordinates.
function backfillSiteLatLng() {
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites'), data = sheet.getDataRange().getValues(), h = data[0], li = _siteHdr_(h, 'Siteslatlong'), n = 0, miss = 0;
  if (li === -1) { Logger.log('No Siteslatlong column'); return; }
  for (var r = 1; r < data.length; r++) {
    if (String(data[r][li] || '').trim()) continue;
    var ll = _siteGeocode_(_siteAddrOf_(h, data[r]));
    if (ll) { sheet.getRange(r + 1, li + 1).setValue(ll); n++; } else if (_siteAddrOf_(h, data[r])) miss++;
    if (n % 20 === 0) Utilities.sleep(200);
  }
  Logger.log('backfillSiteLatLng: filled ' + n + ', could not find ' + miss);
}
function handleCreateSite(p) {
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites');
  var data    = sheet.getDataRange().getValues();
  var headers = data[0];
  var ni = headers.indexOf('Name');
  var ki = headers.indexOf('Key');
  var incomingName = String((p.data && p.data['Name']) || '').trim();
  if (!incomingName) return { ok: false, error: 'School name is required.' };

  // Duplicate guard — exact (case-insensitive) Name match against existing Sites
  for (var r = 1; r < data.length; r++) {
    if (ni > -1 && String(data[r][ni] || '').trim().toLowerCase() === incomingName.toLowerCase()) {
      return {
        ok: false,
        duplicate: true,
        existingKey: ki > -1 ? String(data[r][ki] || '') : '',
        error: 'A site named "' + incomingName + '" already exists.'
      };
    }
  }

  var newKey = Utilities.base64Encode(
    Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, String(Date.now()) + String(Math.random()))
  ).substring(0, 7).replace(/[+/=]/g, 'x');

  var rowObj = {};
  headers.forEach(function (h) {
    if (!h) return;
    if (h === 'Key')         { rowObj[h] = newKey; return; }
    if (h === 'Type')        { rowObj[h] = (p.data['Type'] || 'Possible Ranger Program'); return; }
    if (h === 'Last Update') { rowObj[h] = new Date(); return; }
    rowObj[h] = (p.data[h] !== undefined && p.data[h] !== null) ? p.data[h] : '';
  });

  // If we have a raw principal email (scraped from the master schools DB, or
  // typed by hand), try to link it to an existing Human, or create one — but
  // never override a Principal the user explicitly picked in the edit card.
  var principalEmail = _resolvePrincipalForNewSite(p.data, incomingName, p.actor);
  if (principalEmail && headers.indexOf('Principal') > -1 && !String(rowObj['Principal'] || '').trim()) {
    rowObj['Principal'] = principalEmail;
  }

  // v12.143: a school added by hand has no coordinates, so geocode its address now (the map data had them already)
  var llIdx = _siteHdr_(headers, 'Siteslatlong');
  if (llIdx > -1 && !String(rowObj[headers[llIdx]] || '').trim()) {
    var addrForGeo = String(rowObj['Full Address'] || '').trim() || [String(rowObj['Street Address'] || '').trim(), [rowObj['City'], rowObj['State'], rowObj['Zip Code']].map(function (x) { return String(x || '').trim(); }).filter(String).join(' ')].filter(String).join(', ');
    var newLL = _siteGeocode_(addrForGeo);
    if (newLL) rowObj[headers[llIdx]] = newLL;
  }
  var row = headers.map(function (h) { return h ? rowObj[h] : ''; });
  sheet.appendRow(row);

  logActivity(p.actor || '', 'added site', newKey, 'site', incomingName);
  return { ok: true, key: newKey, row: rowObj };
}

// Given a new site's raw principal fields (Principal Email Raw / Principal
// First Name Raw / Principal Last Name Raw, as scraped from the master schools
// DB), tries to find a matching Human by email. If found, fills in any missing
// first/last/name on that Human row. If not found, creates a new Human row for
// them (Role: Principal). Either way, returns the email to assign to the new
// site's Principal column — or '' if no raw email was supplied.
function _resolvePrincipalForNewSite(pData, siteName, actor) {
  var email = String((pData && pData['Principal Email Raw']) || '').trim();
  if (!email) return '';
  var firstName = String((pData && pData['Principal First Name Raw']) || '').trim();
  var lastName  = String((pData && pData['Principal Last Name Raw'])  || '').trim();

  var humansSheet = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans');
  var hData    = humansSheet.getDataRange().getValues();
  var hHeaders = hData[0];
  var hEmailIdx = hHeaders.indexOf('Email');
  var hFirstIdx = hHeaders.indexOf('First Name');
  var hLastIdx  = hHeaders.indexOf('Last Name');
  var hNameIdx  = hHeaders.indexOf('Name');
  if (hEmailIdx === -1) return email; // sheet shape unexpected — pass the email through anyway

  for (var r = 1; r < hData.length; r++) {
    if (String(hData[r][hEmailIdx] || '').trim().toLowerCase() !== email.toLowerCase()) continue;
    // Found an existing Human — fill in first/last/name only where currently blank
    if (hFirstIdx > -1 && firstName && !String(hData[r][hFirstIdx] || '').trim()) {
      humansSheet.getRange(r + 1, hFirstIdx + 1).setValue(firstName);
    }
    if (hLastIdx > -1 && lastName && !String(hData[r][hLastIdx] || '').trim()) {
      humansSheet.getRange(r + 1, hLastIdx + 1).setValue(lastName);
    }
    if (hNameIdx > -1 && (firstName || lastName) && !String(hData[r][hNameIdx] || '').trim()) {
      humansSheet.getRange(r + 1, hNameIdx + 1).setValue((firstName + ' ' + lastName).trim());
    }
    return String(hData[r][hEmailIdx]).trim();
  }

  // Not found — add a new Human row for this principal
  var newHumanRow = hHeaders.map(function (h) {
    if (h === 'Email')         return email;
    if (h === 'First Name')    return firstName;
    if (h === 'Last Name')     return lastName;
    if (h === 'Name')          return (firstName + ' ' + lastName).trim() || email;
    if (h === 'Role')          return 'Principal';
    if (h === 'School')        return siteName || '';
    if (h === 'Access Level')  return 3;
    return '';
  });
  humansSheet.appendRow(newHumanRow);
  logActivity(actor || '', 'added person', (firstName + ' ' + lastName).trim() || email, 'person',
    email + ' — Principal' + (siteName ? (' — ' + siteName) : ''));
  return email;
}

// Permanently removes a row from the Sites sheet by Key. Used by the
// "🗑 Delete Site" flow at the top of Operations Home.
function handleDeleteSite(p) {
  var sheet   = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites');
  var data    = sheet.getDataRange().getValues();
  var headers = data[0];
  var ki = headers.indexOf('Key');
  var ni = headers.indexOf('Name');
  var key = String(p.key || '').trim();
  if (!key) return { ok: false, error: 'No site key provided.' };
  for (var r = 1; r < data.length; r++) {
    if (ki > -1 && String(data[r][ki] || '').trim() === key) {
      var siteName = ni > -1 ? String(data[r][ni] || '') : key;
      sheet.deleteRow(r + 1);
      logActivity(p.actor || '', 'deleted site', key, 'site', siteName);
      return { ok: true };
    }
  }
  return { ok: false, error: 'Site not found.' };
}

// Returns the distinct "School District" names from the "Items All" tab
// (same spreadsheet as Sites) — used to populate the District dropdown shown
// on the Add New Site draft card, before it's saved.
function handleGetSchoolDistricts() {
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!sheet) return { ok: false, error: '"Items All" tab not found.' };
  var data    = sheet.getDataRange().getValues();
  var headers = data[0];
  var ni = headers.indexOf('Name');
  var ti = _itemsTypeIdx(headers);
  if (ni === -1 || ti === -1) return { ok: false, error: 'Expected Name/Type 1 columns not found in Items All.' };
  var seen = {}, out = [];
  for (var r = 1; r < data.length; r++) {
    var type = String(data[r][ti] || '').trim().toLowerCase();
    if (type !== 'school district') continue;
    var nm = String(data[r][ni] || '').trim();
    if (!nm || seen[nm]) continue;
    seen[nm] = true;
    out.push(nm);
  }
  out.sort();
  return { ok: true, districts: out };
}

// Returns the distinct "Name" values from Items All rows tagged
// Type = "Site Type", in sheet row order — powers the Schools tab's
// "By Program" filter dropdown. Matched exactly (case-insensitive) against
// each Site row's own "Type" column by the frontend.
function handleGetSiteTypes() {
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!sheet) return { ok: false, error: '"Items All" tab not found.' };
  var data    = sheet.getDataRange().getValues();
  var headers = data[0];
  var ni = headers.indexOf('Name');
  var ti = _itemsTypeIdx(headers);
  if (ni === -1 || ti === -1) return { ok: false, error: 'Expected Name/Type 1 columns not found in Items All.' };
  var seen = {}, out = [];
  for (var r = 1; r < data.length; r++) {
    var type = String(data[r][ti] || '').trim().toLowerCase();
    if (type !== 'site type') continue;
    var nm = String(data[r][ni] || '').trim();
    if (!nm || seen[nm]) continue;
    seen[nm] = true;
    out.push(nm);
  }
  return { ok: true, types: out };
}

function handleSaveEdit(p) {
  var id     = p.sheet === 'Humans' ? HUMANS_ID : SITES_ID;
  var tab    = p.sheet === 'Humans' ? 'Humans'  : 'Sites';

  var sheet   = SpreadsheetApp.openById(id).getSheetByName(tab);
  if (p.sheet === 'Humans') ensureHumansConsentCols(sheet);
  var data    = sheet.getDataRange().getValues();
  var headers = data[0];
  // p.key = 7-char Key (col A) for Sites, Email for Humans
  var ni      = headers.indexOf('Name');
  var ki      = headers.indexOf('Key');
  var ei      = headers.indexOf('Email');
  var pKey        = String(p.key || '').trim();
  var siteKey     = String((p.updates && p.updates['_siteKey'])      || '').trim();
  var piggyActor  = String((p.updates && p.updates['_logActor'])     || p.actor || '').trim();
  var piggyAction = String((p.updates && p.updates['_logAction'])    || '').trim();
  var piggySubj   = String((p.updates && p.updates['_logSubject'])   || '').trim();
  var piggySType  = String((p.updates && p.updates['_logSubjType'])  || '').trim();
  var piggyDetail = String((p.updates && p.updates['_logDetail'])    || '').trim();
  if (p.updates) {
    delete p.updates['_siteKey'];
    delete p.updates['_logActor'];
    delete p.updates['_logAction'];
    delete p.updates['_logSubject'];
    delete p.updates['_logSubjType'];
    delete p.updates['_logDetail'];
  }
  Logger.log('handleSaveEdit: pKey='+pKey+' siteKey='+siteKey+' ni='+ni+' ki='+ki);

  // Auto-fill the two Ranger Rate cost columns whenever a Ranger Number is
  // written to a Humans row — covers single Edit Person saves AND the
  // Data > People bulk "Adjust Ranger Number" tool, which previously only
  // wrote the Ranger Number itself and left the costs blank (they only got
  // filled when a person picked a number from the dropdown client-side).
  if (p.sheet === 'Humans' && p.updates && Object.prototype.hasOwnProperty.call(p.updates, 'Ranger Number')) {
    var _rate = _lookupRangerRateByNumber(p.updates['Ranger Number']);
    p.updates['1 Unit ( Half Day ) Cost'] = _rate.amount;
    p.updates['2 Unit ( Full Day ) Cost'] = _rate.fullDayAmount;
  }

  // v12.150: the email is the key, so it can only change through Change email (which updates every record)
  if (p.sheet === 'Humans' && p.updates && p.updates.Email !== undefined &&
      String(p.updates.Email).trim().toLowerCase() !== pKey.toLowerCase()) {
    return { ok: false, error: 'To change an email, update the app and use Change email on the person card' };
  }

  function rowMatches(r) {
    var rowKey   = ki > -1 ? String(data[r][ki]  || '').trim() : '';
    var rowEmail = ei > -1 ? String(data[r][ei]  || '').trim().toLowerCase() : '';
    // Sites: match on Key column (col A) — single reliable lookup, every row has a 7-char Key
    if (p.sheet !== 'Humans' && pKey && rowKey && rowKey === pKey) return true;
    // Humans: match on Email
    if (p.sheet === 'Humans' && pKey && rowEmail && rowEmail === pKey.toLowerCase()) return true;
    return false;
  }

  for (var r = 1; r < data.length; r++) {
    if (!rowMatches(r)) continue;
    Object.keys(p.updates).forEach(function(col) {
      var ci = headers.indexOf(col);
      if (ci > -1) sheet.getRange(r + 1, ci + 1).setValue(p.updates[col]);
    });

    // v12.143: script writes do not fire the sheet's onEdit geocoder, so refresh Siteslatlong when a school's address changed (or it never had one)
    if (p.sheet !== 'Humans') {
      try {
        var gLi = _siteHdr_(headers, 'Siteslatlong');
        var gTouchedAddr = ['Street Address', 'City', 'State', 'Zip Code', 'Full Address'].some(function (c) { return Object.prototype.hasOwnProperty.call(p.updates, c); });
        if (gLi > -1 && !Object.prototype.hasOwnProperty.call(p.updates, 'Siteslatlong') && (gTouchedAddr || !String(data[r][gLi] || '').trim())) {
          var gRow = sheet.getRange(r + 1, 1, 1, headers.length).getValues()[0];
          var gLL = _siteGeocode_(_siteAddrOf_(headers, gRow));
          if (gLL) sheet.getRange(r + 1, gLi + 1).setValue(gLL);
        }
      } catch (eGeo) { Logger.log('save-edit geocode: ' + eGeo.message); }
    }

    // Recalculate Program Cost / Total Cost / Amount Owed if a relevant field just changed
    var recalcResult = null;
    if (p.sheet !== 'Humans') {
      var touchedFinancial = ['Program', 'Adjustment', 'Ranger Program Units', 'Amount Paid']
        .some(function(h) { return Object.prototype.hasOwnProperty.call(p.updates, h); });
      if (touchedFinancial) recalcResult = recalcSiteFinancials(sheet, headers, r);
    }

    var imgCols = ['Main Image','Helpful Image 1','Helpful Image 2','Image 2','Image 3','Helpful Before Image',
                   'Main Image Info','Helpful Image 1 Info','Helpful Image 2 Info','Image 2 Info','Image 3 Info','Helpful Before Image Info'];
    var editedCols = Object.keys(p.updates)
      .filter(function(c){ return imgCols.indexOf(c) === -1; }).join(', ');
    var subjType = (p.sheet === 'Humans') ? 'person' : 'site';
    // For sites, log the display Name (col B) not the Key ID (col A)
    // For sites: log Key as subject (stable ID); for Humans: log Email
    var logSubject = String(p.key||'');
    if (p.sheet !== 'Humans') {
      // Ensure we store the Key (col A), not the Name
      var ki3 = headers.indexOf('Key');
      if (ki3 > -1 && String(data[r][ki3]||'').trim()) logSubject = String(data[r][ki3]).trim();
    }
    // Use piggybacked log fields from client if present, otherwise compute from row
    var finalActor  = piggyActor  || p.actor || '';
    var finalAction = piggyAction || 'edited';
    var finalSubj   = piggySubj   || logSubject;
    var finalSType  = piggySType  || subjType;
    var finalDetail = piggyDetail || editedCols;
    logActivity(finalActor, finalAction, finalSubj, finalSType, finalDetail);
    return { ok: true, recalc: recalcResult };
  }
  Logger.log('handleSaveEdit MISS: pKey='+pKey+' siteKey='+siteKey);
  return { ok: false, error: 'Row not found. Sent name=['+pKey+'] key=['+siteKey+']' };

}


// ── COMMENTS HANDLERS (level 1 & 2 only) ────────────────────────────────────
function handleGetComments(p) {
  var accessLevel = parseInt(p.accessLevel || '3');
  if (accessLevel > 2) return { ok: false, error: 'Not authorized' };
  var email = (p.email || '').toLowerCase().trim();
  if (!email) return { ok: false, error: 'No email provided' };
  var sheet = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans');
  var data  = sheet.getDataRange().getValues();
  var hdr   = data[0];
  var emailIdx    = hdr.indexOf('Email');
  var commentsIdx = hdr.indexOf('Comments');
  if (emailIdx === -1 || commentsIdx === -1) return { ok: false, error: 'Column not found' };
  for (var i = 1; i < data.length; i++) {
    if ((data[i][emailIdx] || '').toLowerCase().trim() === email) {
      return { ok: true, comments: data[i][commentsIdx] || '' };
    }
  }
  return { ok: false, error: 'Person not found' };
}

function handleSaveComments(p) {
  var accessLevel = parseInt(p.accessLevel || '3');
  if (accessLevel > 2) return { ok: false, error: 'Not authorized' };
  var email = (p.email || '').toLowerCase().trim();
  if (!email) return { ok: false, error: 'No email provided' };
  var sheet = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans');
  var data  = sheet.getDataRange().getValues();
  var hdr   = data[0];
  var emailIdx    = hdr.indexOf('Email');
  var fnIdx       = hdr.indexOf('First Name');
  var lnIdx       = hdr.indexOf('Last Name');
  var commentsIdx = hdr.indexOf('Comments');
  if (emailIdx === -1 || commentsIdx === -1) return { ok: false, error: 'Column not found' };
  for (var i = 1; i < data.length; i++) {
    if ((data[i][emailIdx] || '').toLowerCase().trim() === email) {
      var _prevC = String(data[i][commentsIdx] || ''), _newC = String(p.comments || '');
      sheet.getRange(i + 1, commentsIdx + 1).setValue(p.comments || '');
      try { // someone added a comment to an applicant: record who, so the timeline can say "Alex added a note"
        var _onTop = _prevC && _newC.length > _prevC.length && _newC.slice(_newC.length - _prevC.length) === _prevC;
        if (_newC.length > _prevC.length && (_newC.indexOf(_prevC) === 0 || _onTop) && /applicant|onboarding/i.test(String(data[i][hdr.indexOf('Role')] || ''))) {
          var _added = (_onTop && _newC.indexOf(_prevC) !== 0 ? _newC.slice(0, _newC.length - _prevC.length) : _newC.slice(_prevC.length)).replace(new RegExp('^\\s+'), '').replace(new RegExp('\\s+', 'g'), ' ').slice(0, 300);
          if (_added && _added.indexOf('Process ') !== 0) _apLog(email, String(data[i][fnIdx] || '') + ' ' + String(data[i][lnIdx] || ''), 'Note added', String(p.actor || '').toLowerCase(), _added);
        }
      } catch (_e) {}
      var _fn = fnIdx > -1 ? String(data[i][fnIdx] || '') : '';
      var _ln = lnIdx > -1 ? String(data[i][lnIdx] || '') : '';
      var _displayName = (_fn + ' ' + _ln).trim() || p.email;
      // subject = display name (for reading), detail = email (for the Latest
      // feed hotlink) — matches the convention in handleSaveEdit so the feed
      // links to the person whose comments were edited, not the editor.
      logActivity(p.actor || '', 'edited comments', _displayName, 'person', p.email);
      return { ok: true };
    }
  }
  return { ok: false, error: 'Person not found' };
}

// ── NOTES HANDLERS ────────────────────────────────────────────────────────────

function handleGetNotes(p) {
  var d  = humansData();
  var ei = d.h.indexOf('Email');
  var ni = d.h.indexOf('Your Notes');
  if (ni === -1) return { ok: true, notes: '' };
  for (var r = 1; r < d.data.length; r++) {
    if (String(d.data[r][ei]).toLowerCase() !== p.email.toLowerCase()) continue;
    return { ok: true, notes: String(d.data[r][ni] || '') };
  }
  return { ok: false, error: 'User not found' };
}

function handleSaveNotes(p) {
  var d  = humansData();
  var ei = d.h.indexOf('Email');
  var ni = d.h.indexOf('Your Notes');
  if (ni === -1) return { ok: false, error: 'Your Notes column not found in Humans sheet' };
  for (var r = 1; r < d.data.length; r++) {
    if (String(d.data[r][ei]).toLowerCase() !== p.email.toLowerCase()) continue;
    d.sheet.getRange(r + 1, ni + 1).setValue(p.notes || '');
    return { ok: true };
  }
  return { ok: false, error: 'User not found' };
}


// ── APP SETTINGS ──────────────────────────────────────────────────────────────

function handleGetAppSettings(me) {
  try {
    var props    = PropertiesService.getScriptProperties();
    var raw      = props.getProperty('app_settings');
    var settings = raw ? JSON.parse(raw) : { plantsEnabled: true, broadcast: '', opsNotes: '', navVisibility: {}, forceLogoutToken: '' };
    var gasUrl   = props.getProperty('gas_url') || '';
    // v12.166: the Twilio key never leaves the server. Leaders are told only that texting is set up, and the number it uses.
    if (me && me.lvl <= 2) {
      settings.twilioReady = !!(props.getProperty('twilio_sid') && props.getProperty('twilio_key_sid') && props.getProperty('twilio_key_secret') && props.getProperty('twilio_from'));
      settings.twilioFrom  = props.getProperty('twilio_from') || '';
    }
    return { ok: true, settings: settings, gasUrl: gasUrl, gasBuild: GAS_BUILD };
  } catch(e) {
    return { ok: true, settings: { plantsEnabled: true, broadcast: '' }, gasUrl: '' };
  }
}

function handleSaveAppSettings(p) {
  try {
    var settings = p.settings || {};
    var props = PropertiesService.getScriptProperties();

    // navVisibility controls per-access-level security (what Level 3 field
    // rangers can and can't see) so it gets special protection: it is ONLY
    // ever changed when the caller explicitly sets p.updateNavVisibility===true
    // (the Nav Visibility panel, and the one-time migration backfill). Every
    // other save path here — Broadcast, Twilio, GAS URL, Ops Notes — always
    // sends its own full local copy of _appSettings as a convenience, and that
    // copy's navVisibility can be stale (e.g. this browser tab loaded settings
    // before another admin/session changed them). Previously this function
    // trusted whatever navVisibility arrived in the payload, so any one of
    // those unrelated saves could silently revert nav visibility to an old
    // snapshot — access toggles "changing themselves" with no one touching
    // them. Now unrelated saves always re-read and re-write the CURRENT
    // stored navVisibility untouched, so only an explicit nav-visibility save
    // can ever change it.
    var existingRaw = props.getProperty('app_settings');
    var existing    = existingRaw ? JSON.parse(existingRaw) : {};
    var navVis      = existing.navVisibility || {};

    if (p.updateNavVisibility === true) {
      // Sanitise navVisibility: keys 1-9, values = arrays of tab-key strings.
      // NOTE: this used to filter each tab key against a hardcoded KNOWN_TABS
      // whitelist. That whitelist had to be manually kept in sync with every
      // new nav key added on the client (NAV_ALL_TABS in index.html), and
      // twice already ('site_ops_btn', then 'data') a new tab shipped on the
      // client before this list was updated here — so the very first
      // Nav-Visibility save after that silently stripped the new tab back out
      // of EVERY level's array, making a just-added button look like it
      // "randomly turned itself off". A hardcoded whitelist can only ever be
      // as current as the last GAS redeploy, and this file's redeploy has
      // repeatedly lagged behind the client push. Instead of a whitelist,
      // just validate SHAPE (short, safe, non-empty string) — any tab key the
      // client legitimately sends already comes from its own NAV_ALL_TABS
      // list, so there's nothing a whitelist here was actually protecting
      // beyond that.
      var _validTabKey = function(t){
        return typeof t === 'string' && /^[a-z0-9_]{1,40}$/.test(t);
      };
      var rawVis = settings.navVisibility || {};
      navVis = {};
      for (var i = 1; i <= 9; i++) {
        var key = String(i);
        var arr = Array.isArray(rawVis[key]) ? rawVis[key] : (Array.isArray(rawVis[i]) ? rawVis[i] : null);
        if (arr) {
          var seen = {};
          navVis[key] = arr.filter(_validTabKey).filter(function(t){
            if (seen[t]) return false;
            seen[t] = true;
            return true;
          }).slice(0, 50);
        }
      }
      // Row 3 Future Slots feature was removed — row3Slots is no longer sanitised or
      // persisted here. Any leftover row3Slots value from an older save is simply
      // dropped since navVis is rebuilt from scratch above when updating.
      // Preserve the one-time migration tracker so newly-introduced toggle keys
      // (like "operations") don't look like they need backfilling on every load.
      navVis.__migratedKeys = Array.isArray(rawVis.__migratedKeys)
        ? rawVis.__migratedKeys.filter(function(t){ return typeof t === 'string'; }).slice(0, 50)
        : (Array.isArray(existing.navVisibility && existing.navVisibility.__migratedKeys)
            ? existing.navVisibility.__migratedKeys : []);
    }

    var safe = {
      plantsEnabled: settings.plantsEnabled !== false,
      broadcast: String(settings.broadcast || '').slice(0, 500),
      opsNotes: String(settings.opsNotes || '').slice(0, 20000),
      navVisibility: navVis,
      // forceLogoutToken is a kill-switch set ONLY by handleForceLogoutAll (the
      // "Force Sign-Out + Update" button). Same protection pattern as
      // navVisibility above: every other save path here re-sends its own
      // possibly-stale copy of _appSettings, so we always carry forward
      // whatever is already stored rather than trusting the payload — otherwise
      // an unrelated Broadcast/Twilio save could silently erase a pending
      // forced-logout token before it ever reached every device.
      forceLogoutToken: existing.forceLogoutToken || ''
    };
    props.setProperty('app_settings', JSON.stringify(safe));
    // Store Twilio credentials separately (never bundled into app_settings)
    if (settings.twilioSid)       props.setProperty('twilio_sid',        String(settings.twilioSid).trim());
    if (settings.twilioKeySid)    props.setProperty('twilio_key_sid',    String(settings.twilioKeySid).trim());
    if (settings.twilioKeySecret) props.setProperty('twilio_key_secret', String(settings.twilioKeySecret).trim());
    if (settings.twilioFrom)      props.setProperty('twilio_from',       String(settings.twilioFrom).trim());
    if (p.gasUrl) {
      props.setProperty('gas_url', String(p.gasUrl).trim());
    }
    return { ok: true };
  } catch(e) {
    return { ok: false, error: e.message };
  }
}

// Remote kill-switch: bumps forceLogoutToken so every device's next
// loadAppSettings() check (fired every app open/refresh) sees a mismatch
// against its locally-stored token, clears its session + cached app shell,
// and reloads to the login screen. Access Level 1 only. Writes directly to
// Script Properties rather than going through handleSaveAppSettings, so an
// in-flight unrelated settings save from some other tab can't race it.
function handleForceLogoutAll(p) {
  try {
    if (Number(p.accessLevel) !== 1) {
      return { ok: false, error: 'Only Access Level 1 can force a sign-out.' };
    }
    var props = PropertiesService.getScriptProperties();
    var raw = props.getProperty('app_settings');
    var existing = raw ? JSON.parse(raw) : { plantsEnabled: true, broadcast: '', opsNotes: '', navVisibility: {} };
    existing.forceLogoutToken = String(Date.now());
    props.setProperty('app_settings', JSON.stringify(existing));
    try { CacheService.getScriptCache().removeAll(['sess_cfg', 'rr_vblob']); } catch (eC) {}
    // every older sign-in key stops working now; the person who pressed the button gets a new one
    return { ok: true, forceLogoutToken: existing.forceLogoutToken, tk: _authMint(p.actor) };
  } catch(e) {
    return { ok: false, error: e.message };
  }
}


// ── REACH / MEMOS ─────────────────────────────────────────────────────────────
//
// Logs each sent message to the Memos spreadsheet and sends via GmailApp.
//
// Memos sheet columns:
//   ID | Subject | Time+Date | To | From | CC | BCC | Message | Category | Type
//
// p.mode         — 'email_individual' | 'email_together'
// p.toEmails     — array of recipient addresses
// p.fromEmail    — sender (logged-in user's email)
// p.subject      — subject line
// p.message      — body text
// p.cc           — CC string (comma-separated, may be empty)
// p.bcc          — BCC string (comma-separated, may be empty)
// p.category     — optional category label

function handleListMemos(p) {
  try {
    var limit = p.limit ? parseInt(p.limit, 10) : 25;
    var ss    = SpreadsheetApp.openById(MEMOS_ID);
    var sheet = ss.getSheetByName('Memos');
    if (!sheet) return { ok: true, memos: [] };
    var data = sheet.getDataRange().getValues();
    if (data.length < 2) return { ok: true, memos: [] };
    var headers = data[0];
    var idx = {};
    headers.forEach(function(h, i) { idx[h] = i; });
    var rows = data.slice(1).reverse(); // newest first (sheet is append-ordered)
    var seen  = {};
    var memos = [];
    for (var i = 0; i < rows.length && memos.length < limit; i++) {
      var r = rows[i];
      var subject = String(r[idx['Subject']] || '');
      var message = String(r[idx['Message']] || '');
      if (!subject && !message) continue;
      // Mail merge / individual sends write one row per recipient with the same
      // template — de-dupe on subject+message so the picker shows unique templates.
      var key = subject + '||' + message;
      if (seen[key]) continue;
      seen[key] = true;
      memos.push({
        subject:   subject,
        message:   message,
        type:      String(r[idx['Type']] || ''),
        from:      String(r[idx['From']] || ''),
        timestamp: r[idx['Time+Date']] ? new Date(r[idx['Time+Date']]).toISOString() : ''
      });
    }
    return { ok: true, memos: memos };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

function handleSendMemo(p) {
  try {
    var mode      = String(p.mode      || 'email_together');
    var toEmails  = Array.isArray(p.toEmails) ? p.toEmails : [String(p.toEmails || '')];
    var fromEmail = String(p.fromEmail || '');
    var subject   = String(p.subject   || '(no subject)');
    var message   = String(p.message   || '');
    var cc        = String(p.cc        || '');
    var bcc       = String(p.bcc       || '');
    var category  = String(p.category  || '');
    var type      = mode === 'email_individual' ? 'Email Individual' : 'Email Together';
    var now       = new Date();
    var replyTo   = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fromEmail) ? fromEmail : undefined;

    // Open Memos sheet — auto-create if it doesn't exist yet
    var ss    = SpreadsheetApp.openById(MEMOS_ID);
    var sheet = ss.getSheetByName('Memos');
    if (!sheet) {
      sheet = ss.insertSheet('Memos');
      sheet.appendRow(['ID','Subject','Time+Date','To','From','CC','BCC','Message','Category','Type']);
      sheet.setFrozenRows(1);
    }

    var sentCount = 0;
    var errors    = [];

    if (mode === 'email_individual') {
      // One email per recipient
      toEmails.forEach(function(toAddr) {
        toAddr = String(toAddr).trim();
        if (!toAddr) return;
        var id = Utilities.getUuid();
        if (_isAliasEmail(toAddr)) { _realAddrs(toAddr); return; }
        try {
          _sendMail(toAddr, subject, message, {
            cc:      cc  || undefined,
            bcc:     bcc || undefined,
            name:    fromEmail,
            replyTo: replyTo
          });
        } catch(mailErr) {
          errors.push(toAddr + ': ' + mailErr.message);
        }
        sheet.appendRow([id, subject, now, toAddr, fromEmail, cc, bcc, message, category, type]);
        sentCount++;
      });
    } else {
      // Single email to all recipients together
      toEmails = toEmails.filter(function(x) { if (_isAliasEmail(x)) { _realAddrs(x); return false; } return true; });
      var toStr = toEmails.join(', ');
      if (!toStr) return { ok: false, error: 'Only placeholder emails chosen - add a real email first.' };
      var id    = Utilities.getUuid();
      try {
        _sendMail(toStr, subject, message, {
          cc:      cc  || undefined,
          bcc:     bcc || undefined,
          name:    fromEmail,
          replyTo: replyTo
        });
      } catch(mailErr) {
        errors.push(mailErr.message);
      }
      sheet.appendRow([id, subject, now, toStr, fromEmail, cc, bcc, message, category, type]);
      sentCount = toEmails.length;
    }

    logActivity(fromEmail, 'Sent Memo', subject, type, 'To: ' + toEmails.join(', '));

    return { ok: true, sent: sentCount, errors: errors.length ? errors : undefined };

  } catch(e) {
    return { ok: false, error: e.message };
  }
}


// ── MAIL MERGE ────────────────────────────────────────────────────────────────
//
// True server-side mail merge — no device mail app involved. Each entry in
// p.messages already has its own personalised subject + body (tokens like
// {{FirstName}} are substituted client-side before this call). Sends each
// email individually via GmailApp and logs every send to the Memos sheet.
//
// Payload: { action:'sendMailMerge', messages:[{to,subject,body}], fromEmail,
//            cc, bcc, category }

function handleSendMailMerge(p) {
  try {
    var messages  = Array.isArray(p.messages) ? p.messages : [];
    var fromEmail = String(p.fromEmail || '');
    var cc        = String(p.cc        || '');
    var bcc       = String(p.bcc       || '');
    var category  = String(p.category  || '');
    var mode      = String(p.mode      || 'email_individual');
    var now       = new Date();
    // Reply-To lets the recipient hit "reply" and land in the actual app
    // user's inbox, even though the email is sent from the shared account.
    var replyTo   = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fromEmail) ? fromEmail : undefined;
    // The un-merged template (still has {{FirstName}} etc.) — this is what
    // gets logged to Memos so it can be reused later, NOT any one recipient's
    // personalised copy (which has their actual name/school filled in).
    var templateSubject = String(p.templateSubject || (messages[0] && messages[0].subject) || '');
    var templateMessage = String(p.templateMessage || (messages[0] && messages[0].body)    || '');

    var ss    = SpreadsheetApp.openById(MEMOS_ID);
    var sheet = ss.getSheetByName('Memos');
    if (!sheet) {
      sheet = ss.insertSheet('Memos');
      sheet.appendRow(['ID','Subject','Time+Date','To','From','CC','BCC','Message','Category','Type']);
      sheet.setFrozenRows(1);
    }

    var sentCount = 0;
    var errors    = [];
    var sentTo    = [];

    // v11.33 - files attached in the Reach composer (Drive file IDs, already
    // uploaded by uploadReachFile) and person files picked from the People
    // card (Drive IDs, or plain URLs as a fallback). Photos placed inside the
    // message arrive as inlineFileIds and go out as cid: inline images.
    // Each blob is loaded ONCE here and reused for every recipient.
    var batchAttach = [];
    (Array.isArray(p.attachFileIds) ? p.attachFileIds : []).forEach(function(id) {
      try { batchAttach.push(_reachBlob(id)); } catch (e) { errors.push('attachment ' + id + ': ' + e.message); }
    });
    (Array.isArray(p.attachUrls) ? p.attachUrls : []).forEach(function(a) {
      try {
        var resp = UrlFetchApp.fetch(String(a.url), { muteHttpExceptions: true, followRedirects: true });
        if (resp.getResponseCode() < 300) { var b = resp.getBlob(); if (a.name) b.setName(String(a.name)); batchAttach.push(b); }
      } catch (e) { errors.push('attachment url: ' + e.message); }
    });
    var inlineImgs = {};
    (Array.isArray(p.inlineFileIds) ? p.inlineFileIds : []).forEach(function(id) {
      try { inlineImgs['rr' + id] = DriveApp.getFileById(String(id)).getBlob(); } catch (e) { errors.push('photo ' + id + ': ' + e.message); }
    });

    messages.forEach(function(m) {
      var to = _realAddrs((m && m.to) || '');
      if (!to) return;
      var subject = String((m && m.subject) || '(no subject)');
      var body    = String((m && m.body)    || '');
      var html    = (m && m.html) ? String(m.html) : null;
      // Per-message cc/bcc override the batch-wide cc/bcc when present — used
      // by the Schools email launcher so each school's "Also CC" contacts
      // only ever land on that school's own message, never on every
      // recipient in the batch. The People launcher never sends these, so it
      // keeps using the shared cc/bcc exactly as before.
      var msgCc  = (m && m.cc  != null && String(m.cc).trim()  !== '') ? String(m.cc)  : cc;
      var msgBcc = (m && m.bcc != null && String(m.bcc).trim() !== '') ? String(m.bcc) : bcc;
      try {
        var opts = {
          cc:      msgCc  || undefined,
          bcc:     msgBcc || undefined,
          name:    fromEmail,
          replyTo: replyTo
        };
        // Optional per-message attachment (Drive file ID) — used by the
        // Schools email launcher's "Attach Schedule PDF" option. Wrapped so a
        // bad/inaccessible file ID just skips the attachment rather than
        // failing the whole send.
        var msgAttach = batchAttach.slice();
        if (m && m.attachFileId) {
          try {
            msgAttach.push(_reachBlob(m.attachFileId));
          } catch (attachErr) { /* send without the attachment */ }
        }
        // Gmail refuses an email whose attachments total more than ~25 MB. Split them across
        // several emails (each <= 18 MB) instead of failing the whole send.
        var attGroups = _splitAttachments_(msgAttach, 18 * 1024 * 1024);
        var tooBig = attGroups.tooBig;
        if (tooBig.length) throw new Error('File too large to email (over 18 MB): ' + tooBig.join(', ') + '. Remove it or use a smaller file.');
        var extraGroups = attGroups.groups.slice(1);
        if (attGroups.groups.length) opts.attachments = attGroups.groups[0];
        if (extraGroups.length) {
          var note = 'Note: the attachments are too large for one email, so the rest follow in ' + extraGroups.length + ' more email' + (extraGroups.length > 1 ? 's' : '') + ' with the same subject.';
          body = body + '\n\n' + note;
          if (html) html = html + '<p><i>' + note + '</i></p>';
        }
        if (html) {
          var usedInline = {};
          Object.keys(inlineImgs).forEach(function(k) { if (html.indexOf('cid:' + k) > -1) usedInline[k] = inlineImgs[k]; });
          if (Object.keys(usedInline).length) opts.inlineImages = usedInline;
        }
        // When the client sent a personalised HTML version (school names as
        // real clickable links back into the app), send that as the rendered
        // body; the plain-text "body" still goes to Gmail as the fallback for
        // text-only clients.
        if (html) opts.htmlBody = html;
        _sendMail(to, subject, body, opts);
        sentCount++;
        sentTo.push(to);
        extraGroups.forEach(function (grp, gi) {
          try {
            _sendMail(to, subject + ' (attachments ' + (gi + 2) + ' of ' + (extraGroups.length + 1) + ')',
              'Additional attachments for: ' + subject, { cc: msgCc || undefined, name: fromEmail, replyTo: replyTo, attachments: grp });
          } catch (xe) { errors.push(to + ': follow-up attachments ' + (gi + 2) + ': ' + xe.message); }
        });
      } catch (mailErr) {
        errors.push(to + ': ' + mailErr.message);
      }
    });

    // ONE row per send action — every actual recipient address, comma-separated,
    // in the "To" column; Subject/Message hold the original template so it's
    // reusable on a fresh set of people later (see handleListMemos).
    if (sentTo.length) {
      var id = Utilities.getUuid();
      sheet.appendRow([
        id, templateSubject, now, sentTo.join(', '), fromEmail, cc, bcc,
        templateMessage, category, mode === 'email_individual' ? 'Email Individual' : 'Email Together'
      ]);
    }

    logActivity(fromEmail, 'Sent Mail Merge', messages.length + ' emails', 'Mail Merge',
      'To count: ' + messages.length + (errors.length ? ' · Failed: ' + errors.length + ' · ' + errors.slice(0,2).join(' | ').slice(0,300) : ''));

    return { ok: true, sent: sentCount, failed: errors.length, errors: errors.length ? errors : undefined };

  } catch (e) {
    return { ok: false, error: e.message };
  }
}


// ── REACH FILE UPLOAD (v11.33) ────────────────────────────────────────────────
// Photos inserted into a Reach email and files attached to one are uploaded
// here the moment they are picked, so the later send only carries Drive IDs.
// Saved in a "Ranger Rover - Reach Attachments" Drive folder (created once,
// ID kept in Script Property reach_attach_folder). Inline photos are shared
// "anyone with the link can view" so reused templates can still show them;
// attachments (PDFs etc.) stay private to the account.
// Payload: { action:'uploadReachFile', base64, mimeType, fileName, inline, actor }
function _reachAttachFolder() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('reach_attach_folder');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  var folder = DriveApp.createFolder('Ranger Rover - Reach Attachments');
  props.setProperty('reach_attach_folder', folder.getId());
  return folder;
}
function handleUploadReachFile(p) {
  try {
    if (!p.base64) return { ok: false, error: 'No file data' };
    var mime = String(p.mimeType || 'application/octet-stream');
    if (/heic|heif/i.test(mime)) mime = 'image/jpeg';
    var name = String(p.fileName || 'file').replace(new RegExp('[\\/:*?"<>|]+', 'g'), '-').slice(0, 120);
    var stamp = Utilities.formatDate(new Date(), 'America/Los_Angeles', 'yyyyMMdd-HHmmss');
    var blob = Utilities.newBlob(Utilities.base64Decode(p.base64), mime, stamp + ' ' + name);
    var file = _reachAttachFolder().createFile(blob);
    if (p.inline) {
      try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) { /* domain policy - cid still works */ }
    }
    logActivity(p.actor || '', p.inline ? 'Reach photo uploaded' : 'Reach attachment uploaded', name, 'Reach', '');
    return { ok: true, fileId: file.getId(), url: file.getUrl() };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}


// ── SHARED HELPERS ────────────────────────────────────────────────────────────

function getOpenChores(imgMap) {
  try {
    var data = SpreadsheetApp.openById(CHORES_ID).getSheetByName('Chores').getDataRange().getValues();
    var h    = data[0];
    var keep = ['ID','Site','Task','Additional Comments','Status','Timestamp',
                'Asked by','Asked of','Assigned to','Urgency','Type',
                'Helpful Image 1','Helpful Image 2','Helpful Image 3','Helpful Video'];
    var imgCols = ['Helpful Image 1','Helpful Image 2','Helpful Image 3'];
    return data.slice(1)
      .map(function(row) {
        var obj = {};
        h.forEach(function(k, i) {
          if (keep.indexOf(k) > -1) obj[k] = row[i];
          else if (String(k).trim().toLowerCase() === 'importance') obj['Importance'] = row[i];
        });
        imgCols.forEach(function(col) {
          if (obj[col]) obj[col] = resolveImage(String(obj[col]), imgMap || {});
        });
        return obj;
      })
      .filter(function(r) {
        return (r.Status || '').toString().toLowerCase() === 'open' && r.Site;
      });
  } catch(e) { return []; }
}

// Roles-tab header lookup that ignores case and spacing ("Role name public" == "Role Name Public").
function _rolesCol(headers, name) {
  var want = String(name).toLowerCase().replace(/\s+/g, '');
  for (var i = 0; i < headers.length; i++) {
    if (String(headers[i]).toLowerCase().replace(/\s+/g, '') === want) return i;
  }
  return -1;
}

function getRoles() {
  try {
    var sheet = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Roles');
    if (!sheet) return [];
    var data    = sheet.getDataRange().getValues();
    var headers = data[0];
    var nameIdx = headers.indexOf('Role');
    var descIdx = headers.indexOf('Description');
    var catIdx  = headers.indexOf('Category');
    if (nameIdx === -1) nameIdx = 0;
    // v11.64 job-posting columns (matched loosely: case/spacing don't matter)
    var pubNameIdx = _rolesCol(headers, 'Role Name Public');
    var pubDescIdx = _rolesCol(headers, 'Public Description');
    var reqIdx     = _rolesCol(headers, 'Requirements');
    var infoIdx    = _rolesCol(headers, 'Information File');
    var info1Idx   = _rolesCol(headers, 'Information File 1');
    var info2Idx   = _rolesCol(headers, 'Information File 2');
    // Description filled in but Public Description blank -> copy it across once.
    if (pubDescIdx > -1 && descIdx > -1) {
      for (var r = 1; r < data.length; r++) {
        if (String(data[r][descIdx] || '').trim() && !String(data[r][pubDescIdx] || '').trim()) {
          data[r][pubDescIdx] = data[r][descIdx];
          sheet.getRange(r + 1, pubDescIdx + 1).setValue(data[r][descIdx]);
        }
      }
    }
    return data.slice(1)
      .filter(function(row) { return row[nameIdx] && String(row[nameIdx]).trim() !== ''; })
      .map(function(row) {
        return {
          name:        String(row[nameIdx]).trim(),
          description: descIdx >= 0 ? String(row[descIdx] || '').trim() : '',
          category:    catIdx  >= 0 ? String(row[catIdx]  || '').trim().toLowerCase() : '',
          publicName:  pubNameIdx >= 0 ? String(row[pubNameIdx] || '').trim() : '',
          publicDescription: pubDescIdx >= 0 ? String(row[pubDescIdx] || '').trim() : '',
          requirements: reqIdx >= 0 ? String(row[reqIdx] || '').trim() : '',
          infoFile: infoIdx >= 0 ? String(row[infoIdx] || '').trim() : '',
          infoFile1: info1Idx >= 0 ? String(row[info1Idx] || '').trim() : '',
          infoFile2: info2Idx >= 0 ? String(row[info2Idx] || '').trim() : ''
        };
      });
  } catch(e) { return []; }
}

// ── Items All: unit-based pricing columns (Quantity, Adjuster, Derived Amount, Derived Description from quantity,
// "1".."8 Unit Expanded Description"). Derived Amount = Quantity x Adjuster x Amount; Derived Description = Description + the
// expanded description for that Quantity.
function _itemsQtyIdx(h) {
  return { qty: h.indexOf('Quantity'), adj: h.indexOf('Adjuster'), amt: h.indexOf('Derived Amount'), dd: h.indexOf('Derived Description from quantity'),
           exp: [1,2,3,4,5,6,7,8].map(function (n) { return h.indexOf(n + ' Unit Expanded Description'); }),
           start: _itemsHdrCI(h, 'START'), fin: _itemsHdrCI(h, 'FINISH') };
}
function _itemsQtyRead(h, row) {
  var x = _itemsQtyIdx(h);
  function c(i) { return i > -1 ? String(row[i] === null || row[i] === undefined ? '' : row[i]).trim() : ''; }
  return { quantity: c(x.qty), adjuster: c(x.adj), derivedAmount: x.amt > -1 ? row[x.amt] : '', derivedDesc: c(x.dd), exp: x.exp.map(c),
           start: x.start > -1 ? _acctAnyDateIso(row[x.start]) : '', finish: x.fin > -1 ? _acctAnyDateIso(row[x.fin]) : '' };
}
// Writes whichever of quantity / adjuster / exp[] were sent, then recomputes Derived Amount and Derived Description.
function _itemsQtyWrite(sheet, h, target, p, amount, description) {
  var x = _itemsQtyIdx(h);
  function put(i, v) { if (i > -1) sheet.getRange(target, i + 1).setValue(v); }
  if (p.start !== undefined) put(x.start, _acctParseDate(p.start));
  if (p.finish !== undefined) put(x.fin, _acctParseDate(p.finish));
  if (x.qty < 0 && x.adj < 0 && x.amt < 0) return {};
  var cur = _itemsQtyRead(h, sheet.getRange(target, 1, 1, sheet.getLastColumn()).getValues()[0]);
  var q = p.quantity !== undefined ? String(p.quantity).trim() : cur.quantity;
  var adj = p.adjuster !== undefined ? String(p.adjuster).trim() : cur.adjuster;
  var exp = cur.exp.slice();
  if (p.exp && p.exp.length) for (var k = 0; k < 8; k++) { if (p.exp[k] !== undefined && p.exp[k] !== null) { exp[k] = String(p.exp[k]).trim(); put(x.exp[k], exp[k]); } }
  if (p.quantity !== undefined) put(x.qty, q === '' ? '' : Number(q));
  if (p.adjuster !== undefined) put(x.adj, adj === '' ? '' : Number(adj));
  var n = Math.round(Number(q)), a = Number(adj), amt = Number(amount);
  var out = { quantity: q, adjuster: adj, exp: exp, derivedAmount: '', derivedDesc: '' };
  if (n >= 1 && isFinite(amt)) {
    out.derivedAmount = Math.round(n * (isFinite(a) && adj !== '' ? a : 1) * amt * 100) / 100;
    var ex = n <= 8 ? exp[n - 1] : '';
    out.derivedDesc = (String(description || '').trim() + (ex ? ' ' + ex : '')).trim();
  }
  put(x.amt, out.derivedAmount); put(x.dd, out.derivedDesc);
  return out;
}

// ── PRICES (Items All → Data tab, Type 3 = "Our Prices") ────────────────────
// Returns every Items All row tagged Type 3 = "Our Prices" for the Data > Prices
// list, including ID (col 1), Description, Full day multiplier/Amount, and the
// Date added or last edited stamp (col 8/H) so the client can list + edit them.
function handleGetPrices() {
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!sheet) return { ok: false, error: '"Items All" tab not found.' };
  var data    = sheet.getDataRange().getValues();
  var headers = data[0];
  var idi = headers.indexOf('ID');
  var ni  = headers.indexOf('Name');
  var ai  = headers.indexOf('Amount');
  var t3i = headers.indexOf('Type 3');
  var di  = headers.indexOf('Description');
  var mi  = headers.indexOf('Full day multiplier');
  var fdi = headers.indexOf('Full day Amount');
  var dti = headers.indexOf('Date added or last edited');
  if (ni === -1 || ai === -1 || t3i === -1) {
    return { ok: false, error: 'Expected Name/Amount/Type 3 columns not found in Items All.' };
  }
  var out = [];
  for (var r = 1; r < data.length; r++) {
    if (String(data[r][t3i] || '').trim() !== 'Our Prices') continue;
    out.push({
      row:               r + 1,
      id:                idi > -1 ? String(data[r][idi] || '') : '',
      name:              String(data[r][ni] || ''),
      amount:            data[r][ai],
      description:       di  > -1 ? String(data[r][di]  || '') : '',
      fullDayMultiplier: mi  > -1 ? data[r][mi]  : '',
      fullDayAmount:     fdi > -1 ? data[r][fdi] : '',
      dateStamp:         dti > -1 ? data[r][dti] : '',
      qty:               _itemsQtyRead(headers, data[r])
    });
  }
  return { ok: true, prices: out };
}

// ── RANGER RATES (Items All → People add/edit "Ranger Number" dropdown) ─────
// Returns every Items All row tagged Type 2 = "Ranger Rate": Name (shown as
// the Ranger Number option), Amount (→ "1 Unit ( Half Day ) Cost"), and
// "Full day Amount" (→ "2 Unit ( Full Day ) Cost"). Same tab/shape as the
// Prices feature above, just a different Type column/value.
function handleGetRangerRates() {
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!sheet) return { ok: false, error: '"Items All" tab not found.' };
  var data    = sheet.getDataRange().getValues();
  var headers = data[0];
  var ni  = headers.indexOf('Name');
  var ai  = headers.indexOf('Amount');
  var t2i = headers.indexOf('Type 2');
  var fdi = headers.indexOf('Full day Amount');
  if (ni === -1 || ai === -1 || t2i === -1) {
    return { ok: false, error: 'Expected Name/Amount/Type 2 columns not found in Items All.' };
  }
  var out = [];
  for (var r = 1; r < data.length; r++) {
    if (String(data[r][t2i] || '').trim() !== 'Ranger Rate') continue;
    if (!data[r][ni]) continue;
    out.push({
      name:          String(data[r][ni] || ''),
      amount:        data[r][ai],
      fullDayAmount: fdi > -1 ? data[r][fdi] : ''
    });
  }
  return { ok: true, rates: out };
}

// Shared single-lookup version of the rateByNumber map built in
// handleGetActiveRangersForForms — used by handleSaveEdit so that ANY path
// that writes a Ranger Number onto a Humans row (single edit, bulk Adjust
// Ranger Number, forms, etc.) auto-fills the two cost columns server-side,
// not just the one client dropdown that happened to fill them in manually.
function _lookupRangerRateByNumber(rangerNumber) {
  var num = String(rangerNumber || '').trim();
  if (!num) return { amount: '', fullDayAmount: '' };
  var itemsSheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!itemsSheet) return { amount: '', fullDayAmount: '' };
  var iData = itemsSheet.getDataRange().getValues();
  var ih  = iData[0];
  var ni  = ih.indexOf('Name'), ai = ih.indexOf('Amount'), t2i = ih.indexOf('Type 2'), fdi = ih.indexOf('Full day Amount');
  if (ni === -1 || ai === -1 || t2i === -1) return { amount: '', fullDayAmount: '' };
  for (var i = 1; i < iData.length; i++) {
    if (String(iData[i][t2i] || '').trim() !== 'Ranger Rate') continue;
    if (String(iData[i][ni] || '').trim() !== num) continue;
    return { amount: iData[i][ai], fullDayAmount: fdi > -1 ? iData[i][fdi] : '' };
  }
  return { amount: '', fullDayAmount: '' };
}

// ── ACTIVE RANGERS (Humans → Independent Contractor Agreement "RANGER" dropdown) ──
// Returns every Humans row whose Role is exactly "Ranger" or "Ranger Onboarding",
// each pre-joined with their current Items All "Ranger Rate" row (matched by
// their own Ranger Number) so selecting a name in the app can fill Email/Name/
// Address/Ranger Number/Unit Cost/Full Day Unit Cost in one shot with no extra
// round trip. Unit Cost/Full Day Unit Cost are read fresh from Items All here
// (not from the Humans row's own cached cost columns) so they always reflect
// the current published rate for that Ranger Number.
function handleGetActiveRangersForForms() {
  var hSheet = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans');
  if (!hSheet) return { ok: false, error: '"Humans" tab not found.' };
  var hData = hSheet.getDataRange().getValues();
  var h = hData[0];
  var idx = {};
  h.forEach(function(col, i) { idx[col] = i; });
  if (idx['Email'] === undefined || idx['Role'] === undefined) {
    return { ok: false, error: 'Expected Email/Role columns not found in Humans sheet.' };
  }

  // Build the Ranger Number → {amount, fullDayAmount} lookup once.
  var rateByNumber = {};
  var itemsSheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (itemsSheet) {
    var iData = itemsSheet.getDataRange().getValues();
    var ih = iData[0];
    var ni = ih.indexOf('Name'), ai = ih.indexOf('Amount'), t2i = ih.indexOf('Type 2'), fdi = ih.indexOf('Full day Amount');
    if (ni > -1 && ai > -1 && t2i > -1) {
      for (var i = 1; i < iData.length; i++) {
        if (String(iData[i][t2i] || '').trim() !== 'Ranger Rate') continue;
        var num = String(iData[i][ni] || '').trim();
        if (!num) continue;
        rateByNumber[num] = { amount: iData[i][ai], fullDayAmount: fdi > -1 ? iData[i][fdi] : '' };
      }
    }
  }

  var out = [];
  var ALLOWED_ROLES = ['Ranger', 'Ranger Onboarding', 'Master Ranger'];
  for (var r = 1; r < hData.length; r++) {
    var row = hData[r];
    var role = String(row[idx['Role']] || '').trim();
    if (ALLOWED_ROLES.indexOf(role) === -1) continue;
    var email = String(row[idx['Email']] || '').trim();
    if (!email) continue;

    var firstName = idx['First Name'] !== undefined ? String(row[idx['First Name']] || '').trim() : '';
    var lastName  = idx['Last Name']  !== undefined ? String(row[idx['Last Name']]  || '').trim() : '';
    var name      = (firstName + ' ' + lastName).trim() || email;
    // "Full Address" is frequently blank even when the individual Street/City/
    // State/Zip fields are filled in (it's only populated by certain flows),
    // so fall back to assembling it from parts — same pattern used for
    // geocoding in handleGetRangerLocations.
    var address = idx['Full Address'] !== undefined ? String(row[idx['Full Address']] || '').trim() : '';
    if (!address) {
      var street  = idx['Street Address'] !== undefined ? String(row[idx['Street Address']] || '').trim() : '';
      var city    = idx['City']           !== undefined ? String(row[idx['City']]           || '').trim() : '';
      var state   = idx['State']          !== undefined ? String(row[idx['State']]          || '').trim() : '';
      var zip     = idx['Zip Code']       !== undefined ? String(row[idx['Zip Code']]        || '').trim() : '';
      var country = idx['Country']        !== undefined ? String(row[idx['Country']]         || '').trim() : '';
      address = [street, city, state, zip, country].filter(function(x){return x;}).join(', ');
    }
    var rangerNumber = idx['Ranger Number'] !== undefined ? String(row[idx['Ranger Number']] || '').trim() : '';
    var rate = rateByNumber[rangerNumber] || { amount: '', fullDayAmount: '' };

    out.push({
      email: email,
      name: name,
      address: address,
      rangerNumber: rangerNumber,
      unitCost: rate.amount,
      fullDayUnitCost: rate.fullDayAmount
    });
  }
  out.sort(function(a, b) { return a.name.localeCompare(b.name); });
  return { ok: true, rangers: out };
}

// Items All's first type column was renamed "Type" -> "Type 1". Accept either
// header so the app keeps working whichever name the sheet currently has.
function _itemsTypeIdx(headers) {
  var i = headers.indexOf('Type 1');
  return i > -1 ? i : headers.indexOf('Type');
}

// Items All "Information File 1/2/3" columns. Returns [idx1, idx2, idx3] (-1 when missing).
// Falls back to the old single "Link to information file" column (any header containing "information", else K) as slot 1.
function _itemsInfoIdxs(headers) {
  var out = [-1, -1, -1];
  for (var i = 0; i < headers.length; i++) {
    var m = String(headers[i] || '').trim().match(/^information\s*file\s*([123])$/i);
    if (m) out[Number(m[1]) - 1] = i;
  }
  if (out[0] === -1 && out[1] === -1 && out[2] === -1) {
    for (var j = 0; j < headers.length; j++) { if (/information/i.test(String(headers[j] || ''))) { out[0] = j; break; } }
    if (out[0] === -1 && headers.length > 10) out[0] = 10;
  }
  return out;
}
// First information-file column (kept for older callers).
function _itemsInfoIdx(headers) { return _itemsInfoIdxs(headers)[0]; }
// Items All "Image 1" / "Image 2" / "Image 3" columns ("Image" is accepted as slot 1).
function _itemsImgIdxs(headers) {
  var a = headers.indexOf('Image 1'); if (a === -1) a = headers.indexOf('Image');
  return [a, headers.indexOf('Image 2'), headers.indexOf('Image 3'), headers.indexOf('Image 4'), headers.indexOf('Image 5')];
}
// v12.141: Items All now has five photo slots. Adds the "Image 4" / "Image 5" columns (at the far right, so nothing shifts) the first time they are needed.
function _itemsEnsureImgCols(sheet) {
  var lc = Math.max(1, sheet.getLastColumn()), h = sheet.getRange(1, 1, 1, lc).getValues()[0].map(function (x) { return String(x).trim(); }), added = false;
  ['Image 4', 'Image 5'].forEach(function (nm) {
    if (h.indexOf(nm) === -1) { lc++; sheet.getRange(1, lc).setValue(nm); h.push(nm); added = true; }
  });
  if (added) SpreadsheetApp.flush();
}
// Drive folder for photo slot n: slots 1-3 use the fixed folders, slots 4-5 get "Item Images 4" / "Item Images 5" under the Item Images parent (created on first use).
function _itemImgFolder(slot) {
  if (slot <= 3) return DriveApp.getFolderById(ITEM_IMG_FOLDERS[slot - 1]);
  var parent = DriveApp.getFolderById(ITEM_IMG_FOLDER), nm = 'Item Images ' + slot, it = parent.getFoldersByName(nm);
  return it.hasNext() ? it.next() : parent.createFolder(nm);
}

// 8-char unique ID generator for Items All rows (same pattern as Chores' ID column).
function _newItemsAllId() {
  return Utilities.base64Encode(
    Utilities.computeDigest(Utilities.DigestAlgorithm.MD5,
      String(Date.now()) + String(Math.random()))
  ).substring(0, 8).replace(/[+/=]/g, 'x');
}

// Writes "now" into "Date added or last edited" (col 8/H) — matched by header
// name first, falling back to the literal column 8 position if the header
// text on this sheet ever drifts from the expected label.
function _setPriceDateStamp(sheet, headers, targetRow) {
  var di  = headers.indexOf('Date added or last edited');
  var col = di > -1 ? di + 1 : 8;
  sheet.getRange(targetRow, col).setValue(new Date());
}

// Appends a new Items All row with ID/Name/Amount/Description, tagged
// Type 3 = "Our Prices". Also stamps "Date added or last edited" and computes
// Full day Amount = Full day multiplier × Amount (multiplier defaults to 1.75
// but the person can override it).
function handleAddPriceItem(p) {
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!sheet) return { ok: false, error: '"Items All" tab not found.' };
  var headers = sheet.getDataRange().getValues()[0];
  if (headers.indexOf('Name') === -1 || headers.indexOf('Amount') === -1 || headers.indexOf('Type 3') === -1) {
    return { ok: false, error: 'Expected Name/Amount/Type 3 columns not found in Items All.' };
  }
  var name        = String(p.name || '').trim();
  if (!name) return { ok: false, error: 'Name is required.' };
  var amount      = (p.amount === undefined || p.amount === null || p.amount === '') ? '' : parseFloat(p.amount);
  var description = String(p.description || '').trim();
  var multiplier  = (p.fullDayMultiplier === undefined || p.fullDayMultiplier === null || p.fullDayMultiplier === '')
                     ? 1.75 : parseFloat(p.fullDayMultiplier);
  if (isNaN(multiplier)) multiplier = 1.75;
  var fullDayAmount = (amount !== '' && !isNaN(amount)) ? (amount * multiplier) : '';

  var newId = _newItemsAllId();
  var now   = new Date();
  var row = headers.map(function(h) {
    if (h === 'ID')                        return newId;
    if (h === 'Name')                      return name;
    if (h === 'Amount')                    return amount;
    if (h === 'Type 3')                    return 'Our Prices';
    if (h === 'Description')               return description;
    if (h === 'Full day multiplier')       return multiplier;
    if (h === 'Full day Amount')           return fullDayAmount;
    if (h === 'Date added or last edited') return now;
    return '';
  });
  sheet.appendRow(row);
  if (headers.indexOf('Date added or last edited') === -1) {
    _setPriceDateStamp(sheet, headers, sheet.getLastRow());
  }
  logActivity(p.actor || '', 'added price', name, 'price', name + (amount !== '' ? (' — ' + amount) : ''));
  _itemsChanged();
  return { ok: true, id: newId, fullDayAmount: fullDayAmount };
}

// Attachment blob for a Drive file. A Google Doc goes out as a PDF named "<name>.pdf";
// any other file (PDF, image...) goes as-is.
function _reachBlob(id) {
  var f = DriveApp.getFileById(String(id));
  if (f.getMimeType() === GDOC_MIME) return f.getAs(MimeType.PDF).setName(f.getName().replace(/\.pdf$/i, '') + '.pdf');
  return f.getBlob();
}
// Plain text of a Google Doc, for pasting into an email body (Share > Paste the text).
function handleGetDocText(p) {
  try {
    var id = String(p.fileId || '');
    if (!id) return { ok: false, error: 'Missing document.' };
    var f = DriveApp.getFileById(id);
    if (f.getMimeType() !== GDOC_MIME) return { ok: false, error: 'Only Google Docs can be pasted as text.' };
    var text = DocumentApp.openById(id).getBody().getText();
    return { ok: true, text: text.length > 30000 ? text.substring(0, 30000) + '\n\n[…shortened]' : text };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ── THREADS (Threads sheet → Threads tab + ladybug spinner facts) ─────────────
// Tab "Threads" with columns ID | Name | Content. Read is open to everyone signed in;
// add appends one row with a fresh 8-char ID.
function _threadsSheet() {
  var ss = SpreadsheetApp.openById(THREADS_ID);
  return ss.getSheetByName('Threads') || ss.getSheets()[0];
}
function _threadCols(sheet) {
  var h = sheet.getRange(1, 1, 1, Math.max(5, sheet.getLastColumn())).getValues()[0]
    .map(function(v) { return String(v).trim().toLowerCase(); });
  function ix(n, d) { var i = h.indexOf(n); return i === -1 ? d : i; }
  return { id: ix('id', 0), name: ix('name', 1), content: ix('content', 2), author: ix('author', 3), email: ix('email', 4), importance: ix('importance', -1) };
}
function _threadCell(v) { return String(v === null || v === undefined ? '' : v).trim(); }
// A leading = + - @ would be read as a formula; store it as plain text instead.
function _threadSafe(v) { return /^[=+\-@]/.test(v) ? "'" + v : v; }
function handleGetThreads() {
  var sheet = _threadsSheet();
  if (!sheet) return { ok: false, error: 'Threads sheet not found.' };
  var data = sheet.getDataRange().getValues();
  if (!data.length) return { ok: true, threads: [] };
  var c = _threadCols(sheet);
  var out = [];
  for (var r = 1; r < data.length; r++) {
    var name = _threadCell(data[r][c.name]);
    var content = _threadCell(data[r][c.content]);
    if (!name || !content) continue;
    out.push({
      id: _threadCell(data[r][c.id]), name: name, content: content,
      author: _threadCell(data[r][c.author]), by: _threadCell(data[r][c.email]).toLowerCase(),
      importance: c.importance < 0 ? 0 : (Number(data[r][c.importance]) >= 1 && Number(data[r][c.importance]) <= 10 ? Number(data[r][c.importance]) : 0)
    });
  }
  return { ok: true, threads: out };
}
function handleAddThread(p) {
  var name = String(p.name || '').trim().substring(0, 120);
  var content = String(p.content || '').trim().substring(0, 200);
  if (!name || !content) return { ok: false, error: 'Name and content are both required.' };
  var author = String(p.author || '').trim().substring(0, 40);
  var email = String(p.actor || '').trim().toLowerCase();
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = _threadsSheet();
    if (!sheet) return { ok: false, error: 'Threads sheet not found.' };
    var c = _threadCols(sheet);
    var newId = _newItemsAllId();
    var row = new Array(Math.max(c.id, c.name, c.content, c.author, c.email) + 1);
    for (var i = 0; i < row.length; i++) row[i] = '';
    row[c.id] = newId; row[c.name] = _threadSafe(name); row[c.content] = _threadSafe(content);
    row[c.author] = _threadSafe(author); row[c.email] = email;
    sheet.appendRow(row);
    logActivity(p.actor || '', 'added thread', name, 'thread', '');
    return { ok: true, id: newId };
  } finally {
    lock.releaseLock();
  }
}
// Edit a thread by ID. Levels 1-2 may edit any thread; Level 3 only the ones they added
// (the app sends level + actor; the sheet's Email column records who added it).
function handleUpdateThread(p) {
  var id = String(p.id || '').trim();
  var hasText = p.name !== undefined || p.content !== undefined;
  var hasImp = p.importance !== undefined;
  var name = String(p.name || '').trim().substring(0, 120);
  var content = String(p.content || '').trim().substring(0, 200);
  if (!id) return { ok: false, error: 'Missing thread.' };
  if (hasText && (!name || !content)) return { ok: false, error: 'Name and content are both required.' };
  if (hasImp && Number(p.level) > 2) return { ok: false, error: 'Only Level 1-2 can set importance.' };
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = _threadsSheet();
    if (!sheet) return { ok: false, error: 'Threads sheet not found.' };
    var c = _threadCols(sheet);
    var data = sheet.getDataRange().getValues();
    for (var r = 1; r < data.length; r++) {
      if (_threadCell(data[r][c.id]) !== id) continue;
      var owner = _threadCell(data[r][c.email]).toLowerCase();
      var mine = owner && owner === String(p.actor || '').trim().toLowerCase();
      if (hasText && Number(p.level) > 2 && !mine) return { ok: false, error: 'You can only edit threads you added.' };
      if (hasText) {
        sheet.getRange(r + 1, c.name + 1).setValue(_threadSafe(name));
        sheet.getRange(r + 1, c.content + 1).setValue(_threadSafe(content));
        logActivity(p.actor || '', 'edited thread', name, 'thread', '');
      }
      if (hasImp) {
        var ic = c.importance;
        if (ic < 0) { ic = Math.max(1, sheet.getLastColumn()); sheet.getRange(1, ic + 1).setValue('Importance'); }
        var iv = Number(p.importance);
        sheet.getRange(r + 1, ic + 1).setValue(iv >= 1 && iv <= 10 ? iv : '');
      }
      return { ok: true };
    }
    return { ok: false, error: 'Thread not found (it may have been removed).' };
  } finally {
    lock.releaseLock();
  }
}
// Delete a thread by ID. Levels 1-2 any; Level 3 only their own.
function handleDeleteThread(p) {
  var id = String(p.id || '').trim();
  if (!id) return { ok: false, error: 'Missing thread.' };
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = _threadsSheet();
    if (!sheet) return { ok: false, error: 'Threads sheet not found.' };
    var c = _threadCols(sheet);
    var data = sheet.getDataRange().getValues();
    for (var r = 1; r < data.length; r++) {
      if (_threadCell(data[r][c.id]) !== id) continue;
      var owner = _threadCell(data[r][c.email]).toLowerCase();
      var mine = owner && owner === String(p.actor || '').trim().toLowerCase();
      if (Number(p.level) > 2 && !mine) return { ok: false, error: 'You can only delete threads you added.' };
      sheet.deleteRow(r + 1);
      logActivity(p.actor || '', 'deleted thread', _threadCell(data[r][c.name]), 'thread', '');
      return { ok: true };
    }
    return { ok: false, error: 'Thread not found (it may have been removed).' };
  } finally {
    lock.releaseLock();
  }
}


// ── PROJECTS (Project Rover sheet > Projects tab → Projects tab in the app) ──────────────
// Header-driven: ID | Name | Description | Status | Importance | Owner | Start Date | Due Date | Notes | Date added or last edited | Added by
// Levels 1-2 only. Delete removes the row.
function _projSheet() {
  var ss = SpreadsheetApp.openById(PROJECTS_ID);
  return ss.getSheetByName('Projects') || ss.getSheets()[0];
}
function _projCols(headers) {
  var h = headers.map(function(v) { return String(v).trim().toLowerCase(); });
  function ix(n) { return h.indexOf(n); }
  return { id: ix('id'), name: ix('name'), description: ix('description'), status: ix('status'), importance: ix('importance'),
    owner: ix('owner'), start: ix('start date'), due: ix('due date'), notes: ix('notes'), stamp: ix('date added or last edited'), by: ix('added by') };
}
function _projVal(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone() || 'America/Los_Angeles', 'yyyy-MM-dd');
  return String(v === null || v === undefined ? '' : v).trim();
}
function _projSafe(v) { v = String(v === null || v === undefined ? '' : v).trim(); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function _projLevelOk(p) { return Number(p.level) >= 1 && Number(p.level) <= 2; }
function handleGetProjects() {
  try {
    var sh = _projSheet(), data = sh.getDataRange().getValues();
    if (!data.length) return { ok: true, projects: [] };
    var c = _projCols(data[0]), out = [];
    function g(r, i) { return i > -1 ? _projVal(data[r][i]) : ''; }
    for (var r = 1; r < data.length; r++) {
      var name = g(r, c.name);
      if (!name) continue;
      var imp = Number(g(r, c.importance));
      out.push({ id: g(r, c.id), name: name, description: g(r, c.description), status: g(r, c.status),
        importance: imp >= 1 && imp <= 10 ? imp : 0, owner: g(r, c.owner), start: g(r, c.start), due: g(r, c.due),
        notes: g(r, c.notes), stamp: c.stamp > -1 ? (data[r][c.stamp] instanceof Date ? data[r][c.stamp].toISOString() : g(r, c.stamp)) : '', by: g(r, c.by) });
    }
    return { ok: true, projects: out };
  } catch (e) { return { ok: false, error: e.message }; }
}
function _projWrite(sh, row, c, p, isNew) {
  function put(i, v) { if (i > -1) sh.getRange(row, i + 1).setValue(v); }
  if (p.name !== undefined) put(c.name, _projSafe(String(p.name).substring(0, 200)));
  if (p.description !== undefined) put(c.description, _projSafe(String(p.description).substring(0, 2000)));
  if (p.status !== undefined) put(c.status, _projSafe(String(p.status).substring(0, 60)));
  if (p.importance !== undefined) { var iv = Number(p.importance); put(c.importance, iv >= 1 && iv <= 10 ? iv : ''); }
  if (p.owner !== undefined) put(c.owner, _projSafe(String(p.owner).substring(0, 120)));
  if (p.start !== undefined) put(c.start, String(p.start).trim());
  if (p.due !== undefined) put(c.due, String(p.due).trim());
  if (p.notes !== undefined) put(c.notes, _projSafe(String(p.notes).substring(0, 5000)));
  put(c.stamp, new Date());
}
function handleAddProject(p) {
  if (!_projLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var name = String(p.name || '').trim();
  if (!name) return { ok: false, error: 'Name is required.' };
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = _projSheet(), headers = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0], c = _projCols(headers);
    var id = _newItemsAllId(), row = sh.getLastRow() + 1;
    if (c.id > -1) sh.getRange(row, c.id + 1).setValue(id);
    if (c.by > -1) sh.getRange(row, c.by + 1).setValue(String(p.actor || ''));
    _projWrite(sh, row, c, p, true);
    logActivity(p.actor || '', 'added project', name, 'project', '');
    return { ok: true, id: id };
  } finally { lock.releaseLock(); }
}
function _projFindRow(sh, c, id) {
  var data = sh.getDataRange().getValues();
  for (var r = 1; r < data.length; r++) { if (c.id > -1 && String(data[r][c.id]).trim() === id) return r + 1; }
  return -1;
}
function handleUpdateProject(p) {
  if (!_projLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var id = String(p.id || '').trim();
  if (!id) return { ok: false, error: 'Missing project.' };
  if (p.name !== undefined && !String(p.name).trim()) return { ok: false, error: 'Name is required.' };
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = _projSheet(), headers = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0], c = _projCols(headers);
    var row = _projFindRow(sh, c, id);
    if (row < 0) return { ok: false, error: 'Project not found (it may have been removed).' };
    _projWrite(sh, row, c, p, false);
    logActivity(p.actor || '', 'edited project', String(p.name || id), 'project', '');
    return { ok: true };
  } finally { lock.releaseLock(); }
}
function handleDeleteProject(p) {
  if (!_projLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var id = String(p.id || '').trim();
  if (!id) return { ok: false, error: 'Missing project.' };
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = _projSheet(), headers = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0], c = _projCols(headers);
    var row = _projFindRow(sh, c, id);
    if (row < 0) return { ok: false, error: 'Project not found (it may have been removed).' };
    var nm = c.name > -1 ? String(sh.getRange(row, c.name + 1).getValue()) : id;
    sh.deleteRow(row);
    logActivity(p.actor || '', 'deleted project', nm, 'project', '');
    return { ok: true };
  } finally { lock.releaseLock(); }
}

// ── ROLES admin (Humans sheet > Roles tab → Bulk Data > Roles) ───────────────────────────
// Header-driven, so every column on the Roles tab is shown and editable except "Role" (the name people are
// assigned, so it is fixed after creation) and "Key". Levels 1-2 only.
function _rolesSheet() { return SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Roles'); }
function handleGetRolesAdmin() {
  try {
    var sh = _rolesSheet();
    if (!sh) return { ok: false, error: '"Roles" tab not found.' };
    var data = sh.getDataRange().getValues(), headers = data[0].map(function(v) { return String(v).trim(); });
    var ri = headers.indexOf('Role'); if (ri < 0) ri = 0;
    var rows = [];
    for (var r = 1; r < data.length; r++) {
      if (!String(data[r][ri] || '').trim()) continue;
      rows.push({ row: r + 1, v: headers.map(function(h, i) { return String(data[r][i] === null || data[r][i] === undefined ? '' : data[r][i]).trim(); }) });
    }
    return { ok: true, headers: headers, rows: rows };
  } catch (e) { return { ok: false, error: e.message }; }
}
function _rolesWriteCells(sh, row, headers, values) {
  headers.forEach(function(h, i) {
    if (h === 'Role' || h === 'Key' || values[h] === undefined) return;
    sh.getRange(row, i + 1).setValue(_projSafe(String(values[h]).substring(0, 5000)));
  });
}
function handleSaveRoleRow(p) {
  if (!_projLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = _rolesSheet(); if (!sh) return { ok: false, error: '"Roles" tab not found.' };
    var headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(function(v) { return String(v).trim(); });
    var ri = headers.indexOf('Role'); if (ri < 0) ri = 0;
    var row = Number(p.row);
    if (!(row > 1) || String(sh.getRange(row, ri + 1).getValue()).trim() !== String(p.role || '').trim()) return { ok: false, error: 'The Roles sheet changed - refresh and try again.' };
    _rolesWriteCells(sh, row, headers, p.values || {});
    _bumpDataVer();
    logActivity(p.actor || '', 'edited role', String(p.role), 'role', '');
    return { ok: true };
  } finally { lock.releaseLock(); }
}
function handleAddRoleRow(p) {
  if (!_projLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var name = String(p.role || '').trim();
  if (!name) return { ok: false, error: 'Role name is required.' };
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = _rolesSheet(); if (!sh) return { ok: false, error: '"Roles" tab not found.' };
    var data = sh.getDataRange().getValues(), headers = data[0].map(function(v) { return String(v).trim(); });
    var ri = headers.indexOf('Role'); if (ri < 0) ri = 0;
    for (var r = 1; r < data.length; r++) { if (String(data[r][ri] || '').trim().toLowerCase() === name.toLowerCase()) return { ok: false, error: 'That role already exists.' }; }
    var row = sh.getLastRow() + 1;
    sh.getRange(row, ri + 1).setValue(_projSafe(name));
    _rolesWriteCells(sh, row, headers, p.values || {});
    _bumpDataVer();
    logActivity(p.actor || '', 'added role', name, 'role', '');
    return { ok: true, row: row };
  } finally { lock.releaseLock(); }
}
function handleDeleteRoleRow(p) {
  if (!_projLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = _rolesSheet(); if (!sh) return { ok: false, error: '"Roles" tab not found.' };
    var headers = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(function(v) { return String(v).trim(); });
    var ri = headers.indexOf('Role'); if (ri < 0) ri = 0;
    var row = Number(p.row);
    if (!(row > 1) || String(sh.getRange(row, ri + 1).getValue()).trim() !== String(p.role || '').trim()) return { ok: false, error: 'The Roles sheet changed - refresh and try again.' };
    sh.deleteRow(row);
    _bumpDataVer();
    logActivity(p.actor || '', 'deleted role', String(p.role), 'role', '');
    return { ok: true };
  } finally { lock.releaseLock(); }
}

// ── ITEMS (Items All → Data > Items) ─────────────────────────────────────────
// Returns every Items All row (ID, Name, Type 1/2/3, Amount, Description, date
// stamp) plus the distinct Type 1 / Type 2 / Type 3 values already in use, which
// the app offers as dropdown choices on Add New Item.
function handleGetItems() {
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!sheet) return { ok: false, error: '"Items All" tab not found.' };
  try { _itemsEnsureImgCols(sheet); } catch (eEnsure) {}
  var data    = sheet.getDataRange().getValues();
  var headers = data[0];
  var idi = headers.indexOf('ID');
  var ni  = headers.indexOf('Name');
  var t1i = _itemsTypeIdx(headers);
  var t2i = headers.indexOf('Type 2');
  var t3i = headers.indexOf('Type 3');
  var ai  = headers.indexOf('Amount');
  var di  = headers.indexOf('Description');
  var dti = headers.indexOf('Date added or last edited');
  var fdi = headers.indexOf('Full day Amount');
  var lki = _itemsInfoIdxs(headers), imi = _itemsImgIdxs(headers);
  if (ni === -1 || t1i === -1) return { ok: false, error: 'Expected Name/Type 1 columns not found in Items All.' };
  var out = [], seen = { type1: {}, type2: {}, type3: {} };
  function cell(r, i) { return i > -1 ? String(data[r][i] === null || data[r][i] === undefined ? '' : data[r][i]).trim() : ''; }
  for (var r = 1; r < data.length; r++) {
    var name = cell(r, ni);
    if (!name && !cell(r, idi)) continue;
    var t1 = cell(r, t1i), t2 = cell(r, t2i), t3 = cell(r, t3i);
    if (t1) seen.type1[t1] = true;
    if (t2) seen.type2[t2] = true;
    if (t3) seen.type3[t3] = true;
    out.push({
      row: r + 1,
      id: cell(r, idi),
      name: name,
      type1: t1, type2: t2, type3: t3,
      amount: ai > -1 ? data[r][ai] : '',
      fullDay: fdi > -1 ? data[r][fdi] : '',
      description: cell(r, di),
      info1: cell(r, lki[0]), info2: cell(r, lki[1]), info3: cell(r, lki[2]),
      infoLink: cell(r, lki[0]),
      img1: cell(r, imi[0]), img2: cell(r, imi[1]), img3: cell(r, imi[2]), img4: cell(r, imi[3]), img5: cell(r, imi[4]),
      dateStamp: dti > -1 ? data[r][dti] : '',
      qty: _itemsQtyRead(headers, data[r])
    });
  }
  function keys(o) { return Object.keys(o).sort(function(a, b) { return a.toLowerCase() < b.toLowerCase() ? -1 : 1; }); }
  return { ok: true, items: out, options: { type1: keys(seen.type1), type2: keys(seen.type2), type3: keys(seen.type3) } };
}

// Appends a new Items All row: ID, Name, Type 1/2/3, Amount, Description and the
// "Date added or last edited" stamp. Level 1-2 only (the client gates it too).
function handleAddItem(p) {
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!sheet) return { ok: false, error: '"Items All" tab not found.' };
  var headers = sheet.getDataRange().getValues()[0];
  if (headers.indexOf('Name') === -1 || _itemsTypeIdx(headers) === -1) {
    return { ok: false, error: 'Expected Name/Type 1 columns not found in Items All.' };
  }
  var name = String(p.name || '').trim();
  if (!name) return { ok: false, error: 'Name is required.' };
  var amount = (p.amount === undefined || p.amount === null || p.amount === '') ? '' : parseFloat(p.amount);
  if (amount !== '' && isNaN(amount)) return { ok: false, error: 'Amount must be a number.' };
  var t1 = String(p.type1 || '').trim(), t2 = String(p.type2 || '').trim(), t3 = String(p.type3 || '').trim();
  var newId = _newItemsAllId();
  var now = new Date();
  var lki = _itemsInfoIdxs(headers);
  var infos = [p.info1 !== undefined ? p.info1 : p.infoLink, p.info2, p.info3];
  var row = headers.map(function(h, hi) {
    var si = lki.indexOf(hi);
    if (si > -1)                           return String(infos[si] || '').trim();
    if (h === 'ID')                        return newId;
    if (h === 'Name')                      return name;
    if (h === 'Type 1' || h === 'Type')    return t1;
    if (h === 'Type 2')                    return t2;
    if (h === 'Type 3')                    return t3;
    if (h === 'Amount')                    return amount;
    if (h === 'Description')               return String(p.description || '').trim();
    if (h === 'Date added or last edited') return now;
    return '';
  });
  sheet.appendRow(row);
  logActivity(p.actor || '', 'added item', name, 'item', [t1, t2, t3].filter(String).join(' / '));
  _itemsChanged();
  return { ok: true, id: newId, row: sheet.getLastRow() };
}

// Updates an existing Items All row, matched by ID (falling back to the sheet row
// number). Only fields present in the request are written, so Full day columns,
// extra Link columns etc. are never touched.
function handleUpdateItem(p) {
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!sheet) return { ok: false, error: '"Items All" tab not found.' };
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var idi = headers.indexOf('ID');
  var target = -1;
  if (p.id && idi > -1) {
    for (var r = 1; r < data.length; r++) { if (String(data[r][idi]) === String(p.id)) { target = r + 1; break; } }
  }
  if (target === -1 && p.row && Number(p.row) > 1 && Number(p.row) <= data.length) target = Number(p.row);
  if (target === -1) return { ok: false, error: 'Item not found.' };
  var name = String(p.name === undefined ? '' : p.name).trim();
  if (p.name !== undefined && !name) return { ok: false, error: 'Name is required.' };
  var amount = '';
  if (p.amount !== undefined) {
    amount = (p.amount === null || p.amount === '') ? '' : parseFloat(p.amount);
    if (amount !== '' && isNaN(amount)) return { ok: false, error: 'Amount must be a number.' };
  }
  var lki = _itemsInfoIdxs(headers);
  function put(i, v) { if (i > -1) sheet.getRange(target, i + 1).setValue(v); }
  if (p.name !== undefined)        put(headers.indexOf('Name'), name);
  if (p.type1 !== undefined)       put(_itemsTypeIdx(headers), String(p.type1 || '').trim());
  if (p.type2 !== undefined)       put(headers.indexOf('Type 2'), String(p.type2 || '').trim());
  if (p.type3 !== undefined)       put(headers.indexOf('Type 3'), String(p.type3 || '').trim());
  if (p.amount !== undefined)      put(headers.indexOf('Amount'), amount);
  if (p.description !== undefined) put(headers.indexOf('Description'), String(p.description || '').trim());
  var inf = [p.info1 !== undefined ? p.info1 : p.infoLink, p.info2, p.info3];
  for (var q = 0; q < 3; q++) { if (inf[q] !== undefined) put(lki[q], String(inf[q] || '').trim()); }
  var curRow = sheet.getRange(target, 1, 1, sheet.getLastColumn()).getValues()[0];
  var qres2 = _itemsQtyWrite(sheet, headers, target, p, p.amount !== undefined ? amount : curRow[headers.indexOf('Amount')], p.description !== undefined ? String(p.description || '') : curRow[headers.indexOf('Description')]);
  var dti = headers.indexOf('Date added or last edited');
  sheet.getRange(target, (dti > -1 ? dti : 7) + 1).setValue(new Date());
  logActivity(p.actor || '', 'edited item', name || String(data[target - 1][headers.indexOf('Name')] || ''), 'item', 'Items All row ' + target);
  _itemsChanged();
  return { ok: true, row: target, qty: qres2 };
}

// ── INFORMATION FILES (Drive folder INFO_FILES_FOLDER → Items All "Link to information file") ──
function _driveIdFromUrl(url) {
  var m = String(url || '').match(/[-\w]{25,}/);
  return m ? m[0] : '';
}
var DYN_MARK = 'RR:dynamic';
var LIVE_PREFIX = 'RR:live-of:';
var GDOC_MIME = 'application/vnd.google-apps.document';
function _isLiveCopy(f) { return String(f.getDescription() || '').indexOf(LIVE_PREFIX) === 0; }
function _hasAncestor(f, folderId) {
  var level = [f];
  for (var d = 0; d < 4; d++) {
    var next = [];
    for (var i = 0; i < level.length; i++) {
      var it = level[i].getParents();
      while (it.hasNext()) { var pf = it.next(); if (pf.getId() === folderId) return true; next.push(pf); }
    }
    if (!next.length) return false;
    level = next;
  }
  return false;
}
function _isDynamicTemplate(f) {
  if (_isLiveCopy(f)) return false;
  if (String(f.getDescription() || '').indexOf(DYN_MARK) === 0) return true;
  return f.getMimeType() === GDOC_MIME && _hasAncestor(f, INFO_DYNAMIC_FOLDER);
}
// Visits every file under the Information Files folder, skipping any folder named "Templates".
// cb(file, kind): kind = 'dynamic' (under Dynamic Documents), 'static' (under Static Documents) or 'other'.
function _eachInfoFile(cb) {
  function walk(folder, kind, path) {
    var fi = folder.getFiles();
    while (fi.hasNext()) cb(fi.next(), kind, path);
    var sf = folder.getFolders();
    while (sf.hasNext()) {
      var sub = sf.next();
      if (String(sub.getName()).trim().toLowerCase() === 'templates') continue;
      var k = sub.getId() === INFO_DYNAMIC_FOLDER ? 'dynamic' : (sub.getId() === INFO_STATIC_FOLDER ? 'static' : kind);
      walk(sub, k, (path ? path + '/' : '') + sub.getName());
    }
  }
  walk(DriveApp.getFolderById(INFO_FILES_FOLDER), 'other', '');
}
// Live copies are kept in a subfolder beside the template so nobody edits one by mistake
// (anything typed into a live copy is overwritten on the next refresh).
function _liveFolderFor(tpl) {
  var parent = _parentFolderOf(tpl, INFO_DYNAMIC_FOLDER), name = 'Live copies (auto-updated, do not edit)';
  var it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}
function _parentFolderOf(f, fallbackId) {
  var it = f.getParents();
  return it.hasNext() ? it.next() : DriveApp.getFolderById(fallbackId);
}
// A dynamic template (Google Doc with {{tokens}}) has a "live" copy next to it. The app
// links to the LIVE copy (what readers should see); the template is what staff edit.
function _liveCopyOf(tpl) {
  var m = String(tpl.getDescription() || '').match(/live=([-\w]{20,})/);
  if (!m) return null;
  try { var lf = DriveApp.getFileById(m[1]); return lf.isTrashed() ? null : lf; } catch (e) { return null; }
}
function _isDynamicIn(f, kind) {
  if (_isLiveCopy(f)) return false;
  return kind === 'dynamic' || String(f.getDescription() || '').indexOf(DYN_MARK) === 0;
}
function _infoFileJson(f, kind) {
  var dyn = kind ? _isDynamicIn(f, kind) : _isDynamicTemplate(f), live = dyn ? _liveCopyOf(f) : null;
  var shown = live || f;
  var acc = shown.getSharingAccess();
  return {
    id: shown.getId(),
    name: f.getName(),
    url: shown.getUrl(),
    mimeType: f.getMimeType(),
    isPublic: (acc === DriveApp.Access.ANYONE_WITH_LINK || acc === DriveApp.Access.ANYONE),
    isDoc: f.getMimeType() === GDOC_MIME,
    dynamic: dyn,
    templateId: f.getId(),
    templateUrl: f.getUrl(),
    modified: f.getLastUpdated().toISOString(),
    liveReady: !!live,
    refreshed: dyn ? (String(f.getDescription() || '').match(/refreshed=([^;]+)/) || [])[1] || '' : '',
    refreshedAt: dyn ? Number((String(f.getDescription() || '').match(/at=(\d+)/) || [])[1] || 0) : 0,
    dataVerSeen: dyn ? ((String(f.getDescription() || '').match(/dv=(\d+)/) || [])[1] || '0') : ''
  };
}
function _setInfoFilePublic(f, makePublic) {
  if (makePublic) f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  else            f.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
}
function handleGetInfoFiles() {
  try {
    var out = [];
    // Only files inside the Static / Dynamic subfolders are offered (loose files elsewhere are ignored).
    _eachInfoFile(function(f0, kind, path) { if ((kind === 'other' && path) || _isLiveCopy(f0)) return; var j = _infoFileJson(f0, kind); j.kind = kind; j.folder = path || ''; out.push(j); });
    out.sort(function(a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; });
    try { _syncInfoFilesSheet(out); } catch (e2) { Logger.log('info sheet sync: ' + e2.message); }
    var tm = { map: {}, options: { type1: [], type2: ['Quote Item'], type3: [] } };
    try { tm = _infoTypesMap(); } catch (e3) { Logger.log('info types: ' + e3.message); }
    out.forEach(function(f) { var t = tm.map[f.templateId] || {}; f.type1 = t.type1 || (f.dynamic ? 'dynamic' : 'static'); f.type2 = t.type2 || ''; f.type3 = t.type3 || ''; f.sheetDesc = t.desc || ''; });
    return { ok: true, files: out, dataVer: _dataVer(), typeOptions: tm.options };
  } catch (e) { return { ok: false, error: e.message }; }
}
// The "Information Files" tracking sheet: ID | Name | Description | Type 1 | Type 2 | Type 3.
// ID = the file's template id. Description and Types 1-3 are typed by people (Documents tab) and are kept; Type 1 starts
// as static / dynamic. The sheet is kept in step with the Static / Dynamic folders (only rewritten when the file list changes).
function _infoSheetRows() {
  var sh = SpreadsheetApp.openById(INFO_SHEET_ID).getSheets()[0], last = sh.getLastRow();
  return { sh: sh, rows: last > 1 ? sh.getRange(2, 1, last - 1, 6).getValues() : [] };
}
function _syncInfoFilesSheet(files) {
  var rows = files.map(function(f) { return [f.templateId, f.name, f.dynamic ? 'dynamic' : 'static']; });
  var sig = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, JSON.stringify(rows) + '|v2'));
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('INFO_SHEET_SIG2') === sig) return;
  var cur = _infoSheetRows(), sh = cur.sh, old = {};
  cur.rows.forEach(function(r) { if (r[0]) old[String(r[0])] = r; });
  var out = rows.map(function(r) { var o = old[r[0]] || []; return [r[0], r[1], o[2] || '', o[3] || r[2], o[4] || '', o[5] || '']; });
  sh.getRange(1, 1, 1, 6).setValues([['ID', 'Name', 'Description', 'Type 1', 'Type 2', 'Type 3']]).setFontWeight('bold');
  if (sh.getLastRow() > 1) sh.getRange(2, 1, sh.getLastRow() - 1, 6).clearContent();
  if (out.length) sh.getRange(2, 1, out.length, 6).setValues(out);
  props.setProperty('INFO_SHEET_SIG2', sig);
}
function _infoTypesMap() {
  var m = {}, opts = { type1: {}, type2: { 'Quote Item': true }, type3: {} };
  _infoSheetRows().rows.forEach(function(r) {
    if (!r[0]) return;
    m[String(r[0])] = { type1: String(r[3] || '').trim(), type2: String(r[4] || '').trim(), type3: String(r[5] || '').trim(), desc: String(r[2] || '').trim() };
    if (r[3]) opts.type1[String(r[3]).trim()] = true; if (r[4]) opts.type2[String(r[4]).trim()] = true; if (r[5]) opts.type3[String(r[5]).trim()] = true;
  });
  function keys(o) { return Object.keys(o).sort(function(a, b) { return a.toLowerCase() < b.toLowerCase() ? -1 : 1; }); }
  return { map: m, options: { type1: keys(opts.type1), type2: keys(opts.type2), type3: keys(opts.type3) } };
}
// Saves Type 1 / Type 2 / Type 3 for one document (p.fileId = the document's template id).
function handleUpdateInfoFileTypes(p) {
  try {
    var id = String(p.fileId || '').trim();
    if (!id) return { ok: false, error: 'Missing file' };
    var cur = _infoSheetRows(), sh = cur.sh, row = -1;
    for (var i = 0; i < cur.rows.length; i++) { if (String(cur.rows[i][0]) === id) { row = i + 2; break; } }
    if (row === -1) { var nm = ''; try { nm = DriveApp.getFileById(id).getName(); } catch (e0) {} row = Math.max(2, sh.getLastRow() + 1); sh.getRange(row, 1, 1, 2).setValues([[id, nm]]); }
    function clean(v) { return String(v === undefined || v === null ? '' : v).trim().substring(0, 80); }
    if (p.type1 !== undefined) sh.getRange(row, 4).setValue(clean(p.type1));
    if (p.type2 !== undefined) sh.getRange(row, 5).setValue(clean(p.type2));
    if (p.type3 !== undefined) sh.getRange(row, 6).setValue(clean(p.type3));
    logActivity(p.actor || '', 'edited information file types', id, 'item', '');
    var t = _infoTypesMap();
    return { ok: true, types: t.map[id] || {}, options: t.options };
  } catch (e) { return { ok: false, error: e.message }; }
}
// Uploads a photo for an Items All row into the matching "Item Images 1/2/3" Drive subfolder and writes
// its URL into Image 1 / 2 / 3. p.itemId (or p.row), p.slot = 1 | 2 | 3.
function handleUploadItemImage(p) {
  try {
    if (!p.base64) return { ok: false, error: 'Missing photo' };
    var slot = Math.min(5, Math.max(1, Number(p.slot) || 1));
    var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
    if (!sheet) return { ok: false, error: '"Items All" tab not found.' };
    _itemsEnsureImgCols(sheet);
    var data = sheet.getDataRange().getValues(), h = data[0];
    var idi = h.indexOf('ID'), ni = h.indexOf('Name'), ci = _itemsImgIdxs(h)[slot - 1];
    if (ci === -1) return { ok: false, error: 'Image ' + slot + ' column not found in Items All.' };
    var target = -1;
    if (p.itemId && idi > -1) { for (var r = 1; r < data.length; r++) { if (String(data[r][idi]) === String(p.itemId)) { target = r + 1; break; } } }
    if (target === -1 && p.row && Number(p.row) > 1 && Number(p.row) <= data.length) target = Number(p.row);
    if (target === -1) return { ok: false, error: 'Item not found.' };
    var itemName = ni > -1 ? String(data[target - 1][ni] || '').trim() : 'Item';
    var safeMime = (p.mimeType && !/heic|heif/i.test(p.mimeType) && p.mimeType !== 'application/octet-stream') ? p.mimeType : 'image/jpeg';
    var ext = /png/i.test(safeMime) ? '.png' : '.jpg';
    var stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone() || 'America/Los_Angeles', 'yyyyMMdd_HHmmss');
    var file = _itemImgFolder(slot).createFile(Utilities.newBlob(Utilities.base64Decode(p.base64), safeMime, (itemName || 'Item') + '.Image ' + slot + '.' + stamp + ext));
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    var url = 'https://lh3.googleusercontent.com/d/' + file.getId();
    sheet.getRange(target, ci + 1).setValue(url);
    var dti = h.indexOf('Date added or last edited');
    if (dti > -1) sheet.getRange(target, dti + 1).setValue(new Date());
    logActivity(p.actor || '', 'uploaded photo', itemName, 'item', 'Image ' + slot);
    _itemsChanged();
    return { ok: true, url: url };
  } catch (e) { return { ok: false, error: e.message }; }
}
// Uploads a new file into the Information Files folder. p.isPublic = true shares
// it as "anyone with the link can view"; otherwise it is not shared outside the folder's access.
function handleUploadInfoFile(p) {
  try {
    if (!p.base64) return { ok: false, error: 'Missing file' };
    var mime = (p.mimeType && p.mimeType !== 'application/octet-stream') ? p.mimeType : 'application/pdf';
    if (/heic|heif/i.test(mime)) mime = 'image/jpeg';
    var fname = String(p.filename || 'Information file').trim();
    var f = DriveApp.getFolderById(p.root ? INFO_FILES_FOLDER : INFO_STATIC_FOLDER).createFile(Utilities.newBlob(Utilities.base64Decode(p.base64), mime, fname));
    _setInfoFilePublic(f, !!p.isPublic);
    logActivity(p.actor || '', 'uploaded information file', fname, 'item', p.isPublic ? 'public' : 'not public');
    return { ok: true, file: _infoFileJson(f) };
  } catch (e) { return { ok: false, error: e.message }; }
}
// Renames and/or changes public/not-public on an existing information file.
function handleUpdateInfoFile(p) {
  try {
    var id = p.fileId || _driveIdFromUrl(p.url);
    if (!id) return { ok: false, error: 'Missing file' };
    var f = DriveApp.getFileById(id);
    // The app passes the LIVE copy's id for dynamic files; find the template that owns it.
    var tpl = f;
    if (_isLiveCopy(f)) tpl = DriveApp.getFileById(String(f.getDescription()).replace(LIVE_PREFIX, '').split(';')[0]);
    if (p.name !== undefined && String(p.name).trim()) {
      tpl.setName(String(p.name).trim());
      var lv0 = _liveCopyOf(tpl); if (lv0) lv0.setName(String(p.name).trim() + ' (live)');
    }
    var msgs = [];
    if (p.dynamic !== undefined) {
      if (p.dynamic) {
        if (tpl.getMimeType() !== GDOC_MIME) return { ok: false, error: 'Only Google Docs can be dynamic.' };
        var pubWas = tpl.getSharingAccess() === DriveApp.Access.ANYONE_WITH_LINK || tpl.getSharingAccess() === DriveApp.Access.ANYONE;
        tpl.setDescription(DYN_MARK + ';');
        tpl.moveTo(DriveApp.getFolderById(INFO_DYNAMIC_FOLDER));
        var r = _refreshDynamicDoc(tpl);
        var lv1 = _liveCopyOf(tpl);
        if (lv1) { if (pubWas) _setInfoFilePublic(lv1, true); _repointItems(tpl.getId(), lv1.getUrl()); }
        msgs.push(r);
      } else {
        var lv2 = _liveCopyOf(tpl);
        var wasPub = lv2 && (lv2.getSharingAccess() === DriveApp.Access.ANYONE_WITH_LINK || lv2.getSharingAccess() === DriveApp.Access.ANYONE);
        if (lv2) lv2.setTrashed(true);
        tpl.setDescription('');
        tpl.moveTo(DriveApp.getFolderById(INFO_STATIC_FOLDER));
        if (wasPub) _setInfoFilePublic(tpl, true);
        _repointItems(lv2 ? lv2.getId() : '', tpl.getUrl());
      }
    }
    if (p.isPublic !== undefined) _setInfoFilePublic(_liveCopyOf(tpl) || tpl, !!p.isPublic);
    logActivity(p.actor || '', 'edited information file', tpl.getName(), 'item',
      p.dynamic !== undefined ? (p.dynamic ? 'made dynamic' : 'made static') : (p.isPublic === undefined ? 'renamed' : (p.isPublic ? 'made public' : 'made not public')));
    return { ok: true, file: _infoFileJson(tpl), refresh: msgs[0] || null };
  } catch (e) { return { ok: false, error: e.message }; }
}
// Points every Items All "information file" link at newUrl (used when a dynamic file's live copy goes away).
function _repointItems(oldId, newUrl) {
  if (!oldId) return 0;
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!sheet) return 0;
  var data = sheet.getDataRange().getValues(), lks = _itemsInfoIdxs(data[0]), n = 0;
  for (var r = 1; r < data.length; r++) {
    for (var q = 0; q < 3; q++) {
      var lki = lks[q];
      if (lki > -1 && _driveIdFromUrl(data[r][lki]) === oldId) { sheet.getRange(r + 1, lki + 1).setValue(newUrl); n++; }
    }
  }
  return n;
}

// "Add new document": copies the Static or Dynamic starter template into the matching folder.
var INFO_STATIC_TEMPLATES_FOLDER  = '10lePcMaxxERHwxOGwekPqanahbOsqxMT';
var INFO_DYNAMIC_TEMPLATES_FOLDER = '19cPm_GTsUiB72k0ATBrTMQ9iR5L4inay';
// Lists the starter docs in the two "Templates" folders (for the Add New Document picker).
function handleGetDocTemplates() {
  try {
    function list(fid) {
      var out = [], it = DriveApp.getFolderById(fid).getFiles();
      while (it.hasNext()) { var f = it.next(); if (f.getMimeType() === GDOC_MIME) out.push({ id: f.getId(), name: f.getName() }); }
      out.sort(function(a, b) { return a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1; });
      return out;
    }
    return { ok: true, static: list(INFO_STATIC_TEMPLATES_FOLDER), dynamic: list(INFO_DYNAMIC_TEMPLATES_FOLDER) };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleCreateDocFromTemplate(p) {
  try {
    var dynamic = String(p.kind || '').toLowerCase() === 'dynamic';
    var name = String(p.name || '').trim();
    if (!name) return { ok: false, error: 'Please enter a name.' };
    var dest = DriveApp.getFolderById(dynamic ? INFO_DYNAMIC_FOLDER : INFO_STATIC_FOLDER);
    var tplId = dynamic ? INFO_DYNAMIC_TEMPLATE : INFO_STATIC_TEMPLATE;
    if (p.templateId) {   // only accept files that really live in a Templates folder
      var allowed = false, tf = DriveApp.getFileById(String(p.templateId)).getParents();
      while (tf.hasNext()) { var pid = tf.next().getId(); if (pid === INFO_STATIC_TEMPLATES_FOLDER || pid === INFO_DYNAMIC_TEMPLATES_FOLDER) allowed = true; }
      if (!allowed) return { ok: false, error: 'That is not a template.' };
      tplId = String(p.templateId);
    }
    var copy = DriveApp.getFileById(tplId).makeCopy(name, dest);
    var refresh = null;
    if (dynamic) {
      copy.setDescription(DYN_MARK + ';');
      refresh = _refreshDynamicDoc(copy);   // creates the "(live)" copy right away
    } else {
      copy.setDescription('');
    }
    logActivity(p.actor || '', 'created document', name, 'item', dynamic ? 'dynamic' : 'static');
    return { ok: true, file: _infoFileJson(copy), refresh: refresh };
  } catch (e) { return { ok: false, error: e.message }; }
}

// Duplicate: copies a document (for a dynamic one, the template; its live copy is rebuilt for the new doc).
function handleDuplicateInfoFile(p) {
  try {
    var f = DriveApp.getFileById(p.fileId || _driveIdFromUrl(p.url));
    if (_isLiveCopy(f)) f = DriveApp.getFileById(String(f.getDescription()).replace(LIVE_PREFIX, '').split(';')[0]);
    var dyn = _isDynamicTemplate(f);
    var name = String(p.name || '').trim() || ('Copy of ' + f.getName());
    var copy = f.makeCopy(name, _parentFolderOf(f, dyn ? INFO_DYNAMIC_FOLDER : INFO_STATIC_FOLDER));
    copy.setDescription(dyn ? DYN_MARK + ';' : '');
    var refresh = dyn ? _refreshDynamicDoc(copy) : null;
    logActivity(p.actor || '', 'duplicated document', f.getName(), 'item', 'as ' + name);
    return { ok: true, file: _infoFileJson(copy, dyn ? 'dynamic' : 'static'), refresh: refresh };
  } catch (e) { return { ok: false, error: e.message }; }
}
// Delete: moves the document (and its live copy) to the Drive trash, and clears any item links to it.
function handleDeleteInfoFile(p) {
  try {
    var f = DriveApp.getFileById(p.fileId || _driveIdFromUrl(p.url));
    if (_isLiveCopy(f)) f = DriveApp.getFileById(String(f.getDescription()).replace(LIVE_PREFIX, '').split(';')[0]);
    var name = f.getName(), live = _isDynamicTemplate(f) ? _liveCopyOf(f) : null, cleared = 0;
    cleared += _repointItems(f.getId(), '');
    if (live) { cleared += _repointItems(live.getId(), ''); live.setTrashed(true); }
    f.setTrashed(true);
    logActivity(p.actor || '', 'deleted document', name, 'item', cleared + ' item link(s) cleared');
    return { ok: true, cleared: cleared };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ── DYNAMIC DOCS: {{tokens}} in a Google Doc are filled from app data ─────────
// Tokens (type them into the Google Doc, e.g. "Schools contribute {{item:59otsbd}} yearly"):
//   {{item:ID}} or {{item:ID.amount}}   price, formatted like $8,175   (also .name .description .type1 .type2 .type3)
//   {{item:ID.fullday}}                  the item's "Full day Amount" (Items All column J)
//   add .00 for two decimals: {{item:ID.amount.00}} -> $140.00,  {{item:ID.fullday.00}} -> $245.00
//   {{item:Exact Item Name.amount}}      same, matched by the item's name
//   {{sites.count}}                      number of Active Ranger Program schools
//   {{sites.list}}                       their names, comma separated  ({{sites.lines}} = one per line)
//   {{today}}                            today's date
// The doc you edit stays untouched (the "template"); a "(live)" copy beside it is rewritten
// with the values filled in. The live copy keeps the same link, so shared links never break.
function _fmtMoney(v, force2) {
  var n = parseFloat(v);
  if (isNaN(n)) return String(v === null || v === undefined ? '' : v);
  var fixed = (!force2 && Math.round(n * 100) % 100 === 0) ? String(Math.round(n)) : n.toFixed(2);
  var parts = fixed.split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return '$' + parts.join('.');
}
function _tokenContext() {
  var ctx = { items: [], sites: [] };
  var ss = SpreadsheetApp.openById(SITES_ID);
  var it = ss.getSheetByName('Items All');
  if (it) {
    var d = it.getDataRange().getValues(), h = d[0];
    var idi = h.indexOf('ID'), ni = h.indexOf('Name'), ai = h.indexOf('Amount'), di = h.indexOf('Description'),
        fdi = h.indexOf('Full day Amount'), mli = h.indexOf('Full day multiplier'),
        t1 = _itemsTypeIdx(h), t2 = h.indexOf('Type 2'), t3 = h.indexOf('Type 3');
    for (var r = 1; r < d.length; r++) {
      if (!d[r][ni] && !d[r][idi]) continue;
      ctx.items.push({ id: String(d[r][idi] || '').trim(), name: String(d[r][ni] || '').trim(),
        amount: ai > -1 ? d[r][ai] : '', fullday: fdi > -1 ? d[r][fdi] : '', multiplier: mli > -1 ? d[r][mli] : '', description: di > -1 ? String(d[r][di] || '') : '',
        type1: t1 > -1 ? String(d[r][t1] || '') : '', type2: t2 > -1 ? String(d[r][t2] || '') : '', type3: t3 > -1 ? String(d[r][t3] || '') : '' });
    }
  }
  var st = ss.getSheetByName('Sites');
  if (st) {
    var sd = st.getDataRange().getValues(), sh = sd[0], sn = sh.indexOf('Name'), sty = sh.indexOf('Type');
    for (var q = 1; q < sd.length; q++) {
      if (String(sd[q][sty] || '').trim() === 'Active Ranger Program' && String(sd[q][sn] || '').trim()) ctx.sites.push(String(sd[q][sn]).trim());
    }
    ctx.sites.sort(function(a, b) { return a.toLowerCase() < b.toLowerCase() ? -1 : 1; });
  }
  return ctx;
}
function _resolveToken(tok, ctx) {
  var t = String(tok).trim(), low = t.toLowerCase();
  if (low === 'sites.count') return String(ctx.sites.length);
  if (low === 'sites.list')  return ctx.sites.join(', ');
  if (low === 'sites.lines') return ctx.sites.join('\n');
  if (low === 'today')       return Utilities.formatDate(new Date(), 'America/Los_Angeles', 'MMMM d, yyyy');
  var m = t.match(/^item\s*:\s*(.+)$/i);
  if (!m) return null;
  var ref = m[1].trim(), field = 'amount';
  var two = false;
  var fm = ref.match(/^(.*)\.(amount|fullday|multiplier|name|description|type1|type2|type3)(\.00)?$/i);
  if (fm) { ref = fm[1].trim(); field = fm[2].toLowerCase(); two = !!fm[3]; }
  var hit = null, i;
  for (i = 0; i < ctx.items.length; i++) { if (ctx.items[i].id && ctx.items[i].id.toLowerCase() === ref.toLowerCase()) { hit = ctx.items[i]; break; } }
  if (!hit) for (i = 0; i < ctx.items.length; i++) { if (ctx.items[i].name.toLowerCase() === ref.toLowerCase()) { hit = ctx.items[i]; break; } }
  if (!hit) return null;
  if (field === 'amount' || field === 'fullday') {
    if (hit[field] === '' || hit[field] === null || hit[field] === undefined) return '';
    return _fmtMoney(hit[field], two);
  }
  return String(hit[field] === undefined || hit[field] === null ? '' : hit[field]);
}
function _copyBodyInto(srcBody, dstBody) {
  dstBody.clear();
  var n = srcBody.getNumChildren(), i, el, T = DocumentApp.ElementType;
  for (i = 0; i < n; i++) {
    el = srcBody.getChild(i);
    var ty = el.getType();
    if (ty === T.PARAGRAPH)            dstBody.appendParagraph(el.asParagraph().copy());
    else if (ty === T.LIST_ITEM)       dstBody.appendListItem(el.asListItem().copy());
    else if (ty === T.TABLE)           dstBody.appendTable(el.asTable().copy());
    else if (ty === T.HORIZONTAL_RULE) dstBody.appendHorizontalRule();
    else if (ty === T.PAGE_BREAK)      dstBody.appendPageBreak();
  }
  // body.clear() leaves one empty first paragraph; drop it when there is real content after it
  if (dstBody.getNumChildren() > 1) {
    var first = dstBody.getChild(0);
    if (first.getType() === T.PARAGRAPH && !first.asParagraph().getText()) { try { dstBody.removeChild(first); } catch (e) {} }
  }
}
// Rebuilds the live copy of one dynamic template. Returns { ok, replaced, unresolved[] }.
function _refreshDynamicDoc(tpl, ctx) {
  var dv0 = _dataVer();   // read before the data, so an edit made mid-rebuild still counts as newer
  ctx = ctx || _tokenContext();
  var folder = _liveFolderFor(tpl);
  var live = _liveCopyOf(tpl);
  if (!live) {
    live = tpl.makeCopy(tpl.getName() + ' (live)', folder);
    live.setDescription(LIVE_PREFIX + tpl.getId() + ';');
  }
  var tdoc = DocumentApp.openById(tpl.getId()), ldoc = DocumentApp.openById(live.getId());
  _copyBodyInto(tdoc.getBody(), ldoc.getBody());
  var lbody = ldoc.getBody(), text = lbody.getText();
  var re = /\{\{\s*([^{}]+?)\s*\}\}/g, m, seen = {}, unresolved = [], replaced = 0;
  while ((m = re.exec(text)) !== null) {
    var raw = m[0];
    if (seen[raw]) continue;
    seen[raw] = true;
    var val = _resolveToken(m[1], ctx);
    if (val === null) { unresolved.push(m[1].trim()); continue; }
    var pat = raw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // Google Docs auto-links things like "ID.name" as a web address; clear that so the value isn't a link
    var fr = lbody.findText(pat);
    while (fr) {
      try { fr.getElement().asText().setLinkUrl(fr.getStartOffset(), fr.getEndOffsetInclusive(), null); } catch (e) {}
      fr = lbody.findText(pat, fr);
    }
    lbody.replaceText(pat, val.replace(/\\/g, '\\\\').replace(/\$/g, '\\$'));
    replaced++;
  }
  ldoc.saveAndClose(); tdoc.saveAndClose();
  tpl.setDescription(DYN_MARK + ';live=' + live.getId() + ';refreshed=' + Utilities.formatDate(new Date(), 'America/Los_Angeles', 'M/d/yyyy h:mm a') + ';at=' + Date.now() + ';dv=' + dv0);
  live.setDescription(LIVE_PREFIX + tpl.getId() + ';');
  return { ok: true, replaced: replaced, unresolved: unresolved };
}
// Refreshes all dynamic docs (or just one when p.fileId is given). Used by the app's
// Refresh button, after item saves, and by the hourly trigger.
function handleRefreshDynamicDocs(p) {
  try {
    var ctx = _tokenContext(), out = [];
    var only = p && (p.fileId || p.templateId) ? String(p.fileId || p.templateId) : '';
    _eachInfoFile(function(f, kind) {
      if (!_isDynamicIn(f, kind)) return;
      if (only && f.getId() !== only && (_liveCopyOf(f) || { getId: function() { return ''; } }).getId() !== only) return;
      try { var r = _refreshDynamicDoc(f, ctx); out.push({ name: f.getName(), replaced: r.replaced, unresolved: r.unresolved, file: _infoFileJson(f, 'dynamic') }); }
      catch (e) { out.push({ name: f.getName(), error: e.message }); }
    });
    return { ok: true, refreshed: out };
  } catch (e) { return { ok: false, error: e.message }; }
}
// Item/price edits: bump a data version (so View/Share know a live doc is out of date) and schedule a
// background rebuild about a minute later. Saves stay fast; live docs catch up on their own.
function _bumpDataVer() { try { PropertiesService.getScriptProperties().setProperty('DATA_VER', String(Date.now())); } catch (e) {} }
function _dataVer() { try { return PropertiesService.getScriptProperties().getProperty('DATA_VER') || '0'; } catch (e) { return '0'; } }
function _itemsChanged() {
  _bumpDataVer();
  try {
    var pending = ScriptApp.getProjectTriggers().some(function(t) { return t.getHandlerFunction() === 'refreshDynamicDocsSoon'; });
    if (!pending) ScriptApp.newTrigger('refreshDynamicDocsSoon').timeBased().after(60 * 1000).create();
  } catch (e) {}
}
function refreshDynamicDocsSoon() {
  ScriptApp.getProjectTriggers().filter(function(t) { return t.getHandlerFunction() === 'refreshDynamicDocsSoon'; })
    .forEach(function(t) { try { ScriptApp.deleteTrigger(t); } catch (e) {} });
  handleRefreshDynamicDocs({});
}
// Run once from the editor to also refresh every hour.
function installDynamicDocTrigger() {
  ScriptApp.getProjectTriggers().filter(function(t) { return t.getHandlerFunction() === 'refreshAllDynamicDocs'; })
    .forEach(function(t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('refreshAllDynamicDocs').timeBased().everyHours(1).create();
}
function refreshAllDynamicDocs() { var r = handleRefreshDynamicDocs({}); Logger.log(JSON.stringify(r)); }

// Replaces an information file's content. Drive's basic service cannot overwrite a
// file in place, so this creates the new file (same name, same public setting),
// re-points every Items All row that linked to the old one, then trashes the old file.
function handleReplaceInfoFile(p) {
  try {
    var oldId = p.fileId || _driveIdFromUrl(p.url);
    if (!oldId || !p.base64) return { ok: false, error: 'Missing file' };
    var old = DriveApp.getFileById(oldId);
    var mime = (p.mimeType && p.mimeType !== 'application/octet-stream') ? p.mimeType : old.getMimeType();
    if (/heic|heif/i.test(mime)) mime = 'image/jpeg';
    var nf = _parentFolderOf(old, INFO_STATIC_FOLDER).createFile(Utilities.newBlob(Utilities.base64Decode(p.base64), mime, old.getName()));
    var oldAcc = old.getSharingAccess();
    _setInfoFilePublic(nf, oldAcc === DriveApp.Access.ANYONE_WITH_LINK || oldAcc === DriveApp.Access.ANYONE);
    var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
    var repointed = 0;
    if (sheet) {
      var data = sheet.getDataRange().getValues(), lks = _itemsInfoIdxs(data[0]);
      for (var r = 1; r < data.length; r++) {
        for (var q = 0; q < 3; q++) {
          if (lks[q] > -1 && _driveIdFromUrl(data[r][lks[q]]) === oldId) { sheet.getRange(r + 1, lks[q] + 1).setValue(nf.getUrl()); repointed++; }
        }
      }
    }
    old.setTrashed(true);
    logActivity(p.actor || '', 'replaced information file', nf.getName(), 'item', repointed + ' item(s) re-linked');
    return { ok: true, file: _infoFileJson(nf), oldUrl: p.url || '', repointed: repointed };
  } catch (e) { return { ok: false, error: e.message }; }
}

// Updates an existing Items All "Our Prices" row — matched by ID (col 'ID')
// primarily, falling back to the sheet row number the client already has
// cached from handleGetPrices (covers any row that predates the ID backfill).
// Recomputes Full day Amount and re-stamps Date added or last edited.
function handleUpdatePriceItem(p) {
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!sheet) return { ok: false, error: '"Items All" tab not found.' };
  var data    = sheet.getDataRange().getValues();
  var headers = data[0];
  var idi = headers.indexOf('ID');
  var ni  = headers.indexOf('Name');
  var ai  = headers.indexOf('Amount');
  var di  = headers.indexOf('Description');
  var mi  = headers.indexOf('Full day multiplier');
  var fdi = headers.indexOf('Full day Amount');

  var id          = String(p.id  || '').trim();
  var rowNum      = parseInt(p.row, 10);
  var name        = String(p.name || '').trim();
  if (!name) return { ok: false, error: 'Name is required.' };
  var amount      = (p.amount === undefined || p.amount === null || p.amount === '') ? '' : parseFloat(p.amount);
  var description = String(p.description || '').trim();
  var multiplier  = (p.fullDayMultiplier === undefined || p.fullDayMultiplier === null || p.fullDayMultiplier === '')
                     ? 1.75 : parseFloat(p.fullDayMultiplier);
  if (isNaN(multiplier)) multiplier = 1.75;
  var fullDayAmount = (amount !== '' && !isNaN(amount)) ? (amount * multiplier) : '';

  var targetRow = -1;
  if (id && idi > -1) {
    for (var r = 1; r < data.length; r++) {
      if (String(data[r][idi] || '').trim() === id) { targetRow = r + 1; break; }
    }
  }
  if (targetRow === -1 && rowNum > 1 && rowNum <= data.length) targetRow = rowNum;
  if (targetRow === -1) return { ok: false, error: 'Price row not found.' };

  if (ni > -1)  sheet.getRange(targetRow, ni + 1).setValue(name);
  if (ai > -1)  sheet.getRange(targetRow, ai + 1).setValue(amount);
  if (di > -1)  sheet.getRange(targetRow, di + 1).setValue(description);
  if (mi > -1)  sheet.getRange(targetRow, mi + 1).setValue(multiplier);
  if (fdi > -1) sheet.getRange(targetRow, fdi + 1).setValue(fullDayAmount);
  var qres = _itemsQtyWrite(sheet, headers, targetRow, p, amount, description);
  _setPriceDateStamp(sheet, headers, targetRow);

  logActivity(p.actor || '', 'edited price', id || String(targetRow), 'price', name + (amount !== '' ? (' — ' + amount) : ''));
  _itemsChanged();
  return { ok: true, fullDayAmount: fullDayAmount, qty: qres };
}

// ── ITEMS ALL MAINTENANCE (one-time / occasional manual cleanup) ────────────
// Run this manually from the Apps Script editor (select it in the function
// dropdown, click Run) — it is NOT wired to doPost and does not need a new
// deployment. Safe to re-run any time:
//   1. Backfills column 1 (ID) with a unique 8-char ID for any row missing one.
//   2. Deletes empty rows trailing the bottom of the existing data.
//
// v2: scans the sheet's FULL grid (getMaxRows), not just getLastRow(), and
// treats an unchecked checkbox (boolean false) or a whitespace-only string as
// blank — getLastRow() and a strict ''/null check both under-trim when a
// "blank-looking" row actually has a stray space or a default-false checkbox
// value sitting in it, which is why the first version left rows behind.
function backfillItemsAllIdsAndTrimEmptyRows() {
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!sheet) { Logger.log('"Items All" tab not found.'); return; }

  var maxRows = sheet.getMaxRows();
  var lastCol = Math.max(sheet.getLastColumn(), 1);
  if (maxRows < 2) { Logger.log('No data rows found.'); return; }

  // Ensure column 1 is headed "ID"
  var headerCell = sheet.getRange(1, 1);
  if (String(headerCell.getValue() || '').trim() === '') headerCell.setValue('ID');

  function isBlankCell(c) {
    if (c === null || c === undefined) return true;
    if (typeof c === 'boolean') return c === false; // unchecked checkbox reads as blank
    if (typeof c === 'string') return c.trim() === '';
    return false; // numbers (including 0) count as real content
  }

  // Read the ENTIRE grid below the header, not just up to getLastRow() —
  // getLastRow() is exactly what missed the leftover rows last time.
  var allData = sheet.getRange(2, 1, maxRows - 1, lastCol).getValues();

  // Find the true last row with real content, scanning from the bottom.
  var trueLastRow = 1; // header row, if nothing else is found
  for (var i = allData.length - 1; i >= 0; i--) {
    if (!allData[i].every(isBlankCell)) { trueLastRow = i + 2; break; }
  }

  // 1) Backfill missing IDs on real rows up through trueLastRow
  var filled = 0;
  for (var r = 2; r <= trueLastRow; r++) {
    var rowVals = allData[r - 2];
    if (rowVals.every(isBlankCell)) continue; // blank row sandwiched in data — leave alone, don't ID it
    if (String(rowVals[0] || '').trim() === '') {
      var newId = Utilities.base64Encode(
        Utilities.computeDigest(Utilities.DigestAlgorithm.MD5,
          String(Date.now()) + String(Math.random()) + r)
      ).substring(0, 8).replace(/[+/=]/g, 'x');
      sheet.getRange(r, 1).setValue(newId);
      filled++;
    }
  }

  // 2) Delete every row after trueLastRow, all the way to the sheet's actual
  // row count — this is the part that was previously being skipped.
  var trimmed = 0;
  var currentMaxRows = sheet.getMaxRows();
  if (currentMaxRows > trueLastRow) {
    trimmed = currentMaxRows - trueLastRow;
    sheet.deleteRows(trueLastRow + 1, trimmed);
  }

  Logger.log('Backfilled ' + filled + ' missing ID(s). Trimmed ' + trimmed + ' empty trailing row(s). True last data row: ' + trueLastRow);
}

// ── PROGRAMS + RESPONSE OPTIONS (Items All → Operations dropdowns/filter) ──
function handleGetPrograms() {
  var itemsSheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!itemsSheet) return { programs: [], responses: [] };
  var data = itemsSheet.getDataRange().getValues();
  var headers = data[0];
  var nameCol   = headers.indexOf('Name');
  var typeCol   = _itemsTypeIdx(headers);
  var type2Col  = headers.indexOf('Type 2');
  var amountCol = headers.indexOf('Amount');
  if ([nameCol, typeCol, type2Col, amountCol].indexOf(-1) !== -1) return { programs: [], responses: [] };

  var programs = [];
  var responses = [];
  for (var i = 1; i < data.length; i++) {
    if (data[i][typeCol] === 'enrichla product' && data[i][type2Col] === 'Program' && data[i][nameCol]) {
      programs.push({ name: data[i][nameCol], amount: data[i][amountCol] });
    }
    if (data[i][typeCol] === 'Question' && data[i][nameCol]) {
      responses.push(data[i][nameCol]);
    }
  }
  return { programs: programs, responses: responses };
}

// Adds a new Program to Items All: it becomes a Program dropdown option (Type 'enrichla product',
// Type 2 'Program') AND shows in Data > Prices (Type 3 'Our Prices'). Level 1-2 only (client gates it too).
function handleAddProgram(p) {
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!sheet) return { ok: false, error: '"Items All" tab not found.' };
  var headers = sheet.getDataRange().getValues()[0];
  if (headers.indexOf('Name') === -1 || headers.indexOf('Amount') === -1 || _itemsTypeIdx(headers) === -1 || headers.indexOf('Type 2') === -1) {
    return { ok: false, error: 'Expected Name/Amount/Type 1/Type 2 columns not found in Items All.' };
  }
  var name = String(p.name || '').trim();
  if (!name) return { ok: false, error: 'Program name is required.' };
  var amount = (p.amount === undefined || p.amount === null || p.amount === '') ? '' : parseFloat(p.amount);
  if (amount !== '' && isNaN(amount)) return { ok: false, error: 'Price must be a number.' };
  var all = sheet.getDataRange().getValues();
  var ni = headers.indexOf('Name'), ti = _itemsTypeIdx(headers), t2i = headers.indexOf('Type 2');
  for (var r = 1; r < all.length; r++) {
    if (String(all[r][ni] || '').trim().toLowerCase() === name.toLowerCase() &&
        String(all[r][ti] || '') === 'enrichla product' && String(all[r][t2i] || '') === 'Program') {
      return { ok: false, error: 'A program named "' + name + '" already exists.' };
    }
  }
  var newId = _newItemsAllId();
  var now = new Date();
  var multiplier = 1.75;
  var fullDayAmount = (amount !== '') ? (amount * multiplier) : '';
  var row = headers.map(function(h) {
    if (h === 'ID')                        return newId;
    if (h === 'Name')                      return name;
    if (h === 'Amount')                    return amount;
    if (h === 'Type 1' || h === 'Type')   return 'enrichla product';
    if (h === 'Type 2')                    return 'Program';
    if (h === 'Type 3')                    return 'Our Prices';
    if (h === 'Description')               return String(p.description || '').trim();
    if (h === 'Full day multiplier')       return multiplier;
    if (h === 'Full day Amount')           return fullDayAmount;
    if (h === 'Date added or last edited') return now;
    return '';
  });
  sheet.appendRow(row);
  logActivity(p.actor || '', 'added program', name, 'price', name + (amount !== '' ? (' — ' + amount) : ''));
  return { ok: true, id: newId, name: name, amount: amount };
}

// ── SITES FINANCIAL RECALCULATION ──────────────────────────────────────────────
// Mirrors the same logic already running in Rover Operations (JohannaEditSync.gs /
// pushFieldAndRecalcFinancials). This is necessary because handleSaveEdit writes via
// SpreadsheetApp directly — a script-driven edit — and installable onEdit triggers
// (like the Sites-bound handleSitesEdit) never fire for script-driven edits, only for
// edits made directly by a person through the Sheets UI. Without this, saving Program/
// Adjustment/Units/Amount Paid from the app would never recompute Program Cost, Total
// Cost, or Amount Owed.
function lookupProgramCostFromItemsAll(programName) {
  var itemsSheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!itemsSheet) return null;
  var data = itemsSheet.getDataRange().getValues();
  var headers = data[0];
  var nameCol = headers.indexOf('Name');
  var amountCol = headers.indexOf('Amount');
  if (nameCol === -1 || amountCol === -1) return null;
  for (var i = 1; i < data.length; i++) {
    if (data[i][nameCol] === programName) return data[i][amountCol];
  }
  return null;
}

function recalcSiteFinancials(sheet, headers, r) {
  var programCol = headers.indexOf('Program');
  var costCol    = headers.indexOf('Program Cost');
  var adjCol     = headers.indexOf('Adjustment');
  var unitsCol   = headers.indexOf('Ranger Program Units');
  var paidCol    = headers.indexOf('Amount Paid');
  var totalCol   = headers.indexOf('Total Cost');
  var owedCol    = headers.indexOf('Amount Owed');
  if ([programCol, costCol, adjCol, unitsCol, paidCol, totalCol, owedCol].indexOf(-1) !== -1) return null;

  var programName = sheet.getRange(r + 1, programCol + 1).getValue();
  var cost = programName ? lookupProgramCostFromItemsAll(programName) : '';
  sheet.getRange(r + 1, costCol + 1).setValue(cost !== null ? cost : '');

  var costNum  = parseFloat(cost)  || 0;
  var adjNum   = parseFloat(sheet.getRange(r + 1, adjCol   + 1).getValue()) || 0;
  var unitsNum = parseFloat(sheet.getRange(r + 1, unitsCol + 1).getValue()) || 0;
  var paidNum  = parseFloat(sheet.getRange(r + 1, paidCol  + 1).getValue()) || 0;

  var total = (unitsNum * costNum) + adjNum;
  var owed  = total - paidNum;

  sheet.getRange(r + 1, totalCol + 1).setValue(total);
  sheet.getRange(r + 1, owedCol  + 1).setValue(owed);

  return { programCost: cost, totalCost: total, amountOwed: owed };
}

function readSheet(id, tab, blocked, imgCols, imgMap, flagCols) {
  var data    = SpreadsheetApp.openById(id).getSheetByName(tab).getDataRange().getValues();
  var headers = data[0];
  return data.slice(1).map(function(row) {
    var obj = {};
    headers.forEach(function(k, i) {
      // Some blocked columns (e.g. Password) can still expose a boolean
      // "has a value" flag under a different key, without ever sending the
      // real value to the client.
      if (flagCols && flagCols[k]) {
        var raw = row[i];
        obj[flagCols[k]] = !(raw === '' || raw === null || raw === undefined);
        return;
      }
      if (blocked.indexOf(k) !== -1) return;
      var val = row[i];
      if (imgCols && imgCols.indexOf(k) >= 0 && val && typeof val === 'string') {
        val = resolveImage(val, imgMap || {});
      }
      obj[k] = val;
    });
    return obj;
  });
}

// ── Placeholder emails (v12.159) ─────────────────────────────────────────────
// People whose email is unknown are saved as name@ladybug.invalid. Every outgoing
// email goes through _sendMail / _sendMailApp / _draftMail, which drop them.
var _ALIAS_SKIPPED = [];
function _isAliasEmail(s) { return /@ladybug\.(invalid|com)\s*>?\s*$/i.test(String(s || '')); }
function _realAddrs(v) {
  return String(v || '').split(/[,;]+/).map(function(x) { return x.trim(); }).filter(function(x) {
    if (!x) return false;
    if (!_isAliasEmail(x)) return true;
    if (_ALIAS_SKIPPED.indexOf(x) === -1) _ALIAS_SKIPPED.push(x);
    return false;
  }).join(',');
}
// null when nobody real is left in To
function _cleanMail(to, opts) {
  var o = {}, k;
  for (k in (opts || {})) o[k] = opts[k];
  ['cc', 'bcc'].forEach(function(f) { if (o[f]) { var v = _realAddrs(o[f]); if (v) o[f] = v; else delete o[f]; } });
  if (o.replyTo && _isAliasEmail(o.replyTo)) delete o.replyTo;
  var t = _realAddrs(to);
  return t ? { to: t, opts: o } : null;
}
function _sendMail(to, subject, body, opts) {
  var m = _cleanMail(to, opts);
  if (!m) return false;
  GmailApp.sendEmail(m.to, subject, body, m.opts);
  return true;
}
function _sendMailApp(a, subject, body, opts) {
  if (a && typeof a === 'object') {
    var o = _cleanMail(a.to, a);
    if (!o) return false;
    o.opts.to = o.to;
    MailApp.sendEmail(o.opts);
    return true;
  }
  var m = _cleanMail(a, opts);
  if (!m) return false;
  MailApp.sendEmail(m.to, subject, body, m.opts);
  return true;
}
function _draftMail(to, subject, body, opts) {
  var m = _cleanMail(to, opts);
  if (!m) throw new Error('Only placeholder emails chosen - add a real email first.');
  return GmailApp.createDraft(m.to, subject, body, m.opts);
}

function respond(obj) {
  if (_ALIAS_SKIPPED.length && obj && typeof obj === 'object' && !Array.isArray(obj)) obj.aliasSkipped = _ALIAS_SKIPPED.slice(0, 40);
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}


// ── FORMS (Operations > Forms) ─────────────────────────────────────────────────
// The "Forms" tab in the Rover Forms sheet doubles as both the form-template
// registry AND the answer store: each row is one form instance. Its "Actual
// Form" column holds the Drive file ID (or URL) of a Google Doc template that
// contains {{Token}} merge fields — see FORMS_TEXT_COL_TOKENS / FORMS_YESNO_COLS.

function _formsSheet() {
  return SpreadsheetApp.openById(FORMS_ID).getSheetByName(FORMS_TAB);
}

function _extractDriveId(idOrUrl) {
  var s = String(idOrUrl || '').trim();
  var m = s.match(/[-\w]{25,}/);
  return m ? m[0] : s;
}

// Reads the "Actual Forms" tab (Form Name | Actual Form) — the registry of
// available form templates, used both for the sheet's own dropdown on
// column P and for the app's "+ New Form" template picker.
function handleGetFormTemplates() {
  var sheet = SpreadsheetApp.openById(FORMS_ID).getSheetByName('Actual Forms');
  if (!sheet) return { templates: [] };
  var data = sheet.getDataRange().getValues();
  var headers = data[0];
  var nameCol = headers.indexOf('Form Name');
  var linkCol = headers.indexOf('Actual Form');
  function hc(h) { return headers.indexOf(h); }
  var templates = data.slice(1)
    .filter(function(row) { return nameCol > -1 && String(row[nameCol] || '').trim(); })
    .map(function(row) {
      var name = row[nameCol];
      return {
        name: name,
        id: hc('ID') > -1 ? String(row[hc('ID')] || '') : '',
        description: hc('Description') > -1 ? String(row[hc('Description')] || '') : '',
        category: hc('Category') > -1 ? String(row[hc('Category')] || '') : '',
        destination: hc('Destination') > -1 ? String(row[hc('Destination')] || '') : '',
        link: linkCol > -1 ? row[linkCol] : '',
        // null/undefined = no filter, show every Forms-tab textCol (old behavior,
        // e.g. Project Approval Tracking Sheet); an array = show ONLY these columns.
        fields: FORMS_TEMPLATE_FIELDS[name] || null,
        // Fields prompted for once before a bulk batch creates its records.
        bulkSharedFields: FORMS_BULK_SHARED_FIELDS[name] || []
      };
    });
  return { templates: templates };
}

// Creates a brand-new row (new form instance) in the Forms tab for the given
// template, so every fill-out gets its own record instead of overwriting an
// existing one. Returns the new row's ID so the app can open it immediately.
function handleCreateFormInstance(p) {
  var templateName = String(p.templateName || '').trim();
  if (!templateName) return { ok: false, error: 'Missing templateName' };

  var templates = handleGetFormTemplates().templates;
  var match = templates.filter(function(t) { return t.name === templateName; })[0];
  if (!match) return { ok: false, error: 'Unknown template: ' + templateName };

  var sheet   = _formsSheet();
  var headers = sheet.getDataRange().getValues()[0];
  var newId = Utilities.base64Encode(
    Utilities.computeDigest(Utilities.DigestAlgorithm.MD5,
      String(Date.now()) + String(Math.random()))
  ).substring(0, 8).replace(/[+/=]/g, 'x');

  var row = headers.map(function(h) {
    if (h === 'ID')          return newId;
    if (h === 'Form Name')   return templateName;
    if (h === 'Actual Form') return match.link;
    return '';
  });
  sheet.appendRow(row);
  return { ok: true, id: newId };
}

// Returns every site's name plus its Principal and CPM, for the School
// dropdown in the Forms fill view and auto-filling Principal/CPM on selection.
function handleGetSitesForForms() {
  var sitesData = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites').getDataRange().getValues();
  var sh = sitesData[0];
  var nameCol  = sh.indexOf('Name');
  var princCol = sh.indexOf('Principal');
  var firstCol = sh.indexOf('Principal First Name Raw');
  var lastCol  = sh.indexOf('Principal Last Name Raw');
  var cpmCol   = sh.indexOf('CPM');

  // Email -> display name, to resolve a Principal email into a readable name
  // when the site doesn't already have Principal First/Last Name Raw filled in.
  var humansData = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans').getDataRange().getValues();
  var hh = humansData[0];
  var hEmailCol = hh.indexOf('Email');
  var hNameCol  = hh.indexOf('Name');
  var emailToName = {};
  if (hEmailCol > -1 && hNameCol > -1) {
    for (var hr = 1; hr < humansData.length; hr++) {
      var em = String(humansData[hr][hEmailCol] || '').trim().toLowerCase();
      if (em) emailToName[em] = humansData[hr][hNameCol];
    }
  }

  var sites = [];
  for (var r = 1; r < sitesData.length; r++) {
    var row = sitesData[r];
    var name = nameCol > -1 ? String(row[nameCol] || '').trim() : '';
    if (!name) continue;
    var first = firstCol > -1 ? String(row[firstCol] || '').trim() : '';
    var last  = lastCol  > -1 ? String(row[lastCol]  || '').trim() : '';
    var principalEmail = princCol > -1 ? String(row[princCol] || '').trim() : '';
    var principal = (first || last)
      ? (first + ' ' + last).trim()
      : (emailToName[principalEmail.toLowerCase()] || principalEmail);
    var cpm = cpmCol > -1 ? row[cpmCol] : '';
    sites.push({ name: name, principal: principal, cpm: cpm });
  }
  return { sites: sites };
}

function handleGetForms() {
  var data    = _formsSheet().getDataRange().getValues();
  var headers = data[0];
  var rows = data.slice(1)
    .filter(function(row) { return row.some(function(v) { return v !== '' && v !== null; }); })
    .map(function(row) {
      var obj = {};
      headers.forEach(function(h, i) { obj[h] = row[i]; });
      return obj;
    });
  return {
    forms: rows,
    yesNoCols: FORMS_YESNO_COLS,
    // Fillable free-text columns = every header except ID / Form Name / Actual Form /
    // yes-no cols / the system-managed PDF-tracking columns.
    textCols: headers.filter(function(h) {
      return ['ID', 'Form Name', 'Actual Form', FORMS_PDF_URL_COL, FORMS_PDF_DATE_COL].indexOf(h) === -1
        && FORMS_YESNO_COLS.indexOf(h) === -1;
    })
  };
}

// Shared title builder: "Ranger Name FormName StartYear–EndYear" for ranger
// records (Independent Contractor Agreement and similar), falling back to
// the old "FormName - School" shape for templates with no ranger involved
// (e.g. Project Approval Tracking Sheet), so every template still gets a
// sensible name.
// Looks up the REGISTERED template name from the Actual Forms tab, matched
// by this row's "Actual Form" link (Drive ID comparison, so URL formatting
// differences like a trailing ?usp=sharing don't break the match). This is
// the stable source of "which template is this" — unlike the row's own
// "Form Name" cell, which now gets overwritten with a composed display
// title and can no longer be used to identify the template itself.
function _trueTemplateNameForRow(rowObj) {
  var rowId = _extractDriveId(rowObj['Actual Form']);
  if (rowId) {
    var templates = handleGetFormTemplates().templates;
    for (var i = 0; i < templates.length; i++) {
      if (_extractDriveId(templates[i].link) === rowId) return templates[i].name;
    }
  }
  return String(rowObj['Form Name'] || '');
}

function _composeFormsRecordTitle(rowObj) {
  var rangerName = String(rowObj['RANGER NAME'] || '').trim();
  var formName   = _trueTemplateNameForRow(rowObj);
  var startYear  = _extractYear(rowObj['START DATE']);
  var endYear    = _extractYear(rowObj['END DATE']);
  var years = startYear ? (startYear + (endYear && endYear !== startYear ? '–' + endYear : '')) : '';
  if (rangerName) {
    return [rangerName, formName, years].filter(function(x) { return x; }).join(' ');
  }
  var school = String(rowObj['School'] || '').trim();
  return [formName, school].filter(function(x) { return x; }).join(' - ') || (formName || 'Form');
}

function handleSaveFormAnswers(p) {
  var id = String(p.id || '').trim();
  if (!id) return { ok: false, error: 'Missing form id' };
  var sheet   = _formsSheet();
  var data    = sheet.getDataRange().getValues();
  var headers = data[0];
  var idCol   = headers.indexOf('ID');
  var rowIdx  = -1;
  for (var r = 1; r < data.length; r++) {
    if (String(data[r][idCol]) === id) { rowIdx = r; break; }
  }
  if (rowIdx === -1) return { ok: false, error: 'Form not found: ' + id };

  var answers = p.answers || {};
  Object.keys(answers).forEach(function(key) {
    var colIdx = headers.indexOf(key);
    if (colIdx === -1) return; // ignore unknown columns
    // Never let an incoming "Form Name" answer overwrite it directly here —
    // it's recomputed just below from the stable template link instead, so
    // stray/stale values can't creep in.
    if (key === 'Form Name') return;
    sheet.getRange(rowIdx + 1, colIdx + 1).setValue(answers[key]);
  });

  // Overwrite "Form Name" itself with the composed display title (Ranger
  // Name + the registered template name + contract years) — same format as
  // the saved PDF's filename. Routing (which fields/template a record uses)
  // no longer depends on this column; it's resolved from the stable
  // "Actual Form" link via _trueTemplateNameForRow, so this is safe to
  // overwrite on every save without breaking anything downstream.
  var formNameCol = headers.indexOf('Form Name');
  if (formNameCol > -1) {
    var freshRow = sheet.getRange(rowIdx + 1, 1, 1, headers.length).getValues()[0];
    var freshObj = {};
    headers.forEach(function(h, i) { freshObj[h] = freshRow[i]; });
    var title = _composeFormsRecordTitle(freshObj);
    if (title) sheet.getRange(rowIdx + 1, formNameCol + 1).setValue(title);
  }

  return { ok: true };
}

// Pulls a 4-digit year out of a cell that may be a real Date object, an ISO
// "2026-08-26" string, or an "8/26/2026" string. Returns '' if nothing usable.
function _extractYear(v) {
  if (!v) return '';
  if (Object.prototype.toString.call(v) === '[object Date]' && !isNaN(v.getTime())) {
    return String(v.getFullYear());
  }
  var s = String(v).trim();
  var d = new Date(s);
  if (!isNaN(d.getTime())) return String(d.getFullYear());
  var m = s.match(/\b(20\d{2})\b/);
  return m ? m[1] : '';
}

// Fills a copy of the form's template doc with the row's current answers,
// exports it as a PDF into the "PDF DERIVED FROM" folder, and writes the
// result back into that same row (PDF Generated / PDF Generated Date columns)
// so re-generating after an edit simply replaces the row's live PDF rather
// than piling up a separate log entry per attempt.
function _generateFilledFormPdf(id) {
  var sheet   = _formsSheet();
  var data    = sheet.getDataRange().getValues();
  var headers = data[0];
  var idCol   = headers.indexOf('ID');
  var rowIdx  = -1;
  for (var r = 1; r < data.length; r++) {
    if (String(data[r][idCol]) === id) { rowIdx = r; break; }
  }
  if (rowIdx === -1) throw new Error('Form not found: ' + id);
  var row = data[rowIdx];

  var rowObj = {};
  headers.forEach(function(h, i) { rowObj[h] = row[i]; });

  var templateId = _extractDriveId(rowObj['Actual Form']);
  if (!templateId) throw new Error('This form has no template linked in "Actual Form"');

  var folder   = DriveApp.getFolderById(FORMS_PDF_FOLDER);
  var titleName = _composeFormsRecordTitle(rowObj);
  // The temp copy needs a name too while it's being edited, but it gets
  // trashed right after export — only the final PDF's name is user-facing.
  var tempName = titleName + ' - working - ' + new Date().toISOString();
  var copyFile = DriveApp.getFileById(templateId).makeCopy(tempName, folder);
  var doc      = DocumentApp.openById(copyFile.getId());
  var body     = doc.getBody();

  // Columns that are always calendar dates — format even when Sheets stored
  // the cell as plain text (e.g. "2026-08-26") rather than a real Date value.
  var DATE_COLS = ['Date', 'START DATE', 'END DATE', 'Date of Event'];
  function fmtVal(v, col) {
    // Sheets auto-converts date-picker strings (e.g. "2026-11-12") into real
    // Date objects on read, so a plain String(v) here would print the full
    // JS toString() — "Thu Nov 12 2026 00:00:00 GMT-0800 (Pacific Standard
    // Time)". Format actual Date values as a plain calendar date instead.
    if (Object.prototype.toString.call(v) === '[object Date]' && !isNaN(v.getTime())) {
      return Utilities.formatDate(v, Session.getScriptTimeZone() || 'America/Los_Angeles', 'MMMM d, yyyy');
    }
    // Also catch date-shaped plain text in known date columns (Sheets doesn't
    // always convert on write, depending on the cell's prior format).
    if (col && DATE_COLS.indexOf(col) > -1 && v) {
      var s = String(v).trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(s) || /^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(s)) {
        var d = new Date(s);
        if (!isNaN(d.getTime())) {
          return Utilities.formatDate(d, Session.getScriptTimeZone() || 'America/Los_Angeles', 'MMMM d, yyyy');
        }
      }
    }
    return String(v);
  }
  function escVal(v, col) { return fmtVal(v, col).replace(/\$/g, '$$$$'); } // avoid $1-style backreferences in replacement

  // Builds a forgiving {{Token}} search pattern: case-insensitive, tolerates
  // stray/extra whitespace inside the braces, and tolerates a single missing
  // brace on either side (e.g. "{{UNIT COST }" with only one closing brace).
  // Templates are hand-edited directly in Google Docs now, so small typos
  // like this are common and shouldn't cause a token to silently stay blank.
  function _tokenPattern(core) {
    var words = core.trim().split(/\s+/).map(function(w) {
      return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    });
    return '(?i)\\{\\{?\\s*' + words.join('\\s+') + '\\s*\\}\\}?';
  }

  // Plain text merge fields
  Object.keys(FORMS_TEXT_COL_TOKENS).forEach(function(col) {
    var core = FORMS_TEXT_COL_TOKENS[col];
    body.replaceText(_tokenPattern(core), escVal(rowObj[col] || '', col));
  });

  // Legacy/computed aliases — tokens from an earlier template draft that
  // don't correspond to a real Forms-tab column, but Tomas's hand-edited
  // templates still reference them. Derived from the real data instead of
  // leaving them permanently blank.
  var halfDayNum = Number(rowObj['UNIT COST']);
  var aliasTokens = [
    { core: 'TermStart',            value: rowObj['START DATE'] || '',                                     dateCol: 'START DATE' },
    { core: 'TermEnd',              value: rowObj['END DATE'] || '',                                       dateCol: 'END DATE' },
    { core: 'ContractYear',         value: _extractYear(rowObj['Date']) || _extractYear(rowObj['START DATE']) || '', dateCol: null },
    { core: 'HalfDayRateProbation', value: isNaN(halfDayNum) ? '' : (halfDayNum + 10),                      dateCol: null },
    // Bare "{{RANGER}}" — used in older templates before this column was
    // renamed to "RANGER NAME"; harmless no-op if a template doesn't have it.
    { core: 'RANGER',               value: rowObj['RANGER NAME'] || '',                                    dateCol: null }
  ];
  aliasTokens.forEach(function(t) {
    body.replaceText(_tokenPattern(t.core), escVal(t.value, t.dateCol));
  });

  // Yes/No checkbox tokens, in FORMS_YESNO_COLS order
  FORMS_YESNO_COLS.forEach(function(col, i) {
    var n    = i + 1;
    var ans  = String(rowObj[col] || '').trim().toLowerCase();
    var yesG = (ans === 'yes') ? '\u2612' : '\u2610';
    var noG  = (ans === 'no')  ? '\u2612' : '\u2610';
    body.replaceText('\\{\\{Q' + n + '_YESBOX\\}\\}', yesG);
    body.replaceText('\\{\\{Q' + n + '_NOBOX\\}\\}',  noG);
  });

  // The master template highlights unfilled tokens in yellow so they're easy
  // to spot when editing — strip that (and any stray color) from the filled copy.
  var text = body.editAsText();
  if (text.getText().length) {
    text.setBackgroundColor(0, text.getText().length - 1, null);
  }

  doc.saveAndClose();

  var pdfBlob = DriveApp.getFileById(copyFile.getId()).getAs(MimeType.PDF);
  var pdfFile = folder.createFile(pdfBlob).setName(titleName + '.pdf');
  DriveApp.getFileById(copyFile.getId()).setTrashed(true); // keep only the PDF, not the temp Doc

  // Replace this row's live PDF: trash whatever was previously generated for
  // this form instance so the folder doesn't accumulate old versions.
  var oldPdfUrl = rowObj[FORMS_PDF_URL_COL];
  if (oldPdfUrl) {
    var oldId = _extractDriveId(oldPdfUrl);
    if (oldId) {
      try { DriveApp.getFileById(oldId).setTrashed(true); } catch (e) { /* already gone, ignore */ }
    }
  }

  var urlCol  = headers.indexOf(FORMS_PDF_URL_COL);
  var dateCol = headers.indexOf(FORMS_PDF_DATE_COL);
  if (urlCol  === -1) throw new Error('Forms sheet is missing a "' + FORMS_PDF_URL_COL + '" column');
  if (dateCol === -1) throw new Error('Forms sheet is missing a "' + FORMS_PDF_DATE_COL + '" column');
  sheet.getRange(rowIdx + 1, urlCol + 1).setValue(pdfFile.getUrl());
  sheet.getRange(rowIdx + 1, dateCol + 1).setValue(new Date());

  return {
    pdfUrl:  pdfFile.getUrl(),
    pdfId:   pdfFile.getId(),
    pdfBlob: pdfBlob,
    formName: rowObj['Form Name'] || '',
    school:   rowObj['School'] || ''
  };
}

function handleGenerateFormPdf(p) {
  var id = String(p.id || '').trim();
  if (!id) return { ok: false, error: 'Missing form id' };
  try {
    var out = _generateFilledFormPdf(id);
    return { ok: true, pdfUrl: out.pdfUrl };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

// Looks up a school's Principal email directly from the Sites sheet's
// "Principal" column (which stores the raw email address, not a display
// name — see handleGetSitesForForms above for the same convention).
function _resolvePrincipalEmailForSchool(schoolName) {
  schoolName = String(schoolName || '').trim();
  if (!schoolName) return '';
  var sitesData = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites').getDataRange().getValues();
  var sh = sitesData[0];
  var nameCol  = sh.indexOf('Name');
  var princCol = sh.indexOf('Principal');
  if (nameCol === -1 || princCol === -1) return '';
  for (var r = 1; r < sitesData.length; r++) {
    if (String(sitesData[r][nameCol] || '').trim().toLowerCase() === schoolName.toLowerCase()) {
      return String(sitesData[r][princCol] || '').trim();
    }
  }
  return '';
}

// Sends a form's PDF based on the row's own "Send Record to" choice, instead
// of asking the person to type an email address every time. actorEmail is
// the signed-in app user (SESSION.email on the frontend) — GAS has no
// concept of "who's logged in" on its own, so the frontend passes it along.
// First word of a "First Last" style name — used for the "Dear ___," greeting.
function _firstNameOf(fullName) {
  var s = String(fullName || '').trim();
  return s ? s.split(/\s+/)[0] : '';
}

// Looks up a school's Principal FIRST name from the Sites sheet, for the
// "Dear ___," greeting when a form is sent to the Principal. Separate from
// _resolvePrincipalEmailForSchool since that reads a different column.
function _resolvePrincipalNameForSchool(schoolName) {
  schoolName = String(schoolName || '').trim();
  if (!schoolName) return '';
  var sitesData = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites').getDataRange().getValues();
  var sh = sitesData[0];
  var nameCol = sh.indexOf('Name');
  var fnCol   = sh.indexOf('Principal First Name Raw');
  if (nameCol === -1 || fnCol === -1) return '';
  for (var r = 1; r < sitesData.length; r++) {
    if (String(sitesData[r][nameCol] || '').trim().toLowerCase() === schoolName.toLowerCase()) {
      return String(sitesData[r][fnCol] || '').trim();
    }
  }
  return '';
}

function handleSendFormPdfByRule(p) {
  var id = String(p.id || '').trim();
  if (!id) return { ok: false, error: 'Missing form id' };
  try {
    var sheet   = _formsSheet();
    var data    = sheet.getDataRange().getValues();
    var headers = data[0];
    var idCol   = headers.indexOf('ID');
    var rowIdx  = -1;
    for (var r = 1; r < data.length; r++) {
      if (String(data[r][idCol]) === id) { rowIdx = r; break; }
    }
    if (rowIdx === -1) return { ok: false, error: 'Form not found: ' + id };
    var rowObj = {};
    headers.forEach(function(h, i) { rowObj[h] = data[rowIdx][i]; });

    var rule = String(rowObj['Send Record to'] || '').trim();
    if (!rule) return { ok: false, error: 'Choose a "Send Record to" option first.' };

    var rangerEmail = String(rowObj['RANGER EMAIL'] || '').trim();
    var actorEmail  = String(p.actorEmail || '').trim();
    var actorName   = String(p.actorName || '').trim() || actorEmail;
    var to = '', cc = '', dearFirstName = '';

    if (rule === 'Send To Ranger') {
      to = rangerEmail;
      dearFirstName = _firstNameOf(rowObj['RANGER NAME']);
    } else if (rule === 'Send to Principal') {
      to = _resolvePrincipalEmailForSchool(rowObj['School']);
      dearFirstName = _resolvePrincipalNameForSchool(rowObj['School']);
    } else if (rule === 'Send to User Signed In') {
      to = actorEmail;
      dearFirstName = _firstNameOf(actorName);
    } else if (rule === 'Send to Ranger and CC User Signed In') {
      to = rangerEmail;
      cc = actorEmail;
      dearFirstName = _firstNameOf(rowObj['RANGER NAME']);
    } else {
      return { ok: false, error: 'Unrecognized "Send Record to" value: ' + rule };
    }

    if (!to) return { ok: false, error: 'Could not find an email address for "' + rule + '".' };

    var out     = _generateFilledFormPdf(id);
    var subject = String(out.formName || 'Ranger Rover Form') + (out.school ? ' — ' + out.school : '');

    // "Dear {receiver's first name}, {Email Note}. Sincerely, {signed-in user}."
    // Falls back to a generic line if the sender left Email Note blank, so
    // the email never goes out with an empty body.
    var noteBody = String(rowObj['Email note'] || '').trim() || 'Please see the attached form.';
    var greeting = dearFirstName ? ('Dear ' + dearFirstName + ',') : 'Hello,';
    var body = greeting + '\n\n' + noteBody + '\n\nSincerely,\n' + actorName;

    var options = { attachments: [out.pdfBlob] };
    if (cc) options.cc = cc;
    if (!_sendMail(to, subject, body, options)) return { ok: false, error: 'Only a placeholder email - add a real one first.' };

    return { ok: true, pdfUrl: out.pdfUrl, to: to, cc: cc || '' };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

function handleEmailFormPdf(p) {
  var id = String(p.id || '').trim();
  var to = String(p.to || '').trim();
  if (!id) return { ok: false, error: 'Missing form id' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return { ok: false, error: 'Invalid email address' };
  try {
    var out     = _generateFilledFormPdf(id);
    var subject = String(p.subject || (out.formName + (out.school ? ' — ' + out.school : '')) || 'Ranger Rover Form');
    var body    = String(p.message || 'Please see the attached form.');
    if (!_sendMail(to, subject, body, { attachments: [out.pdfBlob] })) return { ok: false, error: 'Only a placeholder email - add a real one first.' };
    return { ok: true, pdfUrl: out.pdfUrl };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

// ── UTILITY / DEBUG FUNCTIONS ─────────────────────────────────────────────────

function testImageResolution() {
  try {
    var folder = DriveApp.getFolderById(SITES_IMG_FOLDER);
    Logger.log('Folder name: ' + folder.getName());
    var files = folder.getFiles();
    var count = 0, names = [];
    while (files.hasNext() && count < 3) { names.push(files.next().getName()); count++; }
    Logger.log('First few files: ' + JSON.stringify(names));
  } catch(e) { Logger.log('ERROR: ' + e.message); }
}

function clearImageCache() {
  var cache = CacheService.getScriptCache();
  cache.remove('fdr_' + SITES_IMG_FOLDER);
  cache.remove('fdr_' + HUMANS_IMG_FOLDER);
  cache.remove('fdr_' + CHORES_IMG_FOLDER);
  Logger.log('Image caches cleared');
}

function shareAllImagesPublicly() {
  var folders = [SITES_IMG_FOLDER, HUMANS_IMG_FOLDER, CHORES_IMG_FOLDER];
  folders.forEach(function(folderId) {
    var files = DriveApp.getFolderById(folderId).getFiles();
    while (files.hasNext()) {
      var file = files.next();
      try {
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      } catch(e) { Logger.log('Could not share: ' + file.getName()); }
    }
  });
  Logger.log('Done — all image files are now publicly accessible');
}


// ── CLOUDINARY VIDEO CLEANUP ──────────────────────────────────────────────────
//
// SETUP (one-time):
//   Project Settings → Script Properties → Add:
//     cloudinary_api_key    = (your key)
//     cloudinary_api_secret = (your secret)
//   Then run createCleanupTrigger() once.

const CLOUDINARY_CLOUD = 'dtecnh1il';

function cleanupOldVideos() {
  var props     = PropertiesService.getScriptProperties();
  var apiKey    = props.getProperty('cloudinary_api_key');
  var apiSecret = props.getProperty('cloudinary_api_secret');
  if (!apiKey || !apiSecret) {
    Logger.log('⚠ Cloudinary credentials not set in Script Properties. Skipping.');
    return;
  }
  var deleteDays = parseInt(props.getProperty('video_delete_days') || '90');
  var cutoff     = new Date(Date.now() - deleteDays * 24 * 60 * 60 * 1000);

  var sheet  = SpreadsheetApp.openById(CHORES_ID).getSheetByName('Chores');
  var data   = sheet.getDataRange().getValues();
  var h      = data[0];
  var vidCol = h.indexOf('Helpful Video 1');
  var tsCol  = h.indexOf('Timestamp');
  if (vidCol === -1) { Logger.log('Helpful Video 1 column not found.'); return; }

  var deleted = 0;
  for (var r = 1; r < data.length; r++) {
    var url = String(data[r][vidCol] || '').trim();
    if (!url.includes('cloudinary.com')) continue;
    var rowDate = new Date(data[r][tsCol]);
    if (!rowDate || rowDate > cutoff) continue;

    var m = url.match(/\/upload\/(?:v\d+\/)?(.+?)(?:\.[^./]+)?$/);
    if (!m) continue;
    var publicId = m[1];
    var ts  = Math.round(Date.now() / 1000);
    var str = 'public_id=' + publicId + '&timestamp=' + ts + apiSecret;
    var sig = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, str)
      .map(function(b){ return ('0'+(b&0xff).toString(16)).slice(-2); }).join('');

    try {
      var resp   = UrlFetchApp.fetch(
        'https://api.cloudinary.com/v1_1/' + CLOUDINARY_CLOUD + '/video/destroy',
        { method:'post', muteHttpExceptions:true,
          payload: 'public_id='  + encodeURIComponent(publicId) +
                   '&timestamp=' + ts +
                   '&api_key='   + apiKey +
                   '&signature=' + sig }
      );
      var result = JSON.parse(resp.getContentText());
      if (result.result === 'ok') {
        sheet.getRange(r + 1, vidCol + 1).setValue('');
        deleted++;
        Logger.log('Deleted: ' + publicId);
      } else {
        Logger.log('Not deleted (' + publicId + '): ' + JSON.stringify(result));
      }
    } catch(e) {
      Logger.log('Error deleting ' + publicId + ': ' + e.message);
    }
  }
  Logger.log('Cleanup complete. Deleted ' + deleted + ' video(s).');
}

// Run this ONCE to schedule nightly cleanup at ~2am:
function createCleanupTrigger() {
  ScriptApp.getProjectTriggers().forEach(function(t){
    if (t.getHandlerFunction() === 'cleanupOldVideos') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('cleanupOldVideos')
    .timeBased().everyDays(1).atHour(2).create();
  Logger.log('Nightly cleanup trigger created (runs at ~2am).');
}


// ── ACTIVITY FEED ─────────────────────────────────────────────────────────────
//
// Sheet: 'Activity' tab in the Ranger Rover Sites spreadsheet (SITES_ID)
// Columns: Timestamp | Actor | Action | Subject | SubjectType | Detail

function logActivity(actor, action, subject, subjectType, detail) {
  try {
    var ss    = SpreadsheetApp.openById(SITES_ID);
    var sheet = ss.getSheetByName('Activity');
    if (!sheet) {
      sheet = ss.insertSheet('Activity');
      sheet.appendRow(['Timestamp','Actor','Action','Subject','SubjectType','Detail']);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([
      new Date(),
      String(actor       || ''),
      String(action      || ''),
      String(subject     || ''),
      String(subjectType || ''),
      String(detail      || '')
    ]);
    // Keep tidy: max 300 data rows
    var total = sheet.getLastRow();
    if (total > 301) sheet.deleteRows(2, total - 301);
  } catch(e) {
    Logger.log('logActivity error: ' + e.message);
  }
}

function handleLogActivity(p) {
  try {
    logActivity(
      String(p.actor      || ''),
      String(p.logAction  || p.action || ''),
      String(p.subject    || ''),
      String(p.subjectType|| ''),
      String(p.detail     || '')
    );
    return { ok: true };
  } catch(e) {
    return { ok: false, error: e.message };
  }
}

function handleGetActivity() {
  try {
    var ss    = SpreadsheetApp.openById(SITES_ID);
    var sheet = ss.getSheetByName('Activity');
    if (!sheet || sheet.getLastRow() < 2) return { ok: true, items: [] };
    var data    = sheet.getDataRange().getValues();
    var headers = data[0];
    var tsIdx    = headers.indexOf('Timestamp');
    var actorIdx = headers.indexOf('Actor');
    var actIdx   = headers.indexOf('Action');
    var subjIdx  = headers.indexOf('Subject');
    var stIdx    = headers.indexOf('SubjectType');
    var detIdx   = headers.indexOf('Detail');
    if (tsIdx    === -1) tsIdx    = 0;
    if (actorIdx === -1) actorIdx = 1;
    if (actIdx   === -1) actIdx   = 2;
    if (subjIdx  === -1) subjIdx  = 3;
    if (stIdx    === -1) stIdx    = 4;
    if (detIdx   === -1) detIdx   = 5;
    var rows = data.slice(1).sort(function(a, b) {
      var ta = a[tsIdx] ? new Date(a[tsIdx]).getTime() : 0;
      var tb = b[tsIdx] ? new Date(b[tsIdx]).getTime() : 0;
      return tb - ta;
    });
    var items = rows.slice(0, 100).map(function(r) {
      var ts = r[tsIdx];
      return {
        ts:          ts ? new Date(ts).toISOString() : '',
        actor:       String(r[actorIdx] || ''),
        action:      String(r[actIdx]   || ''),
        subject:     String(r[subjIdx]  || ''),
        subjectType: String(r[stIdx]    || ''),
        detail:      String(r[detIdx]   || '')
      };
    }).filter(function(x){ return x.action; });
    return { ok: true, items: items };
  } catch(e) {
    return { ok: false, error: e.message };
  }
}

// ════════════════════════════════════════════════════════════════════════════
// ── SUB FEATURE (v11.6) ─────────────────────────────────────────────────────
// A Ranger who can't make it posts one or more shifts (school + date + times).
// Flow: Pending Approval -> (Level 1-2 approves) -> Open -> Rangers volunteer
// -> Level 1-2 picks one -> Filled.  Also: Declined / Cancelled / Expired.
// Tabs live in the Ranger Rover (SITES_ID) spreadsheet and are auto-created:
//   Subs            one row per shift (school + date)
//   Sub Volunteers  one row per volunteer offer
// Stored values are Site Keys and emails only (never display names).
// Daily trigger subDailyCheck(): evening-before reminder to the assigned sub,
// 48h escalation to Level 1-2 for unfilled/unapproved shifts, expiry.
// SMS text is plain ASCII (hyphens, no emoji) so it stays GSM-7.
// ════════════════════════════════════════════════════════════════════════════
var SUBS_TAB = 'Subs';
var SUB_VOL_TAB = 'Sub Volunteers';
var SUBS_HEADERS = ['ID','Request ID','Created','Requested By','Site','Date','Start','End','Notes','Status',
  'Approved By','Approved At','Assigned To','Assigned At','Decline Note','Reminder Sent','Escalated','Updated','Notified'];
var SUB_VOL_HEADERS = ['Sub ID','Volunteer','Offered At','Note','Status'];
var SUB_APP_URL = 'https://tomasogrady-hub.github.io/ranger-rover/';
var SUB_ELIGIBLE_CATS = ['ranger','master_ranger','garden_keeper'];

function _subTz() { return Session.getScriptTimeZone() || 'America/Los_Angeles'; }

// ── Sub spreadsheet (v11.22) ────────────────────────────────────────────────
// Everything for subs and reschedules lives in its own "Sub" spreadsheet so the
// history is easy to browse. setupSubBook() runs once automatically (tracked in
// Script Property sub_book_v3): creates every tab with headers, copies over any
// Subs / Sub Volunteers rows that were in the Ranger Rover file, and adds a
// Guide tab. It is safe to run again by hand from the editor.
var SUB_BOOK_ID = '141id0wmTozw_Gl8tJu3CUYTrVFQ8bHgDii8Sd2e0Vcs';
var RESCHED_TAB = 'Reschedules';
var RESCHED_OPT_TAB = 'Reschedule Options';
var SUB_HIST_TAB = 'History';
var RESCHED_HEADERS = ['ID','Created','Requested By','Site','Missed Dates','Note','Status','Recipients',
  'Chosen Option','Chosen Date','Chosen Start','Chosen End','Chosen By','Chosen At','School Suggestion','Updated','Chosen By Email',
  'Suggested Date','Suggested Start','Suggested End','Suggested By','Suggested By Email'];
// Rangers who signed up to be subs: one row per person, Days = JSON
// [{day:1,start:'08:00',end:'12:00'}, ...] (day 0=Sun..6=Sat)
// Calendar: items people add (Kind=event) and changes to scheduled school
// visits (Kind=override: Original Date -> Date/Start/End, or Deleted=TRUE to drop it)
var CAL_TAB = 'Calendar';
var CAL_HEADERS = ['ID','Owner','Kind','Site','Original Date','Date','Start','End','Title','Notes','Deleted','Created By','Created','Updated'];
var SUB_AVAIL_TAB = 'Sub Availability';
var SUB_AVAIL_HEADERS = ['Email','Active','Days','Notes','Updated'];
var RESCHED_OPT_HEADERS = ['Option ID','Reschedule ID','Date','Start','End','Status','Chosen By','Chosen At'];
var SUB_HIST_HEADERS = ['Timestamp','Type','Request ID','Item ID','Site','Action','Actor','Status After','Summary'];
var RESCHED_PAGE_URL = 'https://tomasogrady-hub.github.io/ranger-rover/reschedule.html';
var _SUB_SS = null;
function _subBook() {
  if (_SUB_SS) return _SUB_SS;
  _SUB_SS = SpreadsheetApp.openById(SUB_BOOK_ID);
  try {
    if (!PropertiesService.getScriptProperties().getProperty('sub_book_v3')) setupSubBook();
  } catch (e) { Logger.log('setupSubBook: ' + e.message); }
  return _SUB_SS;
}
function setupSubBook() {
  var ss = _SUB_SS || SpreadsheetApp.openById(SUB_BOOK_ID);
  _SUB_SS = ss;
  var tabs = [
    [SUBS_TAB, SUBS_HEADERS], [SUB_VOL_TAB, SUB_VOL_HEADERS],
    [RESCHED_TAB, RESCHED_HEADERS], [RESCHED_OPT_TAB, RESCHED_OPT_HEADERS], [SUB_HIST_TAB, SUB_HIST_HEADERS],
    [SUB_AVAIL_TAB, SUB_AVAIL_HEADERS], [CAL_TAB, CAL_HEADERS]
  ];
  tabs.forEach(function(t){ _subGetSheet(t[0], t[1]); });
  // One-time copy of existing rows from the old location (Ranger Rover file)
  try {
    var old = SpreadsheetApp.openById(SITES_ID);
    [[SUBS_TAB, SUBS_HEADERS], [SUB_VOL_TAB, SUB_VOL_HEADERS]].forEach(function(t){
      var src = old.getSheetByName(t[0]), dst = ss.getSheetByName(t[0]);
      if (!src || !dst || dst.getLastRow() > 1 || src.getLastRow() < 2) return;
      var data = src.getDataRange().getValues(), h = data[0].map(String);
      var dh = dst.getRange(1, 1, 1, dst.getLastColumn()).getValues()[0].map(String);
      var rows = data.slice(1).filter(function(r){ return r.join('') !== ''; }).map(function(r){
        return dh.map(function(k){ var i = h.indexOf(k); return i > -1 ? r[i] : ''; });
      });
      if (rows.length) dst.getRange(2, 1, rows.length, dh.length).setValues(rows);
    });
  } catch (e) { Logger.log('sub migration: ' + e.message); }
  // Guide tab
  var gd = ss.getSheetByName('Guide') || ss.insertSheet('Guide', 0);
  gd.clear();
  var guide = [
    ['Sub spreadsheet - written by Ranger Rover (please do not rename tabs or headers)', ''],
    ['', ''],
    ['Tab', 'What it holds'],
    ['Subs', 'One row per shift a Ranger cannot make (school + date). Status: Pending Approval > Open > Filled, or Declined / Cancelled / Expired.'],
    ['Sub Volunteers', 'One row per Ranger who offered to cover a shift (Sub ID links to Subs > ID).'],
    ['Reschedules', 'One row per reschedule request sent to a school. Status: Waiting for School > Confirmed (school picked a date) or School Suggested Other / Cancelled.'],
    ['Reschedule Options', 'The alternative dates the Ranger offered. Each has its own link in the message; the school taps one to confirm it.'],
    ['History', 'Every action, newest at the bottom: who did what, when, and the status afterwards. Use Data > Filter to search.'],
    ['Calendar', 'Items people add to the app Calendar (Kind = event) and changes to scheduled school visits (Kind = override: moved from Original Date to Date/Start/End, or Deleted = TRUE when a visit is removed).'],
    ['Sub Availability', 'Rangers who signed up to be a sub: which weekdays and times they are available (Days is a list of day + start + end). Edited from the app.'],
    ['', ''],
    ['IDs', 'Site = the school Key from the Ranger Rover Sites sheet. People are stored by email.'],
    ['Dates', 'Dates are yyyy-mm-dd and times are 24h (HH:mm), stored as text so Sheets never changes them.']
  ];
  gd.getRange(1, 1, guide.length, 2).setValues(guide);
  gd.getRange(1, 1).setFontWeight('bold').setFontSize(13);
  gd.getRange(3, 1, 1, 2).setFontWeight('bold');
  gd.setColumnWidth(1, 170); gd.setColumnWidth(2, 720);
  gd.getRange(1, 2, guide.length, 1).setWrap(true);
  // Remove the empty default tab
  var s1 = ss.getSheetByName('Sheet1');
  if (s1 && s1.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s1);
  // History: a filter so it can be sorted/searched
  try { var hs = ss.getSheetByName(SUB_HIST_TAB); if (!hs.getFilter()) hs.getRange(1, 1, Math.max(2, hs.getMaxRows()), SUB_HIST_HEADERS.length).createFilter(); } catch (e) {}
  PropertiesService.getScriptProperties().setProperty('sub_book_v3', String(new Date()));
  return 'ok';
}
// Append one History row (never throws)
function _subHist(type, reqId, itemId, site, action, actor, status, summary) {
  try {
    _subGetSheet(SUB_HIST_TAB, SUB_HIST_HEADERS).appendRow([new Date(), type || '', reqId || '', itemId || '',
      site || '', action || '', actor || '', status || '', String(summary || '').slice(0, 500)]);
  } catch (e) { Logger.log('subHist: ' + e.message); }
}

function _subGetSheet(name, headers) {
  var ss = _SUB_SS || _subBook();
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sh.setFrozenRows(1);
    // Date / Start / End as plain text so Sheets never converts them
    var textCols = { 'Subs': ['Date','Start','End'], 'Reschedule Options': ['Date','Start','End'], 'Calendar': ['Original Date','Date','Start','End'],
                     'Reschedules': ['Chosen Date','Chosen Start','Chosen End'],
                     'Interview Slots': ['Date','Start','End'],
                     'Interviewer Availability': ['Date','Start','End'],
                     'Interviews': ['Chosen Date','Chosen Start','Chosen End','Suggested Date','Suggested Start','Suggested End'] }[name];
    if (textCols) {
      textCols.forEach(function(c){
        sh.getRange(1, headers.indexOf(c) + 1, sh.getMaxRows(), 1).setNumberFormat('@');
      });
    }
    sh.setFrozenRows(1);
    return sh;
  }
  // Add any missing headers (safe schema growth)
  var cur = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0].map(String);
  var missing = headers.filter(function(h){ return cur.indexOf(h) === -1; });
  if (missing.length) sh.getRange(1, cur.length + 1, 1, missing.length).setValues([missing]).setFontWeight('bold');
  return sh;
}

// Normalises a cell to text. Dates/times that Sheets auto-converted come back
// as Date objects — format them back to yyyy-MM-dd / HH:mm.
function _subCell(v, kind) {
  if (v instanceof Date) {
    if (kind === 'date') return Utilities.formatDate(v, _subTz(), 'yyyy-MM-dd');
    if (kind === 'time') return Utilities.formatDate(v, _subTz(), 'HH:mm');
    return v.toISOString();
  }
  return String(v === null || v === undefined ? '' : v).trim();
}

function _subReadAll(sh) {
  var data = sh.getDataRange().getValues();
  var h = data[0].map(String);
  var rows = [];
  for (var r = 1; r < data.length; r++) {
    if (!data[r].join('')) continue;
    var o = { _row: r + 1 };
    h.forEach(function(k, i){
      o[k] = _subCell(data[r][i], k === 'Date' ? 'date' : (k === 'Start' || k === 'End') ? 'time' : '');
    });
    rows.push(o);
  }
  return { h: h, rows: rows, sheet: sh };
}

function _subSet(tbl, rowObj, updates) {
  Object.keys(updates).forEach(function(k){
    var ci = tbl.h.indexOf(k);
    if (ci === -1) return;
    tbl.sheet.getRange(rowObj._row, ci + 1).setValue(updates[k]);
    rowObj[k] = updates[k] instanceof Date ? updates[k].toISOString() : String(updates[k]);
  });
  var ui = tbl.h.indexOf('Updated');
  if (ui !== -1) tbl.sheet.getRange(rowObj._row, ui + 1).setValue(new Date());
}

// ── People ───────────────────────────────────────────────────────────────────
function _subRoleCat(roleName, roleCats) {
  var n = String(roleName || '').toLowerCase().replace(/[\s\-]+/g, '_').trim();
  if (!n) return '';
  if (SUB_ELIGIBLE_CATS.indexOf(n) !== -1) return n;
  return roleCats[n] || '';
}

// v12.93: the people list is rebuilt from the whole Humans sheet on every HR call (1-3 s each). Keep it for up to 2 minutes,
// and drop it as soon as the Humans data version changes. Stored in 90k pieces because one cache entry holds at most 100 KB.
function _subPeople() {
  var cache = null, key = '';
  try {
    cache = CacheService.getScriptCache();
    key = 'subppl_' + (PropertiesService.getScriptProperties().getProperty('rr_ver_humans') || '0');
    var n = parseInt(cache.get(key + '_n') || '0', 10);
    if (n > 0) {
      var keys = []; for (var i = 0; i < n; i++) keys.push(key + '_' + i);
      var got = cache.getAll(keys), s = '';
      for (var j = 0; j < n; j++) { if (got[key + '_' + j] == null) { s = null; break; } s += got[key + '_' + j]; }
      if (s) return JSON.parse(s);
    }
  } catch (e) {}
  var map = _subPeopleRaw();
  try {
    if (cache) {
      var js = JSON.stringify(map), parts = {}, cnt = 0;
      for (var p = 0; p < js.length; p += 90000) { parts[key + '_' + cnt] = js.substr(p, 90000); cnt++; }
      parts[key + '_n'] = String(cnt);
      cache.putAll(parts, 120);
    }
  } catch (e2) {}
  return map;
}
function _subPeopleRaw() {
  var roleCats = {};
  getRoles().forEach(function(r){
    var k = String(r.name || '').toLowerCase().replace(/[\s\-]+/g, '_').trim();
    roleCats[k] = String(r.category || '').toLowerCase().replace(/[\s\-]+/g, '_').trim();
  });
  var d = humansData();
  var idx = function(n){ return d.h.indexOf(n); };
  var ei = idx('Email'), fi = idx('First Name'), li = idx('Last Name'), ni = idx('Name'),
      mi = idx('Mobile'), ri = idx('Role'), rai = idx('Role Additional'),
      ai = idx('Access Level'), ci = idx('SMS Consent');
  var map = {};
  for (var r = 1; r < d.data.length; r++) {
    var row = d.data[r];
    var email = String(row[ei] || '').trim().toLowerCase();
    if (!email) continue;
    var first = fi > -1 ? String(row[fi] || '').trim() : '';
    var last  = li > -1 ? String(row[li] || '').trim() : '';
    var name  = (first + ' ' + last).trim() || (ni > -1 ? String(row[ni] || '').trim() : '') || email;
    var cats = [ri > -1 ? row[ri] : '', rai > -1 ? row[rai] : ''].map(function(x){ return _subRoleCat(x, roleCats); });
    map[email] = {
      email: email, name: name, first: first || name.split(' ')[0],
      mobile: mi > -1 ? String(row[mi] || '').trim() : '',
      sms: ci > -1 && String(row[ci] || '').trim().toUpperCase() === 'TRUE',
      level: ai > -1 ? (parseInt(row[ai], 10) || 3) : 3,
      eligible: cats.some(function(c){ return SUB_ELIGIBLE_CATS.indexOf(c) !== -1; })
    };
  }
  return map;
}

function _subApprovers(people) {
  return Object.keys(people).map(function(k){ return people[k]; })
    .filter(function(p){ return p.level === 1 || p.level === 2; });
}

// ── Sites (only the columns the messages need) ───────────────────────────────
function _subSites() {
  var sh = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites');
  var data = sh.getDataRange().getValues();
  var h = data[0].map(function(x){ return String(x).trim(); });
  var g = function(row, n){ var i = h.indexOf(n); return i > -1 ? String(row[i] || '').trim() : ''; };
  var map = {};
  for (var r = 1; r < data.length; r++) {
    var key = g(data[r], 'Key') || String(data[r][0] || '').trim();
    var name = g(data[r], 'Name');
    if (!key && !name) continue;
    var o = {
      key: key, name: name, city: g(data[r], 'City'),
      address: g(data[r], 'Full Address') || [g(data[r],'Street Address'), g(data[r],'City')].filter(String).join(', '),
      phone: g(data[r], 'Telephone'), details: g(data[r], 'Site Details'),
      principal: g(data[r], 'Principal'), plantManager: g(data[r], 'Plant Manager'),
      schedule: g(data[r], 'Schedule'),
      programDetails: (function(){ for (var i = 0; i < h.length; i++) if (/^\s*program\s*details\s*$/i.test(h[i])) return String(data[r][i] || '').trim(); return ''; })(),
      rangers: [g(data[r],'Ranger 1'), g(data[r],'Ranger 2'), g(data[r],'Garden Keeper')]
        .map(function(e){ return e.toLowerCase(); }).filter(String)
    };
    if (key) { map[key] = o; map['key:' + key.toLowerCase()] = o; }
    if (name) map['name:' + name.toLowerCase()] = o;
  }
  return map;
}
function _subSite(sites, keyOrName) {
  var k = String(keyOrName || '').trim();
  return sites[k] || sites['key:' + k.toLowerCase()] || sites['name:' + k.toLowerCase()] ||
    { key: keyOrName, name: keyOrName, city: '', address: '', phone: '', details: '', rangers: [] };
}

// ── Formatting ──────────────────────────────────────────────────────────────
function _subFmtTime(t) {
  var m = /^(\d{1,2}):(\d{2})/.exec(String(t || ''));
  if (!m) return String(t || '');
  var hh = parseInt(m[1], 10), ap = hh >= 12 ? 'pm' : 'am';
  hh = hh % 12 || 12;
  return hh + (m[2] === '00' ? '' : ':' + m[2]) + ap;
}
function _subFmtDate(ds) {
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(ds || ''));
  if (!m) return String(ds || '');
  var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12);
  return Utilities.formatDate(d, _subTz(), 'EEE MMM d');
}
function _subFmtShift(s) {
  var t = (s.Start || s.End) ? ', ' + _subFmtTime(s.Start) + (s.End ? '-' + _subFmtTime(s.End) : '') : '';
  return _subFmtDate(s.Date) + t;
}
function _subToday() { return Utilities.formatDate(new Date(), _subTz(), 'yyyy-MM-dd'); }
function _subAddDays(n) { return Utilities.formatDate(new Date(Date.now() + n * 86400000), _subTz(), 'yyyy-MM-dd'); }

// ── Delivery ────────────────────────────────────────────────────────────────
function _subE164(m) {
  var d = String(m || '').replace(/[^\d+]/g, '');
  if (!d) return '';
  if (d.charAt(0) === '+') return d;
  if (d.length === 10) return '+1' + d;
  if (d.length === 11 && d.charAt(0) === '1') return '+' + d;
  return '';
}
// Plain ASCII only for SMS: strip em/en dashes, smart quotes, emoji.
function _subSmsSafe(s) {
  return String(s || '').replace(/[\u2013\u2014]/g, '-').replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"').replace(/[^\x20-\x7E\n]/g, '').slice(0, 600);
}
// Set by a "cancel quietly (it was a test)" request: no emails or texts at all
var _SUB_SILENT = false;
function _subNotify(person, subject, emailBody, smsBody, opts) {
  opts = opts || {};
  if (_SUB_SILENT) return;
  if (!person || !person.email) return;
  if (!opts.noEmail && emailBody) {
    try {
      var mo = { name: opts.fromName ? opts.fromName + ' (Enrich LA)' : 'Enrich LA Ranger Rover' };
      if (opts.replyTo) mo.replyTo = opts.replyTo;
      if (opts.attachments && opts.attachments.length) mo.attachments = opts.attachments;
      _sendMail(person.email, subject, emailBody, mo);
    } catch(e) { Logger.log('sub email fail ' + person.email + ': ' + e.message); }
  }
  if (opts.noSms || !smsBody || !person.sms) return;
  var to = _subE164(person.mobile);
  if (!to) return;
  _SUB_SMS_Q.push({ to: to, body: _subSmsSafe(smsBody) });
}
// SMS are queued during a handler and sent together in parallel (fetchAll)
// by _subFlushSms() — one broadcast to every Ranger is a single round of calls.
var _SUB_SMS_Q = [];
function _subFlushSms() {
  if (!_SUB_SMS_Q.length) return 0;
  var q = _SUB_SMS_Q; _SUB_SMS_Q = [];
  var props = PropertiesService.getScriptProperties();
  var sid = props.getProperty('twilio_sid') || '', keySid = props.getProperty('twilio_key_sid') || '',
      keySec = props.getProperty('twilio_key_secret') || '', from = props.getProperty('twilio_from') || '';
  if (from && from.charAt(0) !== '+') from = '+' + from;
  if (!sid || !keySid || !keySec || !from) { Logger.log('sub sms: missing Twilio credentials'); return 0; }
  var auth = Utilities.base64Encode(keySid + ':' + keySec);
  var url = 'https://api.twilio.com/2010-04-01/Accounts/' + sid + '/Messages.json';
  var sent = 0;
  for (var i = 0; i < q.length; i += 40) {
    var reqs = q.slice(i, i + 40).map(function(m){
      return { url: url, method: 'post', headers: { 'Authorization': 'Basic ' + auth },
               payload: { To: m.to, From: from, Body: m.body }, muteHttpExceptions: true };
    });
    try {
      UrlFetchApp.fetchAll(reqs).forEach(function(r){ if (r.getResponseCode() < 300) sent++; });
    } catch(e) { Logger.log('sub sms batch fail: ' + e.message); }
  }
  return sent;
}
function _subLink(id) { return SUB_APP_URL + '#sub=' + encodeURIComponent(id); }

function _subShiftBlock(site, s) {
  return site.name + (site.city ? ' (' + site.city + ')' : '') + '\n' + _subFmtShift(s) +
    (site.address ? '\n' + site.address : '');
}

// ── Actions ─────────────────────────────────────────────────────────────────
function _subActor(p, people) {
  var a = people[String(p.actor || '').trim().toLowerCase()];
  if (!a) throw new Error('Unknown user - please sign in again.');
  return a;
}

function handleGetSubs(p) {
  try {
    _subEnsureTrigger();
    var people = _subPeople();
    var me = _subActor(p, people);
    var subs = _subReadAll(_subGetSheet(SUBS_TAB, SUBS_HEADERS)).rows;
    var vols = _subReadAll(_subGetSheet(SUB_VOL_TAB, SUB_VOL_HEADERS)).rows;
    var cutoff = _subAddDays(-14);
    var admin = me.level <= 2;
    subs = subs.filter(function(s){
      if (s.Date && s.Date < cutoff) return false;
      if (admin) return true;
      var mine = s['Requested By'].toLowerCase() === me.email || s['Assigned To'].toLowerCase() === me.email;
      return mine || s.Status === 'Open';
    });
    var ids = {};
    subs.forEach(function(s){ ids[s.ID] = true; });
    vols = vols.filter(function(v){
      if (!ids[v['Sub ID']] || v.Status === 'Withdrawn') return false;
      return admin || v.Volunteer.toLowerCase() === me.email;
    });
    var sitesN = _subSites();
    var clean = function(o){
      var c = {}; Object.keys(o).forEach(function(k){ if (k !== '_row') c[k] = o[k]; });
      if (o.Site) { var st = _subSite(sitesN, o.Site); if (st && st.name && st.name !== o.Site) c.SiteName = st.name; }
      return c;
    };
    var res = [];
    try {
      var rt = _subReadAll(_subGetSheet(RESCHED_TAB, RESCHED_HEADERS)).rows;
      var ot = _subReadAll(_subGetSheet(RESCHED_OPT_TAB, RESCHED_OPT_HEADERS)).rows;
      var rcut = _subAddDays(-21);
      res = rt.filter(function(r){
        if (!admin && r['Requested By'].toLowerCase() !== me.email) return false;
        var last = r['Chosen Date'] || String(r['Missed Dates'] || '').split(';').map(function(x){ return x.trim().slice(0, 10); }).sort().pop() || '';
        return !last || last >= rcut;
      }).map(function(r){
        var c = clean(r); delete c.Recipients;
        c.options = ot.filter(function(o){ return o['Reschedule ID'] === r.ID; })
          .map(function(o){ return { id: o['Option ID'], date: o.Date, start: o.Start, end: o.End, status: o.Status }; });
        return c;
      });
    } catch (e) { Logger.log('getSubs reschedules: ' + e.message); }
    return { ok: true, subs: subs.map(clean), volunteers: vols.map(clean), reschedules: res, availability: _subAvailList(me), calItems: _calItemsFor(me), level: me.level, today: _subToday() };
  } catch(e) { return { ok: false, error: e.message }; }
}

function handleRequestSub(p) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var people = _subPeople();
    var me = _subActor(p, people);
    var sites = _subSites();
    var site = _subSite(sites, p.siteKey);
    if (!site.key) return { ok: false, error: 'School not found.' };
    var requester = me;
    if (p.forEmail && me.level <= 2) requester = people[String(p.forEmail).toLowerCase()] || me;
    if (me.level > 2 && site.rangers.indexOf(me.email) === -1)
      return { ok: false, error: 'You can only request a sub for your own schools.' };
    var shifts = (p.shifts || []).filter(function(s){ return /^\d{4}-\d{2}-\d{2}$/.test(String(s.date || '')); });
    if (!shifts.length) return { ok: false, error: 'Add at least one date.' };
    var today = _subToday();
    if (shifts.some(function(s){ return s.date < today; })) return { ok: false, error: 'Dates must be today or later.' };

    var sh = _subGetSheet(SUBS_TAB, SUBS_HEADERS);
    var h = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
    var reqId = 'R' + Utilities.getUuid().slice(0, 7);
    var byAdmin = me.level <= 2; // admin-created: no approval emails; client opens Approve & Send
    var autoApprove = false;
    var now = new Date();
    var created = shifts.map(function(s, i){
      var o = {
        'ID': 'S' + Utilities.getUuid().slice(0, 7), 'Request ID': reqId, 'Created': now,
        'Requested By': requester.email, 'Site': site.key, 'Date': s.date,
        'Start': String(s.start || ''), 'End': String(s.end || ''),
        'Notes': String(p.notes || '').slice(0, 2000),
        'Status': autoApprove ? 'Open' : 'Pending Approval',
        'Approved By': autoApprove ? me.email : '', 'Approved At': autoApprove ? now : '', 'Updated': now
      };
      return o;
    });
    var startRow = sh.getLastRow() + 1;
    var values = created.map(function(o){ return h.map(function(k){ return o[k] !== undefined ? o[k] : ''; }); });
    // Force Date/Start/End to text before writing so Sheets keeps them as typed
    ['Date','Start','End'].forEach(function(c){
      sh.getRange(startRow, h.indexOf(c) + 1, values.length, 1).setNumberFormat('@');
    });
    sh.getRange(startRow, 1, values.length, h.length).setValues(values);
    lock.releaseLock();

    var shiftLines = created.map(function(o){ return '- ' + _subFmtShift(o); }).join('\n');
    if (!byAdmin) {
      _subApprovers(people).forEach(function(a){
        _subNotify(a,
          'Sub request needs approval - ' + site.name,
          requester.name + ' needs a sub at ' + site.name + (site.city ? ' (' + site.city + ')' : '') + ':\n' +
            shiftLines + (p.notes ? '\n\nNotes: ' + p.notes : '') +
            '\n\nApprove or decline in Ranger Rover:\n' + _subLink(created[0].ID),
          'Enrich LA - ' + requester.name + ' needs a sub at ' + site.name + ' (' + created.length +
            ' shift' + (created.length > 1 ? 's' : '') + '). Approve: ' + _subLink(created[0].ID));
      });
      _subNotify(requester, 'Sub request received - ' + site.name,
        'Your sub request for ' + site.name + ' was received and is waiting for approval:\n' + shiftLines +
        '\n\nYou will hear back once it is approved and sent to other Rangers.', '', { noSms: true });
    }
    try { logActivity(me.email, 'requestSub', site.key, 'site', created.length + ' shift(s), request ' + reqId); } catch(e) {}
    created.forEach(function(o){ _subHist('Sub', reqId, o.ID, site.key, 'Requested', me.email, o.Status,
      site.name + ' - ' + _subFmtShift(o) + (requester.email !== me.email ? ' (for ' + requester.email + ')' : '')); });
    _subFlushSms();
    return { ok: true, requestId: reqId, status: 'Pending Approval', byAdmin: byAdmin, firstId: created[0].ID };
  } catch(e) {
    try { lock.releaseLock(); } catch(x) {}
    return { ok: false, error: e.message };
  }
}

// Sends the "sub needed" alert. opts (all optional, from the Approve & Send
// sheet): recipients [emails] (default = every eligible Ranger), subject,
// emailBody, smsBody (tokens {{FirstName}} and {{Link}}), noEmail, noSms.
// Returns the list of emails notified.
function _subDefaultBroadcast(site, shifts) {
  var first = shifts[0];
  var lines = shifts.map(function(s){ return '- ' + _subFmtShift(s); }).join('\n');
  var smsWhen = shifts.length === 1 ? _subFmtShift(first) : shifts.length + ' shifts starting ' + _subFmtDate(first.Date);
  var where = site.name + (site.city ? ' (' + site.city + ')' : '');
  return {
    subject: 'Sub needed - ' + site.name + ', ' + _subFmtDate(first.Date),
    emailBody: 'Hi {{FirstName}},\n\nA sub is needed at ' + where + ':\n' + lines +
      (site.address ? '\n\nAddress: ' + site.address : '') +
      (first.Notes ? '\n\nNotes: ' + first.Notes : '') +
      '\n\nIf you can take it, tap "I can take it" in Ranger Rover:\n{{Link}}\n\nThank you!\nEnrich LA',
    smsBody: 'Enrich LA - Sub needed: ' + where + ', ' + smsWhen + '. Can you take it? {{Link}}'
  };
}
function _subBroadcastOpen(people, site, shifts, requester, opts) {
  opts = opts || {};
  var def = _subDefaultBroadcast(site, shifts);
  var subject = String(opts.subject || def.subject).slice(0, 200);
  var emailT = String(opts.emailBody || def.emailBody).slice(0, 10000);
  var smsT = String(opts.smsBody || def.smsBody).slice(0, 600);
  var link = _subLink(shifts[0].ID);
  var only = null;
  if (Array.isArray(opts.recipients)) {
    only = {};
    opts.recipients.forEach(function(e){ only[String(e || '').trim().toLowerCase()] = true; });
  }
  var sent = [];
  Object.keys(people).forEach(function(k){
    var p = people[k];
    if (p.email === requester.email) return;
    if (only ? !only[p.email] : !p.eligible) return;
    var fill = function(t){
      return t.replace(/\{\{\s*FirstName\s*\}\}/gi, p.first || '').replace(/\{\{\s*Link\s*\}\}/gi, link);
    };
    _subNotify(p, subject.replace(/\{\{\s*FirstName\s*\}\}/gi, p.first || ''), fill(emailT), fill(smsT),
      { noEmail: !!opts.noEmail, noSms: !!opts.noSms });
    sent.push(p.email);
  });
  return sent;
}

function handleApproveSub(p) {
  try {
    var people = _subPeople();
    var me = _subActor(p, people);
    if (me.level > 2) return { ok: false, error: 'Only Level 1-2 can approve.' };
    var tbl = _subReadAll(_subGetSheet(SUBS_TAB, SUBS_HEADERS));
    var resend = p.resend === true || p.resend === 'true';
    var rows = tbl.rows.filter(function(s){
      return s.Status === (resend ? 'Open' : 'Pending Approval') &&
        (p.requestId ? s['Request ID'] === p.requestId : s.ID === p.subId);
    });
    if (!rows.length) return { ok: false, error: resend ? 'No open shifts to send for that request.' : 'Nothing pending for that request (already handled?).' };
    var sites = _subSites();
    var site = _subSite(sites, rows[0].Site);
    var requester = people[rows[0]['Requested By'].toLowerCase()] || { email: rows[0]['Requested By'], name: rows[0]['Requested By'], first: '' };
    var approve = p.approve !== false && p.approve !== 'false';
    var now = new Date();
    var bOpts = { recipients: p.recipients, subject: p.subject, emailBody: p.emailBody, smsBody: p.smsBody,
                  noEmail: p.sendEmail === false, noSms: p.sendSms === false };
    if (resend) {
      var sentR = _subBroadcastOpen(people, site, rows, requester, bOpts);
      _subMarkNotified(tbl, rows, sentR);
      try { logActivity(me.email, 'resendSub', site.key, 'site', 'to ' + sentR.length + ' people'); } catch(e) {}
      _subHist('Sub', rows[0]['Request ID'], '', site.key, 'Sent to more', me.email, 'Open', 'Sent to ' + sentR.length + ': ' + sentR.join(', '));
      _subFlushSms();
      return { ok: true, count: rows.length, sent: sentR.length };
    }
    if (approve && Array.isArray(p.recipients) && !p.recipients.length)
      return { ok: false, error: 'Pick at least one person to send to.' };
    rows.forEach(function(s){
      _subSet(tbl, s, approve
        ? { 'Status': 'Open', 'Approved By': me.email, 'Approved At': now }
        : { 'Status': 'Declined', 'Approved By': me.email, 'Approved At': now, 'Decline Note': String(p.note || '') });
    });
    var lines = rows.map(function(s){ return '- ' + _subFmtShift(s); }).join('\n');
    var sentN = 0;
    if (approve) {
      var sent = _subBroadcastOpen(people, site, rows, requester, bOpts);
      sentN = sent.length;
      _subMarkNotified(tbl, rows, sent);
      if (requester.email !== me.email) _subNotify(requester, 'Your sub request has been sent to other Rangers - ' + site.name,
        'Hi ' + (requester.first || '') + ',\n\nWe have sent your request for a sub to other Rangers and we will be in touch.\n\n' + site.name + ':\n' + lines +
        '\n\n' + me.name + '\nEnrich LA',
        'Enrich LA - Hi ' + (requester.first || '') + ', we have sent your request for a sub at ' + site.name + ' to other Rangers and we will be in touch. - ' + me.name,
        { fromName: me.name, replyTo: me.email });
    } else {
      _subNotify(requester, 'Sub request not approved - ' + site.name,
        'Your sub request for ' + site.name + ' was not approved:\n' + lines +
        (p.note ? '\n\nNote from ' + me.name + ': ' + p.note : '') + '\n\nPlease reach out with any questions.',
        'Enrich LA - Your sub request for ' + site.name + ' was not approved.' + (p.note ? ' Note: ' + p.note : '') + ' Details: ' + _subLink(rows[0].ID));
    }
    try { logActivity(me.email, approve ? 'approveSub' : 'declineSub', site.key, 'site', rows.length + ' shift(s)'); } catch(e) {}
    rows.forEach(function(s){ _subHist('Sub', s['Request ID'], s.ID, site.key, approve ? 'Approved' : 'Declined', me.email,
      approve ? 'Open' : 'Declined', approve ? 'Sent to ' + sentN + ' people' : String(p.note || '')); });
    _subFlushSms();
    return { ok: true, count: rows.length, sent: sentN };
  } catch(e) { return { ok: false, error: e.message }; }
}

// Records who has been sent each shift (so "Send to more" can skip them).
function _subMarkNotified(tbl, rows, emails) {
  rows.forEach(function(s){
    var cur = String(s.Notified || '').split(',').map(function(x){ return x.trim().toLowerCase(); }).filter(String);
    emails.forEach(function(e){ if (cur.indexOf(e) === -1) cur.push(e); });
    _subSet(tbl, s, { 'Notified': cur.join(', ') });
  });
}

function handleVolunteerSub(p) {
  try {
    var people = _subPeople();
    var me = _subActor(p, people);
    var tbl = _subReadAll(_subGetSheet(SUBS_TAB, SUBS_HEADERS));
    var s = tbl.rows.filter(function(x){ return x.ID === p.subId; })[0];
    if (!s) return { ok: false, error: 'Shift not found.' };
    var vt = _subReadAll(_subGetSheet(SUB_VOL_TAB, SUB_VOL_HEADERS));
    var existing = vt.rows.filter(function(v){ return v['Sub ID'] === s.ID && v.Volunteer.toLowerCase() === me.email; })[0];
    if (p.withdraw) {
      if (existing) _subSet(vt, existing, { 'Status': 'Withdrawn' });
      return { ok: true, withdrawn: true };
    }
    if (s.Status !== 'Open') return { ok: false, error: 'This shift is no longer open (' + s.Status + ').' };
    if (s['Requested By'].toLowerCase() === me.email) return { ok: false, error: 'This is your own request.' };
    if (existing) {
      _subSet(vt, existing, { 'Status': 'Offered', 'Offered At': new Date(), 'Note': String(p.note || existing.Note || '') });
    } else {
      vt.sheet.appendRow([s.ID, me.email, new Date(), String(p.note || '').slice(0, 500), 'Offered']);
    }
    var site = _subSite(_subSites(), s.Site);
    _subApprovers(people).forEach(function(a){
      _subNotify(a, 'Sub volunteer - ' + me.name + ' for ' + site.name,
        me.name + ' can take this shift:\n' + _subShiftBlock(site, s) +
          (p.note ? '\n\nTheir note: ' + p.note : '') + '\n\nPick the sub in Ranger Rover:\n' + _subLink(s.ID),
        'Enrich LA - ' + me.name + ' volunteered to sub at ' + site.name + ', ' + _subFmtShift(s) + '. Pick: ' + _subLink(s.ID));
    });
    _subFlushSms();
    try { logActivity(me.email, 'volunteerSub', site.key, 'site', s.ID); } catch(e) {}
    _subHist('Sub', s['Request ID'], s.ID, site.key, 'Volunteered', me.email, 'Open', String(p.note || ''));
    return { ok: true };
  } catch(e) { return { ok: false, error: e.message }; }
}

function handleAssignSub(p) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var people = _subPeople();
    var me = _subActor(p, people);
    if (me.level > 2) { lock.releaseLock(); return { ok: false, error: 'Only Level 1-2 can assign a sub.' }; }
    var tbl = _subReadAll(_subGetSheet(SUBS_TAB, SUBS_HEADERS));
    var s = tbl.rows.filter(function(x){ return x.ID === p.subId; })[0];
    if (!s) { lock.releaseLock(); return { ok: false, error: 'Shift not found.' }; }
    if (s.Status !== 'Open' && s.Status !== 'Pending Approval') { lock.releaseLock(); return { ok: false, error: 'Shift is ' + s.Status + '.' }; }
    var sub = people[String(p.assignee || '').toLowerCase()];
    if (!sub) { lock.releaseLock(); return { ok: false, error: 'Pick a person from the list.' }; }
    var now = new Date();
    var upd = { 'Status': 'Filled', 'Assigned To': sub.email, 'Assigned At': now };
    if (!s['Approved By']) { upd['Approved By'] = me.email; upd['Approved At'] = now; }
    _subSet(tbl, s, upd);
    lock.releaseLock();

    var site = _subSite(_subSites(), s.Site);
    var requester = people[s['Requested By'].toLowerCase()] || { email: s['Requested By'], name: s['Requested By'], first: '' };
    var contact = function(email){ var x = people[String(email || '').toLowerCase()]; return x ? x.name + (x.mobile ? ' ' + x.mobile : '') + ' <' + x.email + '>' : email; };
    _subNotify(sub, 'You are confirmed as sub - ' + site.name + ', ' + _subFmtDate(s.Date),
      'Hi ' + sub.first + ',\n\nThank you! You are confirmed to sub:\n' + _subShiftBlock(site, s) +
        (site.phone ? '\nSchool phone: ' + site.phone : '') +
        (site.details ? '\n\nSite details (parking, gates, access):\n' + site.details : '') +
        (site.programDetails ? '\n\nProgram details:\n' + site.programDetails : '') +
        (s.Notes ? '\n\nNotes from ' + requester.name + ':\n' + s.Notes : '') +
        '\n\nContacts:' +
        '\n- Regular Ranger: ' + contact(requester.email) +
        (site.principal ? '\n- Principal: ' + site.principal : '') +
        (site.plantManager ? '\n- Plant Manager: ' + site.plantManager : '') +
        (site.schedule ? '\n\nSchedule: ' + site.schedule : '') +
        '\n\nFull details in Ranger Rover:\n' + _subLink(s.ID),
      'Enrich LA - Confirmed! You are subbing at ' + site.name + ', ' + _subFmtShift(s) + '. ' +
        (site.address ? site.address + '. ' : '') + 'Details: ' + _subLink(s.ID));
    _subNotify(requester, 'Your sub is confirmed - ' + site.name + ', ' + _subFmtDate(s.Date),
      sub.name + ' will cover for you at ' + site.name + ' on ' + _subFmtShift(s) + '.\n\nTheir contact: ' + contact(sub.email),
      'Enrich LA - ' + sub.name + ' will sub for you at ' + site.name + ', ' + _subFmtShift(s) + '.' + (sub.mobile ? ' Their mobile: ' + sub.mobile : ''));
    // Other volunteers: email only (no text pile-up)
    var vt = _subReadAll(_subGetSheet(SUB_VOL_TAB, SUB_VOL_HEADERS));
    vt.rows.forEach(function(v){
      if (v['Sub ID'] !== s.ID || v.Status === 'Withdrawn') return;
      var isSub = v.Volunteer.toLowerCase() === sub.email;
      _subSet(vt, v, { 'Status': isSub ? 'Assigned' : 'Not Needed' });
      if (!isSub) {
        var vp = people[v.Volunteer.toLowerCase()];
        if (vp) _subNotify(vp, 'Sub shift filled - ' + site.name,
          'Thank you for offering to sub at ' + site.name + ' on ' + _subFmtShift(s) + '. It has been filled - we really appreciate you stepping up!',
          '', { noSms: true });
      }
    });
    _subFlushSms();
    try { logActivity(me.email, 'assignSub', site.key, 'site', s.ID + ' -> ' + sub.email); } catch(e) {}
    _subHist('Sub', s['Request ID'], s.ID, site.key, 'Sub assigned', me.email, 'Filled', sub.email + ' covers ' + _subFmtShift(s));
    return { ok: true };
  } catch(e) {
    try { lock.releaseLock(); } catch(x) {}
    return { ok: false, error: e.message };
  }
}

function handleCancelSub(p) {
  _SUB_SILENT = (p.silent === true || p.silent === 'true');
  try {
    var people = _subPeople();
    var me = _subActor(p, people);
    var tbl = _subReadAll(_subGetSheet(SUBS_TAB, SUBS_HEADERS));
    var rows = tbl.rows.filter(function(s){
      return (p.subId ? s.ID === p.subId : s['Request ID'] === p.requestId) &&
        ['Pending Approval','Open','Filled'].indexOf(s.Status) !== -1;
    });
    if (!rows.length) return { ok: false, error: 'Nothing to cancel.' };
    if (me.level > 2 && rows.some(function(s){ return s['Requested By'].toLowerCase() !== me.email; }))
      return { ok: false, error: 'You can only cancel your own requests.' };
    var sites = _subSites();
    var vt = _subReadAll(_subGetSheet(SUB_VOL_TAB, SUB_VOL_HEADERS));
    rows.forEach(function(s){
      var wasFilled = s.Status === 'Filled';
      _subSet(tbl, s, { 'Status': 'Cancelled' });
      var site = _subSite(sites, s.Site);
      if (wasFilled) {
        var sub = people[s['Assigned To'].toLowerCase()];
        _subNotify(sub, 'Sub shift cancelled - ' + site.name + ', ' + _subFmtDate(s.Date),
          'The sub shift at ' + site.name + ' on ' + _subFmtShift(s) + ' has been cancelled - you are no longer needed. Thank you!',
          'Enrich LA - CANCELLED: the sub shift at ' + site.name + ', ' + _subFmtShift(s) + ' is no longer needed. Thank you!');
      }
      vt.rows.forEach(function(v){
        if (v['Sub ID'] !== s.ID || v.Status !== 'Offered') return;
        _subSet(vt, v, { 'Status': 'Not Needed' });
        var vp = people[v.Volunteer.toLowerCase()];
        if (vp && !wasFilled) _subNotify(vp, 'Sub shift cancelled - ' + site.name,
          'The sub shift at ' + site.name + ' on ' + _subFmtShift(s) + ' was cancelled. Thank you for offering!', '', { noSms: true });
      });
    });
    var site0 = _subSite(sites, rows[0].Site);
    _subApprovers(people).forEach(function(a){
      if (a.email === me.email) return;
      _subNotify(a, 'Sub request cancelled - ' + site0.name,
        me.name + ' cancelled ' + rows.length + ' sub shift(s) at ' + site0.name + ':\n' +
        rows.map(function(s){ return '- ' + _subFmtShift(s); }).join('\n'), '', { noSms: true });
    });
    _subFlushSms();
    try { logActivity(me.email, 'cancelSub', site0.key, 'site', rows.length + ' shift(s)'); } catch(e) {}
    rows.forEach(function(s){ _subHist('Sub', s['Request ID'], s.ID, s.Site, _SUB_SILENT ? 'Cancelled quietly (test)' : 'Cancelled', me.email, 'Cancelled', _subFmtShift(s) + (p.reason ? ' - ' + String(p.reason).slice(0, 200) : '')); });
    // tell the Ranger who asked, when someone else cancels it
    var rq = people[String(rows[0]['Requested By']).toLowerCase()];
    if (rq && rq.email !== me.email) _subNotify(rq, 'Your sub request was cancelled - ' + site0.name,
      me.name + ' cancelled your sub request at ' + site0.name + ':\n' + rows.map(function(s){ return '- ' + _subFmtShift(s); }).join('\n') +
      (p.resched ? '\n\nInstead, we have asked the school to reschedule your visit and copied you on the email. Please do not go on the original date unless you hear otherwise - you will be told as soon as the school picks a day.'
                 : '\n\nYou are expected at the school as originally scheduled unless you hear otherwise.'), '', { noSms: true });
    return { ok: true, count: rows.length };
  } catch(e) { return { ok: false, error: e.message }; }
  finally { _SUB_SILENT = false; }
}

// ── Daily trigger: reminders, escalation, expiry ────────────────────────────
function subDailyCheck() {
  var people = _subPeople();
  var sites = _subSites();
  var tbl = _subReadAll(_subGetSheet(SUBS_TAB, SUBS_HEADERS));
  var today = _subToday(), tomorrow = _subAddDays(1), in2 = _subAddDays(2);
  var escalate = [];
  tbl.rows.forEach(function(s){
    if (!s.Date) return;
    if ((s.Status === 'Open' || s.Status === 'Pending Approval') && s.Date < today) {
      _subSet(tbl, s, { 'Status': 'Expired' }); return;
    }
    if (s.Status === 'Filled' && s.Date === tomorrow && !s['Reminder Sent']) {
      var sub = people[s['Assigned To'].toLowerCase()];
      var site = _subSite(sites, s.Site);
      _subNotify(sub, 'Reminder: you are subbing tomorrow - ' + site.name,
        'Hi ' + (sub ? sub.first : '') + ',\n\nReminder - you are subbing tomorrow:\n' + _subShiftBlock(site, s) +
          (site.details ? '\n\nSite details:\n' + site.details : '') + '\n\nDetails: ' + _subLink(s.ID),
        'Enrich LA - Reminder: you are subbing tomorrow at ' + site.name + ', ' + _subFmtShift(s) + '. ' +
          (site.address ? site.address + '. ' : '') + _subLink(s.ID));
      _subSet(tbl, s, { 'Reminder Sent': new Date() });
    }
    if ((s.Status === 'Open' || s.Status === 'Pending Approval') && s.Date <= in2 && !s.Escalated) {
      escalate.push(s);
      _subSet(tbl, s, { 'Escalated': new Date() });
    }
  });
  if (escalate.length) {
    var lines = escalate.map(function(s){
      var site = _subSite(sites, s.Site);
      return '- ' + site.name + ', ' + _subFmtShift(s) + ' [' + s.Status + ']';
    }).join('\n');
    _subApprovers(people).forEach(function(a){
      _subNotify(a, 'URGENT: ' + escalate.length + ' sub shift(s) within 48 hours still unfilled',
        'These sub shifts are coming up and are not filled yet:\n' + lines + '\n\nOpen Ranger Rover: ' + SUB_APP_URL + '#sub=',
        'Enrich LA - URGENT: ' + escalate.length + ' sub shift(s) in the next 48h still unfilled. ' + SUB_APP_URL + '#sub=');
    });
  }
  _subFlushSms();
}

// Installs the daily 5pm trigger once. Called lazily from getSubs; can also be
// run by hand from the Apps Script editor (select installSubTrigger -> Run).
function installSubTrigger() {
  ScriptApp.getProjectTriggers().forEach(function(t){
    if (t.getHandlerFunction() === 'subDailyCheck') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('subDailyCheck').timeBased().everyDays(1).atHour(17).inTimezone(_subTz()).create();
  PropertiesService.getScriptProperties().setProperty('sub_trigger_v1', String(new Date()));
  return 'ok';
}
function _subEnsureTrigger() {
  try {
    if (PropertiesService.getScriptProperties().getProperty('sub_trigger_v1')) return;
    installSubTrigger();
  } catch(e) { Logger.log('sub trigger install failed: ' + e.message); }
}

// Level 1 only: permanently delete finished (Cancelled / Declined / Expired)
// shifts and their volunteer rows. Active shifts are never deleted here.
function handleDeleteSubs(p) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var people = _subPeople();
    var me = _subActor(p, people);
    if (me.level !== 1) return { ok: false, error: 'Only Level 1 can delete sub records.' };
    var ids = {};
    (p.ids || []).forEach(function(i){ ids[String(i)] = true; });
    var tbl = _subReadAll(_subGetSheet(SUBS_TAB, SUBS_HEADERS));
    var DONE = ['Cancelled', 'Declined', 'Expired'];
    var rows = tbl.rows.filter(function(s){ return ids[s.ID] && DONE.indexOf(s.Status) !== -1; });
    var gone = {};
    rows.sort(function(a, b){ return b._row - a._row; }).forEach(function(s){
      _subHist('Sub', s['Request ID'], s.ID, s.Site, 'Deleted', me.email, '', 'Was ' + s.Status + ', ' + _subFmtShift(s));
      tbl.sheet.deleteRow(s._row); gone[s.ID] = true; });
    var vt = _subReadAll(_subGetSheet(SUB_VOL_TAB, SUB_VOL_HEADERS));
    vt.rows.filter(function(v){ return gone[v['Sub ID']]; })
      .sort(function(a, b){ return b._row - a._row; })
      .forEach(function(v){ vt.sheet.deleteRow(v._row); });
    return { ok: true, deleted: rows.length };
  } catch (e) {
    return { ok: false, error: e.message };
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// ════════════════════════════════════════════════════════════════════════════
// ── RESCHEDULE WITH THE SCHOOL (v11.22) ─────────────────────────────────────
// A Ranger who can't make a session offers the school some other dates. Each
// date gets its own link (reschedule.html?r=<Reschedule ID>&o=<Option ID>).
// School staff tap a link, see the details and press Confirm — opening the
// link alone never changes anything (email scanners pre-open links). The first
// confirmation wins: the Reschedules row becomes Confirmed with the chosen
// date, other options are marked Not Chosen, and the Ranger (email + text),
// Level 1-2 and everyone the message went to get a confirmation email.
// ════════════════════════════════════════════════════════════════════════════
function _resId(prefix) { return prefix + Utilities.getUuid().replace(/-/g, '').slice(0, 11); }
function _resShiftText(d) {
  return d.date + ((d.start || d.end) ? ' ' + (d.start || '') + '-' + (d.end || '') : '');
}
function _resParseMissed(txt) {
  return String(txt || '').split(';').map(function(x){
    var m = /^\s*(\d{4}-\d{2}-\d{2})(?:\s+(\d{1,2}:\d{2})?-(\d{1,2}:\d{2})?)?/.exec(x);
    return m ? { Date: m[1], Start: m[2] || '', End: m[3] || '' } : null;
  }).filter(Boolean);
}
function _resLink(rid, oid) { return RESCHED_PAGE_URL + '?r=' + encodeURIComponent(rid) + '&o=' + encodeURIComponent(oid); }

function handleCreateReschedule(p) {
  try {
    var people = _subPeople();
    var me = _subActor(p, people);
    var site = _subSite(_subSites(), p.siteKey);
    if (!site.key) return { ok: false, error: 'School not found.' };
    if (me.level > 2 && site.rangers.indexOf(me.email) === -1)
      return { ok: false, error: 'You can only reschedule your own schools.' };
    // Level 1-2 may log it on behalf of the Ranger (used by Shift to reschedule)
    var reqBy = me;
    if (p.requestedBy && me.level <= 2) { var rb = people[String(p.requestedBy).trim().toLowerCase()]; if (rb) reqBy = rb; }
    var ok = function(d){ return d && /^\d{4}-\d{2}-\d{2}$/.test(String(d.date || '')); };
    var missed = (p.missed || []).filter(ok), alts = (p.alts || []).filter(ok);
    if (!missed.length) return { ok: false, error: 'Add the day you cannot make.' };
    var rid = _resId('X'), now = new Date();
    var recips = (p.recipients || []).map(function(e){ return String(e || '').trim().toLowerCase(); }).filter(String);
    var rsh = _subGetSheet(RESCHED_TAB, RESCHED_HEADERS);
    var rh = rsh.getRange(1, 1, 1, rsh.getLastColumn()).getValues()[0].map(String);
    var row = { 'ID': rid, 'Created': now, 'Requested By': reqBy.email, 'Site': site.key,
      'Missed Dates': missed.map(_resShiftText).join('; '), 'Note': String(p.note || '').slice(0, 2000),
      'Status': alts.length ? 'Waiting for School' : 'Asked School for a Date', 'Recipients': recips.join(', '), 'Updated': now };
    rsh.appendRow(rh.map(function(k){ return row[k] !== undefined ? row[k] : ''; }));
    var osh = _subGetSheet(RESCHED_OPT_TAB, RESCHED_OPT_HEADERS);
    var oh = osh.getRange(1, 1, 1, osh.getLastColumn()).getValues()[0].map(String);
    var opts = alts.map(function(a){
      return { 'Option ID': _resId('O'), 'Reschedule ID': rid, 'Date': a.date, 'Start': String(a.start || ''), 'End': String(a.end || ''), 'Status': 'Offered' };
    });
    if (opts.length) {
      var start = osh.getLastRow() + 1;
      ['Date','Start','End'].forEach(function(c){ osh.getRange(start, oh.indexOf(c) + 1, opts.length, 1).setNumberFormat('@'); });
      osh.getRange(start, 1, opts.length, oh.length).setValues(opts.map(function(o){ return oh.map(function(k){ return o[k] !== undefined ? o[k] : ''; }); }));
    }
    _subHist('Reschedule', rid, '', site.key, 'Sent to school', me.email, row.Status,
      site.name + ' - missed ' + row['Missed Dates'] + (opts.length ? '; offered ' + opts.map(function(o){ return _resShiftText({date:o.Date,start:o.Start,end:o.End}); }).join(', ') : '') +
      (recips.length ? '; to ' + recips.join(', ') : ''));
    try { logActivity(me.email, 'rescheduleAsk', site.key, 'site', missed.length + ' day(s)'); } catch (e) {}
    return { ok: true, id: rid, page: RESCHED_PAGE_URL + '?r=' + encodeURIComponent(rid),
      options: opts.map(function(o){ return { id: o['Option ID'], date: o.Date, start: o.Start, end: o.End, url: _resLink(rid, o['Option ID']) }; }) };
  } catch (e) { return { ok: false, error: e.message }; }
}

function _resLoad(rid) {
  var rt = _subReadAll(_subGetSheet(RESCHED_TAB, RESCHED_HEADERS));
  var r = rt.rows.filter(function(x){ return x.ID === String(rid || '').trim(); })[0];
  if (!r) return null;
  var ot = _subReadAll(_subGetSheet(RESCHED_OPT_TAB, RESCHED_OPT_HEADERS));
  return { rt: rt, r: r, ot: ot, opts: ot.rows.filter(function(o){ return o['Reschedule ID'] === r.ID; }) };
}
function _resPublicView(L, people) {
  var site = _subSite(_subSites(), L.r.Site);
  var rg = people[String(L.r['Requested By']).toLowerCase()];
  return {
    ok: true, id: L.r.ID, status: L.r.Status,
    school: site.name || '', city: site.city || '',
    ranger: rg ? rg.first : 'Your Garden Ranger',
    missed: _resParseMissed(L.r['Missed Dates']).map(function(m){ return { date: m.Date, start: m.Start, end: m.End, label: _subFmtShift(m) }; }),
    note: L.r.Note || '',
    options: L.opts.map(function(o){ return { id: o['Option ID'], date: o.Date, start: o.Start, end: o.End, status: o.Status, label: _subFmtShift(o) }; }),
    chosen: L.r['Chosen Date'] ? { date: L.r['Chosen Date'], option: L.r['Chosen Option'], label: _subFmtShift({ Date: L.r['Chosen Date'], Start: L.r['Chosen Start'], End: L.r['Chosen End'] }), by: L.r['Chosen By'], at: L.r['Chosen At'] ? Utilities.formatDate(new Date(L.r['Chosen At']), _subTz(), 'EEE MMM d, h:mm a') : '' } : null,
    people: _resRecipients(L, people).map(function(x, i){ return { id: i, name: x.label }; }),
    suggestion: L.r['School Suggestion'] || '',
    suggested: L.r['Suggested Date'] ? { date: L.r['Suggested Date'], start: L.r['Suggested Start'], end: L.r['Suggested End'],
      label: _subFmtShift({ Date: L.r['Suggested Date'], Start: L.r['Suggested Start'], End: L.r['Suggested End'] }), by: L.r['Suggested By'] } : null
  };
}
// The people the message went to, as "Name (Role)" - used for "Who are you?" on the date page
function _resRecipients(L, people) {
  var roles = {};
  try {
    var d = humansData(), ei = d.h.indexOf('Email'), ri = d.h.indexOf('Role');
    for (var r = 1; r < d.data.length; r++) roles[String(d.data[r][ei] || '').trim().toLowerCase()] = ri > -1 ? String(d.data[r][ri] || '').trim() : '';
  } catch (e) {}
  return String(L.r.Recipients || '').split(',').map(function(e){ return e.trim().toLowerCase(); }).filter(String)
    .map(function(e){ var x = people[e]; var nm = x ? x.name : e.split('@')[0];
      return { email: e, name: nm, label: nm + (roles[e] ? ' (' + roles[e] + ')' : '') }; });
}
function handlePublicRescheduleInfo(p) {
  try {
    var L = _resLoad(p.r);
    if (!L) return { ok: false, error: 'This link is not valid or has expired.' };
    return _resPublicView(L, _subPeople());
  } catch (e) { return { ok: false, error: e.message }; }
}
// Who to tell when the school answers: the Ranger, Level 1-2, and everyone the message went to
function _resNotifyAll(L, people, site, subject, body, rangerSms) {
  var sent = {};
  var rg = people[String(L.r['Requested By']).toLowerCase()];
  if (rg) { _subNotify(rg, subject, 'Hi ' + rg.first + ',\n\n' + body, rangerSms); sent[rg.email] = true; }
  _subApprovers(people).forEach(function(a){ if (!sent[a.email]) { _subNotify(a, subject, body, '', { noSms: true }); sent[a.email] = true; } });
  String(L.r.Recipients || '').split(',').map(function(e){ return e.trim().toLowerCase(); }).filter(String).forEach(function(e){
    if (sent[e]) return; sent[e] = true;
    var person = people[e] || { email: e, first: '', sms: false };
    _subNotify(person, subject, body, '', { noSms: true });
  });
}
function handlePublicRescheduleChoose(p) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var L = _resLoad(p.r);
    if (!L) return { ok: false, error: 'This link is not valid or has expired.' };
    var people = _subPeople();
    if (L.r.Status === 'Cancelled') return { ok: false, error: 'This reschedule request was cancelled by Enrich LA.' };
    var changing = p.change === true || p.change === 'true';
    if (L.r['Chosen Date'] && !changing) { var v0 = _resPublicView(L, people); v0.already = true; return v0; }
    var opt = L.opts.filter(function(o){ return o['Option ID'] === String(p.o || '').trim(); })[0];
    if (!opt) return { ok: false, error: 'That date was not found - please pick one of the dates listed.' };
    if (changing && L.r['Chosen Option'] === opt['Option ID'] && String(L.r['Chosen Start']) === String(p.start || L.r['Chosen Start']) && String(L.r['Chosen End']) === String(p.end || L.r['Chosen End'])) { var v1 = _resPublicView(L, people); v1.already = true; return v1; }
    // Who is choosing: one of the people the message went to, or a typed name
    var recips = _resRecipients(L, people), byEmail = '', by = '';
    var wi = parseInt(p.who, 10);
    if (!isNaN(wi) && recips[wi]) { by = recips[wi].name; byEmail = recips[wi].email; }
    if (!by) by = String(p.name || '').trim().slice(0, 120) || 'School staff';
    var tOk = function(t){ return /^\d{1,2}:\d{2}$/.test(String(t || '')); };
    var cStart = tOk(p.start) ? String(p.start) : opt.Start, cEnd = tOk(p.end) ? String(p.end) : opt.End;
    if (cStart && cEnd && cEnd <= cStart) return { ok: false, error: 'The end time must be after the start time.' };
    var timeChanged = (cStart !== opt.Start || cEnd !== opt.End);
    var prevWhen = L.r['Chosen Date'] ? _subFmtShift({ Date: L.r['Chosen Date'], Start: L.r['Chosen Start'], End: L.r['Chosen End'] }) : '';
    var prevBy = L.r['Chosen By'] || '';
    var now = new Date();
    L.opts.forEach(function(o){
      _subSet(L.ot, o, o === opt ? { 'Status': 'Chosen', 'Chosen By': by, 'Chosen At': now } : { 'Status': 'Not Chosen' });
    });
    _subSet(L.rt, L.r, { 'Status': 'Confirmed', 'Chosen Option': opt['Option ID'], 'Chosen Date': opt.Date,
      'Chosen Start': cStart, 'Chosen End': cEnd, 'Chosen By': by, 'Chosen By Email': byEmail, 'Chosen At': now });
    lock.releaseLock();
    var site = _subSite(_subSites(), L.r.Site);
    var when = _subFmtShift({ Date: opt.Date, Start: cStart, End: cEnd }) + (timeChanged ? ' (time adjusted by the school; offered ' + _subFmtShift(opt).split(', ').slice(1).join(', ') + ')' : '');
    _subHist('Reschedule', L.r.ID, opt['Option ID'], L.r.Site, prevWhen ? 'School changed date' : 'School chose date', byEmail || by, 'Confirmed',
      site.name + ' - ' + when + ' (picked by ' + by + (byEmail ? ', ' + byEmail : '') + ')' + (prevWhen ? '; was ' + prevWhen + ' (' + prevBy + ')' : ''));
    try { logActivity(String(L.r['Requested By']), 'rescheduleConfirmed', L.r.Site, 'site', when + ' (by ' + by + ')'); } catch (e) {}
    var instead = _resParseMissed(L.r['Missed Dates']).map(_subFmtShift).join(', ');
    _resNotifyAll(L, people, site,
      (prevWhen ? 'Changed by ' : 'Confirmed by ') + by + ': Garden Ranger visit at ' + site.name + ' - ' + _subFmtDate(opt.Date),
      by + (byEmail ? ' (' + byEmail + ')' : '') + (prevWhen ? ' changed' : ' picked') + ' the new Garden Ranger visit date at ' + site.name + ':\n\n' + when +
      (prevWhen ? '\n\n(Previously confirmed: ' + prevWhen + (prevBy ? ' by ' + prevBy : '') + ')' : '') +
      '\n\n(Instead of: ' + instead + ')' +
      '\n\nNeed a different date? Use the same link from the original message to change it.\n\nThank you!\nEnrich LA',
      'Enrich LA - ' + by + (prevWhen ? ' changed' : ' confirmed') + ' your new visit date at ' + site.name + ': ' + when + '. Thank you!');
    _subFlushSms();
    return _resPublicView(_resLoad(p.r), people);
  } catch (e) {
    try { lock.releaseLock(); } catch (x) {}
    return { ok: false, error: e.message };
  }
}
function handlePublicRescheduleSuggest(p) {
  try {
    var L = _resLoad(p.r);
    if (!L) return { ok: false, error: 'This link is not valid or has expired.' };
    if (L.r['Chosen Date']) return { ok: false, error: 'A date has already been confirmed for this visit.' };
    var text = String(p.text || '').trim().slice(0, 1000);
    var sd = /^\d{4}-\d{2}-\d{2}$/.test(String(p.date || '')) ? String(p.date) : '';
    var tOk = function(t){ return /^\d{1,2}:\d{2}$/.test(String(t || '')); };
    var ss = tOk(p.start) ? String(p.start) : '', se = tOk(p.end) ? String(p.end) : '';
    if (!text && !sd) return { ok: false, error: 'Please pick a date (and time) or write a note.' };
    if (sd && sd < _subToday()) return { ok: false, error: 'Please pick a date from today on.' };
    if (ss && se && se <= ss) return { ok: false, error: 'The end time must be after the start time.' };
    var people = _subPeople();
    var recips = _resRecipients(L, people), byEmail = '', by = '';
    var wi = parseInt(p.who, 10);
    if (!isNaN(wi) && recips[wi]) { by = recips[wi].name; byEmail = recips[wi].email; }
    if (!by) by = String(p.name || '').trim().slice(0, 120) || 'School staff';
    var when = sd ? _subFmtShift({ Date: sd, Start: ss, End: se }) : '';
    var line = by + ': ' + (when ? 'suggests ' + when : '') + (when && text ? ' - ' : '') + text;
    var prev = L.r['School Suggestion'] ? L.r['School Suggestion'] + '\n' : '';
    var upd = { 'Status': 'School Suggested Other', 'School Suggestion': prev + line };
    if (sd) { upd['Suggested Date'] = sd; upd['Suggested Start'] = ss; upd['Suggested End'] = se; upd['Suggested By'] = by; upd['Suggested By Email'] = byEmail; }
    _subSet(L.rt, L.r, upd);
    var site = _subSite(_subSites(), L.r.Site);
    _subHist('Reschedule', L.r.ID, '', L.r.Site, 'School suggested other', byEmail || by, 'School Suggested Other', line);
    try { logActivity(String(L.r['Requested By']), 'rescheduleSuggested', L.r.Site, 'site', by); } catch (e) {}
    var rg = people[String(L.r['Requested By']).toLowerCase()];
    var body = by + (byEmail ? ' (' + byEmail + ')' : '') + ' at ' + site.name + ' replied about the Garden Ranger reschedule:\n\n' +
      (when ? 'Suggested new visit: ' + when + '\n' : '') + (text ? 'Note: "' + text + '"\n' : '') +
      '\n' + (when ? 'Open the Sub tab in Ranger Rover to accept this date with one tap, or follow up with the school. ' : 'Please follow up with the school to confirm. ') + SUB_APP_URL + '#sub=';
    if (rg) _subNotify(rg, by + ' suggested a new date: reschedule at ' + site.name, 'Hi ' + rg.first + ',\n\n' + body,
      'Enrich LA - ' + by + ' at ' + site.name + ' suggested ' + (when || 'another time') + ' for your visit. Open the Sub tab to accept or follow up.');
    _subApprovers(people).forEach(function(a){ if (!rg || a.email !== rg.email) _subNotify(a, by + ' suggested a new date: reschedule at ' + site.name, body, '', { noSms: true }); });
    _subFlushSms();
    return _resPublicView(_resLoad(p.r), people);
  } catch (e) { return { ok: false, error: e.message }; }
}
// Ranger (or Level 1-2) accepts the date the school suggested
function handleAcceptRescheduleSuggestion(p) {
  try {
    var people = _subPeople();
    var me = _subActor(p, people);
    var L = _resLoad(p.id);
    if (!L) return { ok: false, error: 'Not found.' };
    if (me.level > 2 && String(L.r['Requested By']).toLowerCase() !== me.email) return { ok: false, error: 'Only the Ranger or the office can accept.' };
    if (!L.r['Suggested Date']) return { ok: false, error: 'The school has not suggested a date.' };
    var now = new Date();
    L.opts.forEach(function(o){ if (o.Status === 'Offered' || o.Status === 'Chosen') _subSet(L.ot, o, { 'Status': 'Not Chosen' }); });
    _subSet(L.rt, L.r, { 'Status': 'Confirmed', 'Chosen Option': 'school-suggested', 'Chosen Date': L.r['Suggested Date'],
      'Chosen Start': L.r['Suggested Start'], 'Chosen End': L.r['Suggested End'], 'Chosen By': L.r['Suggested By'] || 'School staff',
      'Chosen By Email': L.r['Suggested By Email'] || '', 'Chosen At': now });
    var site = _subSite(_subSites(), L.r.Site);
    var when = _subFmtShift({ Date: L.r['Suggested Date'], Start: L.r['Suggested Start'], End: L.r['Suggested End'] });
    _subHist('Reschedule', L.r.ID, '', L.r.Site, 'Accepted school date', me.email, 'Confirmed', site.name + ' - ' + when + ' (suggested by ' + (L.r['Suggested By'] || 'school') + ')');
    _resNotifyAll(L, people, site, 'Confirmed: Garden Ranger visit at ' + site.name + ' - ' + _subFmtDate(L.r['Suggested Date']),
      me.name + ' accepted the date suggested by ' + (L.r['Suggested By'] || 'the school') + ' for the Garden Ranger visit at ' + site.name + ':\n\n' + when + '\n\nThank you!\nEnrich LA',
      'Enrich LA - Confirmed: your visit at ' + site.name + ' is now ' + when + '.');
    _subFlushSms();
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}
// ── Sub availability (Sign up to be a sub) ───────────────────────────────────
function handleSaveSubAvailability(p) {
  try {
    var people = _subPeople();
    var me = _subActor(p, people);
    var email = me.email;
    if (p.forEmail && me.level <= 2) email = String(p.forEmail).trim().toLowerCase();
    var days = (Array.isArray(p.days) ? p.days : []).filter(function(d){
      return d && +d.day >= 0 && +d.day <= 6 && /^\d{1,2}:\d{2}$/.test(String(d.start || '')) && /^\d{1,2}:\d{2}$/.test(String(d.end || '')) && String(d.end) > String(d.start);
    }).map(function(d){ return { day: +d.day, start: String(d.start), end: String(d.end) }; }).slice(0, 21);
    var active = p.active !== false && p.active !== 'false' && days.length > 0;
    var tbl = _subReadAll(_subGetSheet(SUB_AVAIL_TAB, SUB_AVAIL_HEADERS));
    var row = tbl.rows.filter(function(r){ return String(r.Email).toLowerCase() === email; })[0];
    var vals = { 'Email': email, 'Active': active ? 'TRUE' : 'FALSE', 'Days': JSON.stringify(days), 'Notes': String(p.notes || '').slice(0, 500), 'Updated': new Date() };
    if (row) _subSet(tbl, row, vals);
    else { var sh = tbl.sheet; var h = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String); sh.appendRow(h.map(function(k){ return vals[k] !== undefined ? vals[k] : ''; })); }
    _subHist('Availability', '', '', '', active ? 'Signed up / updated' : 'Paused', email, active ? 'Active' : 'Inactive',
      days.map(function(d){ return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.day] + ' ' + d.start + '-' + d.end; }).join(', '));
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}
// ── Calendar items ──────────────────────────────────────────────────────────
function _calItemsFor(me) {
  try {
    var sites = null;
    return _subReadAll(_subGetSheet(CAL_TAB, CAL_HEADERS)).rows
      .filter(function(r){
        if (String(r.Deleted).toUpperCase() === 'TRUE' && r.Kind !== 'override') return false;
        if (me.level <= 2) return true;
        if (String(r.Owner).toLowerCase() === me.email) return true;
        if (r.Kind === 'override' && r.Site) { sites = sites || _subSites(); return _subSite(sites, r.Site).rangers.indexOf(me.email) !== -1; }
        return false;
      })
      .map(function(r){ var c = {}; Object.keys(r).forEach(function(k){ if (k !== '_row') c[k] = r[k]; }); return c; });
  } catch (e) { return []; }
}
function handleSaveCalItem(p) {
  try {
    var people = _subPeople();
    var me = _subActor(p, people);
    var it = p.item || {};
    var kind = it.kind === 'override' ? 'override' : 'event';
    var dOk = function(d){ return /^\d{4}-\d{2}-\d{2}$/.test(String(d || '')); };
    var tOk = function(t){ return !t || /^\d{1,2}:\d{2}$/.test(String(t)); };
    var del = it.deleted === true || it.deleted === 'true';
    if (!del && !dOk(it.date)) return { ok: false, error: 'Pick a date.' };
    if (!tOk(it.start) || !tOk(it.end) || (it.start && it.end && String(it.end) <= String(it.start))) return { ok: false, error: 'The end time must be after the start time.' };
    var owner = String(it.owner || me.email).toLowerCase();
    if (me.level > 2) owner = me.email;
    var sites = _subSites(), site = it.site ? _subSite(sites, it.site) : null;
    if (kind === 'override') {
      if (!site || !site.key) return { ok: false, error: 'School not found.' };
      if (!dOk(it.originalDate)) return { ok: false, error: 'Missing the original date.' };
      if (me.level > 2 && site.rangers.indexOf(me.email) === -1) return { ok: false, error: 'You can only change visits at your own schools.' };
    } else if (!del && !String(it.title || '').trim()) return { ok: false, error: 'Give it a title.' };
    var tbl = _subReadAll(_subGetSheet(CAL_TAB, CAL_HEADERS));
    var row = it.id ? tbl.rows.filter(function(r){ return r.ID === it.id; })[0] : null;
    if (!row && kind === 'override') row = tbl.rows.filter(function(r){ return r.Kind === 'override' && r.Site === site.key && r['Original Date'] === it.originalDate; })[0];
    if (row && me.level > 2 && kind !== 'override' && String(row['Created By']).toLowerCase() !== me.email && String(row.Owner).toLowerCase() !== me.email)
      return { ok: false, error: 'You can only change your own items.' };
    var now = new Date();
    var vals = { 'Owner': owner, 'Kind': kind, 'Site': site ? site.key : '', 'Original Date': kind === 'override' ? it.originalDate : '',
      'Date': it.date || (row ? row.Date : ''), 'Start': String(it.start || ''), 'End': String(it.end || ''),
      'Title': String(it.title || (row ? row.Title : '')).slice(0, 200), 'Notes': String(it.notes || '').slice(0, 1000), 'Deleted': del ? 'TRUE' : '', 'Updated': now };
    var id;
    if (row) { _subSet(tbl, row, vals); id = row.ID; }
    else {
      id = 'C' + Utilities.getUuid().replace(/-/g, '').slice(0, 9);
      vals.ID = id; vals['Created By'] = me.email; vals.Created = now;
      var sh = tbl.sheet, h = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
      var r0 = sh.getLastRow() + 1;
      ['Original Date','Date','Start','End'].forEach(function(c){ var i = h.indexOf(c); if (i > -1) sh.getRange(r0, i + 1).setNumberFormat('@'); });
      sh.getRange(r0, 1, 1, h.length).setValues([h.map(function(k){ return vals[k] !== undefined ? vals[k] : ''; })]);
    }
    var what = kind === 'override'
      ? (del ? 'Removed visit ' + it.originalDate : 'Moved visit ' + it.originalDate + ' to ' + _subFmtShift({ Date: vals.Date, Start: vals.Start, End: vals.End }))
      : (del ? 'Deleted "' + vals.Title + '"' : (row ? 'Updated' : 'Added') + ' "' + vals.Title + '" ' + _subFmtShift({ Date: vals.Date, Start: vals.Start, End: vals.End }));
    _subHist('Calendar', id, '', site ? site.key : '', kind === 'override' ? (del ? 'Visit removed' : 'Visit changed') : (del ? 'Item deleted' : (row ? 'Item updated' : 'Item added')),
      me.email, del ? 'Deleted' : 'Active', (site ? site.name + ' - ' : '') + what + (owner !== me.email ? ' (for ' + owner + ')' : ''));
    return { ok: true, id: id };
  } catch (e) { return { ok: false, error: e.message }; }
}
function _subAvailList(me) {
  try {
    return _subReadAll(_subGetSheet(SUB_AVAIL_TAB, SUB_AVAIL_HEADERS)).rows
      .filter(function(r){ return me.level <= 2 || String(r.Email).toLowerCase() === me.email; })
      .map(function(r){ var d = []; try { d = JSON.parse(r.Days || '[]'); } catch (e) {}
        return { email: String(r.Email).toLowerCase(), active: String(r.Active).toUpperCase() === 'TRUE', days: d, notes: r.Notes || '', updated: r.Updated || '' }; });
  } catch (e) { return []; }
}
function handleCancelReschedule(p) {
  try {
    var people = _subPeople();
    var me = _subActor(p, people);
    var L = _resLoad(p.id);
    if (!L) return { ok: false, error: 'Not found.' };
    if (me.level > 2 && String(L.r['Requested By']).toLowerCase() !== me.email) return { ok: false, error: 'You can only cancel your own.' };
    var remove = p.remove === true || p.remove === 'true';
    if (remove) {
      if (me.level !== 1) return { ok: false, error: 'Only Level 1 can delete.' };
      _subHist('Reschedule', L.r.ID, '', L.r.Site, 'Deleted', me.email, '', 'Was ' + L.r.Status);
      L.opts.sort(function(a, b){ return b._row - a._row; }).forEach(function(o){ L.ot.sheet.deleteRow(o._row); });
      L.rt.sheet.deleteRow(L.r._row);
      return { ok: true, deleted: true };
    }
    _subSet(L.rt, L.r, { 'Status': 'Cancelled' });
    L.opts.forEach(function(o){ if (o.Status === 'Offered') _subSet(L.ot, o, { 'Status': 'Withdrawn' }); });
    var quiet = p.silent === true || p.silent === 'true';
    _subHist('Reschedule', L.r.ID, '', L.r.Site, quiet ? 'Cancelled quietly (test)' : 'Cancelled', me.email, 'Cancelled',
      (L.r['Chosen Date'] ? 'Had been confirmed for ' + L.r['Chosen Date'] : '') + (p.reason ? ' - ' + String(p.reason).slice(0, 200) : ''));
    if (!quiet) {
      var rg = people[String(L.r['Requested By']).toLowerCase()], st = _subSite(_subSites(), L.r.Site);
      if (rg && rg.email !== me.email) _subNotify(rg, 'Reschedule cancelled - ' + st.name,
        me.name + ' cancelled the reschedule for ' + st.name + ' (' + L.r['Missed Dates'] + ').\n\nYou are expected at the school as originally scheduled unless you hear otherwise.', '', { noSms: true });
    }
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}


// ══ AI SCHOOL SUMMARIES (v11.35) ═══════════════════════════════════════════
// Nightly job: reads each school's Comments, Site Details, status fields and
// open chores, asks Claude (Haiku) for a one-to-two sentence status line plus a
// good / watch / attention flag, and stores the result in four Sites columns:
//   AI Summary | AI Status | AI Summary Date | AI Summary Hash
// These columns are BLOCKED from the normal sites payload (Comments are private)
// and are served only to Levels 1-2 through action getAiSummaries, which the app
// fetches in the background after first paint — so this never slows loading.
// A school is only re-summarised when its inputs change (hash) or the summary
// is over 30 days old, so a typical night costs a fraction of a cent.
//
// Setup: Script Properties → anthropic_api_key = your key (sk-ant-...).
// The Settings button "Refresh AI Summaries" installs the nightly trigger.

var AI_MODEL = 'claude-haiku-5-5';
var AI_COLS = ['AI Summary', 'AI Status', 'AI Summary Date', 'AI Summary Hash'];
var AI_KEY_PROPS = ['anthropic_api_key', 'ANTHROPIC_API_KEY', 'anthropic_key', 'claude_api_key', 'CLAUDE_API_KEY'];

function _aiApiKey() {
  var all = PropertiesService.getScriptProperties().getProperties();
  for (var i = 0; i < AI_KEY_PROPS.length; i++) {
    var v = all[AI_KEY_PROPS[i]];
    if (v && String(v).trim()) return String(v).trim();
  }
  // Forgiving fallback: any property whose NAME mentions anthropic/claude
  // (any case, stray spaces) or whose VALUE looks like an Anthropic key.
  var names = Object.keys(all);
  for (var j = 0; j < names.length; j++) {
    var nm = names[j].toLowerCase().replace(new RegExp('\\s', 'g'), '');
    var val = String(all[names[j]] || '').trim();
    if (val.indexOf('sk-ant-') === 0) return val;
    if ((nm.indexOf('anthropic') > -1 || nm.indexOf('claude') > -1) && val.length > 20) return val;
  }
  return '';
}

// Property NAMES only (never values) - shown in the app when no key is found.
function _aiPropNames() {
  try { return Object.keys(PropertiesService.getScriptProperties().getProperties()).sort().join(', '); }
  catch (e) { return '(could not read)'; }
}

// Run by hand: sends one tiny request and logs the raw reply.
function aiDebugCall() {
  var resp = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', _aiRequest(_aiApiKey(),
    'School: Test Elementary\nProgram type: Active Ranger Program\nOpen chores:\nnone\nStaff comments:\n1/5/26 - garden looks great, school happy.',
    Utilities.formatDate(new Date(), 'America/Los_Angeles', 'M/d/yyyy')));
  Logger.log('HTTP ' + resp.getResponseCode());
  Logger.log(resp.getContentText().slice(0, 1500));
  Logger.log('Parsed: ' + JSON.stringify(_aiParse(resp)));
}

// Run by hand in the editor to check what Script Properties this project sees.
function aiDebugKey() {
  Logger.log('Property names: ' + _aiPropNames());
  var k = _aiApiKey();
  Logger.log(k ? ('Key found: ' + k.slice(0, 12) + '... (' + k.length + ' chars)') : 'NO KEY FOUND');
}

function _aiEnsureColumns(sheet) {
  var lastCol = sheet.getLastColumn();
  var headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
  var toAdd = AI_COLS.filter(function(h) { return headers.indexOf(h) === -1; });
  if (toAdd.length) {
    sheet.getRange(1, lastCol + 1, 1, toAdd.length).setValues([toAdd]);
    headers = headers.concat(toAdd);
  }
  return headers;
}

function _aiHash(s) {
  var d = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, s, Utilities.Charset.UTF_8);
  return Utilities.base64Encode(d).slice(0, 16);
}

function _aiFmtDate(v) {
  if (!v) return '';
  if (v instanceof Date) return Utilities.formatDate(v, 'America/Los_Angeles', 'M/d/yyyy');
  return String(v);
}

// Open chores grouped by site Key (Chores.Site holds Keys; Names as fallback).
function _aiOpenChoresBySite() {
  var out = {};
  try {
    var data = SpreadsheetApp.openById(CHORES_ID).getSheetByName('Chores').getDataRange().getValues();
    var h = data[0];
    var si = h.indexOf('Site'), ti = h.indexOf('Task'), ci = h.indexOf('Additional Comments'),
        st = h.indexOf('Status'), ts = h.indexOf('Timestamp'), ui = h.indexOf('Urgency');
    for (var r = 1; r < data.length; r++) {
      if (String(data[r][st] || '').toLowerCase() !== 'open') continue;
      var k = String(data[r][si] || '').trim().toLowerCase();
      if (!k) continue;
      (out[k] = out[k] || []).push(
        '- ' + String(data[r][ti] || '').trim() +
        (ci > -1 && data[r][ci] ? ' (' + String(data[r][ci]).trim().slice(0, 150) + ')' : '') +
        (ui > -1 && data[r][ui] ? ' [urgency: ' + data[r][ui] + ']' : '') +
        (ts > -1 && data[r][ts] ? ' [opened ' + _aiFmtDate(data[r][ts]) + ']' : ''));
    }
  } catch (e) { Logger.log('_aiOpenChoresBySite: ' + e.message); }
  return out;
}

// ── LADYBUG ACTIVITY FACTS (v11.62) ──────────────────────────────────────────
// Plain facts (not AI) gathered from the sheets: newest photo upload, recently closed
// chores, Reach messages sent to a school's contacts, Sub/Reschedule history.
// Used (a) as extra input to the AI summary and (b) shown live under each summary,
// so a summary can never hide a photo upload, a closed chore or an outreach message.
var AI_ACT_DAYS = 120;
function _aiShortDate(ms) { return ms ? Utilities.formatDate(new Date(ms), 'America/Los_Angeles', 'M/d/yy') : ''; }
function _aiMs(v) {
  if (v instanceof Date) return v.getTime();
  if (v === '' || v === null || v === undefined) return 0;
  var t = new Date(v).getTime();
  return isNaN(t) ? 0 : t;
}
function _aiPhoneKey(v) { var d = String(v || '').replace(new RegExp('[^0-9]', 'g'), ''); return d.length > 10 ? d.slice(-10) : d; }
function _aiEmailsIn(v) {
  var out = [];
  String(v || '').toLowerCase().split(new RegExp('[,;\\s<>]+')).forEach(function(x) { if (x.indexOf('@') > 0) out.push(x); });
  return out;
}
// phone digits -> email, from the Humans sheet
function _aiPhoneMap() {
  var map = {};
  try {
    var d = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans').getDataRange().getValues();
    var ei = d[0].indexOf('Email'), mi = d[0].indexOf('Mobile');
    if (ei < 0 || mi < 0) return map;
    for (var r = 1; r < d.length; r++) {
      var pk = _aiPhoneKey(d[r][mi]), em = String(d[r][ei] || '').trim().toLowerCase();
      if (pk.length === 10 && em) map[pk] = em;
    }
  } catch (e) {}
  return map;
}
// Recent Memos rows (emails + SMS logged by the Reach tab): [{ms, subject, emails[], text, type}]
function _aiRecentMemos(sinceMs, phoneMap) {
  var out = [];
  try {
    var sh = SpreadsheetApp.openById(MEMOS_ID).getSheetByName('Memos');
    if (!sh || sh.getLastRow() < 2) return out;
    var n = Math.min(900, sh.getLastRow() - 1), start = sh.getLastRow() - n + 1;
    var v = sh.getRange(start, 1, n, 10).getValues();
    v.forEach(function(r) {
      var ms = _aiMs(r[2]);
      if (!ms || ms < sinceMs) return;
      var type = String(r[9] || '');
      var emails = _aiEmailsIn(r[3]).concat(_aiEmailsIn(r[5]));
      if (/sms/i.test(type)) {
        var pk = _aiPhoneKey(r[3]);
        if (phoneMap && phoneMap[pk]) emails.push(phoneMap[pk]);
      }
      out.push({ ms: ms, subject: String(r[1] || ''), emails: emails, text: (String(r[1] || '') + ' ' + String(r[7] || '')).toLowerCase(), type: type });
    });
  } catch (e) { Logger.log('_aiRecentMemos: ' + e.message); }
  return out;
}
// Recent Sub/Reschedule History rows: [{ms, type, site, action, actor, summary}]
function _aiRecentSubHist(sinceMs) {
  var out = [];
  try {
    var sh = _subGetSheet(SUB_HIST_TAB, SUB_HIST_HEADERS);
    if (sh.getLastRow() < 2) return out;
    var n = Math.min(1500, sh.getLastRow() - 1), start = sh.getLastRow() - n + 1;
    sh.getRange(start, 1, n, 9).getValues().forEach(function(r) {
      var ms = _aiMs(r[0]);
      if (!ms || ms < sinceMs) return;
      out.push({ ms: ms, type: String(r[1] || ''), site: String(r[4] || '').trim(), action: String(r[5] || ''), actor: String(r[6] || '').trim().toLowerCase(), summary: String(r[8] || '') });
    });
  } catch (e) { Logger.log('_aiRecentSubHist: ' + e.message); }
  return out;
}
var _AI_IMG_COLS = ['Main Image', 'Image 2', 'Image 3', 'Helpful Image 1', 'Helpful Image 2', 'Helpful Before Image'];
// Returns { <lowercased Key or Name>: { ph:ms, phBy, closed:[{t,ms}], rc:{n,ms,subj}, sb:{n,ms,act}, fm:ms } }
function _aiSiteFacts() {
  var since = Date.now() - AI_ACT_DAYS * 86400000;
  var facts = {};
  var sd = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites').getDataRange().getValues();
  var idx = {};
  sd[0].forEach(function(h, i) { if (h !== '' && idx[h] === undefined) idx[h] = i; });
  var contactCols = ['Principal', 'School Administrative Assistant', 'Main Contact 1', 'Main Contact 2', 'Main Contact 3', 'Plant Manager', 'Other Contacts', 'Principal Email Raw'];
  var byEmail = {}, nameToId = {}, sites = [];
  for (var r = 1; r < sd.length; r++) {
    var row = sd[r];
    var name = String(row[idx['Name']] || '').trim();
    if (!name) continue;
    var key = idx['Key'] !== undefined ? String(row[idx['Key']] || '').trim() : '';
    var id = (key || name).toLowerCase();
    var f = { ph: 0, phBy: '', closed: [], rc: null, sb: null, fm: 0 };
    _AI_IMG_COLS.forEach(function(c) {
      var i = idx[c + ' Info'];
      if (i === undefined) return;
      var v = String(row[i] || '');
      var p = v.indexOf('|');
      var ms = _aiMs(p > -1 ? v.slice(p + 1) : v);
      if (ms > f.ph) { f.ph = ms; f.phBy = p > -1 ? v.slice(0, p) : ''; }
    });
    facts[id] = f;
    nameToId[name.toLowerCase()] = id;
    if (key) nameToId[key.toLowerCase()] = id;
    sites.push({ id: id, name: name.toLowerCase() });
    contactCols.forEach(function(c) {
      if (idx[c] === undefined) return;
      _aiEmailsIn(row[idx[c]]).forEach(function(em) { (byEmail[em] = byEmail[em] || {})[id] = true; });
    });
  }
  // closed chores
  try {
    var cd = SpreadsheetApp.openById(CHORES_ID).getSheetByName('Chores').getDataRange().getValues();
    var h = cd[0], si = h.indexOf('Site'), ti = h.indexOf('Task'), st = h.indexOf('Status'), di = h.indexOf('Date Closed');
    for (var c = 1; c < cd.length; c++) {
      if (String(cd[c][st] || '').toLowerCase() !== 'closed') continue;
      var ms = di > -1 ? _aiMs(cd[c][di]) : 0;
      if (!ms || ms < since) continue;
      var sid = nameToId[String(cd[c][si] || '').trim().toLowerCase()];
      if (sid && facts[sid]) facts[sid].closed.push({ t: String(cd[c][ti] || '').trim(), ms: ms });
    }
  } catch (e) { Logger.log('closed chores: ' + e.message); }
  // Reach messages (Memos)
  var memos = _aiRecentMemos(since, _aiPhoneMap());
  memos.forEach(function(m) {
    var hit = {};
    m.emails.forEach(function(em) { if (byEmail[em]) Object.keys(byEmail[em]).forEach(function(id) { hit[id] = true; }); });
    sites.forEach(function(s) { if (s.name.length > 6 && m.text.indexOf(s.name) > -1) hit[s.id] = true; });
    Object.keys(hit).forEach(function(id) {
      var f = facts[id];
      var rc = f.rc || (f.rc = { n: 0, ms: 0, subj: '', seen: {} });
      var k = m.subject + '|' + _aiShortDate(m.ms);
      if (!rc.seen[k]) { rc.seen[k] = 1; rc.n++; }
      if (m.ms > rc.ms) { rc.ms = m.ms; rc.subj = m.subject; }
    });
  });
  // Sub / reschedule history
  _aiRecentSubHist(since).forEach(function(e) {
    var id = nameToId[e.site.toLowerCase()];
    if (!id || !facts[id]) return;
    var sb = facts[id].sb || (facts[id].sb = { n: 0, ms: 0, act: '' });
    sb.n++;
    if (e.ms > sb.ms) { sb.ms = e.ms; sb.act = e.type + ' ' + e.action; }
  });
  Object.keys(facts).forEach(function(id) {
    var f = facts[id];
    f.closed.sort(function(a, b) { return b.ms - a.ms; });
    f.closed = f.closed.slice(0, 3);
    if (f.rc) delete f.rc.seen;
    f.fm = Math.max(f.ph, f.closed.length ? f.closed[0].ms : 0, f.rc ? f.rc.ms : 0, f.sb ? f.sb.ms : 0);
  });
  return facts;
}
// Compact, client-ready version of one site's facts
function _aiFactsOut(f) {
  if (!f) return null;
  var o = {};
  if (f.ph) { o.ph = _aiShortDate(f.ph); if (f.phBy) o.pb = f.phBy; }
  if (f.closed && f.closed.length) { o.ch = _aiShortDate(f.closed[0].ms); o.ct = f.closed[0].t.slice(0, 40); o.cn = f.closed.length; }
  if (f.rc) { o.rc = _aiShortDate(f.rc.ms); o.rn = f.rc.n; o.rs = f.rc.subj.slice(0, 50); }
  if (f.sb) { o.sb = _aiShortDate(f.sb.ms); o.sn = f.sb.n; o.sa = f.sb.act.slice(0, 40); }
  o.fm = f.fm || 0;
  return (o.ph || o.ch || o.rc || o.sb) ? o : null;
}
function _aiFactsText(f) {
  if (!f) return 'Photo uploads, closed chores, Reach messages and Sub requests: none recorded in the last ' + AI_ACT_DAYS + ' days';
  var t = [];
  t.push('Latest photo/video upload: ' + (f.ph ? _aiShortDate(f.ph) : 'none recorded'));
  t.push('Chores closed in the last ' + AI_ACT_DAYS + ' days (finished, NOT open): ' +
    (f.closed.length ? f.closed.map(function(c) { return c.t + ' (closed ' + _aiShortDate(c.ms) + ')'; }).join('; ') : 'none'));
  t.push('Reach messages (email/text) sent to this school\'s contacts in the last ' + AI_ACT_DAYS + ' days: ' +
    (f.rc ? f.rc.n + ', latest ' + _aiShortDate(f.rc.ms) + ' subject "' + f.rc.subj.slice(0, 80) + '"' : 'none'));
  t.push('Sub/reschedule requests for this school in the last ' + AI_ACT_DAYS + ' days: ' +
    (f.sb ? f.sb.n + ' entries, latest ' + _aiShortDate(f.sb.ms) + ' (' + f.sb.act + ')' : 'none'));
  return t.join('\n');
}

// action: refreshAiSummary (Levels 1-2) -> rebuilds ONE school's Ladybug summary right now
function handleRefreshAiSummary(p) {
  if (parseInt(p.accessLevel || '3') > 2) return { ok: false, error: 'Not authorized' };
  var apiKey = _aiApiKey();
  if (!apiKey) return { ok: false, error: 'No Anthropic API key in Script Properties.' };
  var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites');
  var headers = _aiEnsureColumns(sheet);
  var data = sheet.getDataRange().getValues();
  var idx = {};
  headers.forEach(function(h, i) { if (h !== '' && idx[h] === undefined) idx[h] = i; });
  var wantKey = String(p.siteKey || '').trim().toLowerCase(), wantName = String(p.siteName || '').trim().toLowerCase();
  var rowNum = -1;
  for (var r = 1; r < data.length; r++) {
    var k = idx['Key'] !== undefined ? String(data[r][idx['Key']] || '').trim().toLowerCase() : '';
    var n = String(data[r][idx['Name']] || '').trim().toLowerCase();
    if ((wantKey && k === wantKey) || (wantName && n === wantName)) { rowNum = r; break; }
  }
  if (rowNum < 0) return { ok: false, error: 'School not found.' };
  var row = data[rowNum];
  var name = String(row[idx['Name']] || '').trim();
  var key = idx['Key'] !== undefined ? String(row[idx['Key']] || '').trim() : '';
  var chores = _aiOpenChoresBySite();
  var ch = chores[key.toLowerCase()] || chores[name.toLowerCase()] || [];
  var facts = _aiSiteFacts();
  var f = facts[(key || name).toLowerCase()];
  var input = _aiBuildInput(row, idx, ch, f);
  var today = Utilities.formatDate(new Date(), 'America/Los_Angeles', 'M/d/yyyy');
  var req = _aiRequest(apiKey, input, today);
  var resp = UrlFetchApp.fetch(req.url, req);
  var res = _aiParse(resp);
  if (res.err) return { ok: false, error: res.err };
  var vals = [res.summary, res.status, new Date(), _aiHash(input)];
  AI_COLS.forEach(function(c, i) { sheet.getRange(rowNum + 1, idx[c] + 1).setValue(vals[i]); });
  try { bumpLiveVersion(['sites']); } catch (e) {}
  return { ok: true, key: key || name, s: res.summary, st: res.status, d: _aiShortDate(Date.now()), n: name, f: _aiFactsOut(f) };
}

// action: getRangerActivity (Levels 1-2) -> what one person has been doing lately
function handleGetRangerActivity(p) {
  if (parseInt(p.accessLevel || '3') > 2) return { ok: false, error: 'Not authorized' };
  var email = String(p.email || '').trim().toLowerCase();
  if (!email) return { ok: false, error: 'No email.' };
  var since = Date.now() - AI_ACT_DAYS * 86400000;
  var out = { ok: true, days: AI_ACT_DAYS, photos: { n: 0, last: '', school: '' }, subs: { n: 0, last: '', byAction: {}, recent: [] }, reach: { n: 0, last: '', subj: '' } };
  // photos uploaded by this person (Info cells are "actor|ISO")
  var sd = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites').getDataRange().getValues();
  var idx = {};
  sd[0].forEach(function(h, i) { if (h !== '' && idx[h] === undefined) idx[h] = i; });
  var nameById = {}, lastPh = 0;
  for (var r = 1; r < sd.length; r++) {
    var nm = String(sd[r][idx['Name']] || '').trim();
    if (idx['Key'] !== undefined) nameById[String(sd[r][idx['Key']] || '').trim().toLowerCase()] = nm;
    nameById[nm.toLowerCase()] = nm;
    _AI_IMG_COLS.forEach(function(c) {
      var i = idx[c + ' Info'];
      if (i === undefined) return;
      var v = String(sd[r][i] || ''), pp = v.indexOf('|');
      if (pp < 0 || v.slice(0, pp).trim().toLowerCase() !== email) return;
      var ms = _aiMs(v.slice(pp + 1));
      if (!ms || ms < since) return;
      out.photos.n++;
      if (ms > lastPh) { lastPh = ms; out.photos.last = _aiShortDate(ms); out.photos.school = nm; }
    });
  }
  // sub / reschedule history by this person
  var hist = _aiRecentSubHist(since).filter(function(e) { return e.actor === email; });
  hist.sort(function(a, b) { return b.ms - a.ms; });
  out.subs.n = hist.length;
  if (hist.length) out.subs.last = _aiShortDate(hist[0].ms);
  hist.forEach(function(e) { var a = e.type + ' ' + e.action; out.subs.byAction[a] = (out.subs.byAction[a] || 0) + 1; });
  out.subs.recent = hist.slice(0, 5).map(function(e) {
    return { d: _aiShortDate(e.ms), a: (e.type + ' ' + e.action).slice(0, 40), s: nameById[e.site.toLowerCase()] || e.site, t: e.summary.slice(0, 80) };
  });
  // Reach messages this person received
  var memos = _aiRecentMemos(since, _aiPhoneMap()), seen = {}, lastReach = 0;
  memos.forEach(function(m) {
    if (m.emails.indexOf(email) < 0) return;
    var k = m.subject + '|' + _aiShortDate(m.ms);
    if (!seen[k]) { seen[k] = 1; out.reach.n++; }
    if (m.ms > lastReach) { lastReach = m.ms; out.reach.last = _aiShortDate(m.ms); out.reach.subj = m.subject.slice(0, 60); }
  });
  return out;
}

// Newest upload date across the Sites image columns. handleUploadSiteImage stamps a companion
// "<Column> Info" cell as "actor|ISO date" every time a photo is added or replaced.
function _aiLatestPhotoDate(row, idx) {
  var cols = ['Main Image', 'Image 2', 'Image 3', 'Helpful Image 1', 'Helpful Image 2', 'Helpful Before Image'];
  var best = 0;
  cols.forEach(function(c) {
    var i = idx[c + ' Info'];
    if (i === undefined) return;
    var v = String(row[i] || '');
    var iso = v.indexOf('|') > -1 ? v.split('|').slice(1).join('|') : v;
    var t = new Date(iso).getTime();
    if (!isNaN(t) && t > best) best = t;
  });
  return best ? Utilities.formatDate(new Date(best), 'America/Los_Angeles', 'M/d/yyyy') : '';
}

function _aiBuildInput(row, idx, chores, facts) {
  function g(col) { var i = idx[col]; return i === undefined ? '' : row[i]; }
  var comments = String(g('Comments') || '').trim();
  if (comments.length > 3500) comments = '…' + comments.slice(-3500); // keep the most recent notes
  var details = String(g('Site Details') || '').trim().slice(0, 600);
  var lines = [
    'School: ' + g('Name'),
    'Program type: ' + (g('Type') || 'unknown'),
    'District: ' + (g('District') || ''),
    'Ranger: ' + ([g('Ranger 1 Name'), g('Ranger 2  Name') || g('Ranger 2 Name')].filter(String).join(', ') || 'unassigned'),
    'Program started: ' + (g('Program Started?') === '' ? 'unknown' : g('Program Started?')),
    'Any response from school: ' + (g('Any Response?') === '' ? 'unknown' : g('Any Response?')),
    'Ranger day: ' + (g('Ranger Day Of Week 1') || ''),
    'Record last updated: ' + _aiFmtDate(g('Last Update')),
    _aiFactsText(facts),
    'Open chores:\n' + (chores.length ? chores.join('\n') : 'none'),
    'Site details:\n' + (details || 'none'),
    'Staff comments (dated log, oldest first):\n' + (comments || 'none')
  ];
  return lines.join('\n');
}

function _aiRequest(apiKey, input, today) {
  var system =
    'You write status lines for a school garden program field app (Enrich LA Garden Rangers). ' +
    'Today is ' + today + '. Read the school record and reply with ONLY a JSON object: ' +
    '{"summary": "...", "status": "good|watch|attention"}. ' +
    'summary: at most 2 short sentences, under 200 characters, plain words, no names of private individuals except the Ranger. ' +
    'Say how the garden/program is doing, the most important open issue if any, and the date of the latest activity. ' +
    'Activity means EITHER a logged staff note OR a photo/video upload (Rangers often upload photos without writing a note). ' +
    'Use the later of the two dates, and name which it was (e.g. "last note 1/5/26" or "photos added 11/3/26"). ' +
    'Never say that no detail or activity has been logged if there is a recent photo upload, closed chore, Reach message or Sub request. ' +
    'Chores listed as closed are FINISHED: never call them open, urgent or pending; you may say one was resolved on its date. ' +
    'Reach messages are emails/texts the office sent to the school contacts: when relevant, mention the latest one briefly (date, topic). ' +
    'Never use relative time like "3 weeks ago". Comment dates often omit the year; infer it from order. ' +
    'Never include gate codes, passwords or phone numbers. ' +
    'status: good = running well, nothing pending; watch = minor open item or unclear; ' +
    'attention = needs staff action (unresolved problem, urgent chore, school not responding, or an active program with no logged note, photo upload, closed chore or Reach message in over 60 days).';
  return {
    url: 'https://api.anthropic.com/v1/messages',
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
    muteHttpExceptions: true,
    payload: JSON.stringify({
      model: AI_MODEL,
      max_tokens: 1024,
      system: system,
      messages: [{ role: 'user', content: input }]
    })
  };
}

function _aiParse(resp) {
  var code = resp.getResponseCode();
  var raw = resp.getContentText();
  if (code >= 300) return { err: 'HTTP ' + code + ': ' + raw.slice(0, 200), code: code };
  var body = JSON.parse(raw);
  var blocks = body.content || [];
  var text = blocks.filter(function(c) { return c && c.type === 'text'; })
                   .map(function(c) { return c.text || ''; }).join('').trim();
  if (!text) {
    return { err: 'no text (stop=' + body.stop_reason + ', blocks=' +
      blocks.map(function(c) { return c.type; }).join('/') + ', model=' + body.model + ')' };
  }
  text = text.replace(new RegExp('```(json)?', 'gi'), '').trim();
  var m = text.match(new RegExp('\\{[\\s\\S]*\\}'));
  var obj = null;
  try { obj = JSON.parse(m ? m[0] : text); } catch (e) { obj = null; }
  var summary = '', status = '';
  if (obj && typeof obj === 'object') {
    summary = obj.summary || obj.Summary || obj.status_line || obj.text || '';
    status = obj.status || obj.Status || obj.flag || '';
    if (!summary) { // any string value that isn't the status word
      Object.keys(obj).forEach(function(k) {
        var v = obj[k];
        if (!summary && typeof v === 'string' && v.length > 20) summary = v;
      });
    }
  }
  if (!summary) { // plain-text fallback: "STATUS: x" line + the rest
    var sm = text.match(new RegExp('status\\W+(good|watch|attention)', 'i'));
    if (sm) status = sm[1];
    summary = text.replace(new RegExp('^.*status\\W+(good|watch|attention).*$', 'gim'), '')
                  .replace(new RegExp('^\\s*summary\\W*', 'i'), '').trim();
  }
  status = String(status || 'watch').toLowerCase();
  if (['good', 'watch', 'attention'].indexOf(status) === -1) status = 'watch';
  summary = String(summary).replace(new RegExp('\\s+', 'g'), ' ').trim().slice(0, 280);
  if (!summary) return { err: 'empty summary; raw: ' + text.slice(0, 120) };
  return { summary: summary, status: status };
}

// Core worker. budgetMs caps run time; returns counts so callers can continue.
function runAiSummaries(budgetMs, force) {
  var t0 = Date.now();
  budgetMs = budgetMs || 270000;
  var apiKey = _aiApiKey();
  if (!apiKey) return { ok: false, error: 'No Anthropic API key in Script Properties (add anthropic_api_key).' };

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return { ok: false, error: 'AI summaries already running - try again in a minute.' };
  try {
    var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites');
    var headers = _aiEnsureColumns(sheet);
    var data = sheet.getDataRange().getValues();
    var idx = {};
    headers.forEach(function(h, i) { if (h !== '' && idx[h] === undefined) idx[h] = i; });
    var chores = _aiOpenChoresBySite();
    var allFacts = {};
    try { allFacts = _aiSiteFacts(); } catch (e) { Logger.log('facts: ' + e.message); }
    var today = Utilities.formatDate(new Date(), 'America/Los_Angeles', 'M/d/yyyy');
    var monthAgo = Date.now() - 30 * 86400000;

    // Work list: schools with comments or open chores whose inputs changed.
    var work = [];
    for (var r = 1; r < data.length; r++) {
      var row = data[r];
      var name = String(row[idx['Name']] || '').trim();
      if (!name) continue;
      var key = idx['Key'] !== undefined ? String(row[idx['Key']] || '').trim() : '';
      var ch = chores[key.toLowerCase()] || chores[name.toLowerCase()] || [];
      if (!String(row[idx['Comments']] || '').trim() && !ch.length) continue;
      var input = _aiBuildInput(row, idx, ch, allFacts[(key || name).toLowerCase()]);
      var hash = _aiHash(input);
      var prevDate = row[idx['AI Summary Date']];
      var prevMs = prevDate instanceof Date ? prevDate.getTime() : (prevDate ? new Date(prevDate).getTime() : 0);
      var fresh = row[idx['AI Summary Hash']] === hash && prevMs > monthAgo && String(row[idx['AI Summary']] || '');
      if (fresh && !force) continue;
      work.push({ name: name, input: input, hash: hash });
    }

    var done = 0, errors = [], i = 0, BATCH = 4;
    var contiguous = idx['AI Status'] === idx['AI Summary'] + 1 &&
                     idx['AI Summary Date'] === idx['AI Summary'] + 2 &&
                     idx['AI Summary Hash'] === idx['AI Summary'] + 3;
    while (i < work.length && Date.now() - t0 < budgetMs - 15000) {
      var batch = work.slice(i, i + BATCH);
      var resps = UrlFetchApp.fetchAll(batch.map(function(w) { return _aiRequest(apiKey, w.input, today); }));
      // Re-read names right before writing, in case a row was added/deleted mid-run.
      var names = sheet.getRange(1, idx['Name'] + 1, sheet.getLastRow(), 1).getValues();
      var rateLimited = false;
      resps.forEach(function(resp, j) {
        var w = batch[j];
        var res;
        try { res = _aiParse(resp); } catch (e) { res = { err: e.message }; }
        if (res.err) {
          if (res.code === 429 || res.code === 529) rateLimited = true;
          errors.push(w.name + ': ' + res.err);
          return;
        }
        var rowNum = -1;
        for (var n = 1; n < names.length; n++) {
          if (String(names[n][0] || '').trim() === w.name) { rowNum = n + 1; break; }
        }
        if (rowNum < 0) return;
        var vals = [res.summary, res.status, new Date(), w.hash];
        if (contiguous) {
          sheet.getRange(rowNum, idx['AI Summary'] + 1, 1, 4).setValues([vals]);
        } else {
          AI_COLS.forEach(function(c, k) { sheet.getRange(rowNum, idx[c] + 1).setValue(vals[k]); });
        }
        done++;
      });
      i += BATCH;
      Utilities.sleep(rateLimited ? 20000 : 1500);
      if (rateLimited) i -= BATCH; // retry the same batch once the limit eases
      if (errors.length > 40) break;
    }
    var remaining = Math.max(0, work.length - i);
    var props = PropertiesService.getScriptProperties();
    props.setProperty('ai_summaries_last', JSON.stringify({
      at: new Date().toISOString(), done: done, remaining: remaining, errors: errors.slice(0, 5)
    }));
    if (done) { try { bumpLiveVersion(['sites']); } catch (e) {} }
    return { ok: true, done: done, remaining: remaining, errors: errors.slice(0, 5) };
  } finally { lock.releaseLock(); }
}

// Nightly trigger handler. If time ran out, schedule a one-off continuation.
function aiSummariesNightly() {
  ScriptApp.getProjectTriggers().forEach(function(t) {
    if (t.getHandlerFunction() === 'aiSummariesContinue') ScriptApp.deleteTrigger(t);
  });
  var res = runAiSummaries(270000, false);
  if (res.ok && res.remaining > 0) {
    ScriptApp.newTrigger('aiSummariesContinue').timeBased().after(60000).create();
  }
  Logger.log('aiSummariesNightly: ' + JSON.stringify(res));
}
function aiSummariesContinue() { aiSummariesNightly(); }

// Safe to run by hand; also called by the Settings button.
function installAiSummaryTrigger() {
  ScriptApp.getProjectTriggers().forEach(function(t) {
    if (t.getHandlerFunction() === 'aiSummariesNightly') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('aiSummariesNightly').timeBased().everyDays(1).atHour(2)
    .inTimezone('America/Los_Angeles').create();
  PropertiesService.getScriptProperties().setProperty('ai_trigger_v1', String(Date.now()));
}

function _aiTriggerInstalled() {
  try {
    return ScriptApp.getProjectTriggers().some(function(t) { return t.getHandlerFunction() === 'aiSummariesNightly'; });
  } catch (e) { return false; } // missing script.scriptapp scope - never break the request over it
}

// action: getAiSummaries (Levels 1-2) → { ok, summaries: { <Key or name>: {s, st, d} } }
function handleGetAiSummaries(p) {
  var accessLevel = parseInt(p.accessLevel || '3');
  if (accessLevel > 2) return { ok: false, error: 'Not authorized' };
  var data = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites').getDataRange().getValues();
  var h = data[0];
  var ni = h.indexOf('Name'), ki = h.indexOf('Key'), si = h.indexOf('AI Summary'),
      ti = h.indexOf('AI Status'), di = h.indexOf('AI Summary Date');
  if (si === -1) return { ok: true, summaries: {} };
  var out = {};
  var facts = {};
  try {
    var cache = CacheService.getScriptCache(), hit = cache.get('ai_facts_v1');
    if (hit) facts = JSON.parse(hit);
    else {
      var all = _aiSiteFacts();
      Object.keys(all).forEach(function(k) { var o = _aiFactsOut(all[k]); if (o) facts[k] = o; });
      try { cache.put('ai_facts_v1', JSON.stringify(facts), 600); } catch (e) {}
    }
  } catch (e) { Logger.log('getAiSummaries facts: ' + e.message); }
  for (var r = 1; r < data.length; r++) {
    var s = String(data[r][si] || '').trim();
    var id = (ki > -1 && String(data[r][ki] || '').trim()) || String(data[r][ni] || '').trim();
    var fo = facts[id.toLowerCase()];
    if (!s && !fo) continue;
    out[id] = { s: s, st: ti > -1 ? String(data[r][ti] || '') : '', d: di > -1 ? _aiFmtDate(data[r][di]) : '',
                n: String(data[r][ni] || '').trim() };
    if (fo) out[id].f = fo;
  }
  return { ok: true, summaries: out };
}

// action: runAiSummaries (Level 1) → runs ~25s of work, installs nightly trigger.
function handleRunAiSummaries(p) {
  var accessLevel = parseInt(p.accessLevel || '3');
  if (accessLevel !== 1) return { ok: false, error: 'Level 1 only' };
  if (!_aiApiKey()) return { ok: false, error: 'No Anthropic API key found. This deployment sees these Script Properties: ' + _aiPropNames() };
  try { if (!_aiTriggerInstalled()) installAiSummaryTrigger(); } catch (e) { Logger.log('ai trigger: ' + e.message); }
  var res = runAiSummaries(40000, p.force === true);
  res.trigger = _aiTriggerInstalled();
  return res;
}

// action: aiSummaryStatus (Level 1) → last run info for the Settings row.
function handleAiSummaryStatus(p) {
  var accessLevel = parseInt(p.accessLevel || '3');
  if (accessLevel !== 1) return { ok: false, error: 'Level 1 only' };
  var last = PropertiesService.getScriptProperties().getProperty('ai_summaries_last');
  return { ok: true, hasKey: !!_aiApiKey(), trigger: _aiTriggerInstalled(), last: last ? JSON.parse(last) : null };
}


// ══ ASK ROVER — chat over the sheets (v11.39, Levels 1-2) ═══════════════════
// Claude never counts rows itself: it calls the query_data tool, which runs an
// exact filter in this script and returns counts / rows / group totals. Claude
// then explains the result. The app shows the answer plus tappable matches.
// Private columns (Comments, Password, Ratings) are never exposed to the model.

var ASK_MODEL = 'claude-haiku-5-5';
var ASK_MAX_STEPS = 8;
var ASK_HIDE = {
  sites:  ['Comments', 'AI Summary Hash', 'Main Image', 'Image 2', 'Image 3', 'Helpful Image 1',
           'Helpful Image 2', 'Helpful Before Image', 'Schedule Contents'],
  humans: ['Comments', 'Rating 1', 'Rating 2', 'Rating 3', 'Password', 'Main Image', 'Home LatLng Src'],
  chores: ['Helpful Image 1', 'Helpful Image 2', 'Helpful Image 3', 'Helpful Image File', 'Helpful Video']
};

function _askFmt(v) {
  if (v instanceof Date) {
    var hm = Utilities.formatDate(v, 'America/Los_Angeles', 'H:mm');
    return Utilities.formatDate(v, 'America/Los_Angeles', 'M/d/yyyy') + (hm !== '0:00' ? ' ' + hm : '');
  }
  if (v === true) return 'TRUE';
  if (v === false) return 'FALSE';
  return v === null || v === undefined ? '' : String(v).trim();
}

// Loads the three tables as arrays of plain objects, with helpful derived fields.
function _askTables() {
  function load(id, tab, hide) {
    var data = SpreadsheetApp.openById(id).getSheetByName(tab).getDataRange().getValues();
    var h = data[0].map(function(x) { return String(x).trim(); });
    var rows = [];
    for (var r = 1; r < data.length; r++) {
      var o = {}, any = false;
      for (var c = 0; c < h.length; c++) {
        if (!h[c] || hide.indexOf(h[c]) > -1) continue;
        var v = _askFmt(data[r][c]);
        o[h[c]] = v;
        if (v) any = true;
      }
      if (any) rows.push(o);
    }
    return rows;
  }
  var sites = load(SITES_ID, 'Sites', ASK_HIDE.sites).filter(function(s) { return s['Name']; });
  var humans = load(HUMANS_ID, 'Humans', ASK_HIDE.humans);
  var chores = load(CHORES_ID, 'Chores', ASK_HIDE.chores);

  var nameByKey = {}, humanName = {};
  sites.forEach(function(s) { if (s['Key']) nameByKey[String(s['Key']).toLowerCase()] = s['Name']; });
  humans.forEach(function(p) {
    if (p['Email']) humanName[p['Email'].toLowerCase()] = p['Name'] || ((p['First Name'] || '') + ' ' + (p['Last Name'] || '')).trim();
  });
  var openBySite = {}, choreSite = function(v) { var k = String(v || '').toLowerCase(); return nameByKey[k] || v; };
  chores.forEach(function(c) {
    c['Site Name'] = choreSite(c['Site']);
    if (String(c['Status']).toLowerCase() === 'open') openBySite[c['Site Name']] = (openBySite[c['Site Name']] || 0) + 1;
    ['Asked of', 'Assigned to', 'Asked by'].forEach(function(f) {
      if (c[f] && humanName[c[f].toLowerCase()]) c[f + ' Name'] = humanName[c[f].toLowerCase()];
    });
  });
  sites.forEach(function(s) {
    var r1 = s['Ranger 1'] || '', r2 = s['Ranger 2'] || '';
    s['Has Ranger'] = (r1 || r2) ? 'yes' : 'no';
    s['Ranger Names'] = [r1 && (humanName[r1.toLowerCase()] || s['Ranger 1 Name'] || r1),
                         r2 && (humanName[r2.toLowerCase()] || s['Ranger 2  Name'] || s['Ranger 2 Name'] || r2)]
                        .filter(String).join(', ');
    s['Has PO'] = String(s['PO Number'] || '').trim() ? 'yes' : 'no';
    s['Has Garden Keeper'] = s['Garden Keeper'] ? 'yes' : 'no';
    s['Open Chores'] = String(openBySite[s['Name']] || 0);
  });
  humans.forEach(function(p) {
    var ks = String(p['School'] || '').split(new RegExp('\\s*,\\s*')).filter(String);
    p['School Names'] = ks.map(function(k) { return nameByKey[k.toLowerCase()] || k; }).join(', ');
    p['School Count'] = String(ks.length);
  });
  return { sites: sites, humans: humans, chores: chores };
}

// Column list + common values, so Claude knows what it can filter on.
function _askSchema(T) {
  var out = [];
  ['sites', 'humans', 'chores'].forEach(function(t) {
    var rows = T[t], cols = {};
    rows.forEach(function(r) { Object.keys(r).forEach(function(k) { cols[k] = true; }); });
    var lines = Object.keys(cols).map(function(k) {
      var counts = {}, filled = 0;
      rows.forEach(function(r) { var v = r[k]; if (v) { filled++; counts[v] = (counts[v] || 0) + 1; } });
      var distinct = Object.keys(counts);
      var note = filled + '/' + rows.length + ' filled';
      if (distinct.length && distinct.length <= 15 && distinct.every(function(v) { return v.length < 60; })) {
        note += '; values: ' + distinct.sort(function(a, b) { return counts[b] - counts[a]; })
          .map(function(v) { return '"' + v + '"(' + counts[v] + ')'; }).join(', ');
      }
      return '  - ' + k + ' [' + note + ']';
    });
    out.push(t + ' (' + rows.length + ' rows):\n' + lines.join('\n'));
  });
  return out.join('\n\n');
}

function _askNum(v) {
  var s = String(v || '').trim();
  var d = s.match(new RegExp('^(\\d{1,2})/(\\d{1,2})/(\\d{2,4})'));
  if (d) { var y = +d[3]; if (y < 100) y += 2000; return new Date(y, +d[1] - 1, +d[2]).getTime(); }
  var iso = s.match(new RegExp('^\\d{4}-\\d{2}-\\d{2}'));
  if (iso) return new Date(s.slice(0, 10) + 'T00:00:00').getTime();
  var n = parseFloat(s.replace(new RegExp('[$,]', 'g'), ''));
  return isNaN(n) ? null : n;
}

function _askMatch(row, f) {
  var raw = row[f.field];
  var v = String(raw === undefined ? '' : raw).trim();
  var lv = v.toLowerCase();
  var target = f.value === undefined || f.value === null ? '' : f.value;
  var vals = (Array.isArray(target) ? target : [target]).map(function(x) { return String(x).trim().toLowerCase(); });
  switch (f.op) {
    case 'is_empty':     return v === '';
    case 'not_empty':    return v !== '';
    case 'equals':       return vals.indexOf(lv) > -1;
    case 'not_equals':   return vals.indexOf(lv) === -1;
    case 'contains':     return vals.some(function(x) { return lv.indexOf(x) > -1; });
    case 'not_contains': return !vals.some(function(x) { return lv.indexOf(x) > -1; });
    case 'greater_than': case 'after': {
      var a = _askNum(v), b = _askNum(vals[0]); return a !== null && b !== null && a > b; }
    case 'less_than': case 'before': {
      var a2 = _askNum(v), b2 = _askNum(vals[0]); return a2 !== null && b2 !== null && a2 < b2; }
    default: throw new Error('Unknown op ' + f.op);
  }
}

function _askRunQuery(T, q, excludes) {
  var rows = T[q.table];
  if (!rows) return { error: 'table must be sites, humans or chores' };
  var excludedNames = [];
  if (!q.include_excluded && excludes && excludes.length) {
    var ex = excludes.filter(function(x) { return x.table === q.table; });
    if (ex.length) {
      rows = rows.filter(function(r) {
        var drop = ex.some(function(x) { try { return _askMatch(r, x); } catch (e) { return false; } });
        if (drop) excludedNames.push(r['Name'] || r['Task'] || r['Email'] || '?');
        return !drop;
      });
    }
  }
  var all = (q.filters || []), any = (q.any_of || []);
  var known = {};
  rows.forEach(function(r) { Object.keys(r).forEach(function(k) { known[k] = true; }); });
  var bad = all.concat(any).filter(function(f) { return !known[f.field]; }).map(function(f) { return f.field; });
  if (bad.length) return { error: 'Unknown field(s): ' + bad.join(', ') + '. Use exact names from the schema.' };
  var hits;
  try {
    hits = rows.filter(function(r) {
      return all.every(function(f) { return _askMatch(r, f); }) &&
             (!any.length || any.some(function(f) { return _askMatch(r, f); }));
    });
  } catch (e) { return { error: e.message }; }
  var res = { table: q.table, count: hits.length, of_total: rows.length };
  if (excludedNames.length) res.auto_excluded = excludedNames.slice(0, 20).join(', ') + ' (standing hint - not counted)';
  if (q.group_by) {
    var g = {};
    hits.forEach(function(r) { var k = r[q.group_by] || '(blank)'; g[k] = (g[k] || 0) + 1; });
    res.groups = g;
  }
  var idField = q.table === 'sites' ? 'Name' : q.table === 'humans' ? 'Name' : 'Task';
  var fields = (q.return_fields && q.return_fields.length) ? q.return_fields : [idField];
  if (fields.indexOf(idField) === -1) fields.unshift(idField);
  var limit = Math.min(Math.max(parseInt(q.limit || 30, 10) || 30, 1), 150);
  if (q.sort_by) {
    var dir = q.sort_desc ? -1 : 1;
    hits = hits.slice().sort(function(a, b) {
      var x = _askNum(a[q.sort_by]), y = _askNum(b[q.sort_by]);
      if (x !== null && y !== null) return (x - y) * dir;
      return String(a[q.sort_by] || '').localeCompare(String(b[q.sort_by] || '')) * dir;
    });
  }
  res.rows = hits.slice(0, limit).map(function(r) {
    var o = {}; fields.forEach(function(f) { if (r[f] !== undefined) o[f] = String(r[f]).slice(0, 300); }); return o;
  });
  if (hits.length > limit) res.note = 'Showing ' + limit + ' of ' + hits.length + ' rows; count is exact.';
  // For the app: keys/emails of every match so names can be tapped.
  res._links = hits.slice(0, 150).map(function(r) {
    return q.table === 'sites' ? { t: 's', k: r['Key'] || '', n: r['Name'] }
         : q.table === 'humans' ? { t: 'h', k: r['Email'] || '', n: r['Name'] || r['Email'] }
         : { t: 'c', k: r['ID'] || '', n: (r['Task'] || '') + (r['Site Name'] ? ' - ' + r['Site Name'] : '') };
  });
  return res;
}

var ASK_HINT_TOOL = {
  name: 'save_hint',
  description: 'Save a standing rule that Ladybug follows in ALL future conversations. Use ONLY when the person explicitly ' +
    'gives a correction or standing instruction ("don\'t count X", "from now on...", "remember that...", "X means Y"). ' +
    'Never save hints on your own initiative. Rewrite the hint as one clear sentence. If the rule is about leaving certain ' +
    'rows out of counts (test schools, closed sites, etc.), ALSO fill "exclude" so it is enforced automatically on every query.',
  input_schema: {
    type: 'object',
    properties: {
      hint: { type: 'string', description: 'One clear sentence, e.g. "Tomas Test Elementary is a test school - never count it."' },
      exclude: { type: 'object', description: 'Optional hard exclusion applied to every query on that table', properties: {
        table: { type: 'string', enum: ['sites', 'humans', 'chores'] },
        field: { type: 'string' },
        op: { type: 'string', enum: ['equals', 'contains', 'is_empty', 'not_empty'] },
        value: { type: 'string' }
      }, required: ['table', 'field', 'op'] }
    },
    required: ['hint']
  }
};

var ASK_TOOL = {
  name: 'query_data',
  description: 'Run an exact filter over one Ranger Rover table and get the true count, optional group totals, and matching rows. ' +
    'Always use this for any number or list - never estimate. Filters in "filters" are ANDed; filters in "any_of" are ORed (row must match at least one). ' +
    'Field names must match the schema exactly (case-sensitive). Text comparisons ignore case. Dates are M/D/YYYY.',
  input_schema: {
    type: 'object',
    properties: {
      table: { type: 'string', enum: ['sites', 'humans', 'chores'] },
      filters: { type: 'array', items: { type: 'object', properties: {
        field: { type: 'string' },
        op: { type: 'string', enum: ['is_empty', 'not_empty', 'equals', 'not_equals', 'contains', 'not_contains',
                                     'greater_than', 'less_than', 'before', 'after'] },
        value: { description: 'string, number, or array of strings (equals/contains match any)' }
      }, required: ['field', 'op'] } },
      any_of: { type: 'array', items: { type: 'object' }, description: 'Same shape as filters; ORed together' },
      group_by: { type: 'string', description: 'Field to total by, e.g. District' },
      return_fields: { type: 'array', items: { type: 'string' }, description: 'Extra columns to include in rows' },
      sort_by: { type: 'string' }, sort_desc: { type: 'boolean' },
      limit: { type: 'integer', description: 'Max rows returned (default 30, max 150). Count is always exact.' },
      include_excluded: { type: 'boolean', description: 'Only true if the person explicitly asks to include rows that standing hints exclude (e.g. test schools).' }
    },
    required: ['table']
  }
};

function _askSystem(T, me, hints) {
  var schema;
  var cache = CacheService.getScriptCache();
  schema = cache.get('ask_schema_v1');
  if (!schema) { schema = _askSchema(T); try { cache.put('ask_schema_v1', schema, 600); } catch (e) {} }
  return 'You are Ladybug, the data assistant inside Ranger Rover, the operations app for Enrich LA\'s school garden ' +
    'Garden Rangers program in Los Angeles. You are talking with ' + me + ' (staff). Today is ' +
    Utilities.formatDate(new Date(), 'America/Los_Angeles', 'EEEE M/d/yyyy') + '.\n\n' +
    'RULES\n' +
    '- Every number or list MUST come from query_data. Never guess counts. Run several queries when a question has parts.\n' +
    '- "Active" schools usually means sites Type = "Active Ranger Program" - check the Type values in the schema. If a ' +
    'question is ambiguous (e.g. all sites vs only active ones), answer the most useful reading and say which you used.\n' +
    '- Derived site fields: Has Ranger (yes/no = Ranger 1 or Ranger 2 filled), Has PO (yes/no = PO Number filled), ' +
    'Has Garden Keeper, Ranger Names, Open Chores (count). Humans: School Names, School Count. Chores: Site Name.\n' +
    '- Sites "Ranger 1"/"Ranger 2"/"Garden Keeper" hold emails; use Ranger Names or the "... Name" columns to match people by name (contains).\n' +
    '- Answer briefly and directly: lead with the numbers, then a short list if under ~12 items. The app shows the full ' +
    'tappable list of matches from your LAST query below your answer, so make your last query the list the person most likely wants to see.\n' +
    '- Plain text only, no markdown tables or headings. Short bullet lines with "- " are fine.\n' +
    '- If the data cannot answer the question, say so and suggest what could.\n\n' +
    '- When the person gives a correction or standing instruction, call save_hint (then continue answering). ' +
    'Results include "auto_excluded" when a standing hint removed rows - mention it briefly the first time it matters.\n\n' +
    (hints && hints.length ? 'STANDING HINTS FROM STAFF (always follow these; exclusions are already applied automatically):\n' +
      hints.map(function(h, i) { return (i + 1) + '. ' + h.hint; }).join('\n') + '\n\n' : '') +
    'DATA SCHEMA (column [filled/total; common values]):\n' + schema;
}

function _askCall(apiKey, system, messages) {
  var resp = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
    payload: JSON.stringify({ model: ASK_MODEL, max_tokens: 2048, system: system, tools: [ASK_TOOL, ASK_HINT_TOOL], messages: messages })
  });
  var code = resp.getResponseCode();
  if (code >= 300) throw new Error('Claude API HTTP ' + code + ': ' + resp.getContentText().slice(0, 200));
  return JSON.parse(resp.getContentText());
}

// action: askRover { accessLevel, email, question, history:[{role,text}] }
function handleAskRover(p) {
  var lvl = parseInt(p.accessLevel || '3', 10);
  if (!_askRoverAuthorized(lvl)) return { ok: false, error: 'Ladybug is not turned on for your access level.' };
  var question = String(p.question || '').trim().slice(0, 1000);
  if (!question) return { ok: false, error: 'Empty question' };
  var apiKey = _aiApiKey();
  if (!apiKey) return { ok: false, error: 'No Anthropic API key in Script Properties.' };

  var t0 = Date.now();
  var T = _askTables();
  var hints = _askLoadHints();
  var excludes = hints.filter(function(h) { return h.exclude; }).map(function(h) { return h.exclude; });
  var system = _askSystem(T, p.email || 'a staff member', hints) +
    (_askHintsAuthorized(lvl) ? '' : '\n\nThis person may NOT save hints: if they give a standing rule, follow it for this conversation only and say a Level 1 admin can make it permanent.');
  var savedHints = [];
  var messages = [];
  (p.history || []).slice(-8).forEach(function(h) {
    var txt = String(h.text || '').slice(0, 1500);
    if (!txt) return;
    var role = h.role === 'assistant' ? 'assistant' : 'user';
    if (messages.length && messages[messages.length - 1].role === role) {
      messages[messages.length - 1].content += '\n' + txt;
    } else messages.push({ role: role, content: txt });
  });
  if (messages.length && messages[0].role !== 'user') messages.shift();
  if (messages.length && messages[messages.length - 1].role === 'user') messages.pop();
  messages.push({ role: 'user', content: question });

  var lastLinks = null, lastTable = '', lastCount = null, queries = 0, usageIn = 0, usageOut = 0;
  for (var step = 0; step < ASK_MAX_STEPS; step++) {
    var body = _askCall(apiKey, system, messages);
    if (body.usage) { usageIn += body.usage.input_tokens || 0; usageOut += body.usage.output_tokens || 0; }
    var content = body.content || [];
    var toolUses = content.filter(function(c) { return c.type === 'tool_use'; });
    if (!toolUses.length || body.stop_reason !== 'tool_use') {
      var answer = content.filter(function(c) { return c.type === 'text'; }).map(function(c) { return c.text; }).join('\n').trim();
      try {
        logActivity(p.email || '', 'asked Ladybug', question.slice(0, 120), 'ai', '');
      } catch (e) {}
      return { ok: true, answer: answer || '(No answer - try rephrasing.)', links: lastLinks, linkTable: lastTable,
               linkCount: lastCount, queries: queries, ms: Date.now() - t0, tokens: { in: usageIn, out: usageOut },
               savedHints: savedHints, hintCount: hints.length + savedHints.length };
    }
    messages.push({ role: 'assistant', content: content });
    var results = toolUses.map(function(tu) {
      if (tu.name === 'save_hint') {
        var hr = _askSaveHint(T, tu.input || {}, p.email || '', lvl);
        if (hr.ok) {
          savedHints.push(hr.hint);
          if (hr.exclude) excludes.push(hr.exclude);
        }
        return { type: 'tool_result', tool_use_id: tu.id, content: JSON.stringify(hr), is_error: !hr.ok };
      }
      queries++;
      var res = _askRunQuery(T, tu.input || {}, excludes);
      if (!res.error) { lastLinks = res._links; lastTable = res.table; lastCount = res.count; }
      var forModel = {}; Object.keys(res).forEach(function(k) { if (k !== '_links') forModel[k] = res[k]; });
      return { type: 'tool_result', tool_use_id: tu.id, content: JSON.stringify(forModel), is_error: !!res.error };
    });
    messages.push({ role: 'user', content: results });
    if (Date.now() - t0 > 50000) break;
  }
  return { ok: false, error: 'That question took too many steps - try asking it in smaller pieces.' };
}

// Run by hand in the editor to test without the app.
function askRoverTest() {
  var r = handleAskRover({ accessLevel: 1, email: 'tomasogrady@enrichla.org',
    question: 'How many schools are without purchase orders? And of them, how many are without Rangers?' });
  Logger.log(JSON.stringify(r, null, 1).slice(0, 4000));
}


// ── Ask Rover hints: tab "Ask Rover Hints" in the Sites spreadsheet ──────────
// Edit freely in the sheet: set Active to FALSE to switch a hint off. An
// Exclude rule (Table/Field/Op/Value) is applied as a hard filter on every query.
var ASK_HINTS_TAB = 'Ask Rover Hints';
var ASK_HINT_COLS = ['ID', 'Hint', 'Active', 'Exclude Table', 'Exclude Field', 'Exclude Op', 'Exclude Value', 'Added By', 'Added On'];

function _askHintsSheet() {
  var ss = SpreadsheetApp.openById(SITES_ID);
  var sh = ss.getSheetByName(ASK_HINTS_TAB);
  if (!sh) {
    sh = ss.insertSheet(ASK_HINTS_TAB);
    sh.getRange(1, 1, 1, ASK_HINT_COLS.length).setValues([ASK_HINT_COLS]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.setColumnWidth(2, 520);
  }
  return sh;
}

function _askLoadHints() {
  try {
    var sh = SpreadsheetApp.openById(SITES_ID).getSheetByName(ASK_HINTS_TAB);
    if (!sh || sh.getLastRow() < 2) return [];
    var data = sh.getDataRange().getValues(), h = data[0];
    var ix = {}; h.forEach(function(k, i) { ix[String(k).trim()] = i; });
    var out = [];
    for (var r = 1; r < data.length; r++) {
      var row = data[r];
      var hint = String(row[ix['Hint']] || '').trim();
      var act = row[ix['Active']];
      if (!hint || act === false || String(act).toUpperCase() === 'FALSE') continue;
      var o = { id: String(row[ix['ID']] || ''), hint: hint, by: String(row[ix['Added By']] || ''),
                on: _askFmt(row[ix['Added On']]) };
      var et = String(row[ix['Exclude Table']] || '').trim().toLowerCase();
      var ef = String(row[ix['Exclude Field']] || '').trim();
      if (et && ef) o.exclude = { table: et, field: ef, op: String(row[ix['Exclude Op']] || 'equals').trim(),
                                  value: String(row[ix['Exclude Value']] || '').trim() };
      out.push(o);
    }
    return out;
  } catch (e) { Logger.log('_askLoadHints: ' + e.message); return []; }
}

// Nav Visibility toggles (Settings): 'ask_rover' (opt-out) and 'ask_hints_add' (opt-in).
function _askLevelList(lvl) {
  try {
    var raw = PropertiesService.getScriptProperties().getProperty('app_settings');
    var vis = (raw ? JSON.parse(raw) : {}).navVisibility || {};
    var arr = vis[String(lvl)];
    return Array.isArray(arr) ? arr : null;
  } catch (e) { return null; }
}
function _askRoverAuthorized(lvl) {
  if (lvl === 1) return true;
  if (lvl !== 2) return false;
  var arr = _askLevelList(2);
  return !arr || !arr.length || arr.indexOf('ask_rover') !== -1;
}
function _askHintsAuthorized(lvl) {
  if (lvl === 1) return true;
  if (lvl !== 2) return false;
  var arr = _askLevelList(2);
  return !!arr && arr.indexOf('ask_hints_add') !== -1;
}

function _askSaveHint(T, inp, email, lvl) {
  if (!_askHintsAuthorized(lvl)) return { ok: false, error: 'This person does not have permission to save hints (Settings > Nav Visibility > Ask Rover: Add Hints). Tell them to ask Tomas.' };
  var hint = String(inp.hint || '').trim().slice(0, 500);
  if (!hint) return { ok: false, error: 'Empty hint' };
  var ex = inp.exclude && inp.exclude.table && inp.exclude.field ? inp.exclude : null;
  if (ex) {
    var rows = T[ex.table];
    if (!rows) return { ok: false, error: 'Unknown table ' + ex.table };
    var known = rows.some(function(r) { return Object.prototype.hasOwnProperty.call(r, ex.field); });
    if (!known) return { ok: false, error: 'Unknown field ' + ex.field + ' - use exact schema names.' };
    ex = { table: ex.table, field: ex.field, op: ex.op || 'equals', value: String(ex.value || '') };
    var n = 0; rows.forEach(function(r) { try { if (_askMatch(r, ex)) n++; } catch (e) {} });
    if (!n) return { ok: false, error: 'That exclusion matches no rows - check the exact name with query_data first.' };
    if (n > rows.length / 2) return { ok: false, error: 'That exclusion would remove ' + n + ' of ' + rows.length + ' rows - too broad; ask the person to confirm a narrower rule.' };
  }
  var sh = _askHintsSheet();
  var id = Utilities.getUuid().slice(0, 8);
  sh.appendRow([id, hint, true, ex ? ex.table : '', ex ? ex.field : '', ex ? ex.op : '', ex ? ex.value : '', email, new Date()]);
  return { ok: true, hint: hint, exclude: ex, id: id };
}

// action: askRoverHints (Levels 1-2) → list active hints
function handleAskRoverHints(p) {
  var lvl = parseInt(p.accessLevel || '3', 10);
  if (lvl > 2) return { ok: false, error: 'Not authorized' };
  return { ok: true, hints: _askLoadHints() };
}

// action: askRoverHintOff (Level 1) → set Active = FALSE for a hint ID
function handleAskRoverHintOff(p) {
  if (!_askHintsAuthorized(parseInt(p.accessLevel || '3', 10))) return { ok: false, error: 'No permission to change hints' };
  var sh = SpreadsheetApp.openById(SITES_ID).getSheetByName(ASK_HINTS_TAB);
  if (!sh) return { ok: false, error: 'No hints sheet' };
  var data = sh.getDataRange().getValues(), h = data[0];
  var ii = h.indexOf('ID'), ai = h.indexOf('Active');
  for (var r = 1; r < data.length; r++) {
    if (String(data[r][ii]) === String(p.id)) { sh.getRange(r + 1, ai + 1).setValue(false); return { ok: true }; }
  }
  return { ok: false, error: 'Hint not found' };
}


// ══════════════════════════════════════════════════════════════════════════════
// ── HR / HIRING (v11.51) ─────────────────────────────────────────────────────
// Human Resources spreadsheet (Drive folder HR), tab "Positions" = one row per
// job posting ("campaign"). Two public pages:
//   job.html?p=<ID>    the posting itself (Apply Link column - the link you share)
//   apply.html?p=<ID>  ONE application form for every posting, pre-set to that
//                      posting (Form Location column; can be overridden later,
//                      e.g. when the form moves to the new website)
// A submitted application becomes a Humans row with Role = Ranger Applicant
// (no Access Level, so they cannot sign in). Email is the key: if the email is
// already in Humans the application is appended to that person instead.
// Pitch -> Comments (stamped), resume -> HR/Resumes + Resume column, photo ->
// Humans images folder + Main Image column. Levels 1-2 create/edit postings
// from Operations > Humans.
// ══════════════════════════════════════════════════════════════════════════════
const HR_ID            = '1XWq8SMAl0_FijkhyAZ_vrS4-vvC9LHwS0zfblg0UXY8';
const HR_FOLDER        = '1vQ7MsqJ5PeDGoA17vW6NHJ0rxxdSYPAu';
const HR_BASE_URL      = 'https://tomasogrady-hub.github.io/ranger-rover/';
const HR_APP_URL       = HR_BASE_URL;
const HR_DEFAULT_NOTIFY = 'tomasogrady@enrichla.org';
const HR_APPLICANT_ROLE = 'Ranger Applicant';
const HR_POS_COLS = ['ID', 'Name of Position Internal', 'Date', 'Public Title', 'Public Description',
                     'Status', 'Location', 'Schedule', 'Pay', 'Requirements', 'Notify Email',
                     'Applications', 'Apply Link', 'FAQ', 'Position Description', 'When', 'Form Location', 'Photos',
                     'Media Top 1', 'Media Top 2', 'Media Bottom 1', 'Media Bottom 2',
                     'Additional Public Heading'];
// Columns the app never lets people type into (system-maintained).
const HR_POS_SYSTEM = ['Applications', 'Apply Link'];
const HR_MAX_RESUME_BYTES = 6 * 1024 * 1024;
const HR_MAX_PHOTO_BYTES  = 4 * 1024 * 1024;

function _hrPostingUrl(id) { return HR_BASE_URL + 'job.html?p=' + encodeURIComponent(id); }
function _hrFormUrl(id)    { return HR_BASE_URL + 'apply.html?p=' + encodeURIComponent(id); }

function _hrPosSheet() {
  var ss = SpreadsheetApp.openById(HR_ID);
  return ss.getSheetByName('Positions') || ss.insertSheet('Positions');
}

// Adds any missing Positions columns to the right of the existing ones.
function _hrEnsurePosCols(sheet) {
  var lastCol = Math.max(sheet.getLastColumn(), 1);
  var h = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(function(x) { return String(x).trim(); });
  if (h.length === 1 && h[0] === '') h = [];
  var added = false;
  HR_POS_COLS.forEach(function(c) { if (h.indexOf(c) === -1) { h.push(c); added = true; } });
  if (added) {
    sheet.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return h;
}

function _hrIsOpen(status) {
  var s = String(status || '').trim().toLowerCase();
  return s === '' || s === 'open' || s === 'active' || s === 'posted';
}

function _hrReadPositions() {
  var sheet = _hrPosSheet();
  var data = sheet.getDataRange().getValues();
  if (data.length < 1) return { sheet: sheet, h: [], rows: [] };
  var h = data[0].map(function(x) { return String(x).trim(); });
  var rows = [];
  for (var r = 1; r < data.length; r++) {
    var o = { _row: r + 1 };
    h.forEach(function(k, i) { if (k) o[k] = data[r][i]; });
    if (!String(o['ID'] || '').trim()) continue;
    rows.push(o);
  }
  return { sheet: sheet, h: h, rows: rows };
}

function _hrFmtDate(d) {
  return d instanceof Date ? Utilities.formatDate(d, 'America/Los_Angeles', 'MMM d, yyyy') : String(d || '');
}

function _hrPublicPos(o) {
  var id = String(o['ID'] || '').trim();
  return {
    id:           id,
    title:        String(o['Public Title'] || o['Name of Position Internal'] || '').trim(),
    heading:      String(o['Additional Public Heading'] || '').trim(),
    description:  String(o['Public Description'] || ''),
    positionDescription: String(o['Position Description'] || ''),
    faq:          String(o['FAQ'] || ''),
    when:         String(o['When'] instanceof Date ? _hrFmtDate(o['When']) : (o['When'] || '')),
    location:     String(o['Location'] || ''),
    schedule:     String(o['Schedule'] || ''),
    pay:          String(o['Pay'] || ''),
    requirements: String(o['Requirements'] || ''),
    photos:       String(o['Photos'] || '').split(/[\s,]+/).filter(function(u) { return /^https?:/i.test(u); }).slice(0, 2),
    media:        _pmForPosting(o),
    date:         _hrFmtDate(o['Date']),
    open:         _hrIsOpen(o['Status']),
    postingUrl:   _hrPostingUrl(id),
    formUrl:      String(o['Form Location'] || '').trim() || _hrFormUrl(id)
  };
}

// Photos on a public job posting must be viewable by anyone: Drive images are switched to
// "anyone with the link" and written as lh3 URLs; other URLs (Cloudinary uploads) pass through.
function _hrPublicPhotos(v) {
  var out = [];
  String(v || '').split(/[\s,]+/).forEach(function(u) {
    if (!/^https?:/i.test(u) || out.length >= 2) return;
    var m = u.match(/(?:lh3\.googleusercontent\.com\/d\/|drive\.google\.com\/file\/d\/|[?&]id=)([-\w]{20,})/);
    if (m) {
      try { DriveApp.getFileById(m[1]).setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) { Logger.log('photo share: ' + e.message); }
      u = 'https://lh3.googleusercontent.com/d/' + m[1];
    }
    if (out.indexOf(u) === -1) out.push(u);
  });
  return out.join('\n');
}
function _hrClearPosCache() {
  try {
    var c = CacheService.getScriptCache();
    var keys = ['hr_pos_v3__all'];
    _hrReadPositions().rows.forEach(function(o) { keys.push('hr_pos_v3_' + String(o['ID']).trim().toLowerCase()); });
    c.removeAll(keys);
  } catch (e) {}
}

// Public: always returns the open postings (for the form's position picker),
// plus one posting by id when asked. Cached 5 min for speed.
function handlePublicGetPositions(p) {
  var id = String(p.id || '').trim().toLowerCase();
  var cache = CacheService.getScriptCache();
  var ck = 'hr_pos_v3_' + (id || '_all');
  var hit = cache.get(ck);
  if (hit) { try { return JSON.parse(hit); } catch (e) {} }
  var all = _hrReadPositions().rows.map(_hrPublicPos);
  var out = { ok: true, hr: 2, positions: all.filter(function(x) { return x.open; }) };
  if (id) {
    var one = all.filter(function(x) { return x.id.toLowerCase() === id; })[0];
    if (one) out.position = one; else out.notFound = true;
  }
  // Big headline for the public pages. With nothing open, the newest posting that
  // has one still supplies it ("no openings right now, but...").
  var pool = out.positions.length ? out.positions : all.slice().reverse();
  out.heading = (pool.filter(function(x) { return x.heading; })[0] || {}).heading || '';
  try { cache.put(ck, JSON.stringify(out), 300); } catch (e) {}
  return out;
}

// Admin (Levels 1-2): every posting with every column, for the Operations > Humans page.
function handleGetPositions(p) {
  if (parseInt(p.accessLevel || '3') > 2) return { ok: false, error: 'Not authorized' };
  var sheet = _hrPosSheet();
  _hrEnsurePosCols(sheet);
  _hrMoveOldResumes();
  var d = _hrReadPositions();
  var ai = d.h.indexOf('Apply Link'), fi = d.h.indexOf('Form Location');
  var rows = d.rows.map(function(o) {
    var id = String(o['ID']).trim();
    // Keep the two link columns filled in (Apply Link = the posting page you share).
    var want = _hrPostingUrl(id);
    if (ai > -1 && String(o['Apply Link'] || '') !== want) { d.sheet.getRange(o._row, ai + 1).setValue(want); o['Apply Link'] = want; }
    if (fi > -1 && !String(o['Form Location'] || '').trim()) { d.sheet.getRange(o._row, fi + 1).setValue(_hrFormUrl(id)); o['Form Location'] = _hrFormUrl(id); }
    var vals = {};
    d.h.forEach(function(k) { if (k) vals[k] = o[k] instanceof Date ? _hrFmtDate(o[k]) : String(o[k] == null ? '' : o[k]); });
    return { id: id, values: vals, open: _hrIsOpen(o['Status']),
             postingUrl: _hrPostingUrl(id), formUrl: String(o['Form Location'] || '').trim() || _hrFormUrl(id) };
  });
  return { ok: true, headers: d.h.filter(String), system: HR_POS_SYSTEM.concat(['ID', 'Date']), positions: rows,
           resumeFolderUrl: 'https://drive.google.com/drive/folders/' + HR_RESUME_FOLDER };
}

// Short ID from the title: "Garden Keeper - Fall" -> GK-2611 (yyMM), -2/-3... if taken.
function _hrNewId(title, existing) {
  var words = String(title || 'Position').replace(/[^A-Za-z ]/g, ' ').split(/\s+/).filter(function(w) {
    return w && ['a', 'an', 'the', 'and', 'of', 'for', 'to', 'at', 'in'].indexOf(w.toLowerCase()) === -1;
  });
  var pre = (words.slice(0, 2).map(function(w) { return w.charAt(0); }).join('') || 'PO').toUpperCase();
  var base = pre + '-' + Utilities.formatDate(new Date(), 'America/Los_Angeles', 'yyMM');
  var id = base, n = 2;
  while (existing.indexOf(id.toLowerCase()) > -1) id = base + '-' + (n++);
  return id;
}

// Admin (Levels 1-2): create a new posting row or update an existing one.
// p.id = existing ID to update (blank = new); p.values = { column: value }.
function handleSavePosition(p) {
  if (parseInt(p.accessLevel || '3') > 2) return { ok: false, error: 'Not authorized' };
  var vals = p.values || {};
  var title = String(vals['Public Title'] || vals['Name of Position Internal'] || '').trim();
  if (!title) return { ok: false, error: 'Please give the posting a Public Title.' };
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var sheet = _hrPosSheet();
    var h = _hrEnsurePosCols(sheet);
    var d = _hrReadPositions();
    var ids = d.rows.map(function(o) { return String(o['ID']).trim().toLowerCase(); });
    var editId = String(p.id || '').trim();
    var skip = HR_POS_SYSTEM.concat(['ID', 'Date']);
    if (!editId) {
      var newId = String(vals['ID'] || '').trim().replace(/\s+/g, '-').toUpperCase();
      if (newId && ids.indexOf(newId.toLowerCase()) > -1) return { ok: false, error: 'ID ' + newId + ' is already used.' };
      if (!newId) newId = _hrNewId(title, ids);
      var row = h.map(function(c) {
        if (c === 'ID') return newId;
        if (c === 'Date') return new Date();
        if (c === 'Applications') return 0;
        if (c === 'Apply Link') return _hrPostingUrl(newId);
        if (c === 'Form Location') return String(vals[c] || '').trim() || _hrFormUrl(newId);
        if (c === 'Status') return String(vals[c] || '').trim() || 'Open';
        if (c === 'Notify Email') return String(vals[c] || '').trim() || HR_DEFAULT_NOTIFY;
        if (c === 'Photos') return _hrPublicPhotos(vals[c]);
        return vals.hasOwnProperty(c) ? vals[c] : '';
      });
      sheet.appendRow(row);
      logActivity(p.actor || '', 'created job posting', title, 'posting', newId);
      _hrClearPosCache();
      _hrSyncRole(vals);
      return { ok: true, id: newId, created: true };
    }
    var o = d.rows.filter(function(x) { return String(x['ID']).trim().toLowerCase() === editId.toLowerCase(); })[0];
    if (!o) return { ok: false, error: 'Posting ' + editId + ' not found.' };
    var cur = sheet.getRange(o._row, 1, 1, h.length).getValues()[0];
    h.forEach(function(c, i) {
      if (!c || skip.indexOf(c) > -1 || !vals.hasOwnProperty(c)) return;
      var v = vals[c];
      if (c === 'Form Location' && !String(v || '').trim()) v = _hrFormUrl(editId);
      if (c === 'Photos') v = _hrPublicPhotos(v);
      cur[i] = v;
    });
    sheet.getRange(o._row, 1, 1, h.length).setValues([cur]);
    logActivity(p.actor || '', 'edited job posting', title, 'posting', editId);
    _hrClearPosCache();
    _hrSyncRole(vals);
    return { ok: true, id: editId };
  } finally {
    lock.releaseLock();
  }
}

// All resumes live in one place: the existing "Resumes and Pictures" folder
// (team@ Drive), alongside the resumes that were collected before the form.
const HR_RESUME_FOLDER = '1XY4kQGCh8J5PqjhGNUqP98MSWf_ANGFJ';
// A posting's Public Title / Public Description / Requirements become that
// role's defaults on the Roles tab (Role Name Public / Public Description /
// Requirements), so the next posting for the role starts from them.
function _hrSyncRole(vals) {
  try {
    var role = String(vals['Name of Position Internal'] || '').trim();
    if (!role) return;
    var sh = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Roles');
    if (!sh) return;
    var data = sh.getDataRange().getValues(), h = data[0];
    var ni = h.indexOf('Role'); if (ni === -1) ni = 0;
    var map = { 'Role Name Public': vals['Public Title'], 'Public Description': vals['Public Description'], 'Requirements': vals['Requirements'] };
    for (var r = 1; r < data.length; r++) {
      if (String(data[r][ni]).trim().toLowerCase() !== role.toLowerCase()) continue;
      Object.keys(map).forEach(function(col) {
        var v = String(map[col] == null ? '' : map[col]).trim();
        var ci = _rolesCol(h, col);
        if (!v) return;
        if (ci === -1) { h.push(col); ci = h.length - 1; sh.getRange(1, ci + 1).setValue(col); }
        if (String(data[r][ci] || '').trim() !== v) sh.getRange(r + 1, ci + 1).setValue(v);
      });
      return;
    }
  } catch (e) { Logger.log('_hrSyncRole: ' + e.message); }
}

// Admin (Levels 1-2): remove a posting row. Applicants keep their Humans rows.
function handleDeletePosition(p) {
  if (parseInt(p.accessLevel || '3') > 2) return { ok: false, error: 'Not authorized' };
  var id = String(p.id || '').trim();
  if (!id) return { ok: false, error: 'No posting given' };
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var d = _hrReadPositions();
    var o = d.rows.filter(function(x) { return String(x['ID']).trim().toLowerCase() === id.toLowerCase(); })[0];
    if (!o) return { ok: false, error: 'Posting ' + id + ' not found.' };
    var title = String(o['Public Title'] || o['Name of Position Internal'] || id);
    _hrClearPosCache();
    d.sheet.deleteRow(o._row);
    logActivity(p.actor || '', 'deleted job posting', title, 'posting', id);
    return { ok: true };
  } finally { lock.releaseLock(); }
}

function _hrResumeFolder() {
  return DriveApp.getFolderById(HR_RESUME_FOLDER);
}

// One-time: move anything the form saved into HR/Resumes (v11.50-v11.63) over
// to Resumes and Pictures. Runs automatically from getPositions; safe to repeat.
function _hrMoveOldResumes() {
  var props = PropertiesService.getScriptProperties();
  if (props.getProperty('hr_resumes_moved_v1')) return;
  try {
    var dest = _hrResumeFolder();
    var it = DriveApp.getFolderById(HR_FOLDER).getFoldersByName('Resumes');
    while (it.hasNext()) {
      var files = it.next().getFiles();
      while (files.hasNext()) { files.next().moveTo(dest); }
    }
    props.setProperty('hr_resumes_moved_v1', '1');
  } catch (e) { Logger.log('_hrMoveOldResumes: ' + e.message); }
}

// Finds the Roles tab entry for Ranger Applicant (exact sheet spelling), adding it if missing.
function _hrApplicantRole() {
  try {
    var roles = getRoles();
    for (var i = 0; i < roles.length; i++) {
      if (roles[i].name.toLowerCase() === HR_APPLICANT_ROLE.toLowerCase()) return roles[i].name;
    }
    var sh = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Roles');
    if (sh) sh.appendRow([HR_APPLICANT_ROLE, 'Applied to be a Garden Ranger through the online application form']);
  } catch (e) {}
  return HR_APPLICANT_ROLE;
}

function _hrClean(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max || 500);
}

// Public: submit an application.
function handlePublicApply(p) {
  // Honeypot - bots fill hidden "website" field; pretend success.
  if (String(p.website || '').trim()) return { ok: true, hr: 2 };

  var first = _hrClean(p.firstName, 60), last = _hrClean(p.lastName, 60);
  var email = _hrClean(p.email, 120).toLowerCase();
  var mobile = _hrClean(p.mobile, 30);
  var pitch = _hrClean(p.pitch, 4000).replace(new RegExp('\\r', 'g'), '').replace(new RegExp('\\n\\s*\\n+', 'g'), '\n');
  var posId = _hrClean(p.positionId, 40);
  var smsOk = (p.smsConsent === true || p.smsConsent === 'true');
  if (!first || !last) return { ok: false, hr: 2, error: 'Please enter your first and last name.' };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { ok: false, hr: 2, error: 'Please enter a valid email address.' };
  if (mobile.replace(/\D/g, '').length < 10) return { ok: false, hr: 2, error: 'Please enter a mobile number we can reach you at.' };
  if (pitch.length < 20) return { ok: false, hr: 2, error: 'Please tell us a little more about yourself (a few sentences).' };
  if (!(p.resume && p.resume.base64)) return { ok: false, hr: 2, error: 'Please attach your resume.' };
  if (!(p.photo && p.photo.base64)) return { ok: false, hr: 2, error: 'Please add a photo of yourself.' };

  // Throttle repeat submits from the same email (double-taps, retries).
  var cache = CacheService.getScriptCache();
  if (cache.get('hr_apply_' + email)) return { ok: true, hr: 2, duplicate: true };

  // Position
  var pos = null, posData = _hrReadPositions();
  if (posId) {
    pos = posData.rows.filter(function(o) { return String(o['ID']).trim().toLowerCase() === posId.toLowerCase(); })[0] || null;
  }
  if (pos && !_hrIsOpen(pos['Status'])) return { ok: false, hr: 2, error: 'Sorry - this posting is no longer accepting applications.' };
  var posTitle = pos ? String(pos['Public Title'] || pos['Name of Position Internal'] || posId) : 'General application';
  var posKey = pos ? String(pos['ID']).trim() : '';
  var notifyTo = pos && String(pos['Notify Email'] || '').trim() ? String(pos['Notify Email']).trim() : HR_DEFAULT_NOTIFY;

  // Files are saved before taking the lock (Drive is the slow part).
  var resumeUrl = '', photoUrl = '';
  if (p.resume && p.resume.base64) {
    try {
      var bytes = Utilities.base64Decode(String(p.resume.base64));
      if (bytes.length > HR_MAX_RESUME_BYTES) return { ok: false, hr: 2, error: 'Resume file is too large (6 MB max).' };
      var mime = String(p.resume.mimeType || 'application/pdf');
      var orig = String(p.resume.fileName || '');
      var extM = orig.match(/\.([A-Za-z0-9]{2,5})$/);
      var ext = extM ? '.' + extM[1].toLowerCase() : (/pdf/i.test(mime) ? '.pdf' : /word|officedocument/i.test(mime) ? '.docx' : '.jpg');
      if (['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png', '.heic', '.rtf', '.txt', '.odt', '.pages'].indexOf(ext) === -1) {
        return { ok: false, hr: 2, error: 'Please upload your resume as a PDF, Word file, or photo.' };
      }
      var fname = _humanFileNamePrefix(first, last) + 'Resume' + _humanFileDateStamp() + ext;
      var file = _hrResumeFolder().createFile(Utilities.newBlob(bytes, mime, fname));
      file.setDescription('Application: ' + posTitle + (posKey ? ' (' + posKey + ')' : '') + ' - ' + email);
      resumeUrl = file.getUrl();
    } catch (fe) { Logger.log('handlePublicApply resume save failed: ' + fe.message); }
  }
  if (p.photo && p.photo.base64) {
    try {
      var pb = Utilities.base64Decode(String(p.photo.base64));
      if (pb.length <= HR_MAX_PHOTO_BYTES) {
        // Same naming + public-image URL format as handleUploadHumanImage (Main Image column).
        var pname = _humanFileNamePrefix(first, last) + 'MainImage' + _humanFileDateStamp() + '.jpg';
        var pf = DriveApp.getFolderById(HUMANS_IMG_FOLDER).createFile(Utilities.newBlob(pb, 'image/jpeg', pname));
        pf.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        photoUrl = 'https://lh3.googleusercontent.com/d/' + pf.getId();
      }
    } catch (pe) { Logger.log('handlePublicApply photo save failed: ' + pe.message); }
  }

  var role = _hrApplicantRole();
  var today = Utilities.formatDate(new Date(), 'America/Los_Angeles', 'MMM d, yyyy');
  var fullName = (first + ' ' + last).trim();
  var stamp = ' [added by ' + fullName + ', ' + role + ', ' + today + ' - via application form]';

  // Application details paragraph
  var det = [];
  det.push('Applied for: ' + posTitle + (posKey ? ' (' + posKey + ')' : ''));
  var avail = Array.isArray(p.availability) ? p.availability.map(function(x) { return _hrClean(x, 20); }).filter(String) : [];
  if (avail.length) det.push('Available days: ' + avail.join(', '));
  var timeOfDay = _hrClean(p.timeOfDay, 60); if (timeOfDay) det.push('Times: ' + timeOfDay);
  var start = _hrClean(p.startDate, 60); if (start) det.push('Can start: ' + start);
  var areas = _hrClean(p.areas, 300); if (areas) det.push('Areas they can cover: ' + areas);
  var exp = _hrClean(p.experience, 1500).replace(new RegExp('\\s*\\n+\\s*', 'g'), ' / '); if (exp) det.push('Experience: ' + exp);
  var langs = _hrClean(p.languages, 200); if (langs) det.push('Languages: ' + langs);
  if (p.hasCar === true || p.hasCar === 'yes') det.push('Has reliable transportation: Yes');
  else if (p.hasCar === false || p.hasCar === 'no') det.push('Has reliable transportation: No');
  var heard = _hrClean(p.howHeard, 200); if (heard) det.push('Heard about us: ' + heard);
  if (resumeUrl) det.push('Resume: ' + resumeUrl);
  var block = 'APPLICATION - ' + posTitle + '\n' + pitch + stamp + '\n\n' + det.join('\n') + stamp;

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  var existing = false, existingRole = '';
  try {
    var sheet = getHumansSheet();
    var lastCol = sheet.getLastColumn();
    var h = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map(function(x) { return String(x).trim(); });
    ['Resume', 'Position Applied', 'Applied Date', 'SMS Consent', 'SMS Consent Date'].forEach(function(c) {
      if (h.indexOf(c) === -1) { h.push(c); sheet.getRange(1, h.length).setValue(c); }
    });
    var col = function(n) { return h.indexOf(n); };
    var ei = col('Email');
    var lastRow = sheet.getLastRow();
    var emails = lastRow > 1 ? sheet.getRange(2, ei + 1, lastRow - 1, 1).getValues() : [];
    var rowIdx = -1;
    for (var r = 0; r < emails.length; r++) {
      if (String(emails[r][0]).toLowerCase().trim() === email) { rowIdx = r + 2; break; }
    }

    if (rowIdx === -1) {
      var rowVals = h.map(function() { return ''; });
      var set = function(n, v) { var i = col(n); if (i > -1) rowVals[i] = v; };
      set('Name', fullName); set('First Name', first); set('Last Name', last);
      set('Email', email); set('Mobile', mobile); set('Role', role);
      set('Street Address', _hrClean(p.street, 150)); set('City', _hrClean(p.city, 80));
      set('State', _hrClean(p.state, 30) || 'CA'); set('Zip Code', _hrClean(p.zip, 15));
      set('Comments', block); set('Resume', resumeUrl); set('Main Image', photoUrl);
      set('Position Applied', posKey); set('Applied Date', new Date());
      if (smsOk) { set('SMS Consent', 'TRUE'); set('SMS Consent Date', new Date()); }
      sheet.appendRow(rowVals);
    } else {
      // Email already in Humans (re-applying, or an existing contact). Never
      // downgrade a current role or touch access - add the application and
      // fill only blank fields (photo/resume/position are always refreshed
      // only if blank, except resume + position which reflect the latest).
      existing = true;
      var cur = sheet.getRange(rowIdx, 1, 1, h.length).getValues()[0];
      existingRole = String(cur[col('Role')] || '').trim();
      var upd = function(n, v, onlyIfBlank) {
        var i = col(n); if (i === -1 || v === '' || v == null) return;
        if (onlyIfBlank && String(cur[i] || '').trim()) return;
        sheet.getRange(rowIdx, i + 1).setValue(v);
      };
      upd('Role', role, true);
      upd('First Name', first, true); upd('Last Name', last, true); upd('Name', fullName, true);
      upd('Mobile', mobile, true);
      upd('Street Address', _hrClean(p.street, 150), true); upd('City', _hrClean(p.city, 80), true);
      upd('State', _hrClean(p.state, 30), true); upd('Zip Code', _hrClean(p.zip, 15), true);
      upd('Main Image', photoUrl, true);
      if (smsOk) { upd('SMS Consent', 'TRUE'); upd('SMS Consent Date', new Date()); }
      var ci = col('Comments');
      var prev = String(cur[ci] || '').trim();
      sheet.getRange(rowIdx, ci + 1).setValue(prev ? prev + '\n\n' + block : block);
      upd('Resume', resumeUrl, false);
      upd('Position Applied', posKey, false);
      upd('Applied Date', new Date(), false);
    }

    if (pos) {
      var ai = posData.h.indexOf('Applications');
      if (ai > -1) posData.sheet.getRange(pos._row, ai + 1).setValue(Number(pos['Applications'] || 0) + 1);
    }
  } finally {
    lock.releaseLock();
  }
  cache.put('hr_apply_' + email, '1', 120);

  logActivity('application form', 'applied', fullName, 'person',
    email + ' — ' + role + ' — ' + posTitle);

  // Notify admin
  try {
    var esc = function(t) { return String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var html = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#222">' +
      (photoUrl ? '<img src="' + photoUrl + '" width="90" height="90" style="border-radius:50%;object-fit:cover;float:right;margin-left:12px">' : '') +
      '<h2 style="color:#1e3a1e;margin:0 0 6px">New application: ' + esc(fullName) + '</h2>' +
      '<div style="color:#666;margin-bottom:12px">' + esc(posTitle) + (posKey ? ' (' + esc(posKey) + ')' : '') + '</div>' +
      (existing ? '<p style="background:#fff4e5;padding:8px 10px;border-radius:6px">This email is already in Humans' + (existingRole ? ' as <b>' + esc(existingRole) + '</b>' : '') + ' - the application was added to that person; role and access left unchanged.</p>' : '') +
      '<p><b>Email:</b> ' + esc(email) + '<br><b>Mobile:</b> ' + esc(mobile) +
      '<br><b>City:</b> ' + esc(_hrClean(p.city, 80)) + ' ' + esc(_hrClean(p.zip, 15)) + '</p>' +
      '<p style="white-space:pre-wrap;border-left:3px solid #E07A3F;padding-left:10px">' + esc(pitch) + '</p>' +
      '<p style="white-space:pre-wrap;color:#444">' + esc(det.join('\n')) + '</p>' +
      (resumeUrl ? '<p><a href="' + resumeUrl + '">Open resume</a></p>' : '<p style="color:#999">No resume uploaded.</p>') +
      '<p><a href="' + HR_APP_URL + '#person=' + encodeURIComponent(email) + '">Open Ranger Rover</a> (goes straight to ' + esc(first) + '\'s profile)</p></div>';
    _sendMailApp({ to: notifyTo, subject: 'Application: ' + fullName + ' - ' + posTitle,
      htmlBody: html, replyTo: email, name: 'Ranger Rover' });
  } catch (me) { Logger.log('HR notify failed: ' + me.message); }

  // Confirmation to the applicant
  try {
    _sendMailApp({ to: email, replyTo: notifyTo.split(',')[0].trim(), name: 'Enrich LA',
      subject: 'Thanks for applying to Enrich LA, ' + first + '!',
      htmlBody: '<div style="font-family:Arial,sans-serif;font-size:15px;color:#222;line-height:1.5">' +
        '<p>Hi ' + first.replace(/</g, '') + ',</p>' +
        '<p>Thank you for applying for <b>' + posTitle.replace(/</g, '') + '</b> with Enrich LA. We received your application and will be in touch soon about next steps.</p>' +
        '<p>If you have questions in the meantime, just reply to this email.</p>' +
        '<p>Thank you,<br>The Enrich LA Team</p></div>' });
  } catch (ce) { Logger.log('HR confirm failed: ' + ce.message); }

  return { ok: true, hr: 2, existing: existing };
}

// ── Optional, RUN ONCE from the Apps Script editor ──────────────────────────
// Adds any missing Positions columns, the Resumes folder and the Ranger
// Applicant role. Safe to re-run. (Postings themselves are now created from
// Operations > Humans in the app.)
function setupHrPositions() {
  _hrEnsurePosCols(_hrPosSheet());
  handleGetPositions({ accessLevel: 1 });   // fills Apply Link / Form Location
  _hrResumeFolder();
  _hrApplicantRole();
  _hrClearPosCache();
  Logger.log('HR Positions ready.');
}


// ── PLANTS: ONE-TIME DUPLICATE CLEANUP ────────────────────────────────────────
// Run from the Apps Script editor (not from the app).
//  1) previewPlantDuplicates()  – read-only: logs how many rows are exact copies.
//  2) dedupePlants()            – makes a backup copy of the Plants spreadsheet in
//                                 Drive, then removes exact-duplicate rows (keeps the
//                                 FIRST copy of each). Formulas are preserved.
// A row is a duplicate only if ALL data columns match (Common Name through Main
// Image URL), so different plants that share a common name are never removed.

function _plantRowKeys(values, lastDataCol) {
  var keys = [];
  for (var r = 0; r < values.length; r++) {
    keys.push(JSON.stringify(values[r].slice(0, lastDataCol)));
  }
  return keys;
}

function previewPlantDuplicates() {
  var sh = getPlantSheet();
  var last = sh.getLastRow();
  if (last < 2) { Logger.log('No data.'); return; }
  var vals = sh.getRange(2, 1, last - 1, sh.getLastColumn()).getValues();
  var keys = _plantRowKeys(vals, 22);
  var seen = {}, dup = 0, blank = 0;
  keys.forEach(function (k, i) {
    if (!String(vals[i][0]).trim() && !String(vals[i][1]).trim()) { blank++; return; }
    if (seen[k]) dup++; else seen[k] = 1;
  });
  Logger.log('Plants rows: ' + vals.length + ' | unique: ' + Object.keys(seen).length +
             ' | exact duplicates: ' + dup + ' | blank rows: ' + blank);
}

function dedupePlants() {
  var ss = SpreadsheetApp.openById(PLANTS_ID);
  var sh = ss.getSheetByName('Plants');
  var last = sh.getLastRow();
  var cols = sh.getLastColumn();
  if (last < 2) { Logger.log('No data.'); return; }

  // 1) Backup first
  var stamp = Utilities.formatDate(new Date(), 'America/Los_Angeles', 'yyyy-MM-dd HHmm');
  var backup = DriveApp.getFileById(PLANTS_ID).makeCopy('Plants BACKUP before dedupe ' + stamp);
  Logger.log('Backup created: ' + backup.getUrl());

  // 2) Read values + formulas
  var rng = sh.getRange(2, 1, last - 1, cols);
  var vals = rng.getValues();
  var forms = rng.getFormulas();
  var keys = _plantRowKeys(vals, 22);

  var seen = {}, out = [];
  for (var i = 0; i < vals.length; i++) {
    var blank = !String(vals[i][0]).trim() && !String(vals[i][1]).trim();
    if (blank) continue;
    if (seen[keys[i]]) continue;
    seen[keys[i]] = 1;
    var row = [];
    for (var c = 0; c < cols; c++) row.push(forms[i][c] ? forms[i][c] : vals[i][c]);
    out.push(row);
  }
  var removed = vals.length - out.length;
  if (!out.length) { Logger.log('Nothing to write – aborting.'); return; }

  // 3) Rewrite unique rows, then trim the leftover rows
  sh.getRange(2, 1, out.length, cols).setValues(out);
  var oldLast = last;
  var newLast = out.length + 1;
  if (oldLast > newLast) sh.getRange(newLast + 1, 1, oldLast - newLast, cols).clearContent();
  SpreadsheetApp.flush();
  if (sh.getMaxRows() > newLast + 100) sh.deleteRows(newLast + 101, sh.getMaxRows() - newLast - 100);

  try { CacheService.getScriptCache().removeAll(['plants']); } catch (e) {}
  Logger.log('Done. Kept ' + out.length + ' rows, removed ' + removed + '. Backup: ' + backup.getUrl());
}


// ════════════════════════════════════════════════════════════════════════════
// ── INTERVIEW SCHEDULER (v11.98) ────────────────────────────────────────────
// A Doodle-style way to set up interviews with Ranger applicants. Level 1-2
// picks several times (and who will interview), the applicant gets an email
// (and optionally a text) with one tap-to-choose link per time, opens
// interview.html, and confirms ONE. The first person to confirm a time wins it:
// the same time then disappears from other applicants who share an
// interviewer. On confirm: the interviewer(s) are notified, the applicant gets
// a confirmation and a Google Calendar invitation is created.
// The applicant can also suggest another time, or withdraw.
// Data lives in the Sub spreadsheet: tabs "Interviews" and "Interview Slots"
// (created automatically). Public actions need no login; the link carries the
// random Interview ID (opening a link never changes anything - the applicant
// presses Confirm, so email scanners cannot book by accident).
//
// ONE-TIME: run authorizeInterviewCalendar() once from the Apps Script editor
// to grant Calendar access (then Deploy > New Deployment as usual).
// ════════════════════════════════════════════════════════════════════════════
var IV_TAB = 'Interviews';
var IV_SLOT_TAB = 'Interview Slots';
var IV_HEADERS = ['ID','Created','Created By','Applicant Email','Applicant Name','Position','Kind','Format','Location','Duration','Note','Status','Interviewers',
  'Chosen Slot','Chosen Date','Chosen Start','Chosen End','Chosen At','Applicant Suggestion','Suggested Date','Suggested Start','Suggested End','Calendar Event','Updated','Details Sent',
  'Availability Windows','Suggested At'];
var IV_SLOT_HEADERS = ['Slot ID','Interview ID','Date','Start','End','Status','Interviewers'];
var IV_PAGE_URL = 'https://tomasogrady-hub.github.io/ranger-rover/interview.html';
var IV_DEFAULT_MIN = 30;

function authorizeInterviewCalendar() {
  var c = CalendarApp.getDefaultCalendar();
  Logger.log('Calendar access OK: ' + c.getName());
}

function _ivLink(id, slotId) { return IV_PAGE_URL + '?i=' + encodeURIComponent(id) + (slotId ? '&o=' + encodeURIComponent(slotId) : ''); }
function _ivMin(t) { var m = /^(\d{1,2}):(\d{2})/.exec(String(t || '')); return m ? parseInt(m[1], 10) * 60 + parseInt(m[2], 10) : -1; }
function _ivFmtMin(n) { var h = Math.floor(n / 60), m = n % 60; return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m; }
function _ivEnd(start, end, dur) {
  if (_ivMin(end) > -1 && _ivMin(end) > _ivMin(start)) return String(end);
  var s = _ivMin(start); if (s < 0) return '';
  return _ivFmtMin(Math.min(23 * 60 + 59, s + (parseInt(dur, 10) || IV_DEFAULT_MIN)));
}
function _ivDt(date, time) {
  var d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date || '')), t = /^(\d{1,2}):(\d{2})/.exec(String(time || ''));
  if (!d || !t) return null;
  return new Date(+d[1], +d[2] - 1, +d[3], +t[1], +t[2]);
}
function _ivLower(list) {
  return (Array.isArray(list) ? list : String(list || '').split(',')).map(function(e){ return String(e || '').trim().toLowerCase(); }).filter(String);
}
// Access level as a number (2.5 stays 2.5, so Level 2.5 is NOT treated as staff)
function _ivStaffLevel(email) {
  try {
    var d = humansData(), ei = d.h.indexOf('Email'), ai = d.h.indexOf('Access Level');
    var want = String(email || '').trim().toLowerCase();
    for (var r = 1; r < d.data.length; r++) {
      if (String(d.data[r][ei] || '').trim().toLowerCase() === want) {
        var v = parseFloat(d.data[r][ai]); return isNaN(v) ? 99 : v;
      }
    }
  } catch (e) {}
  return 99;
}
function _ivAdmin(p, people) {
  var me = _subActor(p, people);
  if (_ivStaffLevel(me.email) > 2) throw new Error('Interviews can be managed by Access Level 1-2 only.');
  return me;
}
function _ivLoad(id) {
  var it = _subReadAll(_subGetSheet(IV_TAB, IV_HEADERS));
  var r = it.rows.filter(function(x){ return x.ID === String(id || '').trim(); })[0];
  if (!r) return null;
  var st = _subReadAll(_subGetSheet(IV_SLOT_TAB, IV_SLOT_HEADERS));
  return { it: it, st: st, r: r, slots: st.rows.filter(function(s){ return s['Interview ID'] === r.ID; }) };
}
// Who actually interviews (calendar guests, clash checks). Falls back to the person who created it.
function _ivPeopleOf(r) {
  var s = {}; var out = [];
  var base = _ivLower(r.Interviewers); if (!base.length) base = [r['Created By']];
  base.forEach(function(e){ e = String(e || '').trim().toLowerCase(); if (e && !s[e]) { s[e] = 1; out.push(e); } });
  return out;
}
// Who is kept in the loop (notified): the person who set it up plus the interviewers.
function _ivStaffOf(r) {
  var s = {}; var out = [];
  [r['Created By']].concat(_ivLower(r.Interviewers)).forEach(function(e){ e = String(e || '').trim().toLowerCase(); if (e && !s[e]) { s[e] = 1; out.push(e); } });
  return out;
}
// Slots of this interview that overlap a CONFIRMED interview of someone who shares an interviewer
function _ivTaken(L) {
  var taken = {};
  var mine = _ivPeopleOf(L.r);
  var others = L.it.rows.filter(function(x){ return x.Status === 'Confirmed' && x.ID !== L.r.ID && x['Chosen Date']; });
  if (!others.length) return taken;
  L.slots.forEach(function(s){
    var sp = _ivLower(s.Interviewers); if (!sp.length) sp = mine;   // each time has its own interviewers
    var a0 = _ivMin(s.Start), a1 = _ivMin(_ivEnd(s.Start, s.End, L.r.Duration));
    others.forEach(function(o){
      if (o['Chosen Date'] !== s.Date) return;
      if (!_ivPeopleOf(o).some(function(e){ return sp.indexOf(e) !== -1; })) return;
      var b0 = _ivMin(o['Chosen Start']), b1 = _ivMin(_ivEnd(o['Chosen Start'], o['Chosen End'], o.Duration));
      if (a0 < b1 && a1 > b0) taken[s['Slot ID']] = true;
    });
  });
  return taken;
}
function _ivIsFuture(s) {
  var today = _subToday();
  if (s.Date > today) return true;
  if (s.Date < today) return false;
  return _ivMin(s.Start) > _ivMin(Utilities.formatDate(new Date(), _subTz(), 'HH:mm'));
}
function _ivWhen(o) { return _subFmtShift({ Date: o.date || o.Date, Start: o.start || o.Start, End: o.end || o.End }); }

// ── Google Calendar (best effort - never blocks booking) ────────────────────
function _ivCalCreate(r, date, start, end, people) {
  try {
    var cal = CalendarApp.getDefaultCalendar();
    var s = _ivDt(date, start), e = _ivDt(date, _ivEnd(start, end, r.Duration));
    if (!s || !e) return '';
    var owner = String(Session.getEffectiveUser().getEmail() || '').toLowerCase();
    var guests = [String(r['Applicant Email']).toLowerCase()].concat(_ivPeopleOf(r)).filter(function(x, i, a){ return x && !_isAliasEmail(x) && x !== owner && a.indexOf(x) === i; });
    var title = (r.Kind || 'Interview') + ': ' + r['Applicant Name'] + (r.Position ? ' (' + r.Position + ')' : '');
    var desc = 'Enrich LA ' + (r.Kind || 'interview').toLowerCase() + ' with ' + r['Applicant Name'] + (r.Position ? ' for ' + r.Position : '') +
      '\nFormat: ' + (r.Format || '') + (r.Location ? '\nWhere / link: ' + r.Location : '') + (r.Note ? '\n\n' + r.Note : '') +
      '\n\nScheduled in Ranger Rover.';
    var ev = cal.createEvent(title, s, e, { description: desc, location: r.Location || '', guests: guests.join(','), sendInvites: true });
    return ev.getId();
  } catch (err) { Logger.log('ivCal create: ' + err.message); return ''; }
}
function _ivCalDelete(eventId) {
  if (!eventId) return;
  try { var ev = CalendarApp.getEventById(eventId); if (ev) ev.deleteEvent(); } catch (err) { Logger.log('ivCal delete: ' + err.message); }
}

// Tells the person building the invitation which times clash with their calendar
function handleCheckInterviewConflicts(p) {
  try {
    var people = _subPeople();
    _ivAdmin(p, people);
    var cal = CalendarApp.getDefaultCalendar();
    var dur = parseInt(p.duration, 10) || IV_DEFAULT_MIN;
    var out = [];
    (p.slots || []).forEach(function(s, i){
      var a = _ivDt(s.date, s.start), b = _ivDt(s.date, _ivEnd(s.start, s.end, dur));
      if (!a || !b) return;
      var hits = cal.getEvents(a, b).filter(function(ev){ return !ev.isAllDayEvent() && ev.getMyStatus() !== CalendarApp.GuestStatus.NO; });
      if (hits.length) out.push({ i: i, title: hits.slice(0, 2).map(function(ev){ return ev.getTitle(); }).join(', ') });
    });
    return { ok: true, conflicts: out };
  } catch (e) {
    return { ok: false, error: 'Could not read the calendar (' + e.message + '). Run authorizeInterviewCalendar once in Apps Script.' };
  }
}

// ── Views ───────────────────────────────────────────────────────────────────
function _ivAdminRow(r, slots) {
  var sug = r['Suggested Date'] ? { date: r['Suggested Date'], start: r['Suggested Start'], end: r['Suggested End'], label: _subFmtShift({ Date: r['Suggested Date'], Start: r['Suggested Start'], End: r['Suggested End'] }) } : null;
  return {
    id: r.ID, email: r['Applicant Email'], name: r['Applicant Name'], position: r.Position, kind: r.Kind, format: r.Format,
    location: r.Location, duration: r.Duration, note: r.Note, status: r.Status, createdBy: r['Created By'],
    interviewers: _ivLower(r.Interviewers), created: r.Created, updated: r.Updated,
    chosen: r['Chosen Date'] ? { slot: r['Chosen Slot'], date: r['Chosen Date'], start: r['Chosen Start'], end: r['Chosen End'],
      label: _subFmtShift({ Date: r['Chosen Date'], Start: r['Chosen Start'], End: r['Chosen End'] }) } : null,
    suggestion: r['Applicant Suggestion'] || '', suggested: sug, calendar: !!r['Calendar Event'], page: _ivLink(r.ID),
    detailsSent: r['Details Sent'] || '',
    windows: _ivWindows(r), suggestedAt: r['Suggested At'] ? new Date(r['Suggested At']).getTime() || 0 : 0,
    slots: slots.map(function(s){ return { id: s['Slot ID'], date: s.Date, start: s.Start, end: s.End, status: s.Status, label: _subFmtShift(s), url: _ivLink(r.ID, s['Slot ID']), interviewers: _ivLower(s.Interviewers) }; })
  };
}
function handleGetInterviews(p) {
  try {
    var people = _subPeople();
    _ivAdmin(p, people);
    var it = _subReadAll(_subGetSheet(IV_TAB, IV_HEADERS));
    var st = _subReadAll(_subGetSheet(IV_SLOT_TAB, IV_SLOT_HEADERS));
    var by = {};
    st.rows.forEach(function(s){ (by[s['Interview ID']] = by[s['Interview ID']] || []).push(s); });
    var cutoff = _subAddDays(-30);
    var rows = it.rows.filter(function(r){
      if (['Cancelled', 'Completed', 'Applicant Withdrew'].indexOf(r.Status) === -1) return true;
      var u = r.Updated ? String(r.Updated).slice(0, 10) : '';
      return !u || u >= cutoff;
    });
    rows.sort(function(a, b){ return String(b.Created).localeCompare(String(a.Created)); });
    return { ok: true, interviews: rows.map(function(r){ return _ivAdminRow(r, by[r.ID] || []); }) };
  } catch (e) { return { ok: false, error: e.message }; }
}
function _ivPublicView(L, people) {
  var taken = _ivTaken(L), r = L.r;
  var confirmed = r.Status === 'Confirmed';
  var opts = L.slots.filter(function(s){
    if (taken[s['Slot ID']] || !_ivIsFuture(s)) return false;
    return s.Status === 'Offered' || (confirmed && s.Status === 'Not Chosen');
  }).sort(function(a, b){ return (a.Date + a.Start).localeCompare(b.Date + b.Start); });
  var creator = people[String(r['Created By']).toLowerCase()];
  return {
    ok: true, id: r.ID, status: r.Status, first: String(r['Applicant Name'] || '').split(' ')[0],
    position: r.Position || '', kind: r.Kind || 'Interview', format: r.Format || '', location: r.Location || '',
    duration: parseInt(r.Duration, 10) || IV_DEFAULT_MIN, note: r.Note || '',
    interviewers: _ivPeopleOf(r).map(function(e){ var x = people[e]; return x ? x.name : e.split('@')[0]; }),
    contact: creator ? { name: creator.name, email: creator.email } : null,
    options: opts.map(function(s){ return { id: s['Slot ID'], date: s.Date, start: s.Start, end: _ivEnd(s.Start, s.End, r.Duration), label: _subFmtShift(s) }; }),
    chosen: r['Chosen Date'] ? { date: r['Chosen Date'], start: r['Chosen Start'], end: _ivEnd(r['Chosen Start'], r['Chosen End'], r.Duration),
      label: _subFmtShift({ Date: r['Chosen Date'], Start: r['Chosen Start'], End: r['Chosen End'] }) } : null,
    suggestion: r['Applicant Suggestion'] || ''
  };
}
function _ivNotifyStaff(r, people, subject, body, sms) {
  _ivStaffOf(r).forEach(function(e, i){
    var x = people[e]; if (!x) return;
    _subNotify(x, subject, 'Hi ' + x.first + ',\n\n' + body, i === 0 ? sms : '', i === 0 ? {} : { noSms: true });
  });
}

// ── Create (or offer new times for an existing interview) ───────────────────
function handleCreateInterview(p) {
  try {
    var people = _subPeople();
    var me = _ivAdmin(p, people);
    var today = _subToday();
    var dur = parseInt(p.duration, 10) || IV_DEFAULT_MIN;
    var slots = (p.slots || []).filter(function(s){ return s && /^\d{4}-\d{2}-\d{2}$/.test(String(s.date || '')) && _ivMin(s.start) > -1 && String(s.date) >= today; });
    if (!slots.length) return { ok: false, error: 'Add at least one date and start time (today or later).' };
    var appEmail = String(p.email || '').trim().toLowerCase();
    var applicant = people[appEmail];
    if (!applicant) return { ok: false, error: 'Applicant not found in Humans.' };
    var staffOnly = function(a){ return _ivLower(a).filter(function(e){ return _ivStaffLevel(e) <= 2; }); };
    var ivs = staffOnly(p.interviewers), slotIv = {};
    slots.forEach(function(s){ var l = staffOnly(s.interviewers); slotIv[s.date + ' ' + s.start] = l; l.forEach(function(e){ if (ivs.indexOf(e) === -1) ivs.push(e); }); });
    if (!ivs.length) ivs = [me.email];
    var it = _subReadAll(_subGetSheet(IV_TAB, IV_HEADERS));
    var ih = it.h, now = new Date();
    var existing = p.interviewId ? it.rows.filter(function(x){ return x.ID === String(p.interviewId).trim(); })[0] : null;
    if (p.interviewId && !existing) return { ok: false, error: 'That interview was not found.' };
    var id, fields = {
      'Applicant Email': appEmail, 'Applicant Name': applicant.name, 'Position': String(p.position || '').slice(0, 120),
      'Kind': String(p.kind || 'Interview').slice(0, 40), 'Format': String(p.format || '').slice(0, 40),
      'Location': String(p.location || '').slice(0, 400), 'Duration': dur, 'Note': String(p.note || '').slice(0, 2000),
      'Status': 'Waiting for Applicant', 'Interviewers': ivs.join(', ')
    };
    var reoffer = false;
    if (existing) {
      id = existing.ID; reoffer = true;
      if (existing['Calendar Event']) _ivCalDelete(existing['Calendar Event']);
      var oldSlots = _subReadAll(_subGetSheet(IV_SLOT_TAB, IV_SLOT_HEADERS));
      oldSlots.rows.filter(function(s){ return s['Interview ID'] === id && (s.Status === 'Offered' || s.Status === 'Chosen' || s.Status === 'Not Chosen'); })
        .forEach(function(s){ _subSet(oldSlots, s, { 'Status': 'Withdrawn' }); });
      fields['Chosen Slot'] = ''; fields['Chosen Date'] = ''; fields['Chosen Start'] = ''; fields['Chosen End'] = ''; fields['Chosen At'] = '';
      fields['Applicant Suggestion'] = ''; fields['Suggested Date'] = ''; fields['Suggested Start'] = ''; fields['Suggested End'] = ''; fields['Calendar Event'] = '';
      _subSet(it, existing, fields);
    } else {
      id = _resId('I');
      fields['ID'] = id; fields['Created'] = now; fields['Created By'] = me.email; fields['Updated'] = now;
      it.sheet.appendRow(ih.map(function(k){ return fields[k] !== undefined ? fields[k] : ''; }));
    }
    var osh = _subGetSheet(IV_SLOT_TAB, IV_SLOT_HEADERS);
    var oh = osh.getRange(1, 1, 1, osh.getLastColumn()).getValues()[0].map(String);
    var seen = {};
    var rows = slots.filter(function(s){ var k = s.date + ' ' + s.start; if (seen[k]) return false; seen[k] = 1; return true; })
      .sort(function(a, b){ return (a.date + a.start).localeCompare(b.date + b.start); })
      .map(function(s){ return { 'Slot ID': _resId('S'), 'Interview ID': id, 'Date': s.date, 'Start': s.start, 'End': _ivEnd(s.start, s.end, dur), 'Status': 'Offered',
        'Interviewers': (slotIv[s.date + ' ' + s.start] && slotIv[s.date + ' ' + s.start].length ? slotIv[s.date + ' ' + s.start] : ivs).join(', ') }; });
    var first = osh.getLastRow() + 1;
    ['Date', 'Start', 'End'].forEach(function(c){ osh.getRange(first, oh.indexOf(c) + 1, rows.length, 1).setNumberFormat('@'); });
    osh.getRange(first, 1, rows.length, oh.length).setValues(rows.map(function(o){ return oh.map(function(k){ return o[k] !== undefined ? o[k] : ''; }); }));
    // message
    var kind = fields.Kind;
    var lines = rows.map(function(s){ return '- ' + _subFmtShift({ Date: s.Date, Start: s.Start, End: s.End }) + '\n  Tap to choose: ' + _ivLink(id, s['Slot ID']); }).join('\n\n');
    var msg = String(p.message || '').replace(new RegExp('\\r', 'g'), '');
    if (msg.indexOf('[[SLOTS]]') === -1) msg += '\n\n[[SLOTS]]';
    msg = msg.split('[[SLOTS]]').join(lines + '\n\nNone of these work? Open any link above and tap "None of these work" to suggest another time.\n(All times are Pacific Time.)');
    var subject = String(p.subject || '').trim() || ('Enrich LA - ' + (reoffer ? 'new times for your ' : 'let us set up your ') + kind.toLowerCase());
    _subNotify(applicant, subject, msg,
      'Enrich LA: Hi ' + applicant.first + ', please pick a time for your ' + kind.toLowerCase() + ': ' + _ivLink(id),
      { fromName: me.name, replyTo: me.email, noSms: !(p.sendText === true || p.sendText === 'true') });
    _subFlushSms();
    _subHist('Interview', id, '', '', reoffer ? 'Offered new times' : 'Invited', me.email, 'Waiting for Applicant',
      applicant.name + ' - ' + kind + (fields.Position ? ' (' + fields.Position + ')' : '') + ' - ' + rows.map(function(s){ return _subFmtShift(s); }).join('; '));
    try { logActivity(me.email, 'interviewInvite', appEmail, 'person', rows.length + ' time(s)'); } catch (e) {}
    _apNote(appEmail, me.first + ' ' + (reoffer ? 'offered new times to ' + applicant.name + ' for the ' + kind.toLowerCase() : 'invited ' + applicant.name + ' to ' + _apArt(kind.toLowerCase()) + ' and offered times') + ': ' +
      rows.map(function(s){ return _subFmtShift(s); }).join('; ') + '.');
    if (reoffer) _apLog(appEmail, applicant.name, 'Offered new times', me.email, rows.map(function(s){ return _subFmtShift({ Date: s.Date, Start: s.Start, End: s.End }); }).join('; '));
    return { ok: true, id: id, page: _ivLink(id) };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ── Confirm one time (shared by the applicant and by "accept their suggestion") ──
function _ivConfirm(L, people, date, start, end, slotId, byLabel, actorEmail) {
  var r = L.r, now = new Date();
  var old = r['Calendar Event'];
  if (old) _ivCalDelete(old);
  var chosenSlot = L.slots.filter(function(s){ return s['Slot ID'] === slotId; })[0];
  if (chosenSlot && _ivLower(chosenSlot.Interviewers).length) _subSet(L.it, r, { 'Interviewers': _ivLower(chosenSlot.Interviewers).join(', ') });
  var ev = _ivCalCreate(r, date, start, end, people);
  _subSet(L.it, r, { 'Status': 'Confirmed', 'Chosen Slot': slotId, 'Chosen Date': date, 'Chosen Start': start, 'Chosen End': end, 'Chosen At': now,
    'Applicant Suggestion': '', 'Suggested Date': '', 'Suggested Start': '', 'Suggested End': '', 'Availability Windows': '', 'Calendar Event': ev, 'Details Sent': '' });
  var when = _subFmtShift({ Date: date, Start: start, End: end });
  var applicant = people[String(r['Applicant Email']).toLowerCase()] || { email: r['Applicant Email'], first: String(r['Applicant Name']).split(' ')[0], sms: false };
  var creator = people[String(r['Created By']).toLowerCase()];
  var names = _ivPeopleOf(r).map(function(e){ var x = people[e]; return x ? x.name : e; }).join(', ');
  var kind = r.Kind || 'Interview';
  _subNotify(applicant, 'Confirmed: your Enrich LA ' + kind.toLowerCase() + ' - ' + _subFmtDate(date),
    'Hi ' + applicant.first + ',\n\nYou are all set. Your ' + kind.toLowerCase() + (r.Position ? ' for ' + r.Position : '') + ' with Enrich LA:\n\n' + when + ' (Pacific Time)\n' +
    (r.Format ? r.Format + (r.Location ? ': ' + r.Location : '') + '\n' : (r.Location ? r.Location + '\n' : '')) +
    (names ? 'With: ' + names + '\n' : '') +
    (ev ? '\nA calendar invitation was sent to ' + r['Applicant Email'] + ' as well.\n' : '') +
    '\nNeed a different time? Use the same link from our earlier message: ' + _ivLink(r.ID) +
    '\n\nWe look forward to meeting you!\nEnrich LA',
    'Enrich LA: confirmed - your ' + kind.toLowerCase() + ' is ' + when + (r.Location ? ' (' + r.Location + ')' : '') + '. See you then!',
    { fromName: creator ? creator.name : '', replyTo: creator ? creator.email : '' });
  _ivNotifyStaff(r, people, byLabel + ': ' + kind + ' with ' + r['Applicant Name'] + ' - ' + _subFmtDate(date),
    byLabel + '. ' + kind + ' with ' + r['Applicant Name'] + (r.Position ? ' (' + r.Position + ')' : '') + ':\n\n' + when + '\n' + (r.Format || '') + (r.Location ? ': ' + r.Location : '') +
    '\n\n' + (ev ? 'It is on the Google Calendar and the applicant has been sent an invitation.' : 'It could NOT be added to Google Calendar automatically (run authorizeInterviewCalendar once in Apps Script) - please add it yourself.') +
    '\n\nNEXT: share the meeting details (Zoom or Meet link, phone number or address). Tap this link to open the "Send details" window for ' + r['Applicant Name'] + ':\n' + SUB_APP_URL + '#ivdetails=' + encodeURIComponent(r.ID),
    'Enrich LA - ' + r['Applicant Name'] + ' confirmed ' + kind.toLowerCase() + ': ' + when + '. Send the meeting details here: ' + SUB_APP_URL + '#ivdetails=' + encodeURIComponent(r.ID));
  _subHist('Interview', r.ID, slotId, '', byLabel, actorEmail || r['Applicant Email'], 'Confirmed', r['Applicant Name'] + ' - ' + when + (ev ? ' (calendar)' : ' (no calendar)'));
  _apNote(r['Applicant Email'], (actorEmail ? 'The ' + kind.toLowerCase() + ' with ' + r['Applicant Name'] + ' was set for ' : r['Applicant Name'] + ' chose the ' + kind.toLowerCase() + ' time: ') + when + (names ? ' (with ' + names + ')' : '') + '.');
  _subFlushSms();
  return when;
}

// ── Public (applicant, no login) ────────────────────────────────────────────
function handlePublicInterviewInfo(p) {
  try {
    var L = _ivLoad(p.i);
    if (!L) return { ok: false, error: 'This link is not valid or has expired.' };
    return _ivPublicView(L, _subPeople());
  } catch (e) { return { ok: false, error: e.message }; }
}
function handlePublicInterviewChoose(p) {
  var lock = LockService.getScriptLock(), locked = false;
  try {
    lock.waitLock(20000); locked = true;
    var L = _ivLoad(p.i);
    if (!L) return { ok: false, error: 'This link is not valid or has expired.' };
    var people = _subPeople(), r = L.r;
    if (r.Status === 'Cancelled') return { ok: false, error: 'This interview was cancelled. Please contact Enrich LA.' };
    if (r.Status === 'Applicant Withdrew') return { ok: false, error: 'You withdrew from this interview. Please contact Enrich LA if that was a mistake.' };
    var slot = L.slots.filter(function(s){ return s['Slot ID'] === String(p.o || '').trim(); })[0];
    if (!slot) return { ok: false, error: 'That time was not found - please pick one of the times listed.' };
    var changing = r.Status === 'Confirmed';
    if (changing && r['Chosen Slot'] === slot['Slot ID']) { var v0 = _ivPublicView(L, people); v0.already = true; return v0; }
    var allowed = slot.Status === 'Offered' || (changing && slot.Status === 'Not Chosen');
    if (!allowed || !_ivIsFuture(slot)) return { ok: false, error: 'Sorry - that time is no longer available. Please pick another.' };
    if (_ivTaken(L)[slot['Slot ID']]) return { ok: false, error: 'Sorry - someone just took that time. Please pick another.' };
    L.slots.forEach(function(s){
      if (s['Slot ID'] === slot['Slot ID']) _subSet(L.st, s, { 'Status': 'Chosen' });
      else if (s.Status === 'Offered' || s.Status === 'Chosen') _subSet(L.st, s, { 'Status': 'Not Chosen' });
    });
    var end = _ivEnd(slot.Start, slot.End, r.Duration);
    var by = r['Applicant Name'] + (changing ? ' changed the time' : ' confirmed');
    _ivConfirm(L, people, slot.Date, slot.Start, end, slot['Slot ID'], by, '');
    try { logActivity(String(r['Created By']), 'interviewConfirmed', r['Applicant Email'], 'person', slot.Date); } catch (e) {}
    lock.releaseLock(); locked = false;
    return _ivPublicView(_ivLoad(p.i), people);
  } catch (e) {
    return { ok: false, error: e.message };
  } finally { if (locked) { try { lock.releaseLock(); } catch (x) {} } }
}
// Availability windows the applicant sent: [{date:'2026-11-28', start:'15:00', end:'23:59'}] (start/end empty = any time that day)
function _ivWindows(r) {
  try {
    var w = JSON.parse(String(r['Availability Windows'] || '[]'));
    return (Array.isArray(w) ? w : []).filter(function(x){ return x && /^\d{4}-\d{2}-\d{2}$/.test(String(x.date || '')); })
      .map(function(x){ return { date: String(x.date), start: String(x.start || ''), end: String(x.end || ''), label: _subFmtShift({ Date: x.date, Start: x.start || '', End: x.end || '' }) + (x.start ? '' : ' (any time)') }; });
  } catch (e) { return []; }
}
function handlePublicInterviewSuggest(p) {
  try {
    var L = _ivLoad(p.i);
    if (!L) return { ok: false, error: 'This link is not valid or has expired.' };
    var r = L.r;
    if (r.Status === 'Cancelled' || r.Status === 'Applicant Withdrew') return { ok: false, error: 'This interview is closed. Please contact Enrich LA.' };
    var text = String(p.text || '').trim().slice(0, 1000);
    var ok = function(t){ return /^\d{1,2}:\d{2}$/.test(String(t || '')); };
    var today = _subToday();
    var wins = [];
    (Array.isArray(p.windows) ? p.windows : []).slice(0, 30).forEach(function(w){
      if (!w || !/^\d{4}-\d{2}-\d{2}$/.test(String(w.date || ''))) return;
      var st = ok(w.start) ? String(w.start) : '', en = ok(w.end) ? String(w.end) : '';
      if (st && en && en <= st) return;
      if (String(w.date) < today) return;
      wins.push({ date: String(w.date), start: st, end: en });
    });
    // older single day/time form still works
    var sd = /^\d{4}-\d{2}-\d{2}$/.test(String(p.date || '')) ? String(p.date) : '';
    var ss = ok(p.start) ? String(p.start) : '', se = ok(p.end) ? String(p.end) : '';
    if (sd && !wins.length && sd >= today) wins.push({ date: sd, start: ss, end: se });
    if (!text && !wins.length) return { ok: false, error: 'Please add at least one day (and time), or write a note.' };
    wins.sort(function(a, b){ return (a.date + a.start).localeCompare(b.date + b.start); });
    var people = _subPeople(), now = new Date();
    var winTxt = wins.map(function(w){ return _subFmtShift({ Date: w.date, Start: w.start, End: w.end }) + (w.start ? '' : ' (any time)'); }).join('; ');
    var line = (winTxt ? 'Available: ' + winTxt : '') + (winTxt && text ? ' - ' : '') + (text ? 'Note: ' + text : '');
    var upd = { 'Applicant Suggestion': line, 'Availability Windows': JSON.stringify(wins), 'Suggested At': now, 'Suggested Date': '', 'Suggested Start': '', 'Suggested End': '' };
    if (r.Status !== 'Confirmed') upd['Status'] = 'Applicant Suggested Other';
    _subSet(L.it, r, upd);
    var kind = String(r.Kind || 'interview').toLowerCase();
    _subHist('Interview', r.ID, '', '', 'Applicant suggested other', r['Applicant Email'], upd['Status'] || r.Status, line);
    _apLog(r['Applicant Email'], r['Applicant Name'], 'Suggested other times', '', line);
    _apNote(r['Applicant Email'], r['Applicant Name'] + ' could not make the offered times and sent their availability for the ' + kind + ': ' + line);
    _ivNotifyStaff(r, people, r['Applicant Name'] + ' sent their availability for the ' + kind,
      r['Applicant Name'] + ' could not make the offered times and replied:\n\n' + (winTxt ? 'Available:\n- ' + winTxt.split('; ').join('\n- ') + '\n' : '') + (text ? '\nNote: "' + text + '"\n' : '') +
      '\nOpen Ranger Rover > Operations > Human Resources > Interviews. Their windows are shown on their card, with any matching open interviewer times ready to offer in one tap. ' + SUB_APP_URL,
      'Enrich LA - ' + r['Applicant Name'] + ' sent their availability for the ' + kind + '. Open Ranger Rover > Interviews.');
    _subFlushSms();
    return _ivPublicView(_ivLoad(p.i), people);
  } catch (e) { return { ok: false, error: e.message }; }
}
function handlePublicInterviewDecline(p) {
  try {
    var L = _ivLoad(p.i);
    if (!L) return { ok: false, error: 'This link is not valid or has expired.' };
    var r = L.r, people = _subPeople();
    if (r.Status === 'Cancelled' || r.Status === 'Applicant Withdrew') return _ivPublicView(L, people);
    if (r['Calendar Event']) _ivCalDelete(r['Calendar Event']);
    L.slots.forEach(function(s){ if (s.Status === 'Offered' || s.Status === 'Chosen' || s.Status === 'Not Chosen') _subSet(L.st, s, { 'Status': 'Withdrawn' }); });
    _subSet(L.it, r, { 'Status': 'Applicant Withdrew', 'Calendar Event': '', 'Applicant Suggestion': String(p.text || '').trim().slice(0, 500) });
    _subHist('Interview', r.ID, '', '', 'Applicant withdrew', r['Applicant Email'], 'Applicant Withdrew', String(p.text || '').slice(0, 300));
    _apNote(r['Applicant Email'], r['Applicant Name'] + ' withdrew from the ' + String(r.Kind || 'interview').toLowerCase() + (p.text ? ': ' + String(p.text).trim().slice(0, 200) : '.'));
    _ivNotifyStaff(r, people, r['Applicant Name'] + ' withdrew from the ' + String(r.Kind || 'interview').toLowerCase(),
      r['Applicant Name'] + ' said they can no longer do the ' + String(r.Kind || 'interview').toLowerCase() + (r.Position ? ' for ' + r.Position : '') + '.' +
      (p.text ? '\n\nTheir note: "' + String(p.text).trim().slice(0, 500) + '"' : '') + '\n\nAny calendar event was removed.', '');
    return _ivPublicView(_ivLoad(p.i), people);
  } catch (e) { return { ok: false, error: e.message }; }
}

// ── Staff actions ───────────────────────────────────────────────────────────
function handleAcceptInterviewSuggestion(p) {
  var lock = LockService.getScriptLock(), locked = false;
  try {
    var people = _subPeople();
    var me = _ivAdmin(p, people);
    lock.waitLock(20000); locked = true;
    var L = _ivLoad(p.id);
    if (!L) return { ok: false, error: 'Not found.' };
    var r = L.r;
    if (!r['Suggested Date']) return { ok: false, error: 'The applicant has not suggested a day.' };
    var start = r['Suggested Start'] || '09:00', end = _ivEnd(start, r['Suggested End'], r.Duration);
    var sid = _resId('S');
    L.slots.forEach(function(s){ if (s.Status === 'Offered' || s.Status === 'Chosen') _subSet(L.st, s, { 'Status': 'Not Chosen' }); });
    var osh = L.st.sheet, oh = L.st.h;
    var row = { 'Slot ID': sid, 'Interview ID': r.ID, 'Date': r['Suggested Date'], 'Start': start, 'End': end, 'Status': 'Chosen' };
    var rowNum = osh.getLastRow() + 1;
    ['Date', 'Start', 'End'].forEach(function(c){ osh.getRange(rowNum, oh.indexOf(c) + 1).setNumberFormat('@'); });
    osh.getRange(rowNum, 1, 1, oh.length).setValues([oh.map(function(k){ return row[k] !== undefined ? row[k] : ''; })]);
    var when = _ivConfirm(L, people, r['Suggested Date'], start, end, sid, me.name + ' accepted the time ' + r['Applicant Name'] + ' suggested', me.email);
    return { ok: true, when: when };
  } catch (e) { return { ok: false, error: e.message }; }
  finally { if (locked) { try { lock.releaseLock(); } catch (x) {} } }
}
function handleCancelInterview(p) {
  try {
    var people = _subPeople();
    var me = _ivAdmin(p, people);
    var L = _ivLoad(p.id);
    if (!L) return { ok: false, error: 'Not found.' };
    var r = L.r, wasConfirmed = r.Status === 'Confirmed';
    var when = r['Chosen Date'] ? _subFmtShift({ Date: r['Chosen Date'], Start: r['Chosen Start'], End: r['Chosen End'] }) : '';
    if (r['Calendar Event']) _ivCalDelete(r['Calendar Event']);
    L.slots.forEach(function(s){ if (s.Status === 'Offered' || s.Status === 'Chosen' || s.Status === 'Not Chosen') _subSet(L.st, s, { 'Status': 'Withdrawn' }); });
    _subSet(L.it, r, { 'Status': 'Cancelled', 'Calendar Event': '' });
    _subHist('Interview', r.ID, '', '', 'Cancelled', me.email, 'Cancelled', r['Applicant Name'] + (when ? ' - was ' + when : ''));
    _apNote(r['Applicant Email'], me.first + ' cancelled the ' + String(r.Kind || 'interview').toLowerCase() + ' with ' + r['Applicant Name'] + (when ? ' (was ' + when + ')' : '') + '.');
    if (p.notify !== false && p.notify !== 'false') {
      var ap = people[String(r['Applicant Email']).toLowerCase()];
      if (ap) _subNotify(ap, 'Enrich LA - your ' + String(r.Kind || 'interview').toLowerCase() + ' has been cancelled',
        'Hi ' + ap.first + ',\n\n' + (wasConfirmed && when ? 'We need to cancel your ' + String(r.Kind || 'interview').toLowerCase() + ' on ' + when + '.' : 'We are withdrawing the times we offered for your ' + String(r.Kind || 'interview').toLowerCase() + '.') +
        ' ' + (String(p.reason || '').trim() ? String(p.reason).trim() + ' ' : '') + 'We will be in touch. Sorry for any inconvenience.\n\n' + me.name + '\nEnrich LA',
        '', { fromName: me.name, replyTo: me.email, noSms: true });
    }
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleCompleteInterview(p) {
  try {
    var people = _subPeople();
    var me = _ivAdmin(p, people);
    var L = _ivLoad(p.id);
    if (!L) return { ok: false, error: 'Not found.' };
    _subSet(L.it, L.r, { 'Status': 'Completed' });
    _subHist('Interview', L.r.ID, '', '', 'Marked done', me.email, 'Completed', L.r['Applicant Name']);
    _apNote(L.r['Applicant Email'], _apIvNames(L.r, people) + (/train/i.test(String(L.r.Kind)) ? ' trained ' : ' interviewed ') + L.r['Applicant Name'] + (L.r['Chosen Date'] ? ' (' + _subFmtShift({ Date: L.r['Chosen Date'], Start: L.r['Chosen Start'], End: L.r['Chosen End'] }) + ')' : '') + '. Marked done by ' + me.first + '.');
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}

// One-tap "here is the Zoom link / phone / address" message from the interviewer to the applicant
function handleSendInterviewDetails(p) {
  try {
    var people = _subPeople();
    var me = _ivAdmin(p, people);
    var L = _ivLoad(p.id);
    if (!L) return { ok: false, error: 'Not found.' };
    var r = L.r;
    var msg = String(p.message || '').replace(new RegExp('\\r', 'g'), '').trim();
    if (!msg) return { ok: false, error: 'Write a message first.' };
    var ap = people[String(r['Applicant Email']).toLowerCase()];
    if (!ap) return { ok: false, error: 'Applicant not found in Humans.' };
    var loc = String(p.location || '').trim().slice(0, 400);
    var upd = { 'Details Sent': new Date() };
    if (loc && loc !== r.Location) upd['Location'] = loc;
    _subSet(L.it, r, upd);
    if (loc && r['Calendar Event']) {
      try { var ev = CalendarApp.getEventById(r['Calendar Event']); if (ev) ev.setLocation(loc); } catch (x) { Logger.log('ivCal setLocation: ' + x.message); }
    }
    var kind = String(r.Kind || 'interview').toLowerCase();
    _subNotify(ap, String(p.subject || '').trim() || ('Details for your Enrich LA ' + kind), msg, msg,
      { fromName: me.name, replyTo: me.email, noSms: !(p.sendText === true || p.sendText === 'true') });
    _subFlushSms();
    _subHist('Interview', r.ID, '', '', 'Sent meeting details', me.email, r.Status, r['Applicant Name'] + (loc ? ' - ' + loc : ''));
    _apNote(r['Applicant Email'], me.first + ' sent the ' + kind + ' details to ' + r['Applicant Name'] + (loc ? ' (' + loc + ')' : '') + '.');
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ── APPLICANT INFORMATION EMAIL + ACTIVITY TALLY (v12.00) ─────────────────────────────────
// "Send information" mails an applicant the Information File saved on their Role (Humans > Roles tab,
// column "Information File"), attached as a file. Every send is logged on the Applicant Log tab of the
// sub-book; the tally shown under Confidential Notes merges that log with the Humans row (Applied Date)
// and the Interviews tab (offered / picked / suggested / details sent / done).
var AP_LOG_TAB = 'Applicant Log';
var AP_LOG_HEADERS = ['Time', 'Applicant Email', 'Applicant Name', 'Event', 'By', 'Detail'];

function _apLog(email, name, ev, by, detail) {
  try {
    _subGetSheet(AP_LOG_TAB, AP_LOG_HEADERS).appendRow([new Date(), String(email || '').toLowerCase(), name || '', ev || '', by || '', String(detail || '').slice(0, 900)]);
  } catch (e) { Logger.log('apLog: ' + e.message); }
}
function _apHuman(email) {
  var d = humansData(), want = String(email || '').trim().toLowerCase();
  var ei = d.h.indexOf('Email'), ri = d.h.indexOf('Role'), ai = d.h.indexOf('Applied Date');
  for (var r = 1; r < d.data.length; r++) {
    if (String(d.data[r][ei] || '').trim().toLowerCase() === want) {
      return { role: ri > -1 ? String(d.data[r][ri] || '').trim() : '', applied: ai > -1 ? d.data[r][ai] : '' };
    }
  }
  return { role: '', applied: '' };
}
function _apRoleFile(role, stage) {
  var want = String(role || '').trim().toLowerCase();
  if (!want) return null;
  var found = getRoles().filter(function(r) { return String(r.name || '').trim().toLowerCase() === want; })[0];
  // Send info uses 'Information File 1' (falls back to the original 'Information File'); the training invite uses 'Information File 2'.
  var url = !found ? '' : (stage === 'training' ? String(found.infoFile2 || '').trim() : String(found.infoFile1 || found.infoFile || '').trim());
  if (!url) return null;
  var m = url.match(/[-\w]{25,}/);
  return { url: url, id: m ? m[0] : '' };
}
// Returns { blob, name } for the attachment, or null when it can not be attached (missing / too big).
function _apBlob(id) {
  try {
    var f = DriveApp.getFileById(id);
    var name = f.getName(), mt = f.getMimeType(), blob;
    if (String(mt).indexOf('application/vnd.google-apps') === 0) {
      blob = f.getAs(MimeType.PDF);
      if (!new RegExp('\\.pdf$', 'i').test(name)) name += '.pdf';
    } else {
      blob = f.getBlob();
    }
    if (blob.getBytes().length > 20 * 1024 * 1024) return null;
    blob.setName(name);
    return { blob: blob, name: name };
  } catch (e) { Logger.log('apBlob: ' + e.message); return null; }
}

function handleSendApplicantInfo(p) {
  try {
    var people = _subPeople();
    var me = _ivAdmin(p, people);
    var email = String(p.email || '').trim().toLowerCase();
    var ap = people[email];
    if (!ap) return { ok: false, error: 'Applicant not found in Humans.' };
    var msg = String(p.message || '').replace(new RegExp('\\r', 'g'), '').trim();
    if (!msg) return { ok: false, error: 'Write a message first.' };
    var hu = _apHuman(email);
    var wantAttach = !(p.attach === false || p.attach === 'false');
    var training = p.stage === 'training';
    var info = wantAttach ? _apRoleFile(hu.role, p.stage) : null;
    var att = [], fname = '', attached = false;
    if (info && info.id) {
      var b = _apBlob(info.id);
      if (b) { att.push(b.blob); fname = b.name; attached = true; }
    }
    // Could not attach it (too big / no access): put the link in the message instead.
    if (info && !attached) msg += '\n\nThe information is here: ' + info.url;
    if (!(p.replyLinks === false || p.replyLinks === 'false')) {
      var st = training ? 'training' : '';
      msg += '\n\nWhen you have read it, please tap one of these (it lets ' + me.first + ' know right away):\n\n' +
        (training ? 'I have read the information and I would love to begin training:\n' : 'I have read the documentation and I would love to be considered for this position:\n') + _apReplyLink(email, me.email, 'yes', st) + '\n\n' +
        (training ? 'I appreciate your consideration, but at this time I am unable to move forward:\n' : 'I have read the documentation and I am no longer interested:\n') + _apReplyLink(email, me.email, 'no', st);
    }
    var smsMsg = String(p.smsMessage || '').trim() || ('Hi ' + ap.first + ', ' + me.first + ' from Enrich LA here. ' + (training ? 'I just emailed you information about starting Ranger training. Please have a read and let me know.' : 'I just emailed you information about the Ranger position. Please have a read and let me know if you are still interested.'));
    _subNotify(ap, String(p.subject || '').trim() || (training ? 'Next step: Garden Ranger training - Enrich LA' : 'Information about the Enrich LA Ranger position'), msg, smsMsg,
      { fromName: me.name, replyTo: me.email, noSms: !(p.sendText === true || p.sendText === 'true'), attachments: att });
    _subFlushSms();
    _apLog(email, ap.name, training ? 'Training invitation sent' : 'Information sent', me.email, (attached ? 'Attached: ' + fname : (info ? 'Link only (could not attach)' : 'No file')) +
      ((p.sendText === true || p.sendText === 'true') && ap.sms ? ' + text' : ''));
    logActivity(me.email, training ? 'sent training invitation' : 'sent applicant information', ap.name, 'human', email);
    _apNote(email, me.first + (training ? ' invited ' + ap.name + ' to training (information sent).' : ' sent information about the position to ' + ap.name + '.'));
    // The App and Training invitation also lets them sign in: blank / non-staff level becomes Access Level 3 (own schools and chores only).
    var access = { changed: false };
    if (training && !(p.grantAccess === false || p.grantAccess === 'false')) {
      try { access = _grantAppAccess(email, me.email, ap.name); } catch (ea) { access = { changed: false, error: ea.message }; }
    }
    return { ok: true, attached: attached, fileName: fname, hadFile: !!info, accessGranted: !!access.changed, accessLevel: access.level, accessError: access.error || '' };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ── APPLICANT REPLY LINKS (v12.05) ───────────────────────────────────────────────────────
// Two links in the Send-info email. A signed token (HMAC with a secret kept in Script Properties) proves the
// link was made by us, so the public page needs no login and nobody can answer for someone else.
var AP_REPLY_PAGE = 'https://tomasogrady-hub.github.io/ranger-rover/reply.html';
function _apSecret() {
  var pr = PropertiesService.getScriptProperties(), s = pr.getProperty('ap_reply_secret');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); pr.setProperty('ap_reply_secret', s); }
  return s;
}
function _apSign(email, leader, stage) {
  var raw = Utilities.computeHmacSha256Signature(String(email).toLowerCase() + '|' + String(leader).toLowerCase() + (stage ? '|' + stage : ''), _apSecret());
  return Utilities.base64EncodeWebSafe(raw).replace(new RegExp('=+$'), '').slice(0, 24);
}
function _apReplyLink(email, leader, ans, stage) {
  return AP_REPLY_PAGE + '?e=' + encodeURIComponent(email) + '&l=' + encodeURIComponent(leader) + '&a=' + ans + (stage ? '&s=' + stage : '') + '&t=' + _apSign(email, leader, stage);
}
function handlePublicApplicantReply(p) {
  try {
    var email = String(p.e || '').trim().toLowerCase(), leader = String(p.l || '').trim().toLowerCase();
    var ans = p.a === 'no' ? 'no' : 'yes';
    var stg = p.s === 'training' ? 'training' : '';
    if (!email || !leader || String(p.t || '') !== _apSign(email, leader, stg)) return { ok: false, error: 'This link is not valid.' };
    var people = _subPeople(), ap = people[email], ld = people[leader];
    if (!ap) return { ok: false, error: 'This link is not valid.' };
    var ev = stg ? (ans === 'yes' ? 'Replied to training: would love to begin' : 'Replied to training: unable to move forward')
                 : (ans === 'yes' ? 'Replied: would love to be considered' : 'Replied: no longer interested');
    var dup = _subReadAll(_subGetSheet(AP_LOG_TAB, AP_LOG_HEADERS)).rows.some(function(r) {
      return String(r['Applicant Email']).toLowerCase() === email && r.Event === ev;
    });
    if (!dup) {
      _apLog(email, ap.name, ev, '', 'From the email link');
      _apNote(email, stg ? (ans === 'yes' ? ap.name + ' replied: "I would love to begin training."' : ap.name + ' replied that they are unable to move forward with training at this time.')
                         : (ans === 'yes' ? ap.name + ' replied: "I am interested in the position."' : ap.name + ' replied that they are no longer interested in the position.'));
      if (ld) {
        var prof = HR_APP_URL + '#person=' + encodeURIComponent(email);
        var body, subj, sms;
        if (stg) {
          subj = ap.name + (ans === 'yes' ? ' would love to begin training' : ' is unable to move forward with training');
          body = ans === 'yes'
            ? ap.name + ' has read the training information and would love to begin training.\n\nNext step: open their profile and tap "Set up training" to choose the school, trainer and times.\n' + prof
            : ap.name + ' appreciates the consideration but is unable to move forward with training at this time.\n\nTheir profile (no action needed): ' + prof;
          sms = subj + '. ' + prof;
        } else {
          subj = ap.name + (ans === 'yes' ? ' would love to be considered' : ' is no longer interested');
          body = ans === 'yes'
            ? ap.name + ' has read the information about the Ranger position and would love to be considered.\n\nNext step: open their profile and tap "Interview" to send them times.\n' + prof
            : ap.name + ' has read the information about the Ranger position and is no longer interested.\n\nTheir profile (no action needed): ' + prof;
          sms = ap.name + (ans === 'yes' ? ' would love to be considered for the Ranger position. Open their profile to send interview times: ' + prof : ' is no longer interested in the Ranger position.');
        }
        _subNotify(ld, subj, 'Hi ' + ld.first + ',\n\n' + body, sms);
        _subFlushSms();
      }
    }
    return { ok: true, answer: ans, stage: stg, first: ap.first, leader: ld ? ld.first : 'us' };
  } catch (e) { return { ok: false, error: 'Sorry - something went wrong. Please reply to the email instead.' }; }
}
function _apT(v) {
  if (v instanceof Date) return v.getTime();
  var t = v ? new Date(v).getTime() : 0;
  return isNaN(t) ? 0 : t;
}
// ── Applicant story (v12.35): plain sentences, shown in the timeline AND written into Confidential Notes ──
function _apFirstOf(people, email) { var x = people[String(email || '').trim().toLowerCase()]; return x ? x.first || x.name : String(email || '').split('@')[0]; }
function _apNameOf(people, email) { var x = people[String(email || '').trim().toLowerCase()]; return x ? x.name : String(email || ''); }
// Appends "Process 11/20 - <sentence>" to the person's Comments (Confidential Notes). Never blocks the action.
function _apNote(email, text) {
  try {
    var d = humansData(), want = String(email || '').trim().toLowerCase();
    var ei = d.h.indexOf('Email'), ci = d.h.indexOf('Comments');
    if (ei < 0 || ci < 0 || !text) return;
    for (var r = 1; r < d.data.length; r++) {
      if (String(d.data[r][ei] || '').trim().toLowerCase() !== want) continue;
      var cur = String(d.data[r][ci] || '').trim();
      var line = 'Process ' + Utilities.formatDate(new Date(), _subTz(), 'M/d') + ' - ' + String(text).slice(0, 900);
      d.sheet.getRange(r + 1, ci + 1).setValue(cur ? line + '\n' + cur : line); // newest on top
      return;
    }
  } catch (e) { Logger.log('apNote: ' + e.message); }
}
function _apIvNames(r, people) {
  var l = _ivPeopleOf(r).map(function(e){ return _apFirstOf(people, e); });
  return l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : (l[0] || 'Enrich LA');
}
function _apArt(kind) { return /^[aeiou]/i.test(kind) ? 'an ' + kind : 'a ' + kind; }
// One list of events for one applicant. Each has t (ms), type, what (short label), by, detail and text (the sentence).
function _apBuildEvents(email, name, role, applied, logRows, ivRows, people) {
  var ev = [];
  if (applied) ev.push({ t: _apT(applied), type: 'applied', what: 'Applied', by: '', detail: role || '', text: name + ' applied for the position' + (role ? ' (' + role + ')' : '') + '.' });
  logRows.forEach(function(r) {
    var by = _apFirstOf(people, r.By), E = String(r.Event || ''), det = String(r.Detail || ''), text = '';
    if (E === 'Information sent') text = by + ' sent information about the position to ' + name + '.';
    else if (E === 'Training invitation sent') text = by + ' invited ' + name + ' to training (information sent).';
    else if (E === 'Replied: would love to be considered') text = name + ' replied: "I am interested in the position."';
    else if (E === 'Replied: no longer interested') text = name + ' replied that they are no longer interested in the position.';
    else if (E === 'Replied to training: would love to begin') text = name + ' replied: "I would love to begin training."';
    else if (E === 'Replied to training: unable to move forward') text = name + ' replied that they are unable to move forward with training at this time.';
    else if (E === 'Note added') text = by + ' added a note: "' + det + '"';
    else if (E === 'Suggested other times') text = name + ' could not make the offered times and sent their availability: ' + det;
    else if (E === 'Offered new times') text = by + ' offered new times: ' + det;
    else text = (by ? by + ': ' : '') + E + (det ? ' - ' + det : '');
    ev.push({ t: _apT(r.Time), type: E === 'Suggested other times' ? 'suggest' : E === 'Offered new times' ? 'reoffer' : 'info', what: E, by: by, detail: det, text: text });
  });
  ivRows.forEach(function(r) {
    var kind = String(r.Kind || 'interview').toLowerCase(), cr = _apFirstOf(people, r['Created By']), who = _apIvNames(r, people);
    var whenC = r['Chosen Date'] ? _subFmtShift({ Date: r['Chosen Date'], Start: r['Chosen Start'], End: r['Chosen End'] }) : '';
    ev.push({ t: _apT(r.Created), type: 'offer', what: 'Offered ' + kind + ' times', by: cr, detail: '', text: cr + ' invited ' + name + ' to ' + _apArt(kind) + ' and offered times.' });
    if (r['Chosen At']) ev.push({ t: _apT(r['Chosen At']), type: 'pick', what: 'Confirmed ' + kind, by: '', detail: whenC,
      text: name + ' chose the ' + kind + ' time: ' + whenC + ' (with ' + who + ').' });
    if ((r['Applicant Suggestion'] || r['Suggested Date']) && !ev.some(function(e){ return e.what === 'Suggested other times'; })) ev.push({ t: _apT(r.Updated), type: 'suggest', what: 'Suggested other times', by: '', detail: String(r['Applicant Suggestion'] || ''),
      text: name + ' suggested other times for the ' + kind + (r['Applicant Suggestion'] ? ': ' + r['Applicant Suggestion'] : '.') });
    if (r['Details Sent']) ev.push({ t: _apT(r['Details Sent']), type: 'details', what: 'Meeting details sent', by: '', detail: '', text: 'The meeting details for the ' + kind + ' were sent to ' + name + '.' });
    if (r.Status === 'Completed') ev.push({ t: _apT(r.Updated), type: 'done', what: String(r.Kind || 'Interview') + ' done', by: '', detail: '',
      text: who + (/train/.test(kind) ? ' trained ' : ' interviewed ') + name + (whenC ? ' (' + whenC + ')' : '') + '.' });
    if (r.Status === 'Cancelled') ev.push({ t: _apT(r.Updated), type: 'cancel', what: String(r.Kind || 'Interview') + ' cancelled', by: '', detail: '', text: 'The ' + kind + ' with ' + name + ' was cancelled.' });
    if (r.Status === 'Applicant Withdrew') ev.push({ t: _apT(r.Updated), type: 'cancel', what: 'Applicant withdrew', by: '', detail: '', text: name + ' withdrew from the ' + kind + '.' });
  });
  ev.sort(function(a, b) { return a.t - b.t; });
  return ev;
}
// The 10 progress steps (same labels the app shows).
function _apSteps(ev) {
  var arr = _apStepsRaw(ev), hi = -1;
  arr.forEach(function(v, i){ if (v) hi = i; });
  return arr.map(function(v, i){ return i <= hi; }); // the furthest step reached counts every earlier step as done, even if it was skipped
}
function _apStepsRaw(ev) {
  var has = function(fn) { return ev.some(fn); }, w = function(e) { return String(e.what || ''); }, tr = function(e) { return /training/i.test(w(e)); };
  return [
    has(function(e){ return e.type === 'applied'; }),
    has(function(e){ return w(e) === 'Information sent'; }),
    has(function(e){ return w(e).indexOf('Replied: would love') === 0; }),
    has(function(e){ return e.type === 'offer' && !tr(e); }),
    has(function(e){ return e.type === 'pick' && !tr(e); }),
    has(function(e){ return e.type === 'done' && !tr(e); }),
    has(function(e){ return w(e) === 'Training invitation sent'; }),
    has(function(e){ return w(e).indexOf('Replied to training: would love') === 0; }),
    has(function(e){ return e.type === 'offer' && tr(e); }),
    has(function(e){ return e.type === 'pick' && tr(e); })
  ];
}
function _apDeclined(ev) { return ev.some(function(e){ return e.what === 'Replied: no longer interested' || e.what === 'Replied to training: unable to move forward' || e.what === 'Applicant withdrew'; }); }
function handleGetApplicantLog(p) {
  try {
    var people = _subPeople();
    _ivAdmin(p, people);
    var email = String(p.email || '').trim().toLowerCase();
    if (!email) return { ok: false, error: 'No email.' };
    var hu = _apHuman(email), name = _apNameOf(people, email);
    var logRows = _subReadAll(_subGetSheet(AP_LOG_TAB, AP_LOG_HEADERS)).rows.filter(function(r){ return String(r['Applicant Email']).toLowerCase() === email; });
    var ivRows = _subReadAll(_subGetSheet(IV_TAB, IV_HEADERS)).rows.filter(function(r){ return String(r['Applicant Email']).toLowerCase() === email; });
    var ev = _apBuildEvents(email, name, hu.role, hu.applied, logRows, ivRows, people);
    return { ok: true, events: ev, steps: _apSteps(ev), declined: _apDeclined(ev) };
  } catch (e) { return { ok: false, error: e.message }; }
}
// One call for the whole applicants list: steps done + the latest sentence per person.
function handleGetApplicantProgress(p) {
  try {
    var people = _subPeople();
    _ivAdmin(p, people);
    var d = humansData(), ei = d.h.indexOf('Email'), ri = d.h.indexOf('Role'), ai = d.h.indexOf('Applied Date');
    var logBy = {}, ivBy = {};
    _subReadAll(_subGetSheet(AP_LOG_TAB, AP_LOG_HEADERS)).rows.forEach(function(r){ var k = String(r['Applicant Email']).toLowerCase(); (logBy[k] = logBy[k] || []).push(r); });
    _subReadAll(_subGetSheet(IV_TAB, IV_HEADERS)).rows.forEach(function(r){ var k = String(r['Applicant Email']).toLowerCase(); (ivBy[k] = ivBy[k] || []).push(r); });
    var out = {};
    for (var r = 1; r < d.data.length; r++) {
      var em = String(d.data[r][ei] || '').trim().toLowerCase();
      if (!em) continue;
      var applied = ai > -1 ? d.data[r][ai] : '';
      if (!applied && !logBy[em] && !ivBy[em]) continue;
      var ev = _apBuildEvents(em, _apNameOf(people, em), ri > -1 ? String(d.data[r][ri] || '').trim() : '', applied, logBy[em] || [], ivBy[em] || [], people);
      var last = ev[ev.length - 1];
      out[em] = { steps: _apSteps(ev), declined: _apDeclined(ev), last: last ? { text: last.text, t: last.t } : null,
        events: ev.slice(-40).map(function(x){ return { t: x.t, text: x.text }; }) };
    }
    return { ok: true, map: out };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ── SHIFT TO RESCHEDULE (v12.01) ─────────────────────────────────────────────────────────
// Level 1-2 turn a sub call into a reschedule: logs the reschedule (tap-to-confirm date links), emails the
// school from the chosen Level 1-2 leader (Ranger and leadership copied, replies go to that leader), then
// cancels the sub shift (volunteers / a confirmed sub / the Ranger are told).
function handleShiftToReschedule(p) {
  try {
    var people = _subPeople();
    var me = _subActor(p, people);
    if (_ivStaffLevel(me.email) > 2) return { ok: false, error: 'Only Access Level 1-2 can do this.' };
    var sender = people[String(p.from || me.email).trim().toLowerCase()];
    if (!sender || _ivStaffLevel(sender.email) > 2) return { ok: false, error: 'Choose a Level 1-2 person to send it from.' };
    var tbl = _subReadAll(_subGetSheet(SUBS_TAB, SUBS_HEADERS));
    var s = tbl.rows.filter(function(x){ return x.ID === String(p.subId || '').trim() && ['Pending Approval', 'Open', 'Filled'].indexOf(x.Status) !== -1; })[0];
    if (!s) return { ok: false, error: 'That sub shift is no longer open - refresh and try again.' };
    var mailRe = new RegExp('^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$');
    var clean = function(a) {
      var seen = {};
      return (a || []).map(function(e){ return String(e || '').trim().toLowerCase(); }).filter(function(e){
        if (!e || seen[e] || !mailRe.test(e)) return false; seen[e] = 1; return true;
      });
    };
    var to = clean(p.to), cc = clean(p.cc).filter(function(e){ return to.indexOf(e) === -1; });
    if (!to.length) return { ok: false, error: 'Choose at least one school contact.' };
    if (to.length + cc.length > 40) return { ok: false, error: 'Too many recipients (40 max).' };
    var site = _subSite(_subSites(), s.Site);
    var cr = handleCreateReschedule({ actor: me.email, requestedBy: s['Requested By'], siteKey: s.Site,
      missed: [{ date: s.Date, start: s.Start, end: s.End }], alts: p.alts || [], note: String(p.note || ''), recipients: to });
    if (!cr.ok) return cr;
    var block;
    if (cr.options && cr.options.length) {
      block = 'Could we reschedule? Please tap the date that works best for your school - it confirms it right away:\n\n' +
        cr.options.map(function(o){ return '- ' + _subFmtShift({ Date: o.date, Start: o.start, End: o.end }) + '\n  Tap to choose: ' + o.url; }).join('\n\n') +
        '\n\nIf none of these work, open any of the links and tap "None of these work" to suggest another day and time.';
    } else {
      block = 'Could you let us know another day and time that would work for you?\nYou can reply here: ' + cr.page;
    }
    var note = String(p.note || '').trim();
    var msg = String(p.message || '').replace(new RegExp('\\r', 'g'), '');
    msg = msg.indexOf('{{DATES}}') > -1 ? msg.replace('{{DATES}}', function(){ return block; }) : msg + '\n\n' + block;
    msg = msg.replace('{{NOTE}}', function(){ return note; }).replace(new RegExp('\\n{3,}', 'g'), '\n\n').trim();
    var subject = String(p.subject || '').trim() || ('Garden Ranger visit - schedule change at ' + site.name);
    var mo = { name: sender.name + ' (Enrich LA)', replyTo: sender.email };
    if (cc.length) mo.cc = cc.join(',');
    try { // if the leader's address is a send-as alias of this account, it really is From them
      var al = GmailApp.getAliases().map(function(a){ return String(a).toLowerCase(); });
      if (al.indexOf(sender.email) > -1) mo.from = sender.email;
    } catch (e) {}
    _sendMail(to.join(','), subject, msg, mo);
    var cs = handleCancelSub({ actor: me.email, subId: s.ID, resched: true, reason: 'Shifted to reschedule with ' + site.name });
    _subHist('Reschedule', cr.id, s.ID, s.Site, 'Shifted sub call to reschedule', me.email, 'Waiting for School',
      'From ' + sender.name + ' to ' + to.join(', ') + (cc.length ? ' cc ' + cc.join(', ') : ''));
    return { ok: true, id: cr.id, to: to.length, cc: cc.length, cancelled: !!(cs && cs.ok), cancelError: cs && !cs.ok ? cs.error : '' };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ── PUBLIC VIDEOS AND PICTURES (v12.02) ──────────────────────────────────────────────────
// Drive folder + sheet "Public Videos and Pictures" (ID | Name | Description | Link | Type). Everything in
// the folder is shared "anyone with the link" so it can be used on public pages (job postings banner).
// Small files upload in one request; big videos use a Drive resumable upload fed in 3 MB chunks.
const PUBMEDIA_FOLDER = '19lp7MZiaTs0gUEMZImuKeClpyJHRwC-H';
const PUBMEDIA_SHEET_ID = '1CSpwZCxHyQX25pvLDAqeXr2sDE5byAJiZhUoB-BddJA';
const PM_HEADERS = ['ID', 'Name', 'Description', 'Link', 'Type'];

function _pmSheet() {
  var sh = SpreadsheetApp.openById(PUBMEDIA_SHEET_ID).getSheets()[0];
  var h = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 5)).getValues()[0].map(function(x) { return String(x).trim(); });
  if (h[0] !== 'ID') { sh.getRange(1, 1, 1, 5).setValues([PM_HEADERS]).setFontWeight('bold'); }
  return sh;
}
function _pmId(link) { var m = String(link || '').match(/[-\w]{25,}/); return m ? m[0] : ''; }
function _pmTypeOf(mime) {
  mime = String(mime || '').toLowerCase();
  return mime.indexOf('image/') === 0 ? 'image' : mime.indexOf('video/') === 0 ? 'video' : '';
}
function _pmThumb(fid, w) { return 'https://drive.google.com/thumbnail?id=' + fid + '&sz=w' + (w || 600); }
function _pmItem(row) { // row = [ID, Name, Description, Link, Type]
  var fid = String(row[0] || '').trim();
  return { id: fid, name: String(row[1] || ''), description: String(row[2] || ''), link: String(row[3] || ''),
           type: String(row[4] || '').toLowerCase() === 'video' ? 'video' : 'image', thumb: _pmThumb(fid, 480) };
}
function _pmClearCache() { try { CacheService.getScriptCache().remove('pm_map_v1'); } catch (e) {} }
function _pmAddRow(file, name, desc) {
  var type = _pmTypeOf(file.getMimeType()) || 'image';
  try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) { Logger.log('pm share: ' + e.message); }
  var row = [file.getId(), name || String(file.getName()).replace(new RegExp('\\.[A-Za-z0-9]{2,5}$'), ''), desc || '',
             'https://drive.google.com/file/d/' + file.getId() + '/view?usp=sharing', type];
  _pmSheet().appendRow(row);
  _pmClearCache();
  return _pmItem(row);
}
function _pmAdmin(p) {
  if (_ivStaffLevel(p.actor) > 2) throw new Error('Only Access Level 1-2 can manage public media.');
}
function handleGetPublicMedia(p) {
  try {
    _pmAdmin(p);
    var sh = _pmSheet();
    var data = sh.getDataRange().getValues();
    var known = {};
    for (var r = 1; r < data.length; r++) { var k = _pmId(data[r][0]) || _pmId(data[r][3]); if (k) known[k] = true; }
    // Files dropped straight into the folder get a row too (and are shared), a few per visit.
    var added = 0;
    try {
      var it = DriveApp.getFolderById(PUBMEDIA_FOLDER).getFiles();
      while (it.hasNext() && added < 25) {
        var f = it.next();
        if (known[f.getId()] || !_pmTypeOf(f.getMimeType())) continue;
        _pmAddRow(f, '', ''); added++;
      }
    } catch (e2) { Logger.log('pm folder scan: ' + e2.message); }
    if (added) data = sh.getDataRange().getValues();
    var items = [];
    for (var i = 1; i < data.length; i++) {
      if (!String(data[i][0] || '').trim()) continue;
      var row = data[i].slice(0, 5);
      if (!_pmId(row[0])) row[0] = _pmId(row[3]);
      if (row[0]) items.push(_pmItem(row));
    }
    items.reverse();
    return { ok: true, items: items };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleUploadPublicMedia(p) {
  try {
    _pmAdmin(p);
    if (!p.base64) return { ok: false, error: 'Missing file' };
    var mime = String(p.mimeType || '').toLowerCase();
    if (/heic|heif/.test(mime)) mime = 'image/jpeg';
    if (!_pmTypeOf(mime)) return { ok: false, error: 'Only pictures and videos can be added here.' };
    var fname = String(p.filename || 'media').trim();
    var f = DriveApp.getFolderById(PUBMEDIA_FOLDER).createFile(Utilities.newBlob(Utilities.base64Decode(p.base64), mime, fname));
    var item = _pmAddRow(f, String(p.name || '').trim(), String(p.description || '').trim());
    logActivity(p.actor || '', 'uploaded public media', item.name, 'media', item.type);
    return { ok: true, item: item };
  } catch (e) { return { ok: false, error: e.message }; }
}
// Big files: 1) start a Drive resumable session, 2) send 3 MB chunks, the last one returns the finished item.
function handlePublicMediaStart(p) {
  try {
    _pmAdmin(p);
    var mime = String(p.mimeType || '').toLowerCase();
    if (!_pmTypeOf(mime)) return { ok: false, error: 'Only pictures and videos can be added here.' };
    var total = Number(p.size) || 0;
    if (!total || total > 200 * 1024 * 1024) return { ok: false, error: 'Files up to 200 MB are supported.' };
    var res = UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&supportsAllDrives=true', {
      method: 'post', contentType: 'application/json; charset=UTF-8',
      headers: { 'Authorization': 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Upload-Content-Type': mime, 'X-Upload-Content-Length': String(total) },
      payload: JSON.stringify({ name: String(p.filename || 'media'), parents: [PUBMEDIA_FOLDER], mimeType: mime }), muteHttpExceptions: true });
    var hd = res.getAllHeaders(), loc = hd['Location'] || hd['location'];
    if (res.getResponseCode() >= 300 || !loc) return { ok: false, error: 'Could not start the upload (' + res.getResponseCode() + ').' };
    return { ok: true, uploadUrl: String(loc) };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handlePublicMediaChunk(p) {
  try {
    _pmAdmin(p);
    var url = String(p.uploadUrl || '');
    if (url.indexOf('https://www.googleapis.com/upload/drive/') !== 0) return { ok: false, error: 'Bad upload address.' };
    var bytes = Utilities.base64Decode(p.b64 || ''), start = Number(p.start) || 0, total = Number(p.total) || 0;
    if (!bytes.length || !total) return { ok: false, error: 'Empty chunk.' };
    var res = UrlFetchApp.fetch(url, { method: 'put', payload: Utilities.newBlob(bytes).getBytes(),
      headers: { 'Content-Range': 'bytes ' + start + '-' + (start + bytes.length - 1) + '/' + total }, muteHttpExceptions: true });
    var code = res.getResponseCode();
    if (code === 308) return { ok: true, done: false };
    if (code !== 200 && code !== 201) return { ok: false, error: 'Upload failed (' + code + ').' };
    var meta = JSON.parse(res.getContentText());
    var f = DriveApp.getFileById(meta.id);
    var item = _pmAddRow(f, String(p.name || '').trim(), String(p.description || '').trim());
    logActivity(p.actor || '', 'uploaded public media', item.name, 'media', item.type);
    return { ok: true, done: true, item: item };
  } catch (e) { return { ok: false, error: e.message }; }
}
function _pmRowOf(sh, id) {
  var data = sh.getDataRange().getValues();
  for (var r = 1; r < data.length; r++) { if ((_pmId(data[r][0]) || _pmId(data[r][3])) === id) return r + 1; }
  return -1;
}
function handleUpdatePublicMedia(p) {
  try {
    _pmAdmin(p);
    var sh = _pmSheet(), row = _pmRowOf(sh, String(p.id || ''));
    if (row < 0) return { ok: false, error: 'Not found.' };
    if (p.name !== undefined && String(p.name).trim()) {
      sh.getRange(row, 2).setValue(String(p.name).trim());
      try { var f = DriveApp.getFileById(String(p.id)); var ext = String(f.getName()).match(new RegExp('\\.[A-Za-z0-9]{2,5}$')); f.setName(String(p.name).trim() + (ext ? ext[0] : '')); } catch (e) {}
    }
    if (p.description !== undefined) sh.getRange(row, 3).setValue(String(p.description).slice(0, 1000));
    _pmClearCache();
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleDeletePublicMedia(p) {
  try {
    _pmAdmin(p);
    var sh = _pmSheet(), row = _pmRowOf(sh, String(p.id || ''));
    if (row < 0) return { ok: false, error: 'Not found.' };
    try { DriveApp.getFileById(String(p.id)).setTrashed(true); } catch (e) {}
    sh.deleteRow(row);
    _pmClearCache();
    try { _hrClearPosCache(); } catch (e3) {}
    logActivity(p.actor || '', 'deleted public media', String(p.id), 'media', '');
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}
// Public side: a posting's four slots resolved to what the page needs (type, embed/src, thumbnail).
function _pmMap() {
  var cache = CacheService.getScriptCache(), hit = cache.get('pm_map_v1');
  if (hit) { try { return JSON.parse(hit); } catch (e) {} }
  var map = {};
  try {
    var data = _pmSheet().getDataRange().getValues();
    for (var r = 1; r < data.length; r++) {
      var id = _pmId(data[r][0]) || _pmId(data[r][3]);
      if (id) map[id] = { t: String(data[r][4] || '').toLowerCase() === 'video' ? 'video' : 'image', n: String(data[r][1] || '') };
    }
  } catch (e2) { Logger.log('pmMap: ' + e2.message); }
  try { cache.put('pm_map_v1', JSON.stringify(map), 600); } catch (e3) {}
  return map;
}
function _pmPublic(id, map) {
  id = _pmId(id) || String(id || '').trim();
  var m = id && map[id];
  if (!m) return null;
  return m.t === 'video'
    ? { type: 'video', id: id, name: m.n, thumb: _pmThumb(id, 1000), src: 'https://drive.google.com/file/d/' + id + '/preview' }
    : { type: 'image', id: id, name: m.n, thumb: 'https://lh3.googleusercontent.com/d/' + id + '=w1400', src: 'https://lh3.googleusercontent.com/d/' + id + '=w1400' };
}
function _pmForPosting(o) {
  var map = _pmMap(), pick = function(cols) {
    return cols.map(function(c) { return _pmPublic(o[c], map); }).filter(function(x) { return x; });
  };
  return { top: pick(['Media Top 1', 'Media Top 2']), bottom: pick(['Media Bottom 1', 'Media Bottom 2']) };
}

// ── DELETE A PERSON (Humans sheet) ── v12.03
// Restores the missing handler: the app's "Delete Contact" button sends action 'deleteHuman' with p.key
// (the person's email, or their full name when they have no email). Level 1-2 only; you can not delete yourself.
function handleDeleteHuman(p) {
  try {
    var actor = String(p.actor || '').trim().toLowerCase();
    if (_ivStaffLevel(actor) > 2) return { ok: false, error: 'Only Access Level 1-2 can delete people.' };
    var key = String(p.key || '').trim();
    if (!key) return { ok: false, error: 'No person provided.' };
    var d = humansData(), h = d.h;
    var ei = h.indexOf('Email'), fi = h.indexOf('First Name'), li = h.indexOf('Last Name'), ni = h.indexOf('Name');
    var want = key.toLowerCase(), hits = [];
    for (var r = 1; r < d.data.length; r++) {
      var row = d.data[r];
      var em = ei > -1 ? String(row[ei] || '').trim().toLowerCase() : '';
      if (key.indexOf('@') > -1) { if (em === want) hits.push(r); continue; }
      var full = ((fi > -1 ? String(row[fi] || '') : '') + ' ' + (li > -1 ? String(row[li] || '') : '')).trim().toLowerCase();
      var nm = ni > -1 ? String(row[ni] || '').trim().toLowerCase() : '';
      if (!em && (full === want || nm === want)) hits.push(r);
    }
    if (!hits.length) return { ok: false, error: 'Person not found - they may already be deleted.' };
    if (hits.length > 1) return { ok: false, error: 'More than one person matches "' + key + '". Please delete the extra row in the Humans sheet.' };
    var tr = hits[0], victim = ei > -1 ? String(d.data[tr][ei] || '').trim().toLowerCase() : '';
    if (victim && victim === actor) return { ok: false, error: 'You can not delete your own account.' };
    var label = ((fi > -1 ? String(d.data[tr][fi] || '') : '') + ' ' + (li > -1 ? String(d.data[tr][li] || '') : '')).trim() || victim || key;
    d.sheet.deleteRow(tr + 1);
    try { _bumpDataVer(); } catch (e1) {}
    logActivity(p.actor || '', 'deleted person', label, 'person', victim);
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}


// ═══════════════════════════════════════════════════════════════════════════════
// ACCOUNTING / QUOTES (v12.09)
// Quotes are created and emailed from the app (Quotes tab, Levels 1-2). Data lives in
// the "Rover Accounting" sheet (tabs: Quotes, Quote Lines, Accounting Items,
// Purchase Orders and Approvals, Invoices, Accounting). PO -> invoice -> payment is still
// done from that sheet's own Accounting menu. Quote / PA numbers are derived from the
// sheet itself (max existing number + 1) so the app and the sheet script never collide.
// Optional Script Properties for the PDF letterhead: acct_org_address, acct_org_phone, acct_org_ein
// ═══════════════════════════════════════════════════════════════════════════════
const ACCT_ID = '1aBDr2NswdzHD61XYn9ggYwAmQxBUua57cxNphCtlgEs'; // "Rover Accounting" spreadsheet
const ACCT_FOLDERS = {
  Program: '1adz4VlMZbpLpaOBjehoNacvPwfsA8Sa2', // Accounting > Quotes > Program Quotes
  Maker:   '1bjWzDcdxc1mND9eUw8prrOWM5WUtcuy8', // Accounting > Quotes > Maker Quotes
  Miscellaneous: '1AQgw_Ui6r2pAsi5JOwNmmln3o7t1Sz0A' // Accounting > Quotes > Miscellaneous Quotes
};
// v12.144: Accounting > Purchase Orders and Approvals. The uploaded PO document is filed in the Maker / Program / Miscellaneous subfolder for the quote's category.
const ACCT_PO_PARENT = '1Z380q1rBSyVQ_MdTRDKLsvRWr5Qi1JBR';
function _acctSavePoFile(cat, q, po, f) {
  var parent = DriveApp.getFolderById(ACCT_PO_PARENT);
  var label = String(cat) === 'Maker' ? 'Maker' : (String(cat) === 'Program' ? 'Program' : 'Miscellaneous');
  var nm = label + ' Purchase Orders and Approvals', it = parent.getFoldersByName(nm), folder = it.hasNext() ? it.next() : parent.createFolder(nm);
  var orig = String(f.name || 'PO').replace(new RegExp('[\\\\/:*?"<>|]+', 'g'), ' ').replace(new RegExp('\\s+', 'g'), ' ').trim();
  var fname = (q + ' - PO' + (po ? ' ' + po : '') + ' - ' + orig).substring(0, 180);
  var blob = Utilities.newBlob(Utilities.base64Decode(String(f.data || '')), f.mime || 'application/octet-stream', fname);
  return folder.createFile(blob).getUrl();
}
// Quote form templates (Google Docs in the Actual Forms folder; also listed on the Rover Forms > Actual Forms tab).
// The first form of each type is the default. A form whose Doc has no {{ITEM LINE}} token yet falls back to Quote Maker Form 1.
const ACCT_QUOTE_FORMS = {
  Maker: [{ name: 'Quote Maker Form 1', id: '1-siKS7iFwpTcKSjyBu41KZHCErXEQQIPmVp2kjRs5JA' }, { name: 'Quote Maker Form 2', id: '1x6FM01QdZmzXlMG-zPeHCB5A1S7FBraaXUnozmmFESw' }],
  Program: [{ name: 'Quote Program Form 1', id: '1AXA324KiA-0eViUid5oNk4bjcz_KSBpyOxMllOCHt44' }, { name: 'Quote Program Form 2', id: '1jxQskiw921iHeuR6wUPM22JjJdyat1Xrt6ESdyr5WjQ' }],
  Miscellaneous: [{ name: 'Quote Misc Form 1', id: '15IRb7PH-xBlqHpmDZwcp1jOgJCpML6HmC2clhgqWJlE' }, { name: 'Quote Misc Form 2', id: '1GD4hWKoa2rJfFmlVST3ZwEsat6qEZClR2ICXrVOPzog' }]
};
function _acctForm(cat, name) {
  var list = ACCT_QUOTE_FORMS[String(cat)] || ACCT_QUOTE_FORMS.Maker, nm = String(name || '').trim();
  for (var i = 0; i < list.length; i++) { if (list[i].name === nm) return list[i]; }
  return list[0];
}
var _acctBuildNote = '';
const ACCT_QUOTE_VALID_DAYS = 30;
const ACCT_ORG_NAME  = 'Enrich LA';
const ACCT_ORG_EMAIL = 'tomasogrady@enrichla.org';
const ACCT_PUBLIC_PAGE = 'https://tomasogrady-hub.github.io/ranger-rover/quote.html';

function _acctSheet(name) {
  var s = SpreadsheetApp.openById(ACCT_ID).getSheetByName(name);
  if (!s) throw new Error('Rover Accounting is missing the "' + name + '" tab.');
  return s;
}
function _acctHdr(sh) {
  var h = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0], m = {};
  h.forEach(function (x, i) { var k = String(x).trim(); if (k) m[k] = i + 1; });
  return m;
}
function _acctLetter(n) {
  var s = '';
  while (n > 0) { var r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); }
  return s;
}
function _acctNextRow(sh) {
  var v = sh.getRange(1, 1, sh.getMaxRows(), 1).getValues(), last = 1;
  for (var i = 0; i < v.length; i++) if (v[i][0] !== '') last = i + 1;
  return last + 1;
}
function _acctFind(sh, m, header, value) {
  var c = m[header];
  if (!c) throw new Error('Column "' + header + '" not found on ' + sh.getName() + '.');
  var v = sh.getRange(1, c, sh.getMaxRows(), 1).getValues();
  for (var i = 1; i < v.length; i++) if (String(v[i][0]) === String(value)) return i + 1;
  return 0;
}
function _acctRowObj(sh, row, m) {
  var v = sh.getRange(row, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0], o = {};
  for (var k in m) o[k] = v[m[k] - 1];
  return o;
}
function _acctPut(sh, row, m, obj) {
  var n = 0, k;
  for (k in obj) { if (!m[k]) throw new Error('Column "' + k + '" not found on ' + sh.getName() + '.'); if (m[k] > n) n = m[k]; }
  var arr = []; for (var i = 0; i < n; i++) arr.push('');
  for (k in obj) arr[m[k] - 1] = obj[k];
  if (row > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), row - sh.getMaxRows() + 50);
  sh.getRange(row, 1, 1, n).setValues([arr]);
}
function _acctSet(sh, row, m, obj) {
  for (var k in obj) {
    if (!m[k]) throw new Error('Column "' + k + '" not found on ' + sh.getName() + '.');
    sh.getRange(row, m[k]).setValue(obj[k]);
  }
}
function _acctNext(prefix, sh, m, header) {
  var yr = new Date().getFullYear(), c = m[header];
  if (!c) throw new Error('Column "' + header + '" not found on ' + sh.getName() + '.');
  var v = sh.getRange(1, c, sh.getMaxRows(), 1).getValues(), max = 0;
  var re = new RegExp('^' + prefix + '-' + yr + '-(\\d+)$');
  for (var i = 1; i < v.length; i++) {
    var mt = re.exec(String(v[i][0]));
    if (mt && Number(mt[1]) > max) max = Number(mt[1]);
  }
  // Quotes only: in 2026 numbering jumps to Q-2026-5102 and carries on from there (set Dec 5 2026).
  if (prefix === 'Q' && yr === 2026 && max < 5101) max = 5101;
  return prefix + '-' + yr + '-' + ('0000' + (max + 1)).slice(-4);
}
// Quote numbers are the running number, the type and the quote's year: 5101Prog2027, 5101Make2026, 5101Misc2026.
// Each type counts on its own (across years) and the first one is 5101. The year is the program/build year, not the year the quote was created.
var ACCT_QUOTE_SUFFIX = { Program: 'Prog', Maker: 'Make', Miscellaneous: 'Misc' };
function _acctNextQuote(sh, m, cat, year) {
  var c = m['Quote #'], sfx = ACCT_QUOTE_SUFFIX[String(cat)] || 'Misc', yr = Number(year) || new Date().getFullYear();
  if (!c) throw new Error('Column "Quote #" not found on ' + sh.getName() + '.');
  var v = sh.getRange(1, c, sh.getMaxRows(), 1).getValues(), max = 5100;
  var re = new RegExp('^(\\d+)' + sfx + '(\\d{4})$');
  for (var i = 1; i < v.length; i++) {
    var mt = re.exec(String(v[i][0]).trim());
    if (mt && Number(mt[1]) > max) max = Number(mt[1]);
  }
  return (max + 1) + sfx + yr;
}
// The year a quote is for, read from its item text, e.g. "Garden Ranger Program 2026/2027 1 unit" gives 2026.
function _acctYearFrom(text) {
  var m = /(\d{4})\s*[\/-]\s*(\d{2,4})/.exec(String(text || ''));
  if (m) { var y = Number(m[1]); if (y >= 2000 && y <= 2100) return y; }
  return '';
}
function _acctIso(d) {
  if (d instanceof Date && !isNaN(d.getTime())) return Utilities.formatDate(d, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  return d ? String(d) : '';
}
function _acctFmtDate(d) {
  if (d instanceof Date && !isNaN(d.getTime())) return Utilities.formatDate(d, Session.getScriptTimeZone(), 'MMM d, yyyy');
  return String(d || '');
}
function _acctMoney(n) { n = Number(n) || 0; return '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function _acctEsc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function _acctText(v, max) { return _projSafe(String(v == null ? '' : v).substring(0, max)); }

// Server-side check: the caller must be a Humans row with Access Level 1 or 2 (cached 5 min).
function _acctLevelOk(p) {
  var em = String((p && p.actor) || '').trim().toLowerCase();
  if (!em) return false;
  var cache = CacheService.getScriptCache(), key = 'acct_lvl_' + em, hit = cache.get(key);
  if (hit !== null) return hit === '1';
  var ok = false;
  try {
    var v = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans').getDataRange().getValues();
    var ei = -1, li = -1;
    v[0].forEach(function (x, i) { var k = String(x).trim(); if (k === 'Email') ei = i; if (k === 'Access Level') li = i; });
    if (ei > -1 && li > -1) {
      for (var r = 1; r < v.length; r++) {
        if (String(v[r][ei]).trim().toLowerCase() === em) {
          var lv = Number(v[r][li]);
          ok = lv >= 1 && lv <= 2;
          break;
        }
      }
    }
  } catch (e) { ok = false; }
  cache.put(key, ok ? '1' : '0', 300);
  return ok;
}

function _acctLines(q) {
  var L = _acctSheet('Quote Lines'), m = _acctHdr(L), v = L.getDataRange().getValues(), out = [];
  for (var i = 1; i < v.length; i++) {
    if (String(v[i][m['Quote #'] - 1]) !== String(q)) continue;
    var qty = Number(v[i][m['Qty'] - 1]) || 0, price = Number(v[i][m['Unit Price'] - 1]) || 0;
    out.push({
      itemId: String(v[i][m['Item ID'] - 1] || ''), desc: String(v[i][m['Description'] - 1] || ''),
      qty: qty, unit: String(v[i][m['Unit'] - 1] || ''), price: price, amount: Math.round(qty * price * 100) / 100,
      custom: m['Custom Line'] ? String(v[i][m['Custom Line'] - 1] || '') : ''
    });
  }
  return out;
}
// v12.139: each quote line can carry one optional custom sentence shown under the item on page 1. Stored in a "Custom Line" column on Quote Lines (added automatically).
function _acctLinesSheet() {
  var L = _acctSheet('Quote Lines'), m = _acctHdr(L);
  if (!m['Custom Line']) { L.getRange(1, Math.max(1, L.getLastColumn()) + 1).setValue('Custom Line'); SpreadsheetApp.flush(); }
  return L;
}
function _acctCustomOf(p, id) { return _acctText(p && p.itemCustom ? String(p.itemCustom[id] || '').trim() : '', 200); }
function _acctSum(lines) {
  var t = 0; lines.forEach(function (l) { t += l.amount; });
  return Math.round(t * 100) / 100;
}
function _acctAdj(p) { var a = Number(p && p.adjustment); return isFinite(a) && Math.abs(a) <= 10000000 ? Math.round(a * 100) / 100 : 0; }
function _acctDateField(v) { return (v instanceof Date) ? _acctIso(v) : String(v || ''); }
function _acctQuoteShape(o) {
  var tok = String(o['Token'] || '');
  return {
    id: String(o['Quote #'] || ''), date: _acctIso(o['Date']), validUntil: _acctIso(o['Valid Until']),
    category: String(o['Category'] || ''), site: String(o['Site'] || ''), contactName: String(o['Contact Name'] || ''),
    contactEmail: String(o['Contact Email'] || ''), scope: String(o['Scope'] || ''), total: Number(o['Total']) || 0,
    status: String(o['Status'] || ''), sentDate: _acctIso(o['Sent Date']), createdAt: (o['Date'] instanceof Date ? o['Date'].getTime() : 0), sentAt: (o['Sent Date'] instanceof Date ? o['Sent Date'].getTime() : 0), approvedDate: _acctIso(o['Approved Date']),
    po: String(o['PO #'] || ''), pdf: String(o['PDF Link'] || ''), notes: String(o['Internal Comments'] || o['Notes'] || ''),
    summary: String(o['Summary'] || ''), form: String(o['Form'] || ''), location: String(o['Location'] || ''),
    format: String(o['Format'] || ''), docLink: String(o['Doc Link'] || ''), items: String(o['Items'] || ''),
    startDate: _acctDateField(o['Date Start'] !== undefined ? o['Date Start'] : o['Build Date']),
    finishDate: _acctDateField(o['Date Finish']),
    buildDate: _acctDateField(o['Date Start'] !== undefined ? o['Date Start'] : o['Build Date']),
    adjustment: Number(o['Adjustment']) || 0, year: o['Year'] === '' || o['Year'] === undefined ? '' : (Number(o['Year']) || ''),
    link: tok ? ACCT_PUBLIC_PAGE + '?q=' + encodeURIComponent(String(o['Quote #'])) + '&t=' + encodeURIComponent(tok) : ''
  };
}

// ── list: price list + quotes (newest first, capped) ──────────────────────────
function handleAcctGetData(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var I = _acctSheet('Accounting Items'), im = _acctHdr(I), iv = I.getDataRange().getValues(), items = [];
    for (var i = 1; i < iv.length; i++) {
      var id = String(iv[i][(im['Item ID'] || 1) - 1] || '').trim();
      if (!id) continue;
      var act = iv[i][(im['Active'] || 1) - 1];
      if (act === false || /^(false|no)$/i.test(String(act))) continue;
      items.push({
        id: id, category: String(iv[i][im['Category'] - 1] || ''), name: String(iv[i][im['Item Name'] - 1] || ''),
        desc: String(iv[i][im['Description'] - 1] || ''), unit: String(iv[i][im['Unit'] - 1] || ''),
        price: Number(iv[i][im['Unit Price'] - 1]) || 0
      });
    }
    var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), qv = Q.getDataRange().getValues(), quotes = [];
    // Quotes made before the Year column existed get their year filled in from the item text (once)
    if (qm['Year'] && qm['Items']) {
      try {
        var yc = qm['Year'] - 1, ic = qm['Items'] - 1, changed = false, ycol = [];
        for (var yr0 = 1; yr0 < qv.length; yr0++) {
          if (String(qv[yr0][yc]) === '' && String(qv[yr0][qm['Quote #'] - 1] || '').trim()) { var yv = _acctYearFrom(qv[yr0][ic]); if (yv) { qv[yr0][yc] = yv; changed = true; } }
          ycol.push([qv[yr0][yc]]);
        }
        if (changed && ycol.length) Q.getRange(2, qm['Year'], ycol.length, 1).setValues(ycol);
      } catch (eYr) {}
    }
    for (var r = 1; r < qv.length; r++) {
      var qid = String(qv[r][qm['Quote #'] - 1] || '').trim();
      if (!qid) continue;
      var o = {};
      for (var k in qm) o[k] = qv[r][qm[k] - 1];
      quotes.push(_acctQuoteShape(o));
    }
    quotes.reverse();
    if (quotes.length > 400) quotes = quotes.slice(0, 400);
    var qitems = []; try { qitems = _acctQuoteItems(); } catch (e2) {}
    var forms = {}; Object.keys(ACCT_QUOTE_FORMS).forEach(function (k) { forms[k] = ACCT_QUOTE_FORMS[k].map(function (f) { return f.name; }); });
    var formDocs = {}; Object.keys(ACCT_QUOTE_FORMS).forEach(function (k) { formDocs[k] = ACCT_QUOTE_FORMS[k].map(function (f) { return { name: f.name, id: f.id }; }); });
    var invTpl = null;
    try { var itid = _acctInvTemplateId_(); if (itid) invTpl = { id: itid, name: DriveApp.getFileById(itid).getName() }; } catch (eIT) {}
    return { ok: true, items: items, quotes: quotes, qitems: qitems, forms: forms, formDocs: formDocs, invTpl: invTpl, formsFolder: ACCT_FORMS_FOLDER };
  } catch (e) { return { ok: false, error: e.message }; }
}

function handleAcctGetQuote(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try { return { ok: true, lines: _acctLines(String(p.id || '')) }; }
  catch (e) { return { ok: false, error: e.message }; }
}

// ── create (draft) and optionally email ──────────────────────────────────────
function handleAcctCreateQuote(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var cat = String(p.category || '');
  if (!ACCT_FOLDERS[cat]) return { ok: false, error: 'Choose Program, Maker or Miscellaneous.' };
  var site = String(p.site || '').trim();
  if (!site) return { ok: false, error: 'Choose a school.' };
  var email = String(p.contactEmail || '').trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { if (p.sendNow) return { ok: false, error: 'That contact email does not look right.' }; email = ''; }
  if (p.sendNow && !email) return { ok: false, error: 'Add a contact email to send the quote.' };
  var itemsMode = String(p.format || '') === 'Items', bulk = 0, lines;
  if (itemsMode) {
    var cat2 = _acctQuoteItems(), byId = {};
    cat2.forEach(function (it) { byId[it.id] = it; });
    var ids = (p.itemIds || []).map(String).filter(function (id, k, a) { return byId[id] && a.indexOf(id) === k; });
    if (!ids.length) return { ok: false, error: 'Choose at least one item.' };
    if (ids.length > 40) return { ok: false, error: 'Too many items (40 max).' };
    var mkItems = cat !== 'Program' && String(p.priceMode || '') === 'items';
    bulk = Number(p.bulkTotal);
    if (mkItems) { bulk = _acctMakerLines(p, ids, byId).bulk; if (!(bulk > 0)) return { ok: false, error: 'Enter a price for at least one item.' }; }
    else if (!(bulk >= 0) || bulk > 10000000 || p.bulkTotal === '' || p.bulkTotal === null || p.bulkTotal === undefined) return { ok: false, error: 'Enter the total price for this quote.' };
    if (cat === 'Program') {
      var pl = _acctProgramLines(p, ids, byId);
      if (pl.error) return { ok: false, error: pl.error };
      lines = pl.lines;
    } else {
      if (ids.some(function (id) { return byId[id].isProgram; })) return { ok: false, error: 'Program items can only be used on a Program quote.' };
      lines = _acctMakerLines(p, ids, byId).lines;
    }
  } else {
    lines = (p.lines || []).filter(function (l) { return l && String(l.desc || '').trim(); });
    if (!lines.length) return { ok: false, error: 'Add at least one line item.' };
    if (lines.length > 40) return { ok: false, error: 'Too many lines (40 max).' };
    for (var i = 0; i < lines.length; i++) {
      var qty = Number(lines[i].qty), pr = Number(lines[i].price);
      if (!(qty > 0) || !(pr >= 0) || qty > 100000 || pr > 10000000) return { ok: false, error: 'Check quantity and price on line ' + (i + 1) + '.' };
    }
  }
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  var q, shape;
  try {
    var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), L = _acctLinesSheet(), lm = _acctHdr(L);
    var qYear = _acctYearFrom(_acctItemsText(lines));
    if (!qYear) { var sd0 = _acctParseDate(p.startDate !== undefined ? p.startDate : p.buildDate); if (sd0 && sd0.getFullYear) qYear = sd0.getFullYear(); }
    q = _acctNextQuote(Q, qm, cat, qYear || new Date().getFullYear());
    var now = new Date(), valid = new Date(now.getTime() + (Number(p.validDays) || ACCT_QUOTE_VALID_DAYS) * 86400000);
    var lr = _acctNextRow(L);
    lines.forEach(function (ln, i) {
      var r = lr + i;
      _acctPut(L, r, lm, {
        'Quote #': q, 'Item ID': _acctText(ln.itemId, 40), 'Description': _acctText(ln.desc, 300),
        'Qty': Number(ln.qty), 'Unit': _acctText(ln.unit, 30), 'Unit Price': Number(ln.price), 'Custom Line': _acctText(ln.custom || '', 200),
        'Amount': (String(ln.unit) === 'N/A' && Number(ln.price) > 0) ? Number(ln.price) : '=' + _acctLetter(lm['Qty']) + r + '*' + _acctLetter(lm['Unit Price']) + r
      });
    });
    var qr = _acctNextRow(Q), qa = _acctLetter(lm['Quote #']), am = _acctLetter(lm['Amount']);
    _acctPut(Q, qr, qm, {
      'Quote #': q, 'Date': now, 'Valid Until': valid, 'Category': cat, 'Site': _acctText(site, 200),
      'Contact Name': _acctText(p.contactName, 120), 'Contact Email': email, 'Scope': _acctText(p.scope, 2000),
      'Total': itemsMode ? Math.round((bulk + _acctAdj(p)) * 100) / 100 : "=SUMIF('Quote Lines'!" + qa + ':' + qa + ',' + _acctLetter(qm['Quote #']) + qr + ",'Quote Lines'!" + am + ':' + am + ')',
      'Format': itemsMode ? 'Items' : '',
      'Status': 'Draft', 'Notes': qm['Internal Comments'] ? '' : _acctText(p.notes, 2000), 'Token': Utilities.getUuid()
    });
    var extra = {};
    if (qm['Internal Comments']) extra['Internal Comments'] = _acctText(p.internalComments !== undefined ? p.internalComments : p.notes, 2000);
    var sdKey = qm['Date Start'] ? 'Date Start' : (qm['Build Date'] ? 'Build Date' : '');
    if (sdKey) extra[sdKey] = _acctParseDate(p.startDate !== undefined ? p.startDate : p.buildDate);
    if (qm['Date Finish']) extra['Date Finish'] = _acctParseDate(p.finishDate);
    if (qm['Adjustment']) extra['Adjustment'] = _acctAdj(p) || '';
    if (qm['Items']) extra['Items'] = _acctItemsText(lines);
    if (qm['Year']) extra['Year'] = _acctYearFrom(_acctItemsText(lines));
    if (qm['Summary']) extra['Summary'] = _acctText(p.summary, 300);
    if (qm['Form']) extra['Form'] = _acctForm(cat, p.form).name;
    if (Object.keys(extra).length) _acctSet(Q, qr, qm, extra);
    SpreadsheetApp.flush();
    shape = _acctQuoteShape(_acctRowObj(Q, qr, qm));
  } finally { lock.releaseLock(); }
  try { logActivity(String(p.actor || ''), 'created quote', q + ' for ' + site, 'quote', q); } catch (eLog) {}
  var out = { ok: true, id: q, quote: shape };
  if (itemsMode) {
    try { if (p.locationImage) _acctSaveLocation(q, cat, p.locationImage, false); } catch (eLoc) { out.locationError = eLoc.message; }
    if (!p.deferPdf) { try { shape = _acctRebuild(q); out.quote = shape; if (_acctBuildNote) out.buildNote = _acctBuildNote; } catch (e) { out.buildError = e.message; } }
  }
  if (p.sendNow) {
    try { out.quote = _acctSendQuote(q); out.sent = true; }
    catch (e) { out.sendError = e.message; }
  }
  return out;
}

// ── email the quote (PDF to Drive + email with Approve link) ─────────────────
function _acctDocHtml(o) {
  var props = PropertiesService.getScriptProperties();
  var addr = props.getProperty('acct_org_address') || '', phone = props.getProperty('acct_org_phone') || '', ein = props.getProperty('acct_org_ein') || '';
  var rows = o.lines.map(function (l) {
    return '<tr><td>' + _acctEsc(l.desc) + '</td><td class="r">' + l.qty + '</td><td>' + _acctEsc(l.unit) + '</td><td class="r">' + _acctMoney(l.price) + '</td><td class="r">' + _acctMoney(l.amount) + '</td></tr>';
  }).join('');
  var bill = (o.billTo || []).filter(function (x) { return x; }).map(_acctEsc).join('<br>');
  return '<html><head><style>' +
    'body{font-family:Arial,sans-serif;font-size:12px;color:#222}h1{margin:0;font-size:26px;color:#2e7d32}' +
    'table{width:100%;border-collapse:collapse;margin-top:18px}th{background:#2e7d32;color:#fff;text-align:left;padding:7px}' +
    'td{padding:7px;border-bottom:1px solid #ddd}.r{text-align:right}.tot td{font-weight:bold;font-size:14px;border-top:2px solid #222}' +
    '.meta{margin-top:14px}.small{color:#666;font-size:10px;margin-top:26px}</style></head><body>' +
    '<table style="margin:0"><tr><td style="border:0;padding:0"><h1>' + _acctEsc(o.title) + '</h1><b>' + _acctEsc(ACCT_ORG_NAME) + '</b>' +
    (addr ? '<br>' + _acctEsc(addr) : '') + (phone ? '<br>' + _acctEsc(phone) : '') + '<br>' + _acctEsc(ACCT_ORG_EMAIL) + (ein ? '<br>EIN ' + _acctEsc(ein) : '') + '</td>' +
    '<td style="border:0;padding:0;text-align:right;vertical-align:top"><div><b>' + _acctEsc(o.title) + ' #:</b> ' + _acctEsc(o.number) + '</div>' +
    '<div><b>Date:</b> ' + _acctFmtDate(o.date) + '</div><div><b>' + _acctEsc(o.refLabel) + ':</b> ' + _acctEsc(o.refValue) + '</div></td></tr></table>' +
    '<div class="meta"><b>Prepared for</b><br>' + bill + '</div>' +
    (o.scope ? '<div class="meta"><b>Scope</b><br>' + _acctEsc(o.scope) + '</div>' : '') +
    '<table><tr><th>Description</th><th class="r">Qty</th><th>Unit</th><th class="r">Unit price</th><th class="r">Amount</th></tr>' + rows +
    '<tr class="tot"><td colspan="4" class="r">Total</td><td class="r">' + _acctMoney(o.total) + '</td></tr></table>' +
    '<div class="small">' + _acctEsc(o.footer || '') + '</div></body></html>';
}

// Gathers everything needed to email a quote: the PDF (reused or rebuilt), subject, and an HTML/plain body that
// carries the summary, item list, cost and the approve link.
function _acctMailParts(q) {
  var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), r = _acctFind(Q, qm, 'Quote #', q);
  if (!r) throw new Error('Quote not found: ' + q);
  var o = _acctRowObj(Q, r, qm);
  if (o['Status'] === 'Approved') throw new Error(q + ' is already approved.');
  if (o['Status'] === 'Declined') throw new Error(q + ' was declined. Change its status back to Not Sent first.');
  var folderId = ACCT_FOLDERS[String(o['Category'])];
  if (!folderId) throw new Error('This quote has no type (Program / Maker / Miscellaneous).');
  var lines = _acctLines(q);
  if (!lines.length) throw new Error('This quote has no line items.');
  var itemsFmt = String(o['Format'] || '') === 'Items';
  var total = itemsFmt ? (Number(o['Total']) || 0) : _acctSum(lines), site = String(o['Site']);
  var valid = o['Valid Until'] instanceof Date ? o['Valid Until'] : new Date(Date.now() + ACCT_QUOTE_VALID_DAYS * 86400000);

  var file, docUrl = '';
  if (itemsFmt) {
    // The PDF is built when the quote is saved or edited; reuse it, or build it now if it is missing.
    var exId = _driveIdFromUrl(o['PDF Link']);
    if (exId) { try { file = DriveApp.getFileById(exId); if (file.isTrashed()) file = null; } catch (e) { file = null; } }
    if (!file) { var rr = _acctRenderItems(q, o, lines, total, valid, folderId); file = rr.file; docUrl = rr.docUrl; }
  } else {
    var html = _acctDocHtml({
      title: 'QUOTE', number: q, date: o['Date'], refLabel: 'Valid until', refValue: _acctFmtDate(valid),
      billTo: [site, o['Contact Name'], o['Contact Email']], scope: o['Scope'], lines: lines, total: total,
      footer: 'This quote is an offer only and is not a contract until approved by the customer. Pricing is valid through ' + _acctFmtDate(valid) + '.'
    });
    var pdf = Utilities.newBlob(html, 'text/html', q + '.html').getAs('application/pdf').setName(q + ' - ' + site + '.pdf');
    file = DriveApp.getFolderById(folderId).createFile(pdf);
    var old = String(o['PDF Link'] || '').match(/[-\w]{25,}/);
    if (old) { try { DriveApp.getFileById(old[0]).setTrashed(true); } catch (e) {} }
  }

  var link = ACCT_PUBLIC_PAGE + '?q=' + encodeURIComponent(q) + '&t=' + encodeURIComponent(String(o['Token']));
  var summary = String(o['Summary'] || '').trim(), scope = String(o['Scope'] || '').trim();
  var names = itemsFmt ? lines.map(_acctLineName) : [];
  var list = names.length ? '<p style="margin:12px 0 4px"><b>Included in this quote:</b></p><ul style="margin:0 0 12px 18px;padding:0">' + names.map(function (n) { return '<li>' + _acctEsc(n) + '</li>'; }).join('') + '</ul>' : '';
  var body = '<p>Hello,</p>' +
    '<p>Attached is quote <b>' + _acctEsc(q) + '</b> for <b>' + _acctEsc(site) + '</b>.</p>' +
    (summary ? '<p style="font-size:16px;margin:8px 0"><b>' + _acctEsc(summary) + '</b></p>' : '') +
    (scope ? '<p>' + _acctEsc(scope) + '</p>' : '') + list +
    '<p style="font-size:15px">Total: <b>' + _acctMoney(total) + '</b></p>' +
    '<p>Please reply to this email with your purchase order.</p>' +
    '<p>Thank you,<br>' + _acctEsc(ACCT_ORG_NAME) + '</p>';
  var text = 'Quote ' + q + ' for ' + site + (summary ? ' - ' + summary : '') + '\n' + (names.length ? 'Includes: ' + names.join('; ') + '\n' : '') +
    'Total ' + _acctMoney(total) + '.\nPlease reply to this email with your purchase order.';
  return { Q: Q, qm: qm, r: r, o: o, file: file, docUrl: docUrl, subject: 'Quote ' + q + ' from ' + ACCT_ORG_NAME + ' - ' + site, html: body, text: text };
}
function _acctMarkSent(m) {
  var upd = { 'Status': 'Sent', 'Sent Date': new Date(), 'PDF Link': m.file.getUrl() };
  if (m.docUrl) upd['Doc Link'] = m.docUrl;
  _acctSet(m.Q, m.r, m.qm, upd);
  SpreadsheetApp.flush();
  return _acctQuoteShape(_acctRowObj(m.Q, m.r, m.qm));
}
function _acctSendQuote(q) {
  var m = _acctMailParts(q), to = String(m.o['Contact Email'] || '').trim();
  if (!to) throw new Error('This quote has no contact email.');
  if (!_realAddrs(to)) throw new Error('The quote contact has only a placeholder email - add a real one first.');
  _sendMail(to, m.subject, m.text, { htmlBody: m.html, attachments: [m.file.getBlob()], name: ACCT_ORG_NAME, replyTo: ACCT_ORG_EMAIL, bcc: ACCT_ORG_EMAIL });
  return _acctMarkSent(m);
}
// People associated with the quote's school (Sites sheet contact columns + the quote's own contact), with emails.
function _acctSiteContacts(site, extraEmail, extraName) {
  var out = [], seen = {};
  function add(email, label, role) {
    email = String(email || '').trim().toLowerCase();
    if (!email || seen[email]) return;
    seen[email] = 1; out.push({ email: email, label: String(label || '').trim(), role: role || '' });
  }
  var byEmail = {};
  try {
    var hv = SpreadsheetApp.openById(HUMANS_ID).getSheetByName('Humans').getDataRange().getValues(), hh = hv[0], he = hh.indexOf('Email'), hn = hh.indexOf('Name'), hf = hh.indexOf('First Name'), hl = hh.indexOf('Last Name');
    for (var h = 1; h < hv.length; h++) {
      var nm0 = hn > -1 ? String(hv[h][hn] || '').trim() : '';
      if (!nm0) nm0 = ((hf > -1 ? hv[h][hf] : '') + ' ' + (hl > -1 ? hv[h][hl] : '')).trim();
      // a Humans cell can hold several emails; index every one
      (String(hv[h][he] || '').toLowerCase().match(/[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}/g) || []).forEach(function (em) { if (nm0 && !byEmail[em]) byEmail[em] = nm0; });
    }
  } catch (e) {}
  var emailRe = /[A-Za-z0-9._%+'-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
  try {
    var sv = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites').getDataRange().getValues(), sh = sv[0], ni = sh.indexOf('Name');
    for (var r = 1; r < sv.length; r++) {
      if (String(sv[r][ni]).trim().toLowerCase() !== String(site).trim().toLowerCase()) continue;
      var cols = [['Principal Email Raw', 'Principal'], ['Principal', 'Principal'], ['School Administrative Assistant', 'Admin assistant'], ['Main Contact 1', 'Contact'], ['Main Contact 2', 'Contact'], ['Main Contact 3', 'Contact'],
        ['Plant Manager', 'Plant manager'], ['CPM', 'CPM'], ['Teachers', 'Teacher'], ['Other Contacts', 'Contact'], ['Ranger 1', 'Ranger'], ['Ranger 2', 'Ranger'], ['Garden Keeper', 'Garden keeper']];
      var pf = sh.indexOf('Principal First Name Raw'), pl = sh.indexOf('Principal Last Name Raw');
      // names kept right on the Sites row (used when the person is not in Humans)
      [['Ranger 1', 'Ranger 1 Name'], ['Ranger 2', 'Ranger 2  Name'], ['Garden Keeper', 'Garden Keeper Name']].forEach(function (pr) {
        var ei = sh.indexOf(pr[0]), nj = sh.indexOf(pr[1]); if (nj < 0) nj = sh.indexOf(pr[1].replace('  ', ' ')); if (ei < 0 || nj < 0) return;
        var e1 = (String(sv[r][ei] || '').match(emailRe) || [])[0], n1 = String(sv[r][nj] || '').trim();
        if (e1 && n1 && !byEmail[e1.toLowerCase()]) byEmail[e1.toLowerCase()] = n1;
      });
      cols.forEach(function (c) {
        var ci = sh.indexOf(c[0]); if (ci < 0) return;
        var v = String(sv[r][ci] || ''), m = v.match(emailRe) || [];
        m.forEach(function (em) {
          var nm = byEmail[em.toLowerCase()] || '';
          if (!nm && (c[0] === 'Principal Email Raw' || c[0] === 'Principal')) nm = ((pf > -1 ? sv[r][pf] : '') + ' ' + (pl > -1 ? sv[r][pl] : '')).trim();
          add(em, nm, c[1]);
        });
      });
      break;
    }
  } catch (e2) {}
  add(extraEmail, extraName, 'Quote contact');
  return out;
}
// ── Clean up email (v12.50) ──────────────────────────────────────────────────
// action: cleanEmailText { actor, segments:[string,...] }  (Levels 1-2)
// The app sends the text pieces of the email (formatting and photos stay in the browser) and gets the same number
// of corrected pieces back. Fixes grammar, punctuation, capitalization and broken sentences (voice dictation
// especially); never adds or drops facts.
function handleCleanEmailText(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var segs = (p.segments || []).map(function (s) { return String(s == null ? '' : s); });
    if (!segs.length) return { ok: false, error: 'Nothing to clean.' };
    if (segs.length > 300) return { ok: false, error: 'Message is too long to clean in one go.' };
    var total = segs.reduce(function (n, s) { return n + s.length; }, 0);
    if (total > 20000) return { ok: false, error: 'Message is too long to clean in one go.' };
    var apiKey = _aiApiKey();
    if (!apiKey) return { ok: false, error: 'No Anthropic API key in Script Properties.' };
    var system = 'You are a careful copy editor for short business emails written by the Executive Director of a school-garden nonprofit (Enrich LA). ' +
      'You receive a JSON array of text pieces from one email, in order. Return ONLY a JSON array of strings with exactly the same number of items, in the same order. ' +
      'For each piece: fix grammar, spelling, punctuation, capitalization, run-ons, fragments and obviously garbled or mis-dictated phrases (voice dictation is common). ' +
      'Keep the author\'s voice, warm and professional, and keep it about as short as it was. ' +
      'Never add facts, promises or sentences; never drop information. Keep names, numbers, dollar amounts, quote numbers, dates, emails and URLs exactly as written. ' +
      'Do not merge or split pieces: piece N in is piece N out. A piece that is only a label, a number, a name or already fine comes back unchanged. ' +
      'If a piece is broken beyond a safe guess, make the smallest fix that reads naturally. No markdown, no commentary, no code fences.';
    var resp = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
      payload: JSON.stringify({ model: AI_MODEL, max_tokens: 4096, system: system, messages: [{ role: 'user', content: JSON.stringify(segs) }] })
    });
    if (resp.getResponseCode() >= 300) return { ok: false, error: 'Claude API HTTP ' + resp.getResponseCode() };
    var body = JSON.parse(resp.getContentText()), txt = '';
    (body.content || []).forEach(function (b) { if (b.type === 'text') txt += b.text; });
    txt = txt.replace(new RegExp('^\\s*```(?:json)?\\s*', 'i'), '').replace(new RegExp('\\s*```\\s*$'), '').trim();
    var out = JSON.parse(txt);
    if (!Array.isArray(out) || out.length !== segs.length) return { ok: false, error: 'The cleanup came back in the wrong shape. Nothing was changed - try again.' };
    out = out.map(function (s, i) { return typeof s === 'string' ? s : segs[i]; });
    return { ok: true, segments: out };
  } catch (e) { return { ok: false, error: 'Cleanup failed: ' + e.message }; }
}

// ── Add a Quote Item from the quote form (v12.51; Levels 1-2) ────────────────
// action: acctAddQuoteItem { actor, name, description, amount }
// Appends an Items All row with Type 1 = "Quote Item" (so it shows in Bulk Data > Items too) and returns the fresh
// Quote Item list plus the new id, so the open quote form can tick it. A Quote Item with the same name is reused.
function handleAcctAddQuoteItem(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var name = String(p.name || '').replace(new RegExp('\\s+', 'g'), ' ').trim();
    if (!name) return { ok: false, error: 'Give the item a name.' };
    if (name.length > 200) return { ok: false, error: 'That name is too long.' };
    var desc = String(p.description || '').trim().slice(0, 5000);
    var amt = (p.amount === undefined || p.amount === null || String(p.amount).trim() === '') ? '' : parseFloat(String(p.amount).replace(/[^0-9.\-]/g, ''));
    if (amt !== '' && isNaN(amt)) amt = '';
    var lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      var sheet = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
      if (!sheet) return { ok: false, error: '"Items All" tab not found.' };
      var headers = sheet.getDataRange().getValues()[0], t1 = _itemsTypeIdx(headers), ni = headers.indexOf('Name'), ii = headers.indexOf('ID');
      if (ni === -1 || t1 === -1) return { ok: false, error: 'Expected Name/Type 1 columns not found in Items All.' };
      var existing = _acctQuoteItems().filter(function (q) { return !q.isProgram && String(q.name).toLowerCase() === name.toLowerCase(); })[0];
      if (existing) return { ok: true, id: existing.id, existing: true, qitems: _acctQuoteItems() };
      var newId = _newItemsAllId(), now = new Date();
      var row = headers.map(function (h, i) {
        if (i === ii || h === 'ID') return newId;
        if (i === ni) return name;
        if (i === t1) return 'Quote Item';
        if (h === 'Amount') return amt;
        if (h === 'Description') return desc;
        if (h === 'Date added or last edited') return now;
        return '';
      });
      sheet.appendRow(row);
      SpreadsheetApp.flush();
    } finally { lock.releaseLock(); }
    logActivity(p.actor || '', 'added quote item', name, 'item', name);
    _itemsChanged();
    return { ok: true, id: newId, qitems: _acctQuoteItems() };
  } catch (e) { return { ok: false, error: e.message }; }
}

function handleAcctQuoteContacts(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), r = _acctFind(Q, qm, 'Quote #', String(p.id || ''));
    if (!r) return { ok: false, error: 'Quote not found.' };
    var o = _acctRowObj(Q, r, qm);
    return { ok: true, contacts: _acctSiteContacts(String(o['Site'] || ''), o['Contact Email'], o['Contact Name']), preselect: String(o['Contact Email'] || '').trim().toLowerCase() };
  } catch (e) { return { ok: false, error: e.message }; }
}
// Creates a Gmail DRAFT (quote PDF attached, summary + cost in the body) addressed to the chosen people and returns
// the link that opens it in Gmail. Nothing is sent until the user presses Send in Gmail.
function handleAcctDraftEmail(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var to = (p.to || []).map(function (x) { return String(x || '').trim(); }).filter(function (x) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x); });
    if (!to.length) return { ok: false, error: 'Choose at least one recipient.' };
    var m = _acctMailParts(String(p.id || ''));
    if (!_realAddrs(to.join(','))) return { ok: false, error: 'Only placeholder emails chosen - add a real email first.' };
    var d = _draftMail(to.join(','), m.subject, m.text, { htmlBody: m.html, attachments: [m.file.getBlob()], name: ACCT_ORG_NAME, replyTo: ACCT_ORG_EMAIL, bcc: ACCT_ORG_EMAIL });
    var quote = _acctMarkSent(m);
    var acct = ''; try { acct = Session.getEffectiveUser().getEmail(); } catch (e) {}
    var url = 'https://mail.google.com/mail/' + (acct ? '?authuser=' + encodeURIComponent(acct) : '') + '#drafts?compose=' + encodeURIComponent(d.getMessageId());
    return { ok: true, quote: quote, url: url };
  } catch (e) { return { ok: false, error: e.message }; }
}


// ── Item-list quotes (v12.11) ────────────────────────────────────────────────
// Quote Items are Items All rows with Type 1 = "Quote Item". The quote is built from the
// Google Doc template "Quote Maker Form 1" (Actual Forms folder): {{tokens}} are replaced and the
// {{ITEMS}} line becomes one block per item (name, description, photo). One bulk total, no line pricing.
// "Our Work" photos printed at the end of every item-list quote (Drive file ids, captions as shown).
const ACCT_OUR_WORK = [
  { id: '1vDvJCNb8FT0KDDtIBrmqrfzNFDJKP58h', cap: 'Insect Tower at Superior Elementary School' },
  { id: '1cNYvCnTil-5ImSiTuKhwzBKM9CJlVDOI', cap: "Coeur d'Alene Avenue Elementary School Garden" },
  { id: '1W6m4MJI4AwpYDpXhXlUgoCjDjZQSc1sa', cap: 'Dixie Canyon Elementary School Garden' },
  { id: '1oGsEXa9OeGs3pUx5zF9qnvOyzGSPbJKX', cap: 'Nora Sterry Elementary School Garden' }
];
const ACCT_FONT_BODY = 'Outfit', ACCT_FONT_HEAD = 'Cormorant Garamond';
const ACCT_QUOTE_TEMPLATE_ID = '1-siKS7iFwpTcKSjyBu41KZHCErXEQQIPmVp2kjRs5JA';
function _acctQuoteItems() {
  var sh = SpreadsheetApp.openById(SITES_ID).getSheetByName('Items All');
  if (!sh) return [];
  var v = sh.getDataRange().getValues(), h = v[0], ii = h.indexOf('ID'), ni = h.indexOf('Name'), t1 = _itemsTypeIdx(h), t2 = h.indexOf('Type 2'), ai = h.indexOf('Amount'), di = h.indexOf('Description'), im = _itemsImgIdxs(h), out = [], adji = h.indexOf('Adjuster'), exi = [1,2,3,4,5,6,7,8].map(function (n) { return h.indexOf(n + ' Unit Expanded Description'); }), sti = _itemsHdrCI(h, 'START'), fni = _itemsHdrCI(h, 'FINISH');
  for (var r = 1; r < v.length; r++) {
    var isProg = t2 > -1 && String(v[r][t2] || '').trim().toLowerCase() === 'program';
    if (String(v[r][t1] || '').trim().toLowerCase() !== 'quote item' && !isProg) continue;
    var id = String(v[r][ii] || '').trim(), name = String(v[r][ni] || '').trim();
    if (!id || !name) continue;
    var imgs = im.map(function (ix) { return ix > -1 ? String(v[r][ix] || '').trim() : ''; }).filter(String).slice(0, 5);
    out.push({ id: id, name: name, isProgram: isProg, amount: ai > -1 ? (Number(String(v[r][ai] || '').replace(/[^0-9.\-]/g, '')) || 0) : 0, desc: String(v[r][di] || '').trim(), img: imgs[0] || '', imgs: imgs, hasImg: imgs.length > 0,
      adjuster: adji > -1 ? (Number(String(v[r][adji] || '').replace(/[^0-9.\-]/g, '')) || 1) : 1,
      exp: exi.map(function (ix) { return ix > -1 ? String(v[r][ix] || '').trim() : ''; }),
      startDate: sti > -1 ? _acctAnyDateIso(v[r][sti]) : '', finishDate: fni > -1 ? _acctAnyDateIso(v[r][fni]) : '' });
  }
  return out;
}
// Returns a downsized JPEG/PNG copy of a Drive image (keeps quote PDFs small). Falls back to null.
var _acctShrinkWhy = '';
function _acctSmallBlob_(fileId, maxW) {
  maxW = maxW || 1000; _acctShrinkWhy = '';
  var tok = ScriptApp.getOAuthToken(), hdr = { Authorization: 'Bearer ' + tok };
  // 1) Drive API thumbnailLink (a resized copy served by Google), asked for at maxW pixels wide
  try {
    var m = UrlFetchApp.fetch('https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(fileId) + '?fields=thumbnailLink&supportsAllDrives=true', { headers: hdr, muteHttpExceptions: true });
    if (m.getResponseCode() === 200) {
      var tl = JSON.parse(m.getContentText()).thumbnailLink;
      if (tl) {
        var u = String(tl).replace(/=s\d+(-c)?$/, '') + '=w' + maxW;
        var r1 = UrlFetchApp.fetch(u, { muteHttpExceptions: true, followRedirects: true });
        var b1 = r1.getResponseCode() === 200 ? r1.getBlob() : null;
        if (b1 && /^image\//.test(String(b1.getContentType() || '')) && b1.getBytes().length > 1000) return b1;
        _acctShrinkWhy = 'thumbnail fetch ' + r1.getResponseCode();
      } else _acctShrinkWhy = 'no thumbnailLink';
    } else _acctShrinkWhy = 'Drive API ' + m.getResponseCode() + ' ' + m.getContentText().slice(0, 120);
  } catch (e) { _acctShrinkWhy = 'thumbnailLink: ' + e.message; }
  // 2) drive.google.com/thumbnail
  try {
    var rsp = UrlFetchApp.fetch('https://drive.google.com/thumbnail?id=' + encodeURIComponent(fileId) + '&sz=w' + maxW, { headers: hdr, muteHttpExceptions: true, followRedirects: true });
    if (rsp.getResponseCode() === 200) {
      var b = rsp.getBlob();
      if (/^image\//.test(String(b.getContentType() || '')) && b.getBytes().length > 1000) return b;
    }
  } catch (e2) {}
  return null;
}
var _acctPhotoStat = { n: 0, bytes: 0, big: 0, full: 0 };
function _acctNotePhoto_(b, full) { try { var n = b.getBytes().length; _acctPhotoStat.n++; _acctPhotoStat.bytes += n; if (n > _acctPhotoStat.big) _acctPhotoStat.big = n; if (full) _acctPhotoStat.full++; } catch (e) {} }
function _acctImageBlob(url, wpx) {
  var id = _driveIdFromUrl(url);
  if (!id) return null;
  var sm = _acctSmallBlob_(id, wpx || 700); if (sm) { _acctNotePhoto_(sm, false); return sm; }
  _acctBuildNote += ' An item photo kept full size (' + _acctShrinkWhy + ').';
  try { var fb = DriveApp.getFileById(id).getBlob(); _acctNotePhoto_(fb, true); return fb; } catch (e) {}
  try { var rsp = UrlFetchApp.fetch('https://lh3.googleusercontent.com/d/' + id + '=w900', { muteHttpExceptions: true }); if (rsp.getResponseCode() === 200) return rsp.getBlob(); } catch (e2) {}
  return null;
}
function _acctSiteInfo(name) {
  try {
    var sh = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites');
    var v = sh.getDataRange().getValues(), h = v[0], ni = h.indexOf('Name'), ai = h.indexOf('Full Address'), ti = h.indexOf('Telephone');
    for (var r = 1; r < v.length; r++) {
      if (String(v[r][ni]).trim().toLowerCase() === String(name).trim().toLowerCase()) {
        return { address: ai > -1 ? String(v[r][ai] || '').trim() : '', phone: ti > -1 ? String(v[r][ti] || '').trim() : '' };
      }
    }
  } catch (e) {}
  return { address: '', phone: '' };
}
function _acctDateText(v) {
  if (v instanceof Date && !isNaN(v.getTime())) return _acctFmtDate(v);
  return String(v || '').trim();
}
function _acctParseDate(s) {
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '').trim());
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0) : '';
}
// v12.128: Maker / Miscellaneous lines. With priceMode "items" each chosen item carries its own price (per quantity) and the quote total is their sum;
// otherwise the lines are unpriced and the single typed total is used.
function _acctMakerLines(p, ids, byId) {
  var items = String(p.priceMode || '') === 'items', ip = (p && p.itemPrice) || {}, bulk = 0;
  var lines = ids.map(function (id) {
    var q = _acctQty(p, id), price = 0;
    if (items) {
      price = Number(ip[id]); if (!isFinite(price) || price < 0 || price > 10000000) price = 0;
      price = Math.round(price * 100) / 100;
      bulk += (q.unit === 'N/A' ? 1 : q.qty) * price;
    }
    return { itemId: id, desc: byId[id].name, qty: q.qty, unit: q.unit, price: price, custom: _acctCustomOf(p, id) };
  });
  return { lines: lines, items: items, bulk: Math.round(bulk * 100) / 100 };
}
function _acctQty(p, id) {
  var raw = p && p.itemQty ? p.itemQty[id] : '';
  if (/^n\/?a$/i.test(String(raw || '').trim())) return { qty: 0, unit: 'N/A' };
  var n = Math.round(Number(raw));
  return { qty: n >= 1 && n <= 100000 ? n : 1, unit: '' };
}
// Program quotes: exactly one Type 2 = Program item and a number of units. The line is named e.g.
// "Garden Ranger Program 2026/2027 3 units" (unit 'Program' marks it so the name is not suffixed again).
// Program pricing from Items All: Derived Amount = units x Adjuster x Amount; the description is the item Description followed
// by that unit count's "N Unit Expanded Description" (the same two formulas as the Items card).
function _itemsHdrCI(h, name) { for (var i = 0; i < h.length; i++) { if (String(h[i]).trim().toUpperCase() === name) return i; } return -1; }
// A START / FINISH cell as yyyy-mm-dd: a real date, or text such as 11/5/2026 or "Nov 5, 2026"; '' when it is not a date.
function _acctAnyDateIso(v) {
  if (v instanceof Date && !isNaN(v.getTime())) return _acctIso(v);
  var t = String(v || '').trim();
  if (!t) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(t)) return t;
  var d = new Date(t);
  return isNaN(d.getTime()) ? '' : _acctIso(d);
}
function _acctDerivedAmount(it, u) { return Math.round(u * (Number(it.adjuster) || 1) * (Number(it.amount) || 0) * 100) / 100; }
function _acctDerivedDesc(it, u) {
  var ex = (u >= 1 && u <= 8) ? String((it.exp || [])[u - 1] || '').trim() : '';
  return (String(it.desc || '').trim() + (ex ? ' ' + ex : '')).trim();
}
function _acctProgramLines(p, ids, byId) {
  // v12.131: exactly one Program item, plus optional extra Quote Items (unpriced, shown with a quantity). The Program line is always first.
  var progIds = ids.filter(function (id) { return byId[id] && byId[id].isProgram; });
  var extraIds = ids.filter(function (id) { return byId[id] && !byId[id].isProgram; });
  if (progIds.length !== 1) return { error: 'A Program quote takes exactly one Program item (Type 2 = Program).' };
  if (extraIds.length > 20) return { error: 'Too many extra items (20 max).' };
  var pid = progIds[0], it = byId[pid];
  var u = Math.round(Number(p.programUnits !== undefined && p.programUnits !== '' ? p.programUnits : (p.itemQty ? p.itemQty[pid] : 1)));
  if (!(u >= 1 && u <= 100000)) return { error: 'Enter the number of units (1 or more).' };
  var lines = [{ itemId: it.id, desc: it.name + ' ' + u + ' unit' + (u === 1 ? '' : 's'), qty: u, unit: 'Program', price: 0 }];
  extraIds.forEach(function (id) {
    var x = byId[id], q = _acctQty(p, id);
    var pr = Number(p.itemPrice && p.itemPrice[id]); if (!isFinite(pr) || pr < 0 || pr > 10000000) pr = 0;
    lines.push({ itemId: x.id, desc: x.name, qty: q.qty, unit: q.unit, price: Math.round(pr * 100) / 100, custom: _acctCustomOf(p, id) });
  });
  return { lines: lines, units: u, item: it, derived: _acctDerivedAmount(it, u) };
}
function _acctQtyText(l) { return String(l.unit) === 'N/A' ? 'N/A' : String(l.qty || 1); }
function _acctLineName(l) { return String(l.unit) === 'Program' ? l.desc : String(l.unit) !== 'N/A' && Number(l.qty) > 1 ? l.desc + ' (x' + l.qty + ')' : l.desc; }
function _acctItemsText(lines) { return lines.map(_acctLineName).join('; '); }
function _acctFillCell(cell, rows, align) {
  cell.clear();
  var first = cell.getChild(0).asParagraph();
  rows.forEach(function (row, i) {
    var p = i === 0 ? first : cell.appendParagraph('');
    p.setText(row.t);
    p.setAlignment(align || DocumentApp.HorizontalAlignment.LEFT);
    p.setSpacingBefore(0).setSpacingAfter(2);
    try { var tx = p.editAsText(); tx.setBold(!!row.b); tx.setFontSize(row.s || 10); tx.setForegroundColor(row.c || '#222222'); } catch (e) {}
  });
}
// Builds the quote Google Doc from the template ("Quote Maker Form 1"): header block, one-line item list with the
// single total, and detail pages (name, photo, description per item). Returns { docFile, pdf }.
var _acctStage = '', _acctCopyId = '', _acctT0 = 0;
function _acctBuildItemsDoc(q, o, lines, total, valid, folderId) {
  _acctStage = 'start'; Logger.log('[quote build] ' + _acctStage + ' +' + (Date.now() - (_acctT0 || Date.now())) + 'ms'); _acctCopyId = '';
  try { return _acctBuildItemsDoc_(q, o, lines, total, valid, folderId); }
  catch (e) {
    if (_acctCopyId) { try { DriveApp.getFileById(_acctCopyId).setTrashed(true); } catch (e2) {} }
    throw new Error('Quote document step "' + _acctStage + '" failed: ' + e.message);
  }
}
function _acctBuildItemsDoc_(q, o, lines, total, valid, folderId) {
  // The template Google Doc ("Quote Maker Form 1") holds ALL the layout, tables and formatting. This function only
  // substitutes {{tokens}}, repeats the {{ITEM LINE}} table row and the {{ITEM NAME}}/{{ITEM IMAGE}}/{{ITEM DESCRIPTION}} block.
  var site = String(o['Site'] || ''), folder = DriveApp.getFolderById(folderId);
  _acctStage = 'copy template'; Logger.log('[quote build] ' + _acctStage + ' +' + (Date.now() - (_acctT0 || Date.now())) + 'ms');
  var items = {}; _acctQuoteItems().forEach(function (it) { items[it.id] = it; });
  var info = _acctSiteInfo(site);
  var form = _acctForm(o['Category'], o['Form']), tplId = form.id;
  _acctBuildNote = ''; _acctPhotoStat = { n: 0, bytes: 0, big: 0, full: 0 };
  try { if (DocumentApp.openById(tplId).getBody().getText().indexOf('{{ITEM LINE}}') < 0) { tplId = ACCT_QUOTE_TEMPLATE_ID; _acctBuildNote = form.name + ' is not designed yet, so Quote Maker Form 1 was used.'; } }
  catch (eTpl) { tplId = ACCT_QUOTE_TEMPLATE_ID; _acctBuildNote = 'Could not open ' + form.name + ', so Quote Maker Form 1 was used.'; }
  var copy = DriveApp.getFileById(tplId).makeCopy(q + ' - ' + site + ' (quote doc)', folder);
  _acctCopyId = copy.getId();
  _acctStage = 'open template'; Logger.log('[quote build] ' + _acctStage + ' +' + (Date.now() - (_acctT0 || Date.now())) + 'ms');
  var doc = DocumentApp.openById(copy.getId()), body = doc.getBody();
  var isProgramQ = String(o['Category'] || '') === 'Program';
  var xCount = isProgramQ ? Math.max(0, lines.length - 1) : 0;  // v12.133: extra Quote Items on a Program quote -> squeeze page 1 harder so totals and terms still fit
  var sqF = xCount > 0 ? Math.max(0.7, 0.9 - 0.04 * (xCount - 1)) : 1;
  // Program forms get the same Enrich LA masthead (logo / tagline / non-profit line) as the Maker proposal, copied from Quote Maker Form 1
  if (isProgramQ && tplId !== ACCT_QUOTE_TEMPLATE_ID) {
    _acctStage = 'enrich la masthead'; Logger.log('[quote build] ' + _acctStage + ' +' + (Date.now() - (_acctT0 || Date.now())) + 'ms');
    try {
      var srcDoc = DocumentApp.openById(ACCT_QUOTE_TEMPLATE_ID), srcBody = srcDoc.getBody(), at0 = 0;
      for (var k0 = 0; k0 < srcBody.getNumChildren(); k0++) {
        var ch0 = srcBody.getChild(k0);
        if (ch0.getType() !== DocumentApp.ElementType.PARAGRAPH) break;
        if (/^\s*PROPOSAL/i.test(ch0.asParagraph().getText())) break;
        body.insertParagraph(at0++, ch0.asParagraph().copy());
      }
      // Compact the masthead so the whole Program quote (through the terms) fits on the first page
      for (var mi = 0; mi < at0; mi++) {
        try {
          var mp = body.getChild(mi).asParagraph(); mp.setSpacingBefore(0); mp.setSpacingAfter(Math.min(4, mp.getSpacingAfter() || 0));
          for (var ci = 0; ci < mp.getNumChildren(); ci++) {
            var ce = mp.getChild(ci);
            if (ce.getType() === DocumentApp.ElementType.INLINE_IMAGE) { var im = ce.asInlineImage(), iw = im.getWidth(), ih = im.getHeight(); var lf0 = xCount > 0 ? 0.32 : 0.45; im.setWidth(Math.round(iw * lf0)); im.setHeight(Math.round(ih * lf0)); }
          }
          if (!mp.getNumChildren() || mp.getText().trim()) { try { mp.editAsText().setFontSize(xCount > 0 ? 8 : 9); } catch (eFs) {} }
        } catch (eMp) {}
      }
      var srcHead = srcDoc.getHeader();
      if (srcHead && (srcHead.getText().trim() || (srcHead.getNumChildren() > 0 && srcHead.getChild(0).getType() === DocumentApp.ElementType.PARAGRAPH && srcHead.getChild(0).asParagraph().getNumChildren() > 0)) && !doc.getHeader()) {
        var nh = doc.addHeader(); nh.clear();
        for (var k1 = 0; k1 < srcHead.getNumChildren(); k1++) { var hc = srcHead.getChild(k1); if (hc.getType() === DocumentApp.ElementType.PARAGRAPH) nh.appendParagraph(hc.asParagraph().copy()); }
      }
    } catch (eTop) { _acctBuildNote += ' Enrich LA masthead not added: ' + eTop.message + '.'; }
  }
  if (isProgramQ) { try { body.setMarginTop(xCount > 0 ? 22 : 36); body.setMarginBottom(xCount > 0 ? 22 : 36); } catch (eMg) {} }
  // Inserts the value as plain text right after the token, then deletes the token (no replacement-string rules, so "$" and "\\" stay literal and the token's styling is kept).
  function fillTok(el, tok, val) {
    val = String(val == null ? '' : val);
    var guard = 0, f;
    while ((f = el.findText(pat(tok))) && guard++ < 200) {
      var t = f.getElement().asText(), st = f.getStartOffset(), en = f.getEndOffsetInclusive();
      if (val) t.insertText(en + 1, val);
      t.deleteText(st, en);
    }
  }
  function fillRaw(el, re, val) {
    var guard = 0, f;
    while ((f = el.findText(re)) && guard++ < 50) {
      var t = f.getElement().asText(), st = f.getStartOffset(), en = f.getEndOffsetInclusive();
      if (val) t.insertText(en + 1, val);
      t.deleteText(st, en);
    }
  }
  function fillRow(row, tok, val) { for (var ci = 0; ci < row.getNumCells(); ci++) fillTok(row.getCell(ci), tok, val); }
  function pat(tok) { return '\\{\\{' + tok.replace(/[#]/g, '\\#') + '\\}\\}'; }
  function paraOf(tok) { var f = body.findText(pat(tok)); return f ? f.getElement().getParent() : null; }
  var addrP0 = null, scopeP0 = null;
  try { addrP0 = paraOf('Address'); scopeP0 = paraOf('Scope'); } catch (eP0) {}
  var list = lines.map(function (ln) {
    var base = items[ln.itemId] || { name: ln.desc, desc: '', img: '', imgs: [] };
    if (String(ln.unit) === 'Program') { var cp = {}; for (var kk in base) cp[kk] = base[kk]; cp.name = ln.desc; cp.desc = _acctDerivedDesc(base, Math.round(Number(ln.qty)) || 1); return cp; }
    return base;
  });

  // 1) Detail block: repeat name / image / description once per item
  _acctStage = 'detail pages'; Logger.log('[quote build] ' + _acctStage + ' +' + (Date.now() - (_acctT0 || Date.now())) + 'ms');
  var nameP = paraOf('ITEM NAME'), imgP = paraOf('ITEM IMAGE'), descP = paraOf('ITEM DESCRIPTION');
  var hasDetail = !!(nameP && imgP && descP), nameParas = [], descParas = [], capParas = [], n0 = hasDetail ? body.getChildIndex(nameP) : 0;
  for (var k = hasDetail ? list.length - 1 : 0; k >= 1; k--) {
    var at = n0 + 3;
    var c1 = body.insertParagraph(at, nameP.copy()), c2 = body.insertParagraph(at + 1, imgP.copy()), c3 = body.insertParagraph(at + 2, descP.copy());
    try { c1.setSpacingBefore(22); } catch (e) {}
  }
  for (var k2 = hasDetail ? list.length - 1 : -1; k2 >= 0; k2--) {  // last block first so extra description paragraphs never shift earlier blocks
    var it = list[k2], base = n0 + 3 * k2;
    var pn = body.getChild(base).asParagraph(), pi = body.getChild(base + 1).asParagraph(), pd = body.getChild(base + 2).asParagraph();
    fillTok(pn, 'ITEM NAME', it.name); nameParas.push(pn);
    try { pn.setKeepWithNext(true); } catch (e) {}
    fillTok(pi, 'ITEM IMAGE', '');
    var usableW = 468;
    try { usableW = Math.floor(body.getPageWidth() - body.getMarginLeft() - body.getMarginRight()); } catch (eUW) {}
    var nImg = Math.min(3, Math.max(1, (it.imgs || []).length));  // v12.141: up to 5 photos, shown 3 per row
    var wantPx = Math.max(300, Math.round((nImg === 1 ? Math.min(360, usableW) : Math.floor((usableW - 7 * (nImg - 1)) / nImg)) * 2.2));
    var blobs = (it.imgs || []).map(function (u) { return _acctImageBlob(u, wantPx); }).filter(function (b) { return b; });
    if (blobs.length) {
      var perRow = Math.min(3, blobs.length), maxW = perRow === 1 ? Math.min(360, usableW) : Math.floor((usableW - 7 * (perRow - 1)) / perRow);
      blobs.forEach(function (blob, bi) {
        try {
          var im = pi.appendInlineImage(blob), w = im.getWidth(), h = im.getHeight();
          if (w !== maxW) { im.setWidth(maxW); im.setHeight(Math.round(h * maxW / w)); }
          if (bi < blobs.length - 1) pi.appendText(' ');
        } catch (e) {}
      });
      try { pi.setSpacingAfter(6); pi.setKeepWithNext(true); } catch (e2) {}
    }
    var parts = String(it.desc || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(String);
    fillTok(pd, 'ITEM DESCRIPTION', parts.length ? parts[0] : ''); descParas.push(pd);
    for (var pj = parts.length - 1; pj >= 1; pj--) {
      var extra = body.insertParagraph(base + 3, parts[pj]);
      descParas.push(extra);
      try { extra.setHeading(DocumentApp.ParagraphHeading.NORMAL); extra.setFontSize(10.5); extra.setBold(false); extra.setSpacingBefore(0); extra.setSpacingAfter(6); } catch (e) {}
    }
  }

  // 1b) Garden location map at the end ({{LOCATION}} paragraph); removed when no map was chosen
  var locP = paraOf('LOCATION');
  if (locP) {
    _acctStage = 'location map'; Logger.log('[quote build] ' + _acctStage + ' +' + (Date.now() - (_acctT0 || Date.now())) + 'ms');
    var locBlob = null, locId = _driveIdFromUrl(String(o['Location'] || ''));
    if (String(o['Location'] || '').trim() && !locId) _acctBuildNote += ' Location link could not be read.';
    if (locId) {
      try {
        var lb = _acctSmallBlob_(locId, 1000); if (lb) _acctNotePhoto_(lb, false); if (!lb) { _acctBuildNote += ' Map kept full size (' + _acctShrinkWhy + ').'; lb = DriveApp.getFileById(locId).getBlob(); } var by = lb.getBytes();
        var isPng = by.length > 4 && by[0] === -119 && by[1] === 80;
        locBlob = Utilities.newBlob(by, isPng ? 'image/png' : 'image/jpeg', 'location.' + (isPng ? 'png' : 'jpg'));
      } catch (eL) { _acctBuildNote += ' Location picture could not be read: ' + eL.message + '.'; }
    }
    try { fillTok(locP, 'LOCATION', ''); } catch (eT) { _acctBuildNote += ' (location token: ' + eT.message + ')'; }
    if (locBlob) {
      var hd = null;
      try {
        hd = body.insertParagraph(body.getChildIndex(locP), 'Garden location');
        try { hd.setHeading(DocumentApp.ParagraphHeading.NORMAL); } catch (e1) {}
        try { hd.setAlignment(DocumentApp.HorizontalAlignment.LEFT); } catch (e2) {}
        try { hd.setSpacingBefore(24); hd.setSpacingAfter(6); } catch (e3) {}
        try { hd.setKeepWithNext(true); } catch (e4) {}
        try { hd.editAsText().setBold(true); hd.editAsText().setFontSize(15); hd.editAsText().setForegroundColor('#000000'); } catch (e5) {}
      } catch (eH) { _acctBuildNote += ' Location heading failed: ' + eH.message + '.'; }
      try {
        var li = locP.appendInlineImage(locBlob), lw = li.getWidth(), lh = li.getHeight(), lmax = 468;
        try { lmax = Math.floor(body.getPageWidth() - body.getMarginLeft() - body.getMarginRight()); } catch (eW) {}
        if (lw !== lmax) { li.setWidth(lmax); li.setHeight(Math.round(lh * lmax / lw)); }
        try { locP.setAlignment(DocumentApp.HorizontalAlignment.LEFT); } catch (e6) {}
      } catch (eImg) {
        _acctBuildNote += ' Location map could not be placed: ' + eImg.message + '.';
        if (hd) { try { hd.removeFromParent(); } catch (e7) {} }
      }
    }
  }

  // 2) Item list table: clone the {{ITEM LINE}} row once per item
  _acctStage = 'item list'; Logger.log('[quote build] ' + _acctStage + ' +' + (Date.now() - (_acctT0 || Date.now())) + 'ms');
  var lf = body.findText(pat('ITEM LINE'));
  if (!lf) throw new Error('template is missing {{ITEM LINE}}');
  var row = lf.getElement().getParent().getParent().getParent().asTableRow(), tbl = row.getParent().asTable(), ri = tbl.getChildIndex(row);
  for (var m = list.length - 1; m >= 1; m--) { tbl.insertTableRow(ri + 1, row.copy()); }
  // v12.128: with item pricing (any line has a price) each row shows its own amount and the header stays AMOUNT; otherwise rows show quantity as before
  var priced = lines.some(function (l) { return Number(l.price) > 0; });
  var lineAmt = function (l) { return Math.round((String(l.unit) === 'N/A' ? 1 : (Number(l.qty) || 1)) * (Number(l.price) || 0) * 100) / 100; };
  for (var m2 = 0; m2 < list.length; m2++) {
    var rw = tbl.getRow(ri + m2);
    var custTxt = String(lines[m2].custom || '').trim(), custPara = null;
    // v12.140: under each item show its original (first) description line AND the optional custom line
    var origTxt = String(lines[m2].unit) === 'Program' ? '' : String((list[m2] && list[m2].desc) || '').split(new RegExp('\\r?\\n'))[0].trim();
    if (origTxt.length > 180) origTxt = origTxt.substring(0, 177) + '...';
    var subLines = []; if (origTxt) subLines.push(origTxt); if (custTxt) subLines.push(custTxt);
    if (subLines.length) { try { for (var cc = 0; cc < rw.getNumCells() && !custPara; cc++) { var cf = rw.getCell(cc).findText(pat('ITEM LINE')); if (cf) custPara = cf.getElement().getParent().asParagraph(); } } catch (eCf) {} }
    fillRow(rw, 'ITEM LINE', list[m2].name + ((String(lines[m2].unit) !== 'N/A' && String(lines[m2].unit) !== 'Program' && Number(lines[m2].qty) >= 1) ? ' (' + lines[m2].qty + ')' : ''));
    fillRow(rw, 'ITEM DESCRIPTION', String(list[m2].desc || '').trim());
    if (custPara) {
      try {
        var cCell = custPara.getParent().asTableCell(), cAt = cCell.getChildIndex(custPara) + 1;
        subLines.forEach(function (st, si) {
          var cNp = cCell.insertParagraph(cAt + si, st);
          try { cNp.setAttributes(custPara.getAttributes()); } catch (eAt) {}
          cNp.setSpacingBefore(0).setSpacingAfter(2);
          var cTx = cNp.editAsText(); cTx.setBold(false); cTx.setItalic(true); cTx.setFontSize(9); cTx.setForegroundColor(si === 0 && origTxt ? '#555555' : '#333333');
        });
      } catch (eCust) { _acctBuildNote += ' Item lines: ' + eCust.message + '.'; }
    }
    fillRow(rw, 'ITEM QTY', _acctQtyText(lines[m2]));
    var xSum = 0; if (isProgramQ) { for (var xi = 1; xi < lines.length; xi++) xSum += lineAmt(lines[xi]); }
    var amtTxt = (list.length === 1 || (isProgramQ && m2 === 0)) ? _acctMoney(Math.round((Number(total) - (Number(o['Adjustment']) || 0) - xSum) * 100) / 100) : (isProgramQ ? (Number(lines[m2].price) > 0 ? _acctMoney(lineAmt(lines[m2])) : (String(lines[m2].unit) === 'N/A' ? 'Included' : 'Qty ' + (lines[m2].qty || 1))) : 'Included');
    fillRow(rw, 'ITEM AMOUNT', amtTxt);
    try { if (rw.getNumCells() > 1) fillRaw(rw.getCell(1), 'Included', priced ? _acctMoney(lineAmt(lines[m2])) : _acctQtyText(lines[m2])); } catch (eQ) { _acctBuildNote += ' Quantity cell: ' + eQ.message + '.'; }
  }
  try { if (!priced && ri > 0 && tbl.getRow(ri - 1).getNumCells() > 1) fillRaw(tbl.getRow(ri - 1).getCell(1), 'AMOUNT', 'QUANTITY'); } catch (eH2) {}
  // Any other {{ITEM LINE}} (e.g. the Memorandum of Understanding heading on Program forms) shows the item name(s) instead of the raw token
  try {
    var allNames = (isProgramQ ? [list[0]] : list).map(function (x) { return x.name; }).join('; ');
    fillTok(body, 'ITEM LINE', allNames);
    fillTok(body, 'ITEM DESCRIPTION', String(list[0].desc || '').trim());
    fillTok(body, 'ITEM AMOUNT', (list.length === 1 || isProgramQ) ? _acctMoney(total) : 'Included');
    fillTok(body, 'ITEM QTY', _acctQtyText(lines[0]));
  } catch (eLeft) { _acctBuildNote += ' Leftover item tokens: ' + eLeft.message + '.'; }

  // Remove the old terms sentence, and remember the headline paragraphs (for fonts) before their tokens are filled
  try {
    var tf = body.findText('This quote is an offer only');
    if (tf) { var tp = tf.getElement().getParent(); try { tp.removeFromParent(); } catch (eT) { try { tp.asParagraph().clear(); } catch (eT2) {} } }
  } catch (eTerms) {}
  try {  // no "Valid Until" / "valid through" anywhere on the quote
    var vg = 0, vf;
    while ((vf = body.findText('(?i)valid (until|through)')) && vg++ < 20) {
      var vp = vf.getElement().getParent();
      try { vp.removeFromParent(); } catch (eV) { try { vp.asParagraph().clear(); } catch (eV2) { break; } }
    }
  } catch (eValid) {}
  // Page layout: Program form - page break after the terms (before the Memorandum of Understanding).
  // Maker / Misc form - page break after the school address, then Description first, a page break, then the items.
  _acctStage = 'page breaks'; Logger.log('[quote build] ' + _acctStage + ' +' + (Date.now() - (_acctT0 || Date.now())) + 'ms');
  function hasPB(el) {
    try { if (el.getType() !== DocumentApp.ElementType.PARAGRAPH) return false; var pp = el.asParagraph(); for (var pi = 0; pi < pp.getNumChildren(); pi++) { if (pp.getChild(pi).getType() === DocumentApp.ElementType.PAGE_BREAK) return true; } } catch (e) {}
    return false;
  }
  function topIndex(el) {
    var c = el, g = 0;
    while (c && c.getParent() && c.getParent().getType() !== DocumentApp.ElementType.BODY_SECTION && g++ < 14) c = c.getParent();
    return (c && c.getParent()) ? body.getChildIndex(c) : -1;
  }
  function pbAfter(idx) {
    if (idx < 0) return;
    for (var d = 1; d <= 2; d++) { if (idx + d < body.getNumChildren() && hasPB(body.getChild(idx + d))) return; }
    body.insertPageBreak(idx + 1);
  }
  try {
    if (isProgramQ) {
      var jf = body.findText('johannarecalde@enrichla\\.org');
      // Squeeze page 1 (everything up to the terms) so the whole quote, totals and terms fit on one page
      try {
        var endIdx = jf ? topIndex(jf.getElement()) : -1;
        if (endIdx > 0) {
          var TT = DocumentApp.ElementType;
          // a) blank rows of the items table: collapse to a sliver (kept, so the layout and shading stay)
          for (var ri = 0; ri <= endIdx && ri < body.getNumChildren(); ri++) {
            var tb = body.getChild(ri);
            if (tb.getType() !== TT.TABLE) continue;
            var tt = tb.asTable();
            for (var rr2 = 0; rr2 < tt.getNumRows(); rr2++) {
              var trw = tt.getRow(rr2);
              if (trw.getText().trim()) continue;
              try { trw.setMinimumHeight(2); } catch (eMh) {}
              for (var cc = 0; cc < trw.getNumCells(); cc++) {
                var tc = trw.getCell(cc);
                try { tc.setPaddingTop(0); tc.setPaddingBottom(0); } catch (eP) {}
                for (var pc = 0; pc < tc.getNumChildren(); pc++) {
                  if (tc.getChild(pc).getType() !== TT.PARAGRAPH) continue;
                  var cp = tc.getChild(pc).asParagraph();
                  try { cp.setSpacingBefore(0); cp.setSpacingAfter(0); cp.setLineSpacing(1); cp.editAsText().setFontSize(2); } catch (eCp) {}
                }
              }
            }
          }
          // b) tighter spacing on the other paragraphs before the end of page 1
          for (var qi = 0; qi <= endIdx && qi < body.getNumChildren(); qi++) {
            var qe = body.getChild(qi);
            var paras = [];
            if (qe.getType() === TT.PARAGRAPH) paras.push(qe.asParagraph());
            else if (qe.getType() === TT.TABLE) {
              var qt = qe.asTable();
              for (var a1 = 0; a1 < qt.getNumRows(); a1++) for (var a2 = 0; a2 < qt.getRow(a1).getNumCells(); a2++) {
                var qc = qt.getRow(a1).getCell(a2);
                for (var a3 = 0; a3 < qc.getNumChildren(); a3++) if (qc.getChild(a3).getType() === TT.PARAGRAPH) paras.push(qc.getChild(a3).asParagraph());
              }
            }
            paras.forEach(function (pp) {
              if (!pp.getText().trim()) return;
              try { pp.setSpacingBefore(Math.min(pp.getSpacingBefore() || 0, 2)); pp.setSpacingAfter(Math.min(pp.getSpacingAfter() || 0, 2)); } catch (eSp) {}
            });
          }
          // b2) with extra items: scale the text on page 1 down a little (the whole page keeps its look, just smaller)
          if (sqF < 1) {
            var scaleTxt = function (pp) {
              try {
                var tx = pp.editAsText(), len = tx.getText().length; if (!len) return;
                var ix = tx.getTextAttributeIndices();
                for (var k = 0; k < ix.length; k++) {
                  var st = ix[k], en = (k + 1 < ix.length) ? ix[k + 1] - 1 : len - 1;
                  var fs = tx.getFontSize(st) || 10.5;
                  if (fs <= 3) continue;  // the collapsed blank rows
                  tx.setFontSize(st, en, Math.max(6, Math.round(fs * sqF * 2) / 2));
                }
                try { pp.setLineSpacing(Math.min(pp.getLineSpacing() || 1, 1.05)); } catch (eLs) {}
              } catch (eSc) {}
            };
            for (var si = 0; si <= endIdx && si < body.getNumChildren(); si++) {
              var se = body.getChild(si);
              if (se.getType() === TT.PARAGRAPH) scaleTxt(se.asParagraph());
              else if (se.getType() === TT.TABLE) {
                var st2 = se.asTable();
                for (var b1 = 0; b1 < st2.getNumRows(); b1++) for (var b2 = 0; b2 < st2.getRow(b1).getNumCells(); b2++) {
                  var sc = st2.getRow(b1).getCell(b2);
                  for (var b3 = 0; b3 < sc.getNumChildren(); b3++) if (sc.getChild(b3).getType() === TT.PARAGRAPH) scaleTxt(sc.getChild(b3).asParagraph());
                }
              }
            }
          }
          // c) remove empty paragraphs between blocks (never the last paragraph, and never one separating two tables)
          for (var ei = endIdx - 1; ei >= 1; ei--) {
            var pe = body.getChild(ei);
            if (pe.getType() !== TT.PARAGRAPH) continue;
            var pp2 = pe.asParagraph(), onlyText = true;
            for (var ci2 = 0; ci2 < pp2.getNumChildren(); ci2++) { if (pp2.getChild(ci2).getType() !== TT.TEXT) onlyText = false; }
            if (!onlyText || pp2.getText().trim()) continue;
            var pv = body.getChild(ei - 1), nx = body.getChild(ei + 1);
            if (pv.getType() === TT.TABLE && nx.getType() === TT.TABLE) continue;
            try { pp2.removeFromParent(); } catch (eRm) {}
          }
        }
      } catch (eSq) { _acctBuildNote += ' Page 1 not fully compacted: ' + eSq.message + '.'; }
      jf = body.findText('johannarecalde@enrichla\\.org');
      if (jf) pbAfter(topIndex(jf.getElement()));
      // Paragraph about the scope of work: first thing on page 2 (the Program template has no {{Scope}} spot of its own)
      try {
        var scopeTxt = String(o['Scope'] || '').trim();
        if (scopeTxt && !body.findText(pat('Scope'))) {
          jf = body.findText('johannarecalde@enrichla\\.org');
          var jIdx = jf ? topIndex(jf.getElement()) : -1, pbIdx = -1;
          for (var dd = 1; dd <= 2 && jIdx > -1; dd++) { if (jIdx + dd < body.getNumChildren() && hasPB(body.getChild(jIdx + dd))) { pbIdx = jIdx + dd; break; } }
          if (pbIdx > -1) {
            var sp2 = body.insertParagraph(pbIdx + 1, scopeTxt);
            try { sp2.setHeading(DocumentApp.ParagraphHeading.NORMAL); sp2.setAlignment(DocumentApp.HorizontalAlignment.CENTER); sp2.setSpacingBefore(12); sp2.setSpacingAfter(22); sp2.setLineSpacing(1.3); } catch (eSs) {}
            try { sp2.editAsText().setBold(true).setItalic(false).setFontSize(16).setForegroundColor('#2f4a2f'); } catch (eSt) {}
          } else { _acctBuildNote += ' Scope paragraph not placed (no page break found).'; }
        }
      } catch (eScope) { _acctBuildNote += ' Scope paragraph failed: ' + eScope.message + '.'; }
    } else {
      if (addrP0) pbAfter(topIndex(addrP0));
      var ti = tbl ? topIndex(tbl) : -1, si = scopeP0 ? topIndex(scopeP0) : -1;
      if (ti > -1 && si > ti) {
        var hi = -1;
        for (var kk = si - 1; kk > ti && kk >= si - 4; kk--) {
          var ce = body.getChild(kk);
          if (ce.getType() === DocumentApp.ElementType.PARAGRAPH && /^\s*description\s*$/i.test(ce.asParagraph().getText())) { hi = kk; break; }
        }
        if (hi > -1) {
          var hp = body.getChild(hi).asParagraph().copy(), sp = body.getChild(si).asParagraph().copy();
          body.insertParagraph(ti, hp); body.insertParagraph(ti + 1, sp);
          body.getChild(si + 2).removeFromParent(); body.getChild(hi + 2).removeFromParent();
          // Description sits right above the items table on the same page (no page break between them)
        }
      }
    }
  } catch (ePB) { _acctBuildNote += ' Page breaks not fully applied: ' + ePB.message + '.'; }
  var sumP = null, schP = null;
  try { sumP = paraOf('Summary'); schP = paraOf('School'); } catch (eSP) {}

  // 3) Plain tokens (lines whose value is empty are removed)
  _acctStage = 'header block'; Logger.log('[quote build] ' + _acctStage + ' +' + (Date.now() - (_acctT0 || Date.now())) + 'ms');
  function setTok(tok, val, dropIfEmpty) {
    val = String(val == null ? '' : val).trim();
    var f = body.findText(pat(tok));
    if (!f) return;
    if (!val && dropIfEmpty) {
      var guard = 0;
      while (f && guard++ < 10) { try { f.getElement().getParent().removeFromParent(); } catch (e) { break; } f = body.findText(pat(tok)); }
      if (!f) return;
    }
    fillTok(body, tok, val);
  }
  var startV = _acctDateText(o['Date Start'] !== undefined ? o['Date Start'] : o['Build Date']), finV = _acctDateText(o['Date Finish']);
  var adjV = Number(o['Adjustment']) || 0, subV = Math.round(((Number(total) || 0) - adjV) * 100) / 100;
  var dWord = isProgramQ ? 'Program' : 'Build';
  _acctStage = 'dates'; Logger.log('[quote build] ' + _acctStage + ' +' + (Date.now() - (_acctT0 || Date.now())) + 'ms');
  try {
    if (body.findText(pat('Build Date'))) {
      // Maker / Misc layout: "Build Date: {{Build Date}}" becomes "Build Start: ..." and "Build Finish: ..." (Program: "Program Start / Program Finish")
      body.replaceText('Build Date:', (startV || !finV) ? dWord + ' Start:' : dWord + ' Finish:');
      var bdVal = startV ? startV + (finV ? '\n' + dWord + ' Finish: ' + finV : '') : finV;
      setTok('Build Date', bdVal, true);
    } else if (isProgramQ && (startV || finV)) {
      // Program Form 1 has no date line: add Program Start / Program Finish after the Date of issue
      var fd = body.findText(pat('Date'));
      if (fd) {
        var td = fd.getElement().asText();
        var pdLab = (startV && finV) ? 'PROGRAM DATES' : (startV ? 'PROGRAM START' : 'PROGRAM FINISH');
        td.insertText(fd.getEndOffsetInclusive() + 1, '\n' + pdLab + '\n' + ((startV && finV) ? startV + ' - ' + finV : (startV || finV)));
        [pdLab].forEach(function (lbl) { var lf2 = body.findText(lbl); if (lf2) { try { lf2.getElement().asText().setBold(lf2.getStartOffset(), lf2.getEndOffsetInclusive(), true); } catch (eB) {} } });
      }
    }
  } catch (eDates) { _acctBuildNote += ' Dates not fully placed: ' + eDates.message + '.'; }
  // The MOU page of the templates has a fixed sentence "Classes will begin <date> and end <date>." - make it use the same Program Start / Finish as page 1
  try {
    var clsRe = 'Classes will begin[^.]{1,60}? and end[^.]{1,60}\\.';
    if (body.findText(clsRe)) {
      var clsTxt = (startV && finV) ? 'Classes will begin ' + startV + ' and end ' + finV + '.' : startV ? 'Classes will begin ' + startV + '.' : finV ? 'Classes will end ' + finV + '.' : '';
      body.replaceText(clsRe, clsTxt);
    }
  } catch (eCls) { _acctBuildNote += ' Class dates not placed: ' + eCls.message + '.'; }
  // Adjustment: the SUBTOTAL cell shows the price before it, with the adjustment under it; otherwise a note follows the total
  if (adjV) {
    try {
      var tf0 = body.findText(pat('Total'));
      if (tf0) {
        var tel = tf0.getElement().asText(), adjTxt = (adjV > 0 ? '+' : '-') + _acctMoney(Math.abs(adjV)), isSub = false;
        try { isSub = /SUBTOTAL/i.test(tel.getParent().getParent().getParent().asTableRow().getText()); } catch (eS) {}
        if (isSub) { tel.insertText(tf0.getEndOffsetInclusive() + 1, _acctMoney(subV) + '\nAdjustment: ' + adjTxt); tel.deleteText(tf0.getStartOffset(), tf0.getEndOffsetInclusive()); }
        else tel.insertText(tf0.getEndOffsetInclusive() + 1, '\n(includes an adjustment of ' + adjTxt + ')');
      }
    } catch (eAdj) { _acctBuildNote += ' Adjustment not placed: ' + eAdj.message + '.'; }
  }
  setTok('Summary', o['Summary'], true);
  setTok('School', site);
  setTok('Contact Name', o['Contact Name'], true);
  setTok('Address', info.address, true);
  setTok('Phone', info.phone, true);
  setTok('Contact Email', o['Contact Email'], true);
  setTok('Quote #', q);
  setTok('Date', _acctDateText(o['Date']));
  setTok('Valid Until', _acctFmtDate(valid));
  setTok('Prepared By', ACCT_ORG_NAME);
  setTok('Total', _acctMoney(total));
  setTok('Scope', o['Scope'], true);
  // 4) OUR WORK: permanent photos with captions at the end
  _acctStage = 'our work'; Logger.log('[quote build] ' + _acctStage + ' +' + (Date.now() - (_acctT0 || Date.now())) + 'ms');
  var owHead = null;
  try {
    if (!hasDetail) throw new Error('skipped');
    body.appendPageBreak();
    owHead = body.appendParagraph('OUR WORK');
    try { owHead.setHeading(DocumentApp.ParagraphHeading.NORMAL); owHead.setAlignment(DocumentApp.HorizontalAlignment.LEFT); owHead.setSpacingBefore(28); owHead.setSpacingAfter(8); owHead.setKeepWithNext(true); } catch (e1) {}
    try { owHead.editAsText().setBold(true); owHead.editAsText().setFontSize(42); owHead.editAsText().setForegroundColor('#000000'); } catch (e2) {}
    var owW = 468;
    try { owW = Math.floor(body.getPageWidth() - body.getMarginLeft() - body.getMarginRight()); } catch (eW0) {}
    ACCT_OUR_WORK.forEach(function (w, wi) {
      try {
        var wb = _acctSmallBlob_(w.id, 900); if (wb) _acctNotePhoto_(wb, false); if (!wb) { _acctBuildNote += ' Photo ' + (wi + 1) + ' kept full size (' + _acctShrinkWhy + ').'; wb = DriveApp.getFileById(w.id).getBlob(); } var by = wb.getBytes();
        var isPng = by.length > 4 && by[0] === -119 && by[1] === 80;
        var blob = Utilities.newBlob(by, isPng ? 'image/png' : 'image/jpeg', 'work' + wi + (isPng ? '.png' : '.jpg'));
        var ip = body.appendParagraph(''), wim = ip.appendInlineImage(blob), ww = wim.getWidth(), wh = wim.getHeight();
        wim.setWidth(owW); wim.setHeight(Math.round(wh * owW / ww));
        try { ip.setAlignment(DocumentApp.HorizontalAlignment.LEFT); ip.setSpacingBefore(10); ip.setSpacingAfter(4); ip.setKeepWithNext(true); } catch (e5) {}
        var capP = body.appendParagraph(w.cap); capParas.push(capP);
        try { capP.setHeading(DocumentApp.ParagraphHeading.NORMAL); capP.setSpacingBefore(0); capP.setSpacingAfter(14); } catch (e4) {}
      } catch (eW) { _acctBuildNote += ' Our Work photo ' + (wi + 1) + ' skipped: ' + eW.message + '.'; }
    });
  } catch (eOW) { if (eOW.message !== 'skipped') _acctBuildNote += ' Our Work section failed: ' + eOW.message + '.'; }

  // 5) Fonts used in the app and on the website: Outfit for text, Cormorant Garamond for headlines
  _acctStage = 'fonts'; Logger.log('[quote build] ' + _acctStage + ' +' + (Date.now() - (_acctT0 || Date.now())) + 'ms');
  if (hasDetail) { try { body.editAsText().setFontFamily(ACCT_FONT_BODY); } catch (eF) { _acctBuildNote += ' Body font not applied.'; } }
  (hasDetail ? [sumP, schP, owHead, (typeof hd !== 'undefined' ? hd : null)].concat(nameParas) : []).forEach(function (pp) {
    if (!pp) return; try { pp.editAsText().setFontFamily(ACCT_FONT_HEAD); } catch (eH) {}
  });
  // One consistent look for every item description, and Playfair Display 18 for the Our Work captions
  descParas.forEach(function (dp) {
    try { var dt = dp.editAsText(); dt.setFontFamily(ACCT_FONT_BODY).setFontSize(10.5).setBold(false).setItalic(false).setUnderline(false).setForegroundColor('#222222'); } catch (eD) {}
  });
  if (owHead) { try { owHead.editAsText().setFontFamily('Playfair Display').setFontSize(42).setBold(true).setForegroundColor('#000000'); } catch (eOH) { _acctBuildNote += ' Our Work heading font not applied.'; } }
  capParas.forEach(function (cp) {
    try { cp.editAsText().setFontFamily('Playfair Display').setFontSize(18).setBold(false).setItalic(false).setForegroundColor('#222222'); } catch (eC) { _acctBuildNote += ' Caption font not applied.'; }
  });
  // Masthead wording: replace the old tagline and non-profit line with the current ones (body and header)
  try {
    var tagScopes = [body]; try { if (doc.getHeader()) tagScopes.push(doc.getHeader()); } catch (eHd) {}
    tagScopes.forEach(function (sc) {
      fillRaw(sc, 'Over 300 Los Angeles schoolyard gardens.*?herbicides\\.?', 'An organic regenerative garden in every Los Angeles schoolyard');
      fillRaw(sc, 'A 501[\\-\\u2010-\\u2015]?\\s?c[\\-\\u2010-\\u2015]?\\s?3 Non[\\-\\u2010-\\u2015 ]?\\s?Profit', 'We build, care for, and teach in school gardens');
    });
  } catch (eTag) { _acctBuildNote += ' Masthead wording not updated: ' + eTag.message + '.'; }
  _acctStage = 'save and PDF'; Logger.log('[quote build] ' + _acctStage + ' +' + (Date.now() - (_acctT0 || Date.now())) + 'ms');
  doc.saveAndClose();
  return { docFile: copy, pdf: copy.getAs('application/pdf').setName(q + ' - ' + site + '.pdf') };
}
// Builds the doc + PDF for an item-list quote, saves both in the Program / Maker quotes folder,
// and trashes the previous PDF and doc so only the current version remains.
function _acctRenderItems(q, o, lines, total, valid, folderId) {
  var built = _acctBuildItemsDoc(q, o, lines, total, valid, folderId);
  var file = DriveApp.getFolderById(folderId).createFile(built.pdf);
  try { var pst = _acctPhotoStat; _acctBuildNote += ' Photos: ' + pst.n + ' (' + (pst.bytes / 1048576).toFixed(1) + ' MB total, biggest ' + (pst.big / 1048576).toFixed(1) + ' MB' + (pst.full ? ', ' + pst.full + ' full size' : '') + '); PDF ' + (built.pdf.getBytes().length / 1048576).toFixed(1) + ' MB.'; } catch (ePs) {}
  [String(o['PDF Link'] || ''), String(o['Doc Link'] || '')].forEach(function (u) {
    var id = _driveIdFromUrl(u);
    if (id && id !== file.getId() && id !== built.docFile.getId()) { try { DriveApp.getFileById(id).setTrashed(true); } catch (e) {} }
  });
  return { file: file, docUrl: built.docFile.getUrl() };
}


// Re-reads the quote from the sheet, rebuilds its Doc + PDF (replacing the old ones) and stores the links.
function _acctRebuild(q) {
  var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), r = _acctFind(Q, qm, 'Quote #', q);
  if (!r) throw new Error('Quote not found: ' + q);
  var o = _acctRowObj(Q, r, qm), lines = _acctLines(q);
  var folderId = ACCT_FOLDERS[String(o['Category'])];
  if (!folderId) throw new Error('This quote has no type (Program / Maker / Miscellaneous).');
  var valid = o['Valid Until'] instanceof Date ? o['Valid Until'] : new Date(Date.now() + ACCT_QUOTE_VALID_DAYS * 86400000);
  var rr = _acctRenderItems(q, o, lines, Number(o['Total']) || 0, valid, folderId);
  _acctSet(Q, r, qm, { 'PDF Link': rr.file.getUrl(), 'Doc Link': rr.docUrl });
  SpreadsheetApp.flush();
  return _acctQuoteShape(_acctRowObj(Q, r, qm));
}
// Edit an existing item-list quote (Draft or Sent). Rewrites the quote row and its lines, then rebuilds the
// Doc and PDF so the new version REPLACES the old one. Does not email: use Resend for that.
function handleAcctUpdateQuote(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var q = String(p.id || '').trim();
  var cat = String(p.category || '');
  if (!ACCT_FOLDERS[cat]) return { ok: false, error: 'Choose Program, Maker or Miscellaneous.' };
  var site = String(p.site || '').trim();
  if (!site) return { ok: false, error: 'Choose a school.' };
  var email = String(p.contactEmail || '').trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: 'That contact email does not look right.' };
  var catalog = _acctQuoteItems(), byId = {};
  catalog.forEach(function (it) { byId[it.id] = it; });
  var ids = (p.itemIds || []).map(String).filter(function (id, k, a) { return byId[id] && a.indexOf(id) === k; });
  if (!ids.length) return { ok: false, error: 'Choose at least one item.' };
  if (ids.length > 40) return { ok: false, error: 'Too many items (40 max).' };
  var bulk = Number(p.bulkTotal), mkItems = cat !== 'Program' && String(p.priceMode || '') === 'items';
  if (mkItems) { bulk = _acctMakerLines(p, ids, byId).bulk; if (!(bulk > 0)) return { ok: false, error: 'Enter a price for at least one item.' }; }
  else if (p.bulkTotal === '' || p.bulkTotal === null || p.bulkTotal === undefined || !(bulk >= 0) || bulk > 10000000) return { ok: false, error: 'Enter the total price for this quote.' };
  var lines;
  if (cat === 'Program') {
    var pl2 = _acctProgramLines(p, ids, byId);
    if (pl2.error) return { ok: false, error: pl2.error };
    lines = pl2.lines;
  } else {
    if (ids.some(function (id) { return byId[id].isProgram; })) return { ok: false, error: 'Program items can only be used on a Program quote.' };
    lines = _acctMakerLines(p, ids, byId).lines;
  }
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  var status;
  try {
    var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), r = _acctFind(Q, qm, 'Quote #', q);
    if (!r) return { ok: false, error: 'Quote not found: ' + q };
    var cur = _acctRowObj(Q, r, qm);
    status = String(cur['Status'] || '');
    if (status === 'Approved') return { ok: false, error: q + ' is approved and cannot be edited.' };
    var L = _acctLinesSheet(), lm = _acctHdr(L), lv = L.getDataRange().getValues();
    for (var i = lv.length - 1; i >= 1; i--) { if (String(lv[i][lm['Quote #'] - 1]) === q) L.deleteRow(i + 1); }
    var lr = _acctNextRow(L);
    lines.forEach(function (ln, k) {
      var row = lr + k;
      _acctPut(L, row, lm, { 'Quote #': q, 'Item ID': ln.itemId, 'Description': _acctText(ln.desc, 300), 'Qty': ln.qty, 'Unit': ln.unit || '', 'Unit Price': Number(ln.price) || 0, 'Custom Line': _acctText(ln.custom || '', 200), 'Amount': Math.round((ln.unit === 'N/A' ? 1 : Number(ln.qty) || 0) * (Number(ln.price) || 0) * 100) / 100 });
    });
    var set = {
      'Category': cat, 'Site': _acctText(site, 200), 'Contact Name': _acctText(p.contactName, 120), 'Contact Email': email,
      'Scope': _acctText(p.scope, 2000), 'Total': Math.round((bulk + _acctAdj(p)) * 100) / 100, 'Format': 'Items'
    };
    if (qm['Internal Comments']) { set['Internal Comments'] = _acctText(p.internalComments !== undefined ? p.internalComments : p.notes, 2000); set['Notes'] = ''; }
    else set['Notes'] = _acctText(p.notes, 2000);
    var sdKey2 = qm['Date Start'] ? 'Date Start' : (qm['Build Date'] ? 'Build Date' : '');
    if (sdKey2) set[sdKey2] = _acctParseDate(p.startDate !== undefined ? p.startDate : p.buildDate);
    if (qm['Date Finish']) set['Date Finish'] = _acctParseDate(p.finishDate);
    if (qm['Adjustment']) set['Adjustment'] = _acctAdj(p) || '';
    if (qm['Items']) set['Items'] = _acctItemsText(lines);
    if (qm['Year']) set['Year'] = _acctYearFrom(_acctItemsText(lines));
    if (qm['Summary']) set['Summary'] = _acctText(p.summary, 300);
    if (qm['Form']) set['Form'] = _acctForm(cat, p.form).name;
    _acctSet(Q, r, qm, set);
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  var locErr = '';
  try { if (p.locationImage || p.locationClear) _acctSaveLocation(q, cat, p.locationImage || '', !!p.locationClear); } catch (eLoc) { locErr = eLoc.message; }
  try {
    var shape = _acctRebuild(q);
    return { ok: true, id: q, quote: shape, locationError: locErr, replaced: true, needsResend: status === 'Sent', buildNote: _acctBuildNote };
  } catch (e) { return { ok: false, error: 'Saved, but the PDF could not be rebuilt: ' + e.message }; }
}

// Changes a quote's number everywhere it is used (Quotes, Quote Lines, Purchase Orders and Approvals) and rebuilds the PDF under the new number.
// Builds (or rebuilds) one quote's PDF. Used after a multi-school batch so each quote is saved first and PDFs follow one by one.
function handleAcctBuildPdf(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var q = String(p.id || '').trim();
  if (!q) return { ok: false, error: 'No quote chosen.' };
  try {
    _acctBuildNote = '';
    var shape = _acctRebuild(q);
    return { ok: true, id: q, quote: shape, buildNote: _acctBuildNote || '' };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleAcctRenameQuote(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var oldId = String(p.id || '').trim(), nu = String(p.newId || '').trim();
  if (!oldId) return { ok: false, error: 'No quote chosen.' };
  if (!/^[A-Za-z0-9][A-Za-z0-9 ._-]{0,39}$/.test(nu)) return { ok: false, error: 'Use letters, numbers, spaces, dashes, dots or underscores (40 characters max).' };
  if (nu === oldId) return { ok: false, error: 'That is already the number.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  var fmt = '';
  try {
    var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), r = _acctFind(Q, qm, 'Quote #', oldId);
    if (!r) return { ok: false, error: 'Quote not found: ' + oldId };
    if (_acctFind(Q, qm, 'Quote #', nu)) return { ok: false, error: nu + ' is already used by another quote.' };
    fmt = String(_acctRowObj(Q, r, qm)['Format'] || '');
    function swap(sh, m) {
      var c = m['Quote #']; if (!c) return;
      var n = sh.getLastRow(); if (n < 2) return;
      var rng = sh.getRange(2, c, n - 1, 1), v = rng.getValues(), ch = false;
      for (var i = 0; i < v.length; i++) if (String(v[i][0]) === oldId) { v[i][0] = nu; ch = true; }
      if (ch) rng.setValues(v);
    }
    swap(Q, qm);
    var L = _acctSheet('Quote Lines'); swap(L, _acctHdr(L));
    try { var P = _acctSheet('Purchase Orders and Approvals'); swap(P, _acctHdr(P)); } catch (eP) {}
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  try {
    var shape = fmt === 'Items' ? _acctRebuild(nu) : _acctQuoteShape((function () { var Q2 = _acctSheet('Quotes'), m2 = _acctHdr(Q2); return _acctRowObj(Q2, _acctFind(Q2, m2, 'Quote #', nu), m2); })());
    return { ok: true, id: nu, oldId: oldId, quote: shape };
  } catch (e) {
    var Q3 = _acctSheet('Quotes'), m3 = _acctHdr(Q3), r3 = _acctFind(Q3, m3, 'Quote #', nu);
    return { ok: true, id: nu, oldId: oldId, quote: r3 ? _acctQuoteShape(_acctRowObj(Q3, r3, m3)) : null, buildError: 'Renumbered, but the PDF could not be rebuilt: ' + e.message };
  }
}

// Saves the map picture (base64 PNG from the app's location picker) in the quote's folder and records its link in the
// Quotes > Location column. Replaces (trashes) any previous picture. clear=true just removes it.
function _acctSaveLocation(q, cat, b64, clear) {
  var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), r = _acctFind(Q, qm, 'Quote #', q);
  if (!r || !qm['Location']) return;
  var cur = String(_acctRowObj(Q, r, qm)['Location'] || '');
  if (!b64 && !clear) return;
  var oldId = _driveIdFromUrl(cur), url = '';
  if (b64) {
    var isJpg = /^data:image\/jpe?g/i.test(String(b64)), raw = String(b64).replace(/^data:image\/\w+;base64,/, '');
    if (raw.length > 6000000) throw new Error('The map picture is too large.');
    var f = DriveApp.getFolderById(ACCT_FOLDERS[cat]).createFile(Utilities.newBlob(Utilities.base64Decode(raw), isJpg ? 'image/jpeg' : 'image/png', q + ' - garden location' + (isJpg ? '.jpg' : '.png')));
    url = f.getUrl();
  }
  _acctSet(Q, r, qm, { 'Location': url });
  if (oldId) { try { DriveApp.getFileById(oldId).setTrashed(true); } catch (e) {} }
  SpreadsheetApp.flush();
}
function handleAcctDeleteQuote(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var q = String(p.id || '').trim();
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), r = _acctFind(Q, qm, 'Quote #', q);
    if (!r) return { ok: false, error: 'Quote not found: ' + q };
    var o = _acctRowObj(Q, r, qm);
    if (String(o['Status']) === 'Approved') return { ok: false, error: q + ' is approved and cannot be deleted.' };
    var L = _acctSheet('Quote Lines'), lm = _acctHdr(L), lv = L.getDataRange().getValues();
    for (var i = lv.length - 1; i >= 1; i--) { if (String(lv[i][lm['Quote #'] - 1]) === q) L.deleteRow(i + 1); }
    ['PDF Link', 'Doc Link', 'Location'].forEach(function (h) {
      var id = _driveIdFromUrl(String(o[h] || ''));
      if (id) { try { DriveApp.getFileById(id).setTrashed(true); } catch (e) {} }
    });
    Q.deleteRow(r);
    SpreadsheetApp.flush();
    return { ok: true, id: q };
  } catch (e) { return { ok: false, error: e.message }; } finally { lock.releaseLock(); }
}
// Returns the quote PDF (base64) plus a ready-to-send message so the app can open the phone's share sheet.
function handleAcctGetPdf(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var m = _acctMailParts(String(p.id || ''));
    var out = { ok: true, fileId: m.file.getId(), name: m.file.getName(), mime: 'application/pdf', subject: m.subject, text: m.text, quote: _acctQuoteShape(m.o) };
    if (p.withData) out.b64 = Utilities.base64Encode(m.file.getBlob().getBytes());
    return out;
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleAcctMarkSent(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), r = _acctFind(Q, qm, 'Quote #', String(p.id || ''));
    if (!r) return { ok: false, error: 'Quote not found.' };
    var o = _acctRowObj(Q, r, qm);
    if (String(o['Status']) === 'Draft') _acctSet(Q, r, qm, { 'Status': 'Sent', 'Sent Date': new Date() });
    SpreadsheetApp.flush();
    return { ok: true, quote: _acctQuoteShape(_acctRowObj(Q, r, qm)) };
  } catch (e) { return { ok: false, error: e.message }; }
}

function handleAcctSendQuote(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try { return { ok: true, quote: _acctSendQuote(String(p.id || '')) }; }
  catch (e) { return { ok: false, error: e.message }; }
}

// ── Email several quotes at once (v12.57) ────────────────────────────────────
// mode: principal | psaa | psaa1 | psaa12  = Principal, + School Administrative Assistant, + Main Contact 1, + Main Contact 2
// (the SAA / Main Contact columns on the Sites sheet, not people with those roles). "Principal" is the quote's own contact
// email (the principal unless it was changed); if the quote has none, the Sites sheet's principal is used.
var ACCT_RECIP_MODES = { principal: ['principal'], psaa: ['principal', 'saa'], psaa1: ['principal', 'saa', 'mc1'], psaa12: ['principal', 'saa', 'mc1', 'mc2'] };
function _acctSiteRecipientMap() {
  var emailRe = /[A-Za-z0-9._%+'-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, out = {};
  var sv = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites').getDataRange().getValues(), sh = sv[0], ni = sh.indexOf('Name');
  if (ni < 0) throw new Error('The Sites sheet has no Name column.');
  var ix = { pr: sh.indexOf('Principal Email Raw'), p: sh.indexOf('Principal'), saa: sh.indexOf('School Administrative Assistant'), mc1: sh.indexOf('Main Contact 1'), mc2: sh.indexOf('Main Contact 2') };
  function em(row, i) { return i < 0 ? [] : (String(row[i] || '').match(emailRe) || []); }
  for (var r = 1; r < sv.length; r++) {
    var key = String(sv[r][ni] || '').trim().toLowerCase();
    if (!key || out[key]) continue;
    var pr = em(sv[r], ix.pr); if (!pr.length) pr = em(sv[r], ix.p);
    out[key] = { principal: pr, saa: em(sv[r], ix.saa), mc1: em(sv[r], ix.mc1), mc2: em(sv[r], ix.mc2) };
  }
  return out;
}
function _acctRecipients(site, mode, quoteEmail, map) {
  var spec = ACCT_RECIP_MODES[mode] || ACCT_RECIP_MODES.principal, rec = map[String(site || '').trim().toLowerCase()] || {}, seen = {}, list = [];
  function add(e) { e = String(e || '').trim().toLowerCase(); if (e && !seen[e]) { seen[e] = 1; list.push(e); } }
  var own = String(quoteEmail || '').match(/[A-Za-z0-9._%+'-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) || [];
  spec.forEach(function (k) {
    if (k === 'principal') { (own.length ? own : (rec.principal || [])).forEach(add); }
    else (rec[k] || []).forEach(add);
  });
  return list;
}
// Every address a school could be emailed at, with its role, so the app can tick or untick each one (Principal, SAA, Main contact 1, Main contact 2)
function _acctRecipientsDetail(site, quoteEmail, map) {
  var rec = map[String(site || '').trim().toLowerCase()] || {}, seen = {}, out = [];
  var own = String(quoteEmail || '').match(/[A-Za-z0-9._%+'-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g) || [];
  ['principal', 'saa', 'mc1', 'mc2'].forEach(function (k) {
    var arr = k === 'principal' ? (own.length ? own : (rec.principal || [])) : (rec[k] || []);
    arr.forEach(function (e) { e = String(e || '').trim().toLowerCase(); if (e && !seen[e]) { seen[e] = 1; out.push({ e: e, r: k }); } });
  });
  return out;
}
// Saved quote-email messages (shared by everyone at Level 1-2, kept in Script Properties as qmsg_<id>)
function handleAcctMsgTemplates(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    var props = PropertiesService.getScriptProperties(), op = String(p.op || 'list');
    if (op === 'save') {
      var name = String(p.name || '').trim().slice(0, 60), message = String(p.message || '').slice(0, 4000);
      if (!name) return { ok: false, error: 'Give the saved message a name.' };
      if (!message.trim()) return { ok: false, error: 'The message is empty.' };
      var id = String(p.id || '').replace(/[^A-Za-z0-9]/g, '').slice(0, 20);
      var all = props.getProperties(), n = 0, dupe = '';
      Object.keys(all).forEach(function (k) { if (k.indexOf('qmsg_') === 0) { n++; try { if (JSON.parse(all[k]).name.toLowerCase() === name.toLowerCase() && k !== 'qmsg_' + id) dupe = k; } catch (e) {} } });
      if (dupe) return { ok: false, error: 'There is already a saved message called "' + name + '". Pick another name, or choose it and use Save changes.' };
      if (!id) { if (n >= 12) return { ok: false, error: 'You already have 12 saved messages. Delete one first.' }; id = Utilities.getUuid().replace(/-/g, '').slice(0, 10); }
      props.setProperty('qmsg_' + id, JSON.stringify({ name: name, subject: String(p.subject || '').slice(0, 300), greeting: String(p.greeting || '').slice(0, 300), message: message, at: Date.now() }));
      lock.releaseLock(); lock = null;
      var r1 = _acctMsgTemplateList(); r1.savedId = id; return r1;
    }
    if (op === 'delete') {
      var did = String(p.id || '').replace(/[^A-Za-z0-9]/g, '');
      if (did) props.deleteProperty('qmsg_' + did);
    }
    return _acctMsgTemplateList();
  } catch (e) { return { ok: false, error: e.message }; }
  finally { if (lock) { try { lock.releaseLock(); } catch (e2) {} } }
}
function _acctMsgTemplateList() {
  var all = PropertiesService.getScriptProperties().getProperties(), out = [];
  Object.keys(all).forEach(function (k) { if (k.indexOf('qmsg_') === 0) { try { var o = JSON.parse(all[k]); o.id = k.slice(5); out.push(o); } catch (e) {} } });
  out.sort(function (a, b) { return String(a.name).toLowerCase() < String(b.name).toLowerCase() ? -1 : 1; });
  return { ok: true, templates: out };
}
function handleAcctBatchRecipients(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var ids = (p.ids || []).map(String).slice(0, 400), mode = String(p.mode || 'principal'), want = {};
    ids.forEach(function (x) { want[x] = 1; });
    var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), v = Q.getDataRange().getValues();
    var ci = qm['Quote #'] - 1, si = qm['Site'] - 1, ei = qm['Contact Email'] - 1, map = _acctSiteRecipientMap(), out = {};
    for (var r = 1; r < v.length; r++) {
      var id = String(v[r][ci] || '');
      if (want[id]) out[id] = p.detail ? _acctRecipientsDetail(v[r][si], v[r][ei], map) : _acctRecipients(v[r][si], mode, v[r][ei], map);
    }
    return { ok: true, recipients: out };
  } catch (e) { return { ok: false, error: e.message }; }
}
// Email multiple quotes: optional explicit recipient list (to), CC, custom subject/message with tokens, extra Drive documents, and a test mode.
function _acctCleanEmails(a) {
  var out = [], seen = {};
  (Array.isArray(a) ? a : String(a || '').split(/[,;\s]+/)).forEach(function (x) {
    var m = String(x || '').match(/[A-Za-z0-9._%+'-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
    if (m) { var e = m[0].toLowerCase(); if (!seen[e]) { seen[e] = 1; out.push(e); } }
  });
  return out;
}
function _acctParas(s) {
  s = String(s || '').replace(/\r/g, '').replace(/\n{3,}/g, '\n\n').trim();
  if (!s) return '';
  return s.split(/\n\n/).map(function (b) { return '<p>' + _acctEsc(b.trim()).replace(/\n/g, '<br>') + '</p>'; }).join('');
}
// Tokens: {principal} (first name) {lastname} {everyone} (first names of everyone it is going to) {school} {quote} {total} {summary} {scope} {items} {documents}
function _acctCustomMail(tplSubject, tplBody, m, docText, tplGreeting, everyone) {
  var o = m.o, q = String(o['Quote #'] || ''), site = String(o['Site'] || ''), lines = _acctLines(q);
  var itemsFmt = String(o['Format'] || '') === 'Items', total = itemsFmt ? (Number(o['Total']) || 0) : _acctSum(lines);
  var names = itemsFmt ? lines.map(_acctLineName) : [];
  var cn = String(o['Contact Name'] || '').trim().replace(/^(mr|mrs|ms|miss|dr)\.?\s+/i, '').split(/\s+/).filter(String);
  var first = cn[0] || '', last = cn.length > 1 ? cn[cn.length - 1] : '';
  var vals = { school: site, quote: q, total: _acctMoney(total), summary: String(o['Summary'] || '').trim(), scope: String(o['Scope'] || '').trim(),
               principal: first, lastname: last, everyone: String(everyone || '').trim() || first, documents: String(docText || '') };
  function fill(t) {   // an empty value also removes the space before it, so "Dear {lastname}," never leaves "Dear ,"
    return String(t || '').replace(/([ \t]*)\{(\w+)\}/g, function (all, ws, k) {
      var v = vals[k.toLowerCase()]; if (v === undefined) return all; return v ? ws + v : '';
    });
  }
  var itemsHtml = (names.length ? '<p style="margin:12px 0 4px"><b>Included in this quote:</b></p><ul style="margin:0 0 12px 18px;padding:0">' + names.map(function (n) { return '<li>' + _acctEsc(n) + '</li>'; }).join('') + '</ul>' : '') +
    '<p style="font-size:15px">Total: <b>' + _acctMoney(total) + '</b></p>';
  var itemsText = (names.length ? 'Includes: ' + names.join('; ') + '\n' : '') + 'Total ' + _acctMoney(total) + '.';
  var greet = String(tplGreeting || '').trim() ? fill(tplGreeting).replace(/\s+,/g, ',').trim() : '';
  var out = { subject: fill(tplSubject).replace(/\{items\}/gi, '').replace(/\s+/g, ' ').trim(), greetHtml: greet ? _acctParas(greet) : '', greetText: greet };
  if (tplBody) {
    var body = String(tplBody), hasDocs = /\{documents\}/i.test(body);
    var parts = body.split(/\{items\}/i);
    out.html = out.greetHtml + parts.map(function (x) { return _acctParas(fill(x)); }).join(itemsHtml);
    out.text = (greet ? greet + '\n\n' : '') + parts.map(function (x) { return fill(x).replace(/\n{3,}/g, '\n\n').trim(); }).join('\n' + itemsText + '\n');
    if (docText && !hasDocs) { out.html += _acctParas(docText); out.text += '\n\n' + docText; }
  }
  return out;
}
function handleAcctSendQuoteMulti(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var q = String(p.id || ''), mode = String(p.mode || 'principal');
    var m = _acctMailParts(q);
    var list = _acctCleanEmails(p.to);
    if (!list.length) list = _acctRecipients(m.o['Site'], mode, m.o['Contact Email'], _acctSiteRecipientMap());
    if (!list.length) throw new Error('No email address found for ' + m.o['Site'] + '.');
    var cc = _acctCleanEmails(p.cc).filter(function (e) { return list.indexOf(e) < 0; });
    var docText = String(p.docText || '').trim().slice(0, 800);
    var subject = m.subject, html = m.html, text = m.text;
    var tplSubject = String(p.subject || '').trim().slice(0, 300), tplBody = String(p.message || '').trim().slice(0, 8000);
    var tplGreet = String(p.greeting || '').trim().slice(0, 300), everyone = String(p.everyone || '').trim().slice(0, 300);
    if (tplSubject || tplBody || tplGreet) {
      var c = _acctCustomMail(tplSubject, tplBody, m, docText, tplGreet, everyone);
      if (tplSubject && c.subject) subject = c.subject;
      if (tplBody) { html = c.html; text = c.text; }
      else if (c.greetText) { html = html.replace('<p>Hello,</p>', c.greetHtml); text = c.greetText + '\n\n' + text; }
    }
    if (docText && !tplBody) {
      html = html.replace('<p>Please reply', _acctParas(docText) + '<p>Please reply');
      text = text.replace('\nPlease reply', '\n' + docText + '\nPlease reply');
    }
    var attachments = [m.file.getBlob()];
    (Array.isArray(p.attachFileIds) ? p.attachFileIds : []).slice(0, 10).forEach(function (fid) {
      var f = DriveApp.getFileById(String(fid)), mt = String(f.getMimeType() || '');
      attachments.push(mt.indexOf('application/vnd.google-apps') === 0 ? f.getAs('application/pdf').setName(f.getName().replace(/\.pdf$/i, '') + '.pdf') : f.getBlob());
    });
    if (p.test) {
      _sendMail(ACCT_ORG_EMAIL, '[TEST] ' + subject, 'TEST - would go to: ' + list.join(', ') + (cc.length ? ' | CC: ' + cc.join(', ') : '') + '\n\n' + text, { htmlBody: '<p style="background:#fff3cd;padding:8px"><b>TEST</b> - would go to: ' + _acctEsc(list.join(', ')) + (cc.length ? ' | CC: ' + _acctEsc(cc.join(', ')) : '') + '</p>' + html, attachments: attachments, name: ACCT_ORG_NAME });
      return { ok: true, test: true, sentTo: [ACCT_ORG_EMAIL] };
    }
    var opts = { htmlBody: html, attachments: attachments, name: ACCT_ORG_NAME, replyTo: ACCT_ORG_EMAIL, bcc: ACCT_ORG_EMAIL };
    if (cc.length) opts.cc = cc.join(',');
    if (!_sendMail(list.join(','), subject, text, opts)) return { ok: false, error: 'Only placeholder emails chosen - add a real email first.' };
    return { ok: true, quote: _acctMarkSent(m), sentTo: list.concat(cc.map(function (e) { return e + ' (CC)'; })) };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ── approval -> Purchase Orders and Approvals row ────────────────────────────
function _acctApprove(q, info) {
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), r = _acctFind(Q, qm, 'Quote #', q);
    if (!r) throw new Error('Quote not found: ' + q);
    var o = _acctRowObj(Q, r, qm);
    if (o['Status'] === 'Approved') throw new Error(q + ' is already approved.');
    var total = String(o['Format'] || '') === 'Items' ? (Number(o['Total']) || 0) : _acctSum(_acctLines(q)), now = new Date(), po = _acctText(info.po, 60);
    var docLink = '', fileErr = '';
    if (info.file && info.file.data) { try { docLink = _acctSavePoFile(o['Category'], q, po, info.file); } catch (eF) { fileErr = 'The PO document could not be saved: ' + eF.message; } }
    _acctSet(Q, r, qm, { 'Status': 'Approved', 'Approved Date': now, 'PO #': po });
    var P = _acctSheet('Purchase Orders and Approvals'), pm = _acctHdr(P);
    _acctPut(P, _acctNextRow(P), pm, {
      'Record ID': _acctNext('PA', P, pm, 'Record ID'), 'Quote #': q, 'Site': o['Site'], 'Category': o['Category'], 'PO #': po,
      'Approval Date': now, 'Approved By': _acctText(info.by, 120), 'Method': info.method || '', 'Amount': total,
      'Document Link': docLink, 'Status': 'Open', 'Invoice #': '', 'Notes': ''
    });
    SpreadsheetApp.flush();
    var shapeOut = _acctQuoteShape(_acctRowObj(Q, r, qm)); if (fileErr) shapeOut.fileError = fileErr; if (docLink) shapeOut.poDocLink = docLink;
    return shapeOut;
  } finally { lock.releaseLock(); }
}

// v12.144: search the team mailboxes for emails WITH attachments (a PO sent by the school), so one can be filed without downloading it first.
function _poMailAtts(parts, out) {
  (parts || []).forEach(function(pt) {
    if (pt.filename && pt.body && pt.body.attachmentId) out.push({ name: pt.filename, mime: pt.mimeType || '', size: Number(pt.body.size) || 0, id: pt.body.attachmentId });
    if (pt.parts) _poMailAtts(pt.parts, out);
  });
  return out;
}
function handleAcctSearchPoEmail(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var query = String(p.query || '').trim();
  if (!query) return { ok: false, error: 'Type something to search for.' };
  if (!/has:attachment/i.test(query)) query += ' has:attachment';
  var results = [], errors = [];
  GMAIL_SEARCH_TEAM_EMAILS.forEach(function(mailbox) {
    try {
      var token = _gmailImpersonatedToken(mailbox);
      var lr = UrlFetchApp.fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=8&q=' + encodeURIComponent(query), { headers: { Authorization: 'Bearer ' + token }, muteHttpExceptions: true });
      var ld = JSON.parse(lr.getContentText());
      (ld.messages || []).forEach(function(m) {
        var mr = UrlFetchApp.fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/' + m.id + '?format=full', { headers: { Authorization: 'Bearer ' + token }, muteHttpExceptions: true });
        var msg = JSON.parse(mr.getContentText()), hd = {};
        ((msg.payload && msg.payload.headers) || []).forEach(function(h) { hd[h.name] = h.value; });
        var atts = _poMailAtts(msg.payload && msg.payload.parts, []).filter(function(a) { return !/^image\/(png|gif)$/i.test(a.mime) || a.size > 60000; });
        if (!atts.length) return;
        results.push({ mailbox: mailbox, msgId: m.id, subject: _decodeHtmlEntities(hd.Subject || '(no subject)'), from: _decodeHtmlEntities(hd.From || ''), date: hd.Date || '', ts: Number(msg.internalDate) || 0, atts: atts });
      });
    } catch (e) { errors.push(mailbox + ': ' + e.message); }
  });
  results.sort(function(a, b) { return b.ts - a.ts; });
  return { ok: true, results: results.slice(0, 20), query: query, errors: errors };
}
function _poMailFetch(ref) {
  var mailbox = String(ref.mailbox || '').toLowerCase();
  if (GMAIL_SEARCH_TEAM_EMAILS.map(function(x) { return String(x).toLowerCase(); }).indexOf(mailbox) < 0) throw new Error('Unknown mailbox.');
  var token = _gmailImpersonatedToken(mailbox);
  var mr = UrlFetchApp.fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/' + encodeURIComponent(ref.msgId) + '?format=full', { headers: { Authorization: 'Bearer ' + token }, muteHttpExceptions: true });
  var msg = JSON.parse(mr.getContentText());
  var atts = _poMailAtts(msg.payload && msg.payload.parts, []);
  var hit = atts.filter(function(a) { return a.id === ref.attId; })[0] || atts.filter(function(a) { return a.name === ref.name; })[0];
  if (!hit) throw new Error('That attachment is no longer in the email.');
  var ar = UrlFetchApp.fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/' + encodeURIComponent(ref.msgId) + '/attachments/' + encodeURIComponent(hit.id), { headers: { Authorization: 'Bearer ' + token }, muteHttpExceptions: true });
  var ad = JSON.parse(ar.getContentText());
  if (!ad.data) throw new Error('Could not read the attachment.');
  return { name: hit.name, mime: hit.mime, data: String(ad.data).split('-').join('+').split('_').join('/') };
}

function handleAcctPoDocPreview(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var P = _acctSheet('Purchase Orders and Approvals'), pm = _acctHdr(P), pr = _acctFind(P, pm, 'Record ID', String(p.rid || ''));
    if (!pr) return { ok: false, error: 'Purchase order record not found.' };
    var link = String(_acctRowObj(P, pr, pm)['Document Link'] || ''), mt = link.match(new RegExp('/d/([-\\w]{20,})')) || link.match(new RegExp('[?&]id=([-\\w]{20,})')) || link.match(new RegExp('/folders/([-\\w]{20,})'));
    if (!mt) return { ok: false, error: 'This record has no Drive document to preview.' };
    var file = DriveApp.getFileById(mt[1]);
    if (file.getSize() > 20 * 1024 * 1024) return { ok: false, error: 'That file is too large to preview. Use Open in Drive.' };
    var blob = file.getBlob();
    return { ok: true, name: file.getName(), mime: blob.getContentType(), data: Utilities.base64Encode(blob.getBytes()) };
  } catch (e) { return { ok: false, error: e.message }; }
}

function handleAcctPoEmailPreview(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try { var f = _poMailFetch(p.mailRef || {}); return { ok: true, name: f.name, mime: f.mime, data: f.data }; }
  catch (e) { return { ok: false, error: e.message }; }
}

function handleAcctApproveQuote(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var by = String(p.by || '').trim() || String(p.actor || '');
    var mailFile = null, mailErr = '';
    if (p.mailRef && !p.fileData) { try { mailFile = _poMailFetch(p.mailRef); } catch (eM) { mailErr = 'The email attachment could not be saved: ' + eM.message; } }
    var shape = _acctApprove(String(p.id || ''), { po: p.po, by: by, method: (String(p.po || '').trim() || p.fileData || mailFile) ? 'PO received' : 'Written approval', file: p.fileData ? { name: p.fileName, mime: p.fileMime, data: p.fileData } : mailFile });
    if (mailErr && !shape.fileError) shape.fileError = mailErr;
    return { ok: true, quote: shape };
  } catch (e) { return { ok: false, error: e.message }; }
}

function handleAcctSetStatus(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var st = String(p.status || '');
  if (['Draft', 'Declined', 'Expired'].indexOf(st) < 0) return { ok: false, error: 'That status cannot be set here.' };
  try {
    var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), r = _acctFind(Q, qm, 'Quote #', String(p.id || ''));
    if (!r) return { ok: false, error: 'Quote not found.' };
    var o = _acctRowObj(Q, r, qm);
    if (o['Status'] === 'Approved') return { ok: false, error: 'Approved quotes cannot be changed here.' };
    _acctSet(Q, r, qm, { 'Status': st });
    SpreadsheetApp.flush();
    return { ok: true, quote: _acctQuoteShape(_acctRowObj(Q, r, qm)) };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ── public approval page (quote.html): token-checked, no login ────────────────
function _acctPublicFind(p) {
  var q = String(p.q || '').trim(), t = String(p.t || '').trim();
  if (!q || !t) return null;
  var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), r = _acctFind(Q, qm, 'Quote #', q);
  if (!r) return null;
  var o = _acctRowObj(Q, r, qm);
  if (String(o['Token'] || '') !== t) return null;
  return { Q: Q, qm: qm, row: r, o: o, q: q };
}
function handlePublicQuoteInfo(p) {
  try {
    var f = _acctPublicFind(p);
    if (!f) return { ok: false, error: 'This link is not valid.' };
    var lines = _acctLines(f.q), valid = f.o['Valid Until'];
    var expired = valid instanceof Date && valid.getTime() + 86400000 < Date.now();
    return {
      ok: true, org: ACCT_ORG_NAME,
      quote: { id: f.q, site: String(f.o['Site'] || ''), scope: String(f.o['Scope'] || ''), status: String(f.o['Status'] || ''),
               validUntil: _acctFmtDate(valid), expired: !!expired, total: String(f.o['Format'] || '') === 'Items' ? (Number(f.o['Total']) || 0) : _acctSum(lines), po: String(f.o['PO #'] || ''), itemsOnly: String(f.o['Format'] || '') === 'Items' },
      lines: lines.map(function (l) { return { desc: l.desc, qty: l.qty, unit: l.unit, price: l.price, amount: l.amount }; })
    };
  } catch (e) { return { ok: false, error: 'Something went wrong. Please try again.' }; }
}
function handlePublicQuoteRespond(p) {
  try {
    var f = _acctPublicFind(p);
    if (!f) return { ok: false, error: 'This link is not valid.' };
    var st = String(f.o['Status'] || '');
    if (st === 'Approved') return { ok: true, already: true, message: 'This quote has already been approved. Thank you!' };
    var site = String(f.o['Site'] || '');
    if (String(p.decision) === 'decline') {
      _acctSet(f.Q, f.row, f.qm, { 'Status': 'Declined' });
      try { _sendMail(ACCT_ORG_EMAIL, 'Quote ' + f.q + ' declined - ' + site, 'The customer declined quote ' + f.q + ' for ' + site + '.'); } catch (e) {}
      return { ok: true, message: 'Your response has been recorded.' };
    }
    var valid = f.o['Valid Until'];
    if (valid instanceof Date && valid.getTime() + 86400000 < Date.now()) return { ok: false, error: 'This quote has expired. Please contact us for an updated quote.' };
    var name = String(p.name || '').trim();
    if (!name) return { ok: false, error: 'Please enter your name.' };
    var po = String(p.po || '').trim();
    _acctApprove(f.q, { po: po, by: name, method: 'Email link' });
    try { _sendMail(ACCT_ORG_EMAIL, 'Quote ' + f.q + ' approved - ' + site, 'Approved by ' + name + (po ? ', PO # ' + po : '') + '. A record was added to Purchase Orders and Approvals in the Rover Accounting sheet.'); } catch (e) {}
    return { ok: true, message: 'Thank you! Your approval has been recorded.' };
  } catch (e) { return { ok: false, error: e.message === 'Quote not found: ' + String(p.q) ? 'This link is not valid.' : 'Something went wrong. Please try again.' }; }
}


// DIAGNOSTIC: run this from the Apps Script editor (select DIAG_rebuildLatestQuote, click Run) to rebuild the newest
// quote and show, in the Execution log, each build stage with timings and the exact error (or where it hangs).
function DIAG_rebuildLatestQuote() {
  var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), last = Q.getLastRow();
  var q = String(Q.getRange(last, qm['Quote #']).getValue() || '');
  Logger.log('Rebuilding latest quote: ' + q);
  try { _acctRebuild(q); Logger.log('DONE ok. Note: ' + (_acctBuildNote || 'none')); }
  catch (e) { Logger.log('FAILED at stage [' + _acctStage + ']: ' + e.message + (e.stack ? ' | ' + String(e.stack).split('\n').slice(0, 3).join(' / ') : '')); }
}


// Groups attachment blobs into batches whose total size stays under maxBytes.
function _splitAttachments_(blobs, maxBytes) {
  var groups = [], cur = [], curSize = 0, tooBig = [];
  (blobs || []).forEach(function (b) {
    var sz = 0;
    try { sz = b.getBytes().length; } catch (e) {}
    if (sz > maxBytes) { var nm = ''; try { nm = b.getName(); } catch (e2) {} tooBig.push((nm || 'file') + ' (' + Math.round(sz / 1048576) + ' MB)'); return; }
    if (cur.length && curSize + sz > maxBytes) { groups.push(cur); cur = []; curSize = 0; }
    cur.push(b); curSize += sz;
  });
  if (cur.length) groups.push(cur);
  return { groups: groups, tooBig: tooBig };
}


// ── INTERVIEWERS + THEIR AVAILABILITY (Operations > Human Resources > Interviews) ─────────────
// Interviewers are picked from Rangers / Master Rangers (tab "Interviewers"). Each one can post the
// times they are free to interview (tab "Interviewer Availability"). Staff (Access 1-2) manage everybody;
// an interviewer can only add or remove their own times. Both tabs live in the Sub spreadsheet and are
// created automatically on first use.
var IVR_TAB = 'Interviewers';
var IVR_HEADERS = ['Email','Name','Added By','Added'];
var IVA_TAB = 'Interviewer Availability';
var IVA_HEADERS = ['ID','Email','Date','Start','End','Note','Created'];

function handleGetInterviewerData(p) {
  try {
    var people = _subPeople(), me = _subActor(p, people);
    var staff = _ivStaffLevel(me.email) <= 2;
    var ivs = _subReadAll(_subGetSheet(IVR_TAB, IVR_HEADERS)).rows;
    var av = _subReadAll(_subGetSheet(IVA_TAB, IVA_HEADERS)).rows;
    var today = _subToday();
    var list = ivs.map(function (r) {
      var e = String(r.Email || '').trim().toLowerCase(), x = people[e];
      return { email: e, name: x ? x.name : (r.Name || e) };
    }).filter(function (x) { return x.email; });
    var isIv = list.some(function (x) { return x.email === me.email; });
    var slots = av.filter(function (r) {
      var e = String(r.Email || '').trim().toLowerCase();
      return String(r.Date || '') >= today && (staff || e === me.email);
    }).map(function (r) {
      return { id: String(r.ID), email: String(r.Email || '').trim().toLowerCase(), date: String(r.Date || ''), start: String(r.Start || ''), end: String(r.End || ''), note: String(r.Note || '') };
    }).sort(function (a, b) { return (a.date + a.start).localeCompare(b.date + b.start); });
    if (!staff) list = list.filter(function (x) { return x.email === me.email; });
    return { ok: true, staff: staff, isInterviewer: isIv, interviewers: list, slots: slots };
  } catch (e) { return { ok: false, error: e.message }; }
}

function handleSetInterviewer(p) {
  try {
    var people = _subPeople(), me = _ivAdmin(p, people);
    var email = String(p.email || '').trim().toLowerCase();
    if (!email || !people[email]) return { ok: false, error: 'Person not found.' };
    var sh = _subGetSheet(IVR_TAB, IVR_HEADERS), rows = _subReadAll(sh).rows;
    var found = rows.filter(function (r) { return String(r.Email || '').trim().toLowerCase() === email; })[0];
    if (p.on === false || p.on === 'false') {
      if (found) sh.deleteRow(found._row);
    } else if (!found) {
      sh.appendRow([email, people[email].name, me.email, new Date()]);
    }
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}

function handleSaveAvailability(p) {
  try {
    var people = _subPeople(), me = _subActor(p, people);
    var staff = _ivStaffLevel(me.email) <= 2;
    var email = String(p.email || me.email).trim().toLowerCase();
    if (email !== me.email && !staff) return { ok: false, error: 'You can only change your own times.' };
    var ivs = _subReadAll(_subGetSheet(IVR_TAB, IVR_HEADERS)).rows;
    if (!ivs.some(function (r) { return String(r.Email || '').trim().toLowerCase() === email; })) return { ok: false, error: 'This person is not set up as an interviewer yet.' };
    var sh = _subGetSheet(IVA_TAB, IVA_HEADERS), have = _subReadAll(sh).rows;
    var today = _subToday(), added = 0;
    (Array.isArray(p.slots) ? p.slots : []).slice(0, 80).forEach(function (s) {
      var d = String(s.date || ''), a = String(s.start || ''), b = String(s.end || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || d < today || !/^\d{1,2}:\d{2}$/.test(a)) return;
      if (b && !/^\d{1,2}:\d{2}$/.test(b)) b = '';
      var pad = function (t) { var m = /^(\d{1,2}):(\d{2})$/.exec(t); return m ? ('0' + m[1]).slice(-2) + ':' + m[2] : t; };
      a = pad(a); b = b ? pad(b) : '';
      if (have.some(function (r) { return String(r.Email || '').trim().toLowerCase() === email && String(r.Date) === d && String(r.Start) === a; })) return;
      sh.appendRow([Utilities.getUuid().slice(0, 8), email, d, a, b, String(s.note || '').slice(0, 200), new Date()]);
      have.push({ Email: email, Date: d, Start: a });
      added++;
    });
    return { ok: true, added: added };
  } catch (e) { return { ok: false, error: e.message }; }
}

function handleDeleteAvailability(p) {
  try {
    var people = _subPeople(), me = _subActor(p, people);
    var staff = _ivStaffLevel(me.email) <= 2;
    var sh = _subGetSheet(IVA_TAB, IVA_HEADERS), rows = _subReadAll(sh).rows;
    var ids = (Array.isArray(p.ids) ? p.ids : [p.id]).map(String);
    var mine = rows.filter(function (r) { return ids.indexOf(String(r.ID)) !== -1 && (staff || String(r.Email || '').trim().toLowerCase() === me.email); });
    mine.sort(function (a, b) { return b._row - a._row; }).forEach(function (r) { sh.deleteRow(r._row); });
    return { ok: true, removed: mine.length };
  } catch (e) { return { ok: false, error: e.message }; }
}

// Read-only lists for Operations > Accounting > Purchase Orders / Invoices
function handleAcctListRecords(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var tab = String(p.kind) === 'invoices' ? 'Invoices' : 'Purchase Orders and Approvals';
    var sh = _acctSheet(tab), v = sh.getDataRange().getValues();
    var h = v[0].map(function (x) { return String(x).trim(); }), rows = [];
    for (var r = 1; r < v.length; r++) {
      if (!v[r].join('')) continue;
      var o = {};
      h.forEach(function (k, i) {
        if (!k) return;
        var x = v[r][i];
        o[k] = Object.prototype.toString.call(x) === '[object Date]' ? Utilities.formatDate(x, Session.getScriptTimeZone(), 'yyyy-MM-dd') : (x === null || x === undefined ? '' : x);
      });
      rows.push(o);
    }
    rows.reverse();
    if (String(p.kind) !== 'invoices') {
      try {
        var IV = _acctSheet('Invoices'), iv = IV.getDataRange().getValues(), ih = iv[0].map(function (x) { return String(x).trim(); }), ci = ih.indexOf('Invoice #'), cl = ih.indexOf('PDF Link'), links = {};
        for (var ir = 1; ir < iv.length; ir++) { if (ci > -1 && iv[ir][ci]) links[String(iv[ir][ci])] = cl > -1 ? String(iv[ir][cl] || '') : ''; }
        rows.forEach(function (o) { if (o['Invoice #']) o['Invoice Link'] = links[String(o['Invoice #'])] || ''; });
      } catch (eIv) {}
    }
    return { ok: true, headers: h.filter(String), rows: rows.slice(0, 400), url: SpreadsheetApp.openById(ACCT_ID).getUrl() + '#gid=' + sh.getSheetId() };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ════════════════════════════════════════════════════════════════════════════
// INCOMING (Reach > Incoming): messages from the public contact form (contact.html on GitHub Pages,
// shown on the Wix site) and from other sources (Instagram) through ingestIncoming.
// Sheet "Incoming" in the Sub book. Levels 1-2 read and manage it.
// ONE-TIME for outside sources: run setupIncomingSecret() in the Apps Script editor, read the secret in the log.
// ════════════════════════════════════════════════════════════════════════════
var INC_TAB = 'Incoming';
var INC_HEADERS = ['ID','Received','Source','Name','Email','Phone','Role','Organization','Message','Status','Handled By','Handled At','External ID'];
function setupIncomingSecret() {
  var props = PropertiesService.getScriptProperties();
  var cur = props.getProperty('incoming_secret');
  if (!cur) { cur = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 8); props.setProperty('incoming_secret', cur); }
  Logger.log('incoming_secret = ' + cur);
  return cur;
}
function _incAdd(row) {
  var t = _subReadAll(_subGetSheet(INC_TAB, INC_HEADERS));
  var fields = Object.assign({ 'ID': _resId('M'), 'Received': new Date(), 'Status': 'New' }, row);
  t.sheet.appendRow(t.h.map(function(k){ return fields[k] !== undefined ? fields[k] : ''; }));
  return fields;
}
function handlePublicContact(p) {
  try {
    if (String(p.website || '').trim()) return { ok: true };            // honeypot: bots fill the hidden field
    var name = _hrClean(p.name, 100), email = _hrClean(p.email, 120).toLowerCase(), phone = _hrClean(p.phone, 30);
    var role = _hrClean(p.role, 60), org = _hrClean(p.org, 160);
    var msg = _hrClean(p.message, 4000).replace(new RegExp('\\r', 'g'), '');
    if (!name) return { ok: false, error: 'Please enter your name.' };
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { ok: false, error: 'Please enter a valid email address.' };
    if (msg.length < 5) return { ok: false, error: 'Please write a short message.' };
    var cache = CacheService.getScriptCache(), key = 'inc_' + email, n = parseInt(cache.get(key) || '0', 10);
    if (n >= 5) return { ok: false, error: 'We already have several messages from you. Please give us a little time to reply.' };
    cache.put(key, String(n + 1), 3600);
    var row = _incAdd({ 'Source': 'Contact form', 'Name': name, 'Email': email, 'Phone': phone, 'Role': role, 'Organization': org, 'Message': msg });
    // tell Access Level 1 by email (reply goes straight to the sender)
    try {
      var people = _subPeople();
      Object.keys(people).forEach(function(e){
        if (_ivStaffLevel(e) !== 1) return;
        var x = people[e];
        _subNotify(x, 'Enrich LA website message from ' + name,
          'Hi ' + x.first + ',\n\n' + name + (role ? ' (' + role + (org ? ', ' + org : '') + ')' : (org ? ' (' + org + ')' : '')) + ' wrote through the contact form:\n\n' + msg +
          '\n\nEmail: ' + email + (phone ? '\nPhone: ' + phone : '') + '\n\nOpen Ranger Rover > Reach > Incoming to answer or mark it handled. ' + SUB_APP_URL,
          '', { noSms: true, fromName: name, replyTo: email });
      });
    } catch (e) { Logger.log('incoming notify: ' + e.message); }
    return { ok: true, id: row.ID };
  } catch (e) { return { ok: false, error: 'Something went wrong - please try again.' }; }
}
// Other sources (Instagram relay, Zapier/Make): POST {action:'ingestIncoming', secret, source, name, handle, email, message, externalId}
function handleIngestIncoming(p) {
  try {
    var sec = PropertiesService.getScriptProperties().getProperty('incoming_secret');
    if (!sec || String(p.secret || '') !== sec) return { ok: false, error: 'Not authorized.' };
    var src = _hrClean(p.source, 40) || 'Other', ext = _hrClean(p.externalId, 120);
    var msg = _hrClean(p.message, 4000);
    if (!msg) return { ok: false, error: 'Empty message.' };
    var t = _subReadAll(_subGetSheet(INC_TAB, INC_HEADERS));
    if (ext && t.rows.some(function(r){ return String(r['External ID']) === ext && r.Source === src; })) return { ok: true, duplicate: true };
    var row = _incAdd({ 'Source': src, 'Name': _hrClean(p.name || p.handle, 100), 'Email': _hrClean(p.email, 120), 'Phone': _hrClean(p.phone, 30),
      'Role': _hrClean(p.handle, 100), 'Message': msg, 'External ID': ext, 'Received': p.time ? new Date(p.time) : new Date() });
    return { ok: true, id: row.ID };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleGetIncoming(p) {
  try {
    var people = _subPeople();
    _ivAdmin(p, people);
    var rows = _subReadAll(_subGetSheet(INC_TAB, INC_HEADERS)).rows.filter(function(r){ return r.ID && r.Status !== 'Archived'; });
    var out = rows.map(function(r){
      var t = r.Received ? new Date(r.Received).getTime() : 0;
      return { id: r.ID, t: t || 0, source: r.Source, name: r.Name, email: r.Email, phone: r.Phone, role: r.Role, org: r.Organization,
        message: r.Message, status: r.Status || 'New', handledBy: r['Handled By'], handledAt: r['Handled At'] ? new Date(r['Handled At']).getTime() : 0 };
    }).sort(function(a, b){ return b.t - a.t; }).slice(0, 300);
    return { ok: true, items: out, unread: out.filter(function(x){ return x.status === 'New'; }).length };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleSetIncomingStatus(p) {
  try {
    var people = _subPeople();
    var me = _ivAdmin(p, people);
    var st = ['New', 'Handled', 'Archived'].indexOf(p.status) > -1 ? p.status : '';
    if (!st) return { ok: false, error: 'Bad status.' };
    var t = _subReadAll(_subGetSheet(INC_TAB, INC_HEADERS));
    var r = t.rows.filter(function(x){ return x.ID === String(p.id || ''); })[0];
    if (!r) return { ok: false, error: 'Message not found.' };
    _subSet(t, r, { 'Status': st, 'Handled By': st === 'New' ? '' : me.email, 'Handled At': st === 'New' ? '' : new Date() });
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}


// ── Instagram messages -> Incoming (polled; no webhook, no outside service) ───────────────────────────
// Uses the Instagram API with Instagram Login. Token is saved from the app (Settings, Level 1) and refreshed here.
var IG_API = 'https://graph.instagram.com/v23.0/';
var FB_API = 'https://graph.facebook.com/v23.0/';
var IG_DEFAULT_ID = '17841400473855767';   // enrichlagardens Instagram account id (public, not a secret)
function _igProps() { return PropertiesService.getScriptProperties(); }
function _igStatus(msg, ok) { var pr = _igProps(); pr.setProperty('ig_status', (ok ? 'OK ' : 'PROBLEM ') + Utilities.formatDate(new Date(), 'America/Los_Angeles', 'M/d h:mm a') + ' - ' + msg); }
function _igPollMaybe() {
  var pr = _igProps();
  if (!pr.getProperty('ig_token') && !pr.getProperty('ig_mail')) return;
  var last = Number(pr.getProperty('ig_last_poll') || 0);
  if (Date.now() - last < 3 * 60 * 1000) return;       // about every 3 minutes
  pr.setProperty('ig_last_poll', String(Date.now()));
  if (pr.getProperty('ig_mail')) _igMailPoll();
  if (pr.getProperty('ig_token')) _igPoll();
}
function _igGet(path, token) {
  var r = UrlFetchApp.fetch(IG_API + path + (path.indexOf('?') > -1 ? '&' : '?') + 'access_token=' + encodeURIComponent(token), { muteHttpExceptions: true });
  var j = {}; try { j = JSON.parse(r.getContentText()); } catch (e) {}
  if (r.getResponseCode() >= 300 || j.error) throw new Error((j.error && j.error.message) || ('HTTP ' + r.getResponseCode()));
  return j;
}
function _igRefreshMaybe(token) {
  var pr = _igProps(), at = Number(pr.getProperty('ig_refreshed') || 0);
  if (Date.now() - at < 7 * 24 * 3600 * 1000) return token;   // refresh weekly (tokens last 60 days)
  try {
    var r = UrlFetchApp.fetch('https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=' + encodeURIComponent(token), { muteHttpExceptions: true });
    var j = JSON.parse(r.getContentText());
    if (j.access_token) { pr.setProperty('ig_token', j.access_token); pr.setProperty('ig_refreshed', String(Date.now())); return j.access_token; }
  } catch (e) {}
  return token;
}
function _igPoll() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return { ok: false, error: 'Busy, try again.' };
  try {
    var pr = _igProps(), token = pr.getProperty('ig_token');
    if (!token) return { ok: false, error: 'Instagram is not connected.' };
    if (!/^IG/.test(token)) return _igPollFb(token);   // Facebook-style (EAA...) system-user token
    token = _igRefreshMaybe(token);
    var me = _igGet('me?fields=user_id,username', token);
    var myIds = [String(me.user_id || ''), String(me.id || '')];
    var convs = _igGet('me/conversations?platform=instagram&limit=25&fields=id,updated_time,messages.limit(10){id,message,from,created_time,attachments}', token);
    var t = _subReadAll(_subGetSheet(INC_TAB, INC_HEADERS));
    var seen = {}; t.rows.forEach(function(r){ if (r.Source === 'Instagram' && r['External ID']) seen[r['External ID']] = 1; });
    var firstRun = !pr.getProperty('ig_connected_at');
    var since = firstRun ? Date.now() - 7 * 24 * 3600 * 1000 : Number(pr.getProperty('ig_connected_at')) - 24 * 3600 * 1000;
    var added = 0;
    ((convs.data) || []).forEach(function(c){
      var msgs = (c.messages && c.messages.data) || [];
      msgs.slice().reverse().forEach(function(m){
        var fromId = String((m.from && m.from.id) || '');
        if (!m.id || seen[m.id] || myIds.indexOf(fromId) > -1) return;   // skip ours and already-imported
        var when = m.created_time ? new Date(m.created_time) : new Date();
        if (when.getTime() < since) return;
        var text = String(m.message || '').trim();
        if (!text && m.attachments) text = '[sent a photo, video or sticker - open Instagram to view]';
        if (!text) return;
        var user = (m.from && (m.from.username || m.from.id)) || 'Instagram user';
        _incAdd({ 'Received': when, 'Source': 'Instagram', 'Name': '@' + user, 'Message': text, 'External ID': m.id });
        seen[m.id] = 1; added++;
      });
    });
    if (firstRun) pr.setProperty('ig_connected_at', String(Date.now()));
    if (added) bumpLiveVersion(['Incoming']);
    _igStatus('connected as @' + (me.username || '?') + (added ? ', ' + added + ' new message' + (added === 1 ? '' : 's') : ', nothing new'), true);
    return { ok: true, added: added };
  } catch (e) {
    _igStatus(e.message, false);
    return { ok: false, error: e.message };
  } finally { lock.releaseLock(); }
}
function handleSaveInstagram(p) {
  try {
    var people = _subPeople(), me = _ivAdmin(p, people);
    if (_ivStaffLevel(me.email) > 1) return { ok: false, error: 'Level 1 only.' };
    var pr = _igProps();
    if (p.mode === 'mail') {
      var box = String(p.mailbox || me.email).trim().toLowerCase();
      pr.setProperty('ig_mail', box);
      var mr = _igMailPoll();
      if (!mr.ok) { pr.deleteProperty('ig_mail'); return { ok: false, error: mr.error }; }
      return { ok: true, status: pr.getProperty('ig_status') };
    }
    if (p.disconnect) { ['ig_token','ig_mail','ig_status','ig_last_poll','ig_connected_at','ig_refreshed'].forEach(function(k){ pr.deleteProperty(k); }); return { ok: true, status: '' }; }
    var tok = String(p.token || '').trim();
    if (tok.length < 20) return { ok: false, error: 'Paste the full access token.' };
    pr.setProperty('ig_token', tok); pr.deleteProperty('ig_connected_at'); pr.setProperty('ig_refreshed', String(Date.now()));
    var r = _igPoll();
    if (!r.ok) { pr.deleteProperty('ig_token'); return { ok: false, error: 'Instagram said: ' + r.error }; }
    return { ok: true, status: pr.getProperty('ig_status') };
  } catch (e) { return { ok: false, error: e.message }; }
}
// ── Instagram feed for the app Home screen: latest public posts, cached 20 min so Home stays fast ──
function handleInstagramFeed(p) {
  try {
    var cache = CacheService.getScriptCache(), hit = cache.get('ig_feed_v1');
    if (hit) return JSON.parse(hit);
    var pr = _igProps(), token = pr.getProperty('ig_token');
    if (!token) return { ok: false, error: 'Instagram is not connected (Settings, Level 1)' };
    var fields = 'id,media_type,media_url,thumbnail_url,permalink,caption,timestamp', j;
    if (/^IG/.test(token)) { token = _igRefreshMaybe(token); j = _igGet('me/media?limit=12&fields=' + fields, token); }
    else { j = _fbGet((pr.getProperty('ig_id') || IG_DEFAULT_ID) + '/media?limit=12&fields=' + fields, token); }
    var items = (j.data || []).map(function(m){
      var thumb = m.media_type === 'VIDEO' ? (m.thumbnail_url || '') : (m.media_url || m.thumbnail_url || '');
      return { id: m.id, type: m.media_type, thumb: thumb, url: m.permalink, caption: String(m.caption || '').slice(0, 140), ts: m.timestamp };
    }).filter(function(x){ return x.thumb && x.url; }).slice(0, 9);
    var out = { ok: true, items: items };
    if (items.length) cache.put('ig_feed_v1', JSON.stringify(out), 1200);
    return out;
  } catch (e) { return { ok: false, error: e.message }; }
}

function handleInstagramStatus(p) {
  try {
    var people = _subPeople(); _ivAdmin(p, people);
    var pr = _igProps(), on = !!(pr.getProperty('ig_token') || pr.getProperty('ig_mail'));
    if (on && p.now) { if (pr.getProperty('ig_mail')) _igMailPoll(); if (pr.getProperty('ig_token')) _igPoll(); }
    return { ok: true, connected: on, status: pr.getProperty('ig_status') || '' };
  } catch (e) { return { ok: false, error: e.message }; }
}

// Email route: Instagram's "unread message" reminder emails (they name who wrote, not what was said).
// Reads the mailbox through the existing Gmail service-account helper, so no new permissions are needed.
function _igMailPoll() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return { ok: false, error: 'Busy, try again.' };
  try {
    var pr = _igProps(), box = pr.getProperty('ig_mail');
    var auth = { Authorization: 'Bearer ' + _gmailImpersonatedToken(box) };
    var lr = UrlFetchApp.fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=30&q=' +
      encodeURIComponent('from:unread-messages@mail.instagram.com newer_than:7d'), { headers: auth, muteHttpExceptions: true });
    var ld = JSON.parse(lr.getContentText());
    if (ld.error) throw new Error('Gmail: ' + (ld.error.message || 'search failed'));
    var ids = (ld.messages || []).map(function(m){ return m.id; });
    var t = _subReadAll(_subGetSheet(INC_TAB, INC_HEADERS));
    var seen = {}; t.rows.forEach(function(r){ if (r.Source === 'Instagram' && r['External ID']) seen[r['External ID']] = 1; });
    var fresh = ids.filter(function(id){ return !seen[id]; }), added = 0;
    if (fresh.length) {
      var reqs = fresh.map(function(id){ return { url: 'https://gmail.googleapis.com/gmail/v1/users/me/messages/' + id + '?format=metadata&metadataHeaders=Subject', headers: auth, muteHttpExceptions: true }; });
      UrlFetchApp.fetchAll(reqs).slice().reverse().forEach(function(resp){
        var m = {}; try { m = JSON.parse(resp.getContentText()); } catch (e) { return; }
        if (!m.id) return;
        var snip = _decodeHtmlEntities(m.snippet || '');
        var subj = ''; ((m.payload && m.payload.headers) || []).forEach(function(h){ if (h.name === 'Subject') subj = h.value; });
        var names = [], re = /(?:unread messages?|See message)\s+(.+?)\s+Sent a message/g, x;
        while ((x = re.exec(snip))) { var n = x[1].replace(/^.*unread messages?\s+/, '').trim(); if (n && names.indexOf(n) < 0) names.push(n); }
        var acct = (subj.match(/^From ([^:]+):/) || [])[1] || '';
        var cnt = (subj.match(/(\d+)\s+unread/) || [])[1] || '1';
        var who = names.length ? names.join(', ') : (acct || 'Someone');
        _incAdd({ 'Received': new Date(Number(m.internalDate) || Date.now()), 'Source': 'Instagram',
          'Name': who, 'Organization': acct ? 'Instagram: ' + acct : '',
          'Message': who + ' sent ' + cnt + ' message' + (cnt === '1' ? '' : 's') + ' on Instagram.\nInstagram only emails who wrote, not what they said - open Instagram to read and reply.',
          'External ID': m.id });
        added++;
      });
    }
    if (added) bumpLiveVersion(['Incoming']);
    _igStatus('email pickup from ' + box + (added ? ', ' + added + ' new' : ', nothing new'), true);
    return { ok: true, added: added };
  } catch (e) { _igStatus(e.message, false); return { ok: false, error: e.message }; }
  finally { lock.releaseLock(); }
}

// Facebook-style token (Unified login, system user, never expires). Tries the Instagram id directly, then via the linked Page.
function _fbGet(path, token) {
  var r = UrlFetchApp.fetch(FB_API + path + (path.indexOf('?') > -1 ? '&' : '?') + 'access_token=' + encodeURIComponent(token), { muteHttpExceptions: true });
  var j = {}; try { j = JSON.parse(r.getContentText()); } catch (e) {}
  if (r.getResponseCode() >= 300 || j.error) throw new Error((j.error && j.error.message) || ('HTTP ' + r.getResponseCode()));
  return j;
}
function _igPollFb(token) {
  var pr = _igProps(), fields = 'id,updated_time,messages.limit(10){id,message,from,created_time,attachments}';
  var igId = pr.getProperty('ig_id') || IG_DEFAULT_ID, convs = null, how = '', errs = [];
  try { convs = _fbGet(igId + '/conversations?platform=instagram&limit=25&fields=' + encodeURIComponent(fields), token); how = 'instagram id'; }
  catch (e1) { errs.push(e1.message); }
  if (!convs) {
    try {
      var acc = _fbGet('me/accounts?fields=id,name,access_token,instagram_business_account&limit=50', token);
      var pg = (acc.data || []).filter(function(a){ return a.instagram_business_account && String(a.instagram_business_account.id) === igId; })[0] || (acc.data || [])[0];
      if (!pg) throw new Error('no Facebook Page found for this token');
      convs = _fbGet(pg.id + '/conversations?platform=instagram&limit=25&fields=' + encodeURIComponent(fields), pg.access_token || token); how = 'page ' + pg.name;
    } catch (e2) { errs.push(e2.message); }
  }
  if (!convs) throw new Error(errs.join(' | '));
  var t = _subReadAll(_subGetSheet(INC_TAB, INC_HEADERS));
  var seen = {}; t.rows.forEach(function(r){ if (r.Source === 'Instagram' && r['External ID']) seen[r['External ID']] = 1; });
  var firstRun = !pr.getProperty('ig_connected_at');
  var since = firstRun ? Date.now() - 7 * 24 * 3600 * 1000 : Number(pr.getProperty('ig_connected_at')) - 24 * 3600 * 1000;
  var added = 0;
  (convs.data || []).forEach(function(c){
    ((c.messages && c.messages.data) || []).slice().reverse().forEach(function(m){
      var fromId = String((m.from && m.from.id) || '');
      if (!m.id || seen[m.id] || fromId === igId) return;
      var when = m.created_time ? new Date(m.created_time) : new Date();
      if (when.getTime() < since) return;
      var text = String(m.message || '').trim();
      if (!text && m.attachments) text = '[sent a photo, video or sticker - open Instagram to view]';
      if (!text) return;
      var user = (m.from && (m.from.username || m.from.name || m.from.id)) || 'Instagram user';
      _incAdd({ 'Received': when, 'Source': 'Instagram', 'Name': '@' + String(user).replace(/^@/, ''), 'Message': text, 'External ID': m.id });
      seen[m.id] = 1; added++;
    });
  });
  if (firstRun) pr.setProperty('ig_connected_at', String(Date.now()));
  if (added) bumpLiveVersion(['Incoming']);
  _igStatus('connected via ' + how + (added ? ', ' + added + ' new message' + (added === 1 ? '' : 's') : ', nothing new'), true);
  return { ok: true, added: added };
}


// ── Saved message wording (v12.88; Levels 1-2) ───────────────────────────────
// Lets staff keep an edited version of a standard email (for example the "Invite to training" message) for next time.
// Stored as one JSON blob in Script Properties: { "<key>": { subject, body } }. The body may contain {{FirstName}} and {{FromName}}.
function handleGetMsgTemplates(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var raw = PropertiesService.getScriptProperties().getProperty('msg_templates');
    return { ok: true, templates: raw ? JSON.parse(raw) : {} };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleSaveMsgTemplate(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var key = String(p.key || '');
    if (!/^[a-z0-9_]{1,30}$/.test(key)) return { ok: false, error: 'Bad template name.' };
    var props = PropertiesService.getScriptProperties();
    var lock = LockService.getScriptLock(); lock.waitLock(15000);
    try {
      var raw = props.getProperty('msg_templates'), all = raw ? JSON.parse(raw) : {};
      if (p.reset) { delete all[key]; }
      else {
        var body = String(p.body || '').slice(0, 8000), subject = String(p.subject || '').slice(0, 300);
        if (!body.trim()) return { ok: false, error: 'The message is empty.' };
        all[key] = { subject: subject, body: body };
      }
      props.setProperty('msg_templates', JSON.stringify(all));
    } finally { lock.releaseLock(); }
    logActivity(p.actor || '', p.reset ? 'reset message wording' : 'saved message wording', key, 'template', '');
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}


// Sets a person's Access Level to 3 when they have none (or a level above 3). Anyone already at Level 1, 2, 2.5 or 3 is left alone.
function _grantAppAccess(email, actorEmail, name) {
  var d = humansData(), ei = d.h.indexOf('Email'), ai = d.h.indexOf('Access Level');
  if (ei === -1 || ai === -1) throw new Error('Access Level column not found in Humans.');
  var want = String(email || '').trim().toLowerCase();
  for (var r = 1; r < d.data.length; r++) {
    if (String(d.data[r][ei] || '').trim().toLowerCase() !== want) continue;
    var cur = parseFloat(d.data[r][ai]);
    if (!isNaN(cur) && cur > 0 && cur <= 3) return { changed: false, level: cur };
    d.sheet.getRange(r + 1, ai + 1).setValue(3);
    SpreadsheetApp.flush();
    try { bumpLiveVersion(['humans']); } catch (e) {}
    logActivity(actorEmail || '', 'gave app access (Level 3)', name || email, 'human', email);
    return { changed: true, level: 3 };
  }
  return { changed: false, error: 'Person not found in Humans.' };
}


// ═══════════════════════════════════════════════════════════════════════════════
// PURCHASE ORDER INBOX (v12.118)
// Operations > Accounting > Purchase Orders. A Level 1-2 user presses "Search email for purchase orders" (or the daily
// trigger runs). The script searches the last 60 days of the script owner's Gmail for emails with a PDF that look like
// purchase orders, reads each PDF with Claude (PO number, total, school, quote numbers), and suggests which Quote it
// belongs to. Everything lands in the "PO Inbox" tab of Rover Accounting as status New (unreconciled). Nothing touches
// Quotes or "Purchase Orders and Approvals" until a person presses Confirm in the app. Each email is recorded by its
// Gmail message id, so a later search never brings the same email in twice.
// Optional Script Property po_scan_query replaces the Gmail search words (the 60 day limit is always added).
// ═══════════════════════════════════════════════════════════════════════════════
var PO_TAB = 'PO Inbox';
var PO_HEADERS = ['Inbox ID', 'Message ID', 'Thread ID', 'Received', 'From', 'Subject', 'PO #', 'PO Amount', 'PO School', 'Quote Refs', 'PDF Names',
  'Suggested Quote #', 'Confidence', 'Match Reason', 'Alternatives', 'Status', 'Confirmed Quote #', 'Confirmed By', 'Confirmed At', 'Scanned At', 'Read Note'];
var PO_DAYS = 60;
var PO_DEFAULT_QUERY = 'has:attachment filename:pdf -in:chats (subject:"purchase order" OR "purchase order" OR subject:PO OR "P.O.")';

function _poSheet() {
  var ss = SpreadsheetApp.openById(ACCT_ID), sh = ss.getSheetByName(PO_TAB);
  if (!sh) {
    sh = ss.insertSheet(PO_TAB);
    sh.getRange(1, 1, 1, PO_HEADERS.length).setValues([PO_HEADERS]).setFontWeight('bold');
    sh.setFrozenRows(1);
  } else {
    var have = _acctHdr(sh), add = PO_HEADERS.filter(function (h) { return !have[h]; });
    if (add.length) sh.getRange(1, Math.max(1, sh.getLastColumn()) + 1, 1, add.length).setValues([add]).setFontWeight('bold');
  }
  return { sh: sh, m: _acctHdr(sh) };
}
function _poNorm(s) { return String(s == null ? '' : s).toUpperCase().replace(new RegExp('[^A-Z0-9]', 'g'), ''); }
function _poRefs(text) {
  var out = {}, t = String(text || ''), re1 = new RegExp('Q-?\\d{4}-?\\d{3,5}', 'gi'), re2 = new RegExp('\\d{4}\\s?(?:Prog|Make|Misc)\\s?\\d{4}', 'gi'), mt;
  while ((mt = re1.exec(t))) out[_poNorm(mt[0])] = mt[0];
  while ((mt = re2.exec(t))) out[_poNorm(mt[0])] = mt[0];
  return Object.keys(out);
}
function _poTokens(s) {
  var stop = { elementary: 1, school: 1, schools: 1, el: 1, elem: 1, es: 1, the: 1, of: 1, and: 1, at: 1, for: 1, lausd: 1, la: 1, unified: 1, district: 1 };
  var map = { ave: 'avenue', av: 'avenue', st: 'street', blvd: 'boulevard', dr: 'drive', rd: 'road', mid: 'middle', ctr: 'center' };
  return String(s || '').toLowerCase().replace(new RegExp('[^a-z0-9 ]', 'g'), ' ').split(new RegExp('\\s+')).filter(function (w) { return w && !stop[w]; })
    .map(function (w) { return map[w] || w; });
}
function _poSchoolScore(a, b) {
  var ta = _poTokens(a), tb = _poTokens(b);
  if (!ta.length || !tb.length) return 0;
  if (ta.join(' ') === tb.join(' ')) return 1;
  var n = 0; ta.forEach(function (w) { if (tb.indexOf(w) > -1) n++; });
  var ratio = n / Math.min(ta.length, tb.length);
  return ratio >= 0.99 ? 0.9 : (ratio >= 0.6 ? ratio * 0.7 : 0);
}
// Quotes that a PO could belong to (everything except nothing - approved ones are kept but scored lower).
function _poQuotes() {
  var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), v = Q.getDataRange().getValues(), out = [], needLines = false;
  for (var r = 1; r < v.length; r++) {
    var id = String(v[r][qm['Quote #'] - 1] || '').trim();
    if (!id) continue;
    var tot = Number(v[r][qm['Total'] - 1]) || 0;
    if (!tot) needLines = true;
    out.push({ id: id, site: String(v[r][qm['Site'] - 1] || ''), total: tot, status: String(v[r][qm['Status'] - 1] || ''),
      date: _acctIso(v[r][qm['Date'] - 1]), category: qm['Category'] ? String(v[r][qm['Category'] - 1] || '') : '', po: qm['PO #'] ? String(v[r][qm['PO #'] - 1] || '').trim() : '' });
  }
  if (needLines) {
    var sums = {}, L = _acctSheet('Quote Lines'), lm = _acctHdr(L), lv = L.getDataRange().getValues();
    for (var i = 1; i < lv.length; i++) {
      var k = String(lv[i][lm['Quote #'] - 1] || ''); if (!k) continue;
      sums[k] = (sums[k] || 0) + (Number(lv[i][lm['Qty'] - 1]) || 0) * (Number(lv[i][lm['Unit Price'] - 1]) || 0);
    }
    out.forEach(function (x) { if (!x.total && sums[x.id]) x.total = Math.round(sums[x.id] * 100) / 100; });
  }
  return out;
}
// rec: { refs:[normalized], amount:number|'', school:string, po:string }
function _poMatch(rec, quotes) {
  var refSet = {}; (rec.refs || []).forEach(function (x) { refSet[_poNorm(x)] = 1; });
  var amt = Number(rec.amount) || 0, scored = [];
  quotes.forEach(function (q) {
    var s = 0, why = [];
    if (refSet[_poNorm(q.id)]) { s += 100; why.push('quote number ' + q.id + ' appears in the email/PDF'); }
    if (amt && q.total && Math.abs(amt - q.total) < 0.005) { s += 45; why.push('amount ' + _acctMoney(amt) + ' equals the quote total'); }
    var ss = rec.school ? _poSchoolScore(rec.school, q.site) : 0;
    if (ss >= 0.9) { s += 35; why.push('school name matches'); } else if (ss > 0) { s += Math.round(ss * 35); why.push('school name partly matches'); }
    if (s && (q.status === 'Approved')) { s -= 40; why.push('already approved'); }
    if (s > 0) scored.push({ q: q.id, site: q.site, total: q.total, status: q.status, score: s, why: why.join('; ') });
  });
  scored.sort(function (a, b) { return b.score - a.score; });
  var top = scored[0], conf = 'None';
  if (top) conf = top.score >= 100 ? 'High' : (top.score >= 80 ? 'Medium' : (top.score >= 35 ? 'Low' : 'None'));
  return { quote: top && conf !== 'None' ? top.q : '', confidence: conf, reason: top && conf !== 'None' ? top.why : '',
    alts: scored.slice(0, 4).map(function (x) { return { q: x.q, site: x.site, total: x.total, status: x.status, score: x.score }; }) };
}
// Reads one PDF with Claude. Returns { isPO, po, amount, school, refs, note }.
function _poReadPdf(blob) {
  var key = _aiApiKey();
  if (!key) return { note: 'No Anthropic API key in Script Properties - matched from the email text only.' };
  var system = 'You read documents that arrive by email at Enrich LA, a school-garden nonprofit that sends quotes to schools and school districts and receives purchase orders back. ' +
    'Return ONLY one JSON object, no commentary and no code fences, with these keys: ' +
    'isPurchaseOrder (true if the PDF is a customer purchase order or written approval to buy; false if it is a copy of Enrich LA\'s own quote or anything else), ' +
    'poNumber (the purchase order number as printed, or ""), ' +
    'totalAmount (the grand total of the order in dollars as a plain number, or null), ' +
    'school (the school or site the goods or services are for - the ship-to or delivery location, not the district office - or ""), ' +
    'quoteNumbers (array of every Enrich LA quote number mentioned anywhere, e.g. "Q-2026-0012" or "5101Prog2027"; empty array if none), ' +
    'note (at most 12 words about anything unusual).';
  try {
    var resp = UrlFetchApp.fetch('https://api.anthropic.com/v1/messages', {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      payload: JSON.stringify({ model: AI_MODEL, max_tokens: 600, system: system, messages: [{ role: 'user', content: [
        { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: Utilities.base64Encode(blob.getBytes()) } },
        { type: 'text', text: 'Extract the fields as JSON.' }] }] })
    });
    if (resp.getResponseCode() >= 300) return { note: 'Could not read the PDF (Claude API HTTP ' + resp.getResponseCode() + ').' };
    var body = JSON.parse(resp.getContentText()), txt = '';
    (body.content || []).forEach(function (b) { if (b.type === 'text') txt += b.text; });
    var a = txt.indexOf('{'), z = txt.lastIndexOf('}');
    if (a < 0 || z < a) return { note: 'The PDF could not be read.' };
    var o = JSON.parse(txt.substring(a, z + 1));
    var amt = o.totalAmount === null || o.totalAmount === undefined ? '' : Number(String(o.totalAmount).replace(new RegExp('[^0-9.\\-]', 'g'), ''));
    return { isPO: o.isPurchaseOrder === true, po: String(o.poNumber || '').trim(), amount: (amt === '' || isNaN(amt)) ? '' : amt,
      school: String(o.school || '').trim(), refs: Array.isArray(o.quoteNumbers) ? o.quoteNumbers.map(String) : [], note: String(o.note || '').substring(0, 120) };
  } catch (e) { return { note: 'Could not read the PDF: ' + String(e.message).substring(0, 100) }; }
}

function _poScan(budgetMs) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return { ok: false, error: 'A search is already running. Try again in a minute.' };
  try {
    var t0 = Date.now(), S = _poSheet(), sh = S.sh, m = S.m, me = '';
    try { me = String(Session.getEffectiveUser().getEmail() || '').toLowerCase(); } catch (e0) {}
    var lastRow = _acctNextRow(sh) - 1, data = lastRow >= 2 ? sh.getRange(1, 1, lastRow, Math.max(1, sh.getLastColumn())).getValues() : [[]];
    var seen = {};
    for (var r = 1; r < data.length; r++) { var mid = String(data[r][m['Message ID'] - 1] || ''); if (mid) seen[mid] = 1; }
    var quotes = _poQuotes(), cutoff = new Date(Date.now() - PO_DAYS * 86400000);
    var props = PropertiesService.getScriptProperties();
    var senders = _poSenders();
    if (!senders.length) return { ok: false, error: 'Add at least one sender address first (Senders to search).' };
    var query = 'from:(' + senders.join(' OR ') + ') has:attachment filename:pdf newer_than:' + PO_DAYS + 'd';
    var threads = GmailApp.search(query, 0, 100), rows = [], pending = 0, unread = 0, tz = Session.getScriptTimeZone();
    var approvedPos = {}; quotes.forEach(function (q) { if (q.po) approvedPos[_poNorm(q.po)] = q.id; });
    var nextId = 0;
    for (var rr = 1; rr < data.length; rr++) { var mt0 = /^POI-(\d+)$/.exec(String(data[rr][m['Inbox ID'] - 1] || '')); if (mt0 && Number(mt0[1]) > nextId) nextId = Number(mt0[1]); }
    for (var ti = 0; ti < threads.length; ti++) {
      var msgs = threads[ti].getMessages();
      for (var mi = 0; mi < msgs.length; mi++) {
        var msg = msgs[mi], id = msg.getId();
        if (seen[id] || msg.getDate() < cutoff) continue;
        var from = String(msg.getFrom() || '');
        if (me && from.toLowerCase().indexOf(me) > -1) continue;
        var pdfs = msg.getAttachments({ includeInlineImages: false }).filter(function (a) { return /pdf/i.test(a.getContentType()) || /\.pdf$/i.test(a.getName()); });
        if (!pdfs.length) continue;
        if (Date.now() - t0 > budgetMs) { pending++; continue; }
        var subject = String(msg.getSubject() || ''), names = pdfs.map(function (a) { return a.getName(); }), refSet = {}, notes = [];
        _poRefs(subject + ' ' + names.join(' ') + ' ' + String(msg.getPlainBody() || '').substring(0, 6000)).forEach(function (x) { refSet[_poNorm(x)] = x; });
        var po = '', amount = '', school = '', gotPO = false, first = null;
        for (var pi = 0; pi < pdfs.length && pi < 3; pi++) {
          if (pdfs[pi].getSize() > 9 * 1024 * 1024) { notes.push(pdfs[pi].getName() + ' is too large to read'); continue; }
          var x = _poReadPdf(pdfs[pi].copyBlob());
          if (x.note) notes.push(x.note);
          (x.refs || []).forEach(function (q) { _poRefs(q).forEach(function (n) { refSet[_poNorm(n)] = n; }); });
          if (x.isPO && !gotPO) { gotPO = true; po = x.po; amount = x.amount; school = x.school; }
          else if (!first && !x.isPO && (x.po || x.amount !== undefined)) first = x;
        }
        if (!gotPO && first) { po = first.po || ''; amount = first.amount === undefined ? '' : first.amount; school = first.school || ''; }
        if (!po) { var pm = new RegExp('purchase\\s+order\\s*(?:#|no\\.?|number)?\\s*:?\\s*([A-Z0-9\\-]{5,20})', 'i').exec(subject); if (pm) po = pm[1]; }
        if (po === '' && amount === '' && school === '') unread++;
        var refs = Object.keys(refSet).map(function (k) { return refSet[k]; });
        var mm = _poMatch({ refs: refs, amount: amount, school: school }, quotes);
        var recorded = po && approvedPos[_poNorm(po)];
        nextId++;
        rows.push({ 'Inbox ID': 'POI-' + ('0000' + nextId).slice(-4), 'Message ID': id, 'Thread ID': threads[ti].getId(), 'Received': msg.getDate(), 'From': from.substring(0, 160),
          'Subject': subject.substring(0, 200), 'PO #': po, 'PO Amount': amount, 'PO School': school, 'Quote Refs': refs.join(', '), 'PDF Names': names.join(', ').substring(0, 300),
          'Suggested Quote #': mm.quote, 'Confidence': mm.confidence, 'Match Reason': mm.reason, 'Alternatives': JSON.stringify(mm.alts),
          'Status': recorded ? 'Recorded' : 'New', 'Confirmed Quote #': recorded ? String(approvedPos[_poNorm(po)]) : '', 'Confirmed By': recorded ? 'Already on quote' : '',
          'Confirmed At': '', 'Scanned At': new Date(), 'Read Note': notes.join(' | ').substring(0, 300) });
      }
    }
    if (rows.length) {
      var w = Math.max(1, sh.getLastColumn()), start = _acctNextRow(sh), arr = rows.map(function (o) {
        var line = []; for (var c = 0; c < w; c++) line.push('');
        for (var k in o) if (m[k]) line[m[k] - 1] = o[k];
        return line;
      });
      if (start + arr.length - 1 > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), start + arr.length - sh.getMaxRows() + 20);
      sh.getRange(start, 1, arr.length, w).setValues(arr);
    }
    // Re-suggest for emails still waiting (quotes may have been added or changed since the last search); never touches confirmed rows.
    var rematched = 0;
    for (var q2 = 1; q2 < data.length; q2++) {
      if (String(data[q2][m['Status'] - 1]) !== 'New') continue;
      var rec = { refs: String(data[q2][m['Quote Refs'] - 1] || '').split(',').map(function (s) { return s.trim(); }).filter(String),
        amount: data[q2][m['PO Amount'] - 1], school: String(data[q2][m['PO School'] - 1] || '') };
      var mx = _poMatch(rec, quotes);
      if (mx.quote !== String(data[q2][m['Suggested Quote #'] - 1] || '') || mx.confidence !== String(data[q2][m['Confidence'] - 1] || '')) {
        _acctSet(sh, q2 + 1, m, { 'Suggested Quote #': mx.quote, 'Confidence': mx.confidence, 'Match Reason': mx.reason, 'Alternatives': JSON.stringify(mx.alts) });
        rematched++;
      }
    }
    SpreadsheetApp.flush();
    props.setProperty('po_last_scan', new Date().toISOString());
    return { ok: true, added: rows.length, pending: pending, unreadable: unread, rematched: rematched };
  } finally { lock.releaseLock(); }
}
// Only emails from these senders (full addresses, or @domain.com) are searched. They live in the "PO Senders" tab of Rover Accounting
// (column A "Sender"; B and C record who added it and when), so they can also be edited by hand in the sheet.
function _poSendersSheet() {
  var ss = SpreadsheetApp.openById(ACCT_ID), sh = ss.getSheetByName('PO Senders');
  if (!sh) {
    sh = ss.insertSheet('PO Senders');
    sh.getRange(1, 1, 1, 3).setValues([['Sender', 'Added By', 'Added At']]).setFontWeight('bold');
    sh.setFrozenRows(1);
    try { var old = JSON.parse(PropertiesService.getScriptProperties().getProperty('po_senders') || '[]'); if (old.length) sh.getRange(2, 1, old.length, 1).setValues(old.map(function (x) { return [x]; })); } catch (e) {}
  }
  return sh;
}
function _poSenders() {
  var sh = _poSendersSheet(), n = sh.getLastRow();
  if (n < 2) return [];
  var out = [];
  sh.getRange(2, 1, n - 1, 1).getValues().forEach(function (r) { var x = String(r[0] || '').trim().toLowerCase(); if (x && out.indexOf(x) < 0) out.push(x); });
  return out;
}
function handleAcctPoSenders(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var sh = _poSendersSheet(), list = _poSenders(), add = String(p.add || '').trim().toLowerCase(), rem = String(p.remove || '').trim().toLowerCase();
    if (add) {
      if (!new RegExp('^@?[a-z0-9._%+\\-]*@?[a-z0-9.\\-]+\\.[a-z]{2,}$').test(add) || add.length > 120) return { ok: false, error: 'Enter an email address like name@company.com, or @company.com for everyone at a company.' };
      if (list.indexOf(add) < 0) {
        if (list.length >= 30) return { ok: false, error: 'That is the limit of 30 addresses.' };
        sh.appendRow([add, String(p.actor || ''), new Date()]);
      }
    }
    if (rem) {
      var v = sh.getDataRange().getValues();
      for (var r = v.length - 1; r >= 1; r--) if (String(v[r][0]).trim().toLowerCase() === rem) sh.deleteRow(r + 1);
    }
    return { ok: true, senders: _poSenders() };
  } catch (e) { return { ok: false, error: e.message }; }
}
function poDailyScan() { try { _poScan(270000); } catch (e) { Logger.log('poDailyScan failed: ' + e.message); } }
function _poDailyOn() {
  return ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'poDailyScan'; });
}

function handleAcctPoList(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var S = _poSheet(), sh = S.sh, m = S.m, last = _acctNextRow(sh) - 1, rows = [], recent = [], dismissed = [];
    if (last >= 2) {
      var v = sh.getRange(1, 1, last, Math.max(1, sh.getLastColumn())).getValues();
      for (var r = v.length - 1; r >= 1; r--) {
        var o = {};
        for (var k in m) { var x = v[r][m[k] - 1]; o[k] = x instanceof Date ? x.getTime() : (x === null || x === undefined ? '' : x); }
        if (!o['Inbox ID']) continue;
        try { o['Alternatives'] = o['Alternatives'] ? JSON.parse(o['Alternatives']) : []; } catch (e1) { o['Alternatives'] = []; }
        if (o['Status'] === 'New') rows.push(o); else if ((o['Status'] === 'Matched' || o['Status'] === 'Recorded') && recent.length < 60) recent.push(o);
        else if (o['Status'] === 'Dismissed' && dismissed.length < 400) dismissed.push(o);
      }
    }
    rows.sort(function (a, b) { return Number(b['Received']) - Number(a['Received']); });
    var quotes = _poQuotes().filter(function (q) { return q.status !== 'Approved' && q.status !== 'Declined' && q.status !== 'Expired'; })
      .sort(function (a, b) { return a.site < b.site ? -1 : 1; });
    return { ok: true, rows: rows, recent: recent, dismissed: dismissed, quotes: quotes, senders: _poSenders(), lastScan: PropertiesService.getScriptProperties().getProperty('po_last_scan') || '',
      dailyOn: _poDailyOn(), days: PO_DAYS, url: SpreadsheetApp.openById(ACCT_ID).getUrl() + '#gid=' + sh.getSheetId() };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleAcctPoScan(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try { return _poScan(150000); } catch (e) { return { ok: false, error: e.message }; }
}
function handleAcctPoConfirm(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var S = _poSheet(), sh = S.sh, m = S.m, row = _acctFind(sh, m, 'Inbox ID', String(p.id || ''));
    if (!row) return { ok: false, error: 'That purchase order was not found.' };
    var o = _acctRowObj(sh, row, m);
    if (o['Status'] === 'Matched') return { ok: false, error: 'Already confirmed.' };
    var q = String(p.quote || '').trim();
    if (!q) return { ok: false, error: 'Choose the quote this purchase order belongs to.' };
    var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), qr = _acctFind(Q, qm, 'Quote #', q);
    if (!qr) return { ok: false, error: 'Quote not found: ' + q };
    var qo = _acctRowObj(Q, qr, qm), po = String(o['PO #'] || '').trim(), by = String(p.actor || '').trim();
    var link = o['Thread ID'] ? 'https://mail.google.com/mail/u/0/#all/' + o['Thread ID'] : '';
    var note = '';
    if (o['PO Amount'] !== '' && Number(o['PO Amount']) && Math.abs(Number(o['PO Amount']) - (Number(qo['Total']) || 0)) > 0.005) note = 'PO email amount ' + _acctMoney(o['PO Amount']) + ' differs from the quote total.';
    if (String(qo['Status']) !== 'Approved') {
      _acctApprove(q, { po: po, by: 'PO email - confirmed by ' + by, method: 'PO email' });
    }
    var P = _acctSheet('Purchase Orders and Approvals'), pm = _acctHdr(P), pr = _acctFind(P, pm, 'Quote #', q);
    if (pr) {
      var upd = {}, pv = _acctRowObj(P, pr, pm);
      if (link && !pv['Document Link']) upd['Document Link'] = link;
      if (po && !pv['PO #']) upd['PO #'] = po;
      if (note) upd['Notes'] = (pv['Notes'] ? pv['Notes'] + ' ' : '') + note;
      if (Object.keys(upd).length) _acctSet(P, pr, pm, upd);
    }
    _acctSet(sh, row, m, { 'Status': 'Matched', 'Confirmed Quote #': q, 'Confirmed By': by, 'Confirmed At': new Date() });
    SpreadsheetApp.flush();
    return { ok: true, id: o['Inbox ID'], quote: q, warning: note };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleAcctPoDismiss(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var S = _poSheet(), row = _acctFind(S.sh, S.m, 'Inbox ID', String(p.id || ''));
    if (!row) return { ok: false, error: 'That purchase order was not found.' };
    _acctSet(S.sh, row, S.m, { 'Status': 'Dismissed', 'Confirmed By': String(p.actor || ''), 'Confirmed At': new Date() });
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleAcctPoDaily(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'poDailyScan') ScriptApp.deleteTrigger(t); });
    if (p.enabled === true || p.enabled === 'true') ScriptApp.newTrigger('poDailyScan').timeBased().everyDays(1).atHour(6).inTimezone('America/Los_Angeles').create();
    return { ok: true, dailyOn: _poDailyOn() };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ── v12.124: delete a purchase order, restore a dismissed email, create an invoice from a purchase order ──
// Delete: removes the PO row only. The quote stays, but loses its PO # and approval, so it shows as waiting again.
// An email PO that was matched to this quote goes back to the unreconciled list so it is not lost.
function handleAcctPoDelete(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var rid = String(p.id || '').trim();
    if (!rid) return { ok: false, error: 'No purchase order given.' };
    var P = _acctSheet('Purchase Orders and Approvals'), pm = _acctHdr(P), pr = _acctFind(P, pm, 'Record ID', rid);
    if (!pr) return { ok: false, error: 'That purchase order was not found (it may already be deleted).' };
    var po = _acctRowObj(P, pr, pm), q = String(po['Quote #'] || '').trim(), inv = String(po['Invoice #'] || '').trim();
    if (inv) return { ok: false, error: 'This purchase order already has invoice ' + inv + '. Remove that invoice row in the Invoices tab first, then delete the purchase order.' };
    var others = 0;
    if (q) { var qcol = P.getRange(1, pm['Quote #'], P.getMaxRows(), 1).getValues(); for (var i = 1; i < qcol.length; i++) if (String(qcol[i][0]).trim() === q && (i + 1) !== pr) others++; }
    var quote = null;
    if (q && !others) {
      var Q = _acctSheet('Quotes'), qm = _acctHdr(Q), qr = _acctFind(Q, qm, 'Quote #', q);
      if (qr) {
        var qo = _acctRowObj(Q, qr, qm), upd = {};
        if (qm['PO #']) upd['PO #'] = '';
        if (String(qo['Status']) === 'Approved') {
          upd['Status'] = qo['Sent Date'] ? 'Sent' : 'Draft';
          if (qm['Approved Date']) upd['Approved Date'] = '';
        }
        _acctSet(Q, qr, qm, upd);
        quote = _acctQuoteShape(_acctRowObj(Q, qr, qm));
      }
    }
    var back = 0;
    if (q) {
      var S = _poSheet(), sh = S.sh, m = S.m, last = _acctNextRow(sh) - 1;
      if (last >= 2) {
        var v = sh.getRange(1, 1, last, Math.max(1, sh.getLastColumn())).getValues();
        for (var r = 1; r < v.length; r++) {
          if (String(v[r][m['Status'] - 1]) === 'Matched' && String(v[r][m['Confirmed Quote #'] - 1]).trim() === q) {
            _acctSet(sh, r + 1, m, { 'Status': 'New', 'Confirmed Quote #': '', 'Confirmed By': '', 'Confirmed At': '' });
            back++;
          }
        }
      }
    }
    P.deleteRow(pr);
    SpreadsheetApp.flush();
    return { ok: true, quote: quote, quoteId: q, returnedToInbox: back };
  } catch (e) { return { ok: false, error: e.message }; }
  finally { lock.releaseLock(); }
}
function handleAcctPoRestore(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  try {
    var S = _poSheet(), row = _acctFind(S.sh, S.m, 'Inbox ID', String(p.id || ''));
    if (!row) return { ok: false, error: 'That email was not found.' };
    var o = _acctRowObj(S.sh, row, S.m);
    if (o['Status'] !== 'Dismissed') return { ok: false, error: 'That email is not in the dismissed list.' };
    _acctSet(S.sh, row, S.m, { 'Status': 'New', 'Confirmed By': '', 'Confirmed At': '' });
    SpreadsheetApp.flush();
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}

// ── v12.128: Rover Forms > Actual Forms. Every form template lives here, sorted into subfolders. ──
var ACCT_FORMS_FOLDER = '1YWRmC1giUjhZHxKkjIlDURTk3D2fdx2G';
var ACCT_FORMS_SUB = [
  { name: 'Program quote templates', re: '^quote program' },
  { name: 'Maker quote templates', re: '^quote maker' },
  { name: 'Miscellaneous quote templates', re: '^quote misc' },
  { name: 'Invoice templates', re: '^invoice' },
  { name: 'Contracts and agreements', re: 'contract|agreement' },
  { name: 'Other forms', re: '' }
];
function _acctSiteAddress_(site) {
  try {
    var sh = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites'), v = sh.getDataRange().getValues(), h = v[0].map(function (x) { return String(x).trim(); });
    var ni = h.indexOf('Name'), ai = h.indexOf('Full Address');
    if (ni < 0 || ai < 0) return '';
    for (var i = 1; i < v.length; i++) { if (String(v[i][ni]).trim().toLowerCase() === String(site).trim().toLowerCase()) return String(v[i][ai] || ''); }
  } catch (e) {}
  return '';
}
// Turns a copy of the quote Doc into an invoice Doc: same masthead, layout and table, with invoice wording and invoice tokens.
function _acctInvTemplateFromQuote_(docId) {
  var doc = DocumentApp.openById(docId), body = doc.getBody();
  var R = [
    ['PROPOSAL', 'INVOICE'], ['QUOTE DETAILS', 'INVOICE DETAILS'],
    ['Quote Number:\\s*\\{\\{[^}]*\\}\\}', 'Invoice Number: {{INVOICE #}}'],
    ['Quote Date:\\s*\\{\\{[^}]*\\}\\}', 'Invoice Date: {{INVOICE DATE}}'],
    ['Valid Until:\\s*\\{\\{[^}]*\\}\\}', 'Due Date: {{DUE DATE}}'],
    ['Build Date:\\s*\\{\\{[^}]*\\}\\}', 'PO #: {{PO #}}'],
    ['Prepared By:\\s*\\{\\{[^}]*\\}\\}', 'Terms: {{TERMS}}   Quote #: {{QUOTE #}}'],
    ['\\{\\{Summary\\}\\}', 'Invoice for quote {{QUOTE #}}'],
    ['\\{\\{ITEM LINE\\}\\}', '{{DESCRIPTION}}'], ['Included', '{{AMOUNT}}'],
    ['School Contribution', 'Amount Due'], ['\\{\\{Scope\\}\\}', '{{NOTES}}']
  ];
  R.forEach(function (r) { try { body.replaceText(r[0], r[1]); } catch (e) {} });
  var paras = body.getParagraphs();
  for (var i = paras.length - 1; i >= 0; i--) {
    var t = paras[i].getText();
    try {
      if (t.indexOf('{{LOCATION}}') > -1) paras[i].setText('Please remit payment by the due date and include the invoice number. Questions: ' + ACCT_ORG_EMAIL);
      else if (t.indexOf('{{ITEM NAME}}') > -1 || t.indexOf('{{ITEM IMAGE}}') > -1 || t.indexOf('{{ITEM DESCRIPTION}}') > -1) {
        if (body.getNumChildren() > 1) paras[i].removeFromParent(); else paras[i].setText('');
      }
    } catch (e2) { try { paras[i].setText(''); } catch (e3) {} }
  }
  doc.saveAndClose();
}
// Sorts everything loose in Actual Forms into subfolders (ids never change, so templates keep working) and makes the invoice template if there is none.
function handleAcctSetupForms(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var root = DriveApp.getFolderById(ACCT_FORMS_FOLDER), subs = {}, out = { subfolders: [], moved: [], skipped: [] };
    ACCT_FORMS_SUB.forEach(function (s) {
      var it = root.getFoldersByName(s.name), f = it.hasNext() ? it.next() : root.createFolder(s.name);
      subs[s.name] = f; out.subfolders.push({ name: s.name, url: f.getUrl() });
    });
    var files = [], it2 = root.getFiles();
    while (it2.hasNext()) files.push(it2.next());
    files.forEach(function (f) {
      var nm = f.getName(), dest = null;
      for (var i = 0; i < ACCT_FORMS_SUB.length - 1; i++) { if (new RegExp(ACCT_FORMS_SUB[i].re, 'i').test(nm)) { dest = ACCT_FORMS_SUB[i].name; break; } }
      if (!dest) dest = 'Other forms';
      try { f.moveTo(subs[dest]); out.moved.push(nm + ' -> ' + dest); } catch (e) { out.skipped.push(nm + ': ' + e.message); }
    });
    var inv = subs['Invoice templates'], tplId = '', created = false, name = '', forms = _acctInvFormFiles_();
    if (forms['1']) {
      tplId = forms['1'].getId(); name = forms['1'].getName();
      if (p.rebuild || !_acctInvDocHasTokens_(tplId)) { _acctInvBuildForm_(tplId); created = true; }
    } else {
      var copy = DriveApp.getFileById(ACCT_QUOTE_FORMS.Maker[0].id).makeCopy('Invoice Form 1', inv);
      tplId = copy.getId(); name = copy.getName(); _acctInvBuildForm_(tplId); created = true;
    }
    PropertiesService.getScriptProperties().setProperty('inv_template_id', tplId);
    out.invoiceTemplate = { id: tplId, name: name, created: created };
    out.folder = root.getUrl();
    return Object.assign({ ok: true }, out);
  } catch (e) { return { ok: false, error: e.message }; }
  finally { lock.releaseLock(); }
}

// Invoices live in Accounting > Invoices (Program Invoices / Maker Invoices; anything else goes in Invoices itself).
var ACCT_INV_FOLDER = '12INbIK8ZtnD2HiExHrrBmOpqw4eGyQpL';
var ACCT_INV_SUB = { Program: '1ULfh-Q5GQWV3rzGLPXcQ3HzdF6enQFlw', Maker: '1tmhpRqjgs6HuVnmteyUs57fn5L_oEKch' };
// The invoice template is a Google Doc in the Invoices folder (or its Program / Maker subfolders) whose name contains "template" or "form".
// Script Property inv_template_id overrides the search. With no template found, a plain invoice document is built instead.
// Invoice Form 1 (the default) and Invoice Form 2 live in Actual Forms (or its Invoice templates subfolder).
function _acctInvFormFiles_() {
  var out = {}, roots = [];
  try { var r0 = DriveApp.getFolderById(ACCT_FORMS_FOLDER); roots.push(r0); var fi = r0.getFoldersByName('Invoice templates'); if (fi.hasNext()) roots.push(fi.next()); } catch (e) {}
  roots.forEach(function (fo) {
    var it = fo.getFilesByType(MimeType.GOOGLE_DOCS);
    while (it.hasNext()) { var d = it.next(), m = new RegExp('^invoice form (\\d+)$', 'i').exec(String(d.getName()).trim()); if (m && !out[m[1]]) out[m[1]] = d; }
  });
  return out;
}
function _acctInvDocHasTokens_(id) { try { return DocumentApp.openById(id).getBody().getText().indexOf('{{') > -1; } catch (e) { return false; } }
function _acctInvTemplateId_(formNo) {
  var forms = _acctInvFormFiles_(), want = String(formNo || '1');
  if (want !== '1' && forms[want] && _acctInvDocHasTokens_(forms[want].getId())) return forms[want].getId();
  if (forms['1']) {
    var id1 = forms['1'].getId();
    if (!_acctInvDocHasTokens_(id1)) { try { _acctInvBuildForm_(id1); } catch (eB) {} }
    return id1;
  }
  var pid = PropertiesService.getScriptProperties().getProperty('inv_template_id');
  if (pid) return pid;
  var ids = [ACCT_INV_FOLDER, ACCT_INV_SUB.Program, ACCT_INV_SUB.Maker], re = new RegExp('template|form', 'i');
  for (var i = 0; i < ids.length; i++) {
    try {
      var it = DriveApp.getFolderById(ids[i]).getFilesByType(MimeType.GOOGLE_DOCS);
      while (it.hasNext()) { var f = it.next(); if (re.test(f.getName())) return f.getId(); }
    } catch (e) {}
  }
  return '';
}
// Keeps the invoice on one page: blank table rows collapse to a sliver, spacing is tightened, stray empty paragraphs go.
function _acctInvSqueeze_(body) {
  var TT = DocumentApp.ElementType, n = body.getNumChildren(), i;
  for (i = 0; i < n; i++) {
    var e = body.getChild(i);
    if (e.getType() !== TT.TABLE) continue;
    var t = e.asTable();
    for (var r = 0; r < t.getNumRows(); r++) {
      var row = t.getRow(r);
      if (row.getText().trim()) continue;
      try { row.setMinimumHeight(2); } catch (eH) {}
      for (var c = 0; c < row.getNumCells(); c++) {
        var cell = row.getCell(c);
        try { cell.setPaddingTop(0); cell.setPaddingBottom(0); } catch (eP) {}
        for (var k = 0; k < cell.getNumChildren(); k++) {
          if (cell.getChild(k).getType() !== TT.PARAGRAPH) continue;
          var cp = cell.getChild(k).asParagraph();
          try { cp.setSpacingBefore(0); cp.setSpacingAfter(0); cp.setLineSpacing(1); cp.editAsText().setFontSize(2); } catch (eC) {}
        }
      }
    }
  }
  function tight(pp) { if (!pp.getText().trim()) return; try { pp.setSpacingBefore(Math.min(pp.getSpacingBefore() || 0, 2)); pp.setSpacingAfter(Math.min(pp.getSpacingAfter() || 0, 2)); } catch (eS) {} }
  for (i = 0; i < n; i++) {
    var q = body.getChild(i);
    if (q.getType() === TT.PARAGRAPH) tight(q.asParagraph());
    else if (q.getType() === TT.TABLE) {
      var qt = q.asTable();
      for (var a = 0; a < qt.getNumRows(); a++) for (var b = 0; b < qt.getRow(a).getNumCells(); b++) { var qc = qt.getRow(a).getCell(b); for (var d = 0; d < qc.getNumChildren(); d++) if (qc.getChild(d).getType() === TT.PARAGRAPH) tight(qc.getChild(d).asParagraph()); }
    }
  }
  for (i = body.getNumChildren() - 2; i >= 1; i--) {
    var pe = body.getChild(i);
    if (pe.getType() !== TT.PARAGRAPH) continue;
    var pp = pe.asParagraph(), only = true;
    for (var x = 0; x < pp.getNumChildren(); x++) { if (pp.getChild(x).getType() !== TT.TEXT) only = false; }
    if (!only || pp.getText().trim()) continue;
    if (body.getChild(i - 1).getType() === TT.TABLE && body.getChild(i + 1).getType() === TT.TABLE) continue;
    try { pe.removeFromParent(); } catch (eR) {}
  }
}
// A finished invoice should not end with a blank page: drop trailing empty paragraphs and page breaks (a page break followed by real content stays).
function _acctInvTrimTail_(body) {
  var TT = DocumentApp.ElementType;
  for (var g = 0; g < 12; g++) {
    var n = body.getNumChildren(); if (n < 2) return;
    var last = body.getChild(n - 1);
    if (last.getType() === TT.PAGE_BREAK) { try { last.removeFromParent(); continue; } catch (e1) { return; } }
    if (last.getType() !== TT.PARAGRAPH) return;
    var p = last.asParagraph(); if (p.getText().trim()) return;
    var real = false; for (var x = 0; x < p.getNumChildren(); x++) { var ty = p.getChild(x).getType(); if (ty !== TT.TEXT && ty !== TT.PAGE_BREAK) real = true; }
    if (real) return;
    try { p.removeFromParent(); } catch (e2) { return; }
  }
}
// Fills a (blank) invoice Doc with the quote design: the Enrich LA masthead, FROM / TO block, blue DESCRIPTION | AMOUNT table, subtotal / amount due and terms,
// copied from Quote Maker Form 1 (masthead) and Quote Program Form 1 (first page), with the quote wording changed to invoice wording and {{tokens}} for the invoice values.
function _acctInvBuildForm_(id) {
  var tgt = DocumentApp.openById(id), body = tgt.getBody(), TT = DocumentApp.ElementType;
  var pb = DocumentApp.openById(ACCT_QUOTE_FORMS.Program[0].id).getBody();
  var mb = DocumentApp.openById(ACCT_QUOTE_FORMS.Maker[0].id).getBody();
  body.clear();
  try { body.setMarginTop(36); body.setMarginBottom(36); body.setMarginLeft(pb.getMarginLeft()); body.setMarginRight(pb.getMarginRight()); body.setPageWidth(pb.getPageWidth()); body.setPageHeight(pb.getPageHeight()); } catch (eM) {}
  // masthead (logo, tagline, non-profit line): everything above PROPOSAL in Quote Maker Form 1
  var at = 0;
  for (var k = 0; k < mb.getNumChildren(); k++) {
    var ch = mb.getChild(k);
    if (ch.getType() !== TT.PARAGRAPH) break;
    if (new RegExp('^\\s*PROPOSAL', 'i').test(ch.asParagraph().getText())) break;
    var np = body.insertParagraph(at++, ch.asParagraph().copy());
    try {
      np.setSpacingBefore(0);
      for (var ci = 0; ci < np.getNumChildren(); ci++) { var ce = np.getChild(ci); if (ce.getType() === TT.INLINE_IMAGE) { var im = ce.asInlineImage(), iw = im.getWidth(), ih = im.getHeight(); im.setWidth(Math.round(iw * 0.45)); im.setHeight(Math.round(ih * 0.45)); } }
      if (np.getText().trim()) { np.setSpacingAfter(Math.min(4, np.getSpacingAfter() || 0)); np.editAsText().setFontSize(9); }
    } catch (eP) {}
  }
  // page 1 of Quote Program Form 1, up to and including the terms table
  var jf = pb.findText('johannarecalde@enrichla\\.org'), endIdx = pb.getNumChildren() - 1;
  if (jf) { var c = jf.getElement(), gd = 0; while (c.getParent() && c.getParent().getType() !== TT.BODY_SECTION && gd++ < 14) c = c.getParent(); endIdx = pb.getChildIndex(c); }
  for (var i = 0; i <= endIdx; i++) {
    var e = pb.getChild(i), ty = e.getType();
    try {
      if (ty === TT.PARAGRAPH) body.appendParagraph(e.asParagraph().copy());
      else if (ty === TT.TABLE) body.appendTable(e.asTable().copy());
      else if (ty === TT.LIST_ITEM) body.appendListItem(e.asListItem().copy());
    } catch (eC) {}
  }
  // the one empty paragraph that clear() leaves sits right after the masthead
  try { var lead = body.getChild(at); if (lead.getType() === TT.PARAGRAPH && !lead.asParagraph().getText().trim() && body.getNumChildren() > at + 1) lead.removeFromParent(); } catch (eL) {}
  // quote wording -> invoice wording
  [['^QUOTE$', 'INVOICE'], ['QUOTE NUMBER', 'INVOICE NUMBER'], ['\\{\\{\\s*Quote\\s*\\\\?#\\s*\\}\\}', '{{INVOICE #}}'], ['DATE OF ISSUE', 'INVOICE DATE'], ['\\{\\{\\s*Date\\s*\\}\\}', '{{INVOICE DATE}}'],
   ['QUOTE TOTAL', 'AMOUNT DUE'], ['\\{\\{\\s*Total\\s*\\}\\}', '{{TOTAL}}'],
   ['Purchase Orders have to be issued\\s*before\\s*services can begin\\.', 'Please include the invoice number with your payment. Payment is due by the due date shown above ({{TERMS}}).']
  ].forEach(function (r) { try { body.replaceText(r[0], r[1]); } catch (eR) {} });
  // more lines under the invoice date: due date, PO number, quote number, terms (same look as the existing label / value pairs)
  try {
    var lf = body.findText('INVOICE DATE'), vf = body.findText('\\{\\{INVOICE DATE\\}\\}');
    if (lf && vf) {
      var lt = lf.getElement().asText(), lAttr = lt.getAttributes(lf.getStartOffset());
      var vt = vf.getElement().asText(), vAttr = vt.getAttributes(vf.getStartOffset()), pos = vf.getEndOffsetInclusive() + 1;
      [['\nDUE DATE  ', 'L'], ['{{DUE DATE}}', 'V'], ['\nPO #  ', 'L'], ['{{PO #}}', 'V'], ['\nQUOTE #  ', 'L'], ['{{QUOTE #}}', 'V'], ['\nTERMS  ', 'L'], ['{{TERMS}}', 'V']].forEach(function (pc) {
        vt.insertText(pos, pc[0]);
        try { vt.setAttributes(pos, pos + pc[0].length - 1, pc[1] === 'L' ? lAttr : vAttr); } catch (eA) {}
        pos += pc[0].length;
      });
    }
  } catch (eX) {}
  _acctInvSqueeze_(body);
  try { body.appendPageBreak(); } catch (ePB) {}  // page break after the terms (removed again on a finished invoice when nothing follows it, so no blank page 2)
  tgt.saveAndClose();
}
function _acctInvFill_(scope, key, val) {
  // Inserts the value as plain text right after the token, then deletes the token (so "$" and "\\" stay literal and the token's styling is kept)
  var pat = '(?i)\\{\\{\\s*' + key.split(' ').join('[ _]*') + '\\s*\\}\\}', v = String(val == null ? '' : val), guard = 0, f;
  while ((f = scope.findText(pat)) && guard++ < 200) {
    var t = f.getElement().asText(), st = f.getStartOffset(), en = f.getEndOffsetInclusive();
    if (v) t.insertText(en + 1, v);
    t.deleteText(st, en);
  }
}
function _acctInvDescription_(qo, q) {
  var out = [];
  try { _acctLines(q).forEach(function (l) { if (l.desc) out.push(String(l.desc).split(new RegExp('\\r?\\n'))[0]); }); } catch (e) {}
  if (!out.length) {
    var s = String(qo['Summary'] || qo['Scope'] || '').trim();
    if (s) out.push(s.substring(0, 600));
  }
  return out.join('\n');
}
// Builds the invoice Google Doc (from the invoice template when there is one) and its PDF in the invoice folder. Shared by create and edit.
function _acctInvMakeFiles_(c) {
  var cat = c.cat, site = c.site, num = c.num, q = c.q, qo = c.qo || {}, invDate = c.invDate, due = c.due, terms = c.terms, amount = c.amount;
  var itemLine = ''; try { itemLine = _acctLines(q).map(function (l) { return String(l.desc || '').split(new RegExp('\\r?\\n'))[0]; }).filter(String).join('; '); } catch (eIL) {}
  var p = { notes: c.notes || '' }, po = { 'PO #': c.poNum || '' };
  var billTo = c.billTo || site, billEmail = c.billEmail || '', desc = _acctInvDescription_(qo, q);
  var fmt = function (d) { return Utilities.formatDate(d, Session.getScriptTimeZone(), 'MMM d, yyyy'); };
    var folderId = ACCT_INV_SUB[cat] || ACCT_INV_FOLDER, folder = DriveApp.getFolderById(folderId);
    var name = num + ' - ' + site, tplId = _acctInvTemplateId_(c.form), usedTpl = false, docFile, doc;
    if (tplId) {
      try { docFile = DriveApp.getFileById(tplId).makeCopy(name + ' (invoice doc)', folder); doc = DocumentApp.openById(docFile.getId()); usedTpl = true; } catch (eT) { docFile = null; }
    }
    if (!usedTpl) {
      doc = DocumentApp.create(name + ' (invoice doc)');
      docFile = DriveApp.getFileById(doc.getId()); docFile.moveTo(folder);
      var b = doc.getBody();
      b.appendParagraph(ACCT_ORG_NAME).setHeading(DocumentApp.ParagraphHeading.HEADING2);
      b.appendParagraph('INVOICE {{INVOICE #}}').setHeading(DocumentApp.ParagraphHeading.TITLE);
      b.appendTable([['Invoice date', '{{INVOICE DATE}}'], ['Due date', '{{DUE DATE}}'], ['Terms', '{{TERMS}}'], ['Bill to', '{{BILL TO}}'], ['Quote #', '{{QUOTE #}}'], ['PO #', '{{PO #}}']]);
      b.appendParagraph('');
      b.appendParagraph('{{DESCRIPTION}}');
      b.appendParagraph('');
      b.appendParagraph('Amount due: {{AMOUNT}}').setBold(true);
      b.appendParagraph('Please remit payment by the due date and include the invoice number. Questions: ' + ACCT_ORG_EMAIL).setItalic(true);
    }
    var body = doc.getBody(), scopes = [body];
    try { if (doc.getHeader()) scopes.push(doc.getHeader()); } catch (eH) {}
    try { if (doc.getFooter()) scopes.push(doc.getFooter()); } catch (eF) {}
    var vals = { 'INVOICE #': num, 'INVOICE NUMBER': num, 'INVOICE DATE': fmt(invDate), 'DATE': fmt(invDate), 'DUE DATE': fmt(due), 'TERMS': terms,
      'BILL TO EMAIL': billEmail, 'BILL TO': billTo, 'SITE': site, 'SCHOOL': site, 'QUOTE #': q, 'PO #': String(po['PO #'] || ''), 'AMOUNT': _acctMoney(amount),
      'TOTAL': _acctMoney(amount), 'DESCRIPTION': desc, 'CATEGORY': cat, 'ORG': ACCT_ORG_NAME, 'NOTES': String(p.notes || ''),
      'CONTACT NAME': String(qo['Contact Name'] || ''), 'CONTACT EMAIL': billEmail, 'PHONE': '', 'ADDRESS': _acctSiteAddress_(site), 'SUMMARY': 'Invoice for quote ' + q,
      'ITEM LINE': itemLine || desc.split(new RegExp('\\r?\\n'))[0], 'ITEM DESCRIPTION': 'Invoice for quote ' + q + (po['PO #'] ? ' · PO ' + po['PO #'] : '') + (p.notes ? '\n' + String(p.notes) : ''), 'ITEM AMOUNT': _acctMoney(amount) };
    scopes.forEach(function (sc) { Object.keys(vals).forEach(function (k) { _acctInvFill_(sc, k, vals[k]); }); });
    if (usedTpl) { scopes.forEach(function (sc) { try { sc.replaceText('\\{\\{[^}]*\\}\\}', ''); } catch (eW) {} }); try { _acctInvTrimTail_(body); } catch (eTT) {} }
    doc.saveAndClose();
    var pdfBlob = DriveApp.getFileById(docFile.getId()).getAs('application/pdf').setName(name + '.pdf');
    var pdfFile = folder.createFile(pdfBlob);
  return { docFile: docFile, pdfFile: pdfFile, usedTpl: usedTpl, folder: folder };
}
function _acctInvFileIdFromUrl_(u) { var m = new RegExp('/d/([a-zA-Z0-9_-]+)').exec(String(u || '')) || new RegExp('[?&]id=([a-zA-Z0-9_-]+)').exec(String(u || '')); return m ? m[1] : ''; }
function _acctInvTrash_(u) { var id = _acctInvFileIdFromUrl_(u); if (!id) return; try { DriveApp.getFileById(id).setTrashed(true); } catch (e) {} }
function _acctInvParseNotes_(n) {
  var s = String(n || ''), m = new RegExp('^Doc: (\\S+)(?: \\| ([\\s\\S]*))?$').exec(s);
  return m ? { doc: m[1], note: m[2] || '' } : { doc: '', note: s };
}
// Edit an invoice: dates, terms, amount, who it is billed to, payments, note. Optionally rebuild the Doc + PDF with the new values.
function handleAcctInvUpdate(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var num = String(p.id || '').trim();
    var I = _acctSheet('Invoices'), im = _acctHdr(I), r = num ? _acctFind(I, im, 'Invoice #', num) : 0;
    if (!r) return { ok: false, error: 'That invoice was not found.' };
    var cur = _acctRowObj(I, r, im), tz = Session.getScriptTimeZone();
    var toDate = function (v) { if (v instanceof Date) return v; var m = new RegExp('^(\\d{4})-(\\d{2})-(\\d{2})').exec(String(v || '')); return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null; };
    var money = function (v, d) { if (v === undefined || v === null || v === '') return d; var n = Number(String(v).replace(new RegExp('[^0-9.\\-]', 'g'), '')); return isFinite(n) ? Math.round(n * 100) / 100 : d; };
    var amount = money(p.amount, Number(cur['Amount']) || 0);
    if (!(amount > 0)) return { ok: false, error: 'Enter an invoice amount above zero.' };
    var paid = money(p.amountPaid, Number(cur['Amount Paid']) || 0);
    if (paid < 0) return { ok: false, error: 'Amount paid cannot be negative.' };
    var balance = Math.round((amount - paid) * 100) / 100;
    var invDate = toDate(p.invoiceDate) || toDate(cur['Invoice Date']) || new Date();
    var terms = String(p.terms !== undefined && p.terms !== '' ? p.terms : (cur['Terms'] || 'Net 30')).substring(0, 40);
    var tm = new RegExp('(\\d+)').exec(terms), days = tm ? Math.min(Number(tm[1]), 365) : 30;
    var due = toDate(p.dueDate) || new Date(invDate.getTime()); if (!toDate(p.dueDate)) due.setDate(due.getDate() + days);
    var status = String(p.status || '').trim();
    if (!status) status = balance <= 0.005 ? 'Paid' : (paid > 0 ? 'Partial' : (/^(paid|partial)$/i.test(String(cur['Status'])) ? 'Sent' : String(cur['Status'] || 'Sent')));
    var billTo = p.billTo !== undefined ? String(p.billTo).trim() : String(cur['Bill To'] || ''), billEmail = p.billToEmail !== undefined ? String(p.billToEmail).trim() : String(cur['Bill To Email'] || '');
    if (billEmail && !new RegExp('^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$').test(billEmail)) return { ok: false, error: 'That email does not look right.' };
    var pn = _acctInvParseNotes_(cur['Notes']), note = p.notes !== undefined ? String(p.notes).trim() : pn.note, docUrl = pn.doc, pdfUrl = String(cur['PDF Link'] || ''), rebuilt = false, usedTpl = false;
    if (p.rebuild) {
      var q = String(cur['Quote #'] || '').trim(), qo = {}, Q = _acctSheet('Quotes'), qm = _acctHdr(Q), qr = q ? _acctFind(Q, qm, 'Quote #', q) : 0;
      if (qr) qo = _acctRowObj(Q, qr, qm);
      var mk = _acctInvMakeFiles_({ cat: String(cur['Category'] || ''), site: String(cur['Site'] || ''), num: num, q: q, qo: qo, poNum: String(cur['PO #'] || ''), invDate: invDate, due: due, terms: terms, amount: amount, notes: note, billTo: billTo, billEmail: billEmail, form: String(p.form || '') });
      _acctInvTrash_(docUrl); _acctInvTrash_(pdfUrl);
      docUrl = mk.docFile.getUrl(); pdfUrl = mk.pdfFile.getUrl(); rebuilt = true; usedTpl = mk.usedTpl;
    }
    _acctSet(I, r, im, { 'Invoice Date': invDate, 'Due Date': due, 'Terms': terms, 'Amount': amount, 'Amount Paid': paid, 'Balance': balance, 'Status': status,
      'Bill To': billTo, 'Bill To Email': billEmail, 'PDF Link': pdfUrl, 'Notes': (docUrl ? 'Doc: ' + docUrl + (note ? ' | ' + note : '') : note) });
    try { logActivity(p.actor || '', 'edited invoice', num, 'invoice', ''); } catch (eL) {}
    SpreadsheetApp.flush();
    return { ok: true, invoice: num, status: status, balance: balance, rebuilt: rebuilt, usedTemplate: usedTpl, pdf: pdfUrl };
  } catch (e) { return { ok: false, error: e.message }; }
  finally { lock.releaseLock(); }
}
// Delete an invoice: its row goes, its Doc and PDF go to the Drive trash (recoverable for 30 days), and the purchase order is freed so a new invoice can be made.
function handleAcctInvDelete(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var num = String(p.id || '').trim();
    var I = _acctSheet('Invoices'), im = _acctHdr(I), r = num ? _acctFind(I, im, 'Invoice #', num) : 0;
    if (!r) return { ok: false, error: 'That invoice was not found (it may already be deleted).' };
    var cur = _acctRowObj(I, r, im), pn = _acctInvParseNotes_(cur['Notes']), freed = '';
    try {
      var P = _acctSheet('Purchase Orders and Approvals'), pm = _acctHdr(P), pr = _acctFind(P, pm, 'Invoice #', num);
      if (pr) { _acctSet(P, pr, pm, { 'Invoice #': '', 'Status': 'Open' }); freed = String(_acctRowObj(P, pr, pm)['PO #'] || ''); }
    } catch (eP) {}
    I.deleteRow(r);
    _acctInvTrash_(pn.doc); _acctInvTrash_(cur['PDF Link']);
    try { logActivity(p.actor || '', 'deleted invoice', num, 'invoice', ''); } catch (eL) {}
    SpreadsheetApp.flush();
    return { ok: true, invoice: num, freedPo: freed };
  } catch (e) { return { ok: false, error: e.message }; }
  finally { lock.releaseLock(); }
}
function handleAcctPoInvoice(p) {
  if (!_acctLevelOk(p)) return { ok: false, error: 'Not authorized.' };
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var rid = String(p.id || '').trim();
    var P = _acctSheet('Purchase Orders and Approvals'), pm = _acctHdr(P), pr = rid ? _acctFind(P, pm, 'Record ID', rid) : 0;
    if (!pr) return { ok: false, error: 'That purchase order was not found.' };
    var po = _acctRowObj(P, pr, pm);
    if (String(po['Invoice #'] || '').trim()) return { ok: false, error: 'Invoice ' + po['Invoice #'] + ' was already created for this purchase order.' };
    var q = String(po['Quote #'] || '').trim(), site = String(po['Site'] || ''), cat = String(po['Category'] || '');
    var amount = Number(String(p.amount != null && p.amount !== '' ? p.amount : po['Amount']).replace(new RegExp('[^0-9.\\-]', 'g'), ''));
    if (!isFinite(amount) || amount <= 0) return { ok: false, error: 'Enter an invoice amount above zero.' };
    var qo = {}, Q = _acctSheet('Quotes'), qm = _acctHdr(Q), qr = q ? _acctFind(Q, qm, 'Quote #', q) : 0;
    if (qr) qo = _acctRowObj(Q, qr, qm);
    var tz = Session.getScriptTimeZone(), d0 = new Date(), md = new RegExp('^(\\d{4})-(\\d{2})-(\\d{2})$').exec(String(p.invoiceDate || ''));
    var invDate = md ? new Date(Number(md[1]), Number(md[2]) - 1, Number(md[3])) : new Date(d0.getFullYear(), d0.getMonth(), d0.getDate());
    var terms = String(p.terms || 'Net 30').substring(0, 40), tm = new RegExp('(\\d+)').exec(terms), days = tm ? Math.min(Number(tm[1]), 365) : 30;
    var due = new Date(invDate.getTime()); due.setDate(due.getDate() + days);
    var I = _acctSheet('Invoices'), im = _acctHdr(I);
    var num = String(p.number || '').trim() || _acctNext('INV', I, im, 'Invoice #');
    if (_acctFind(I, im, 'Invoice #', num)) return { ok: false, error: 'Invoice number ' + num + ' is already used.' };
    var mkf = _acctInvMakeFiles_({ cat: cat, site: site, num: num, q: q, qo: qo, poNum: String(po['PO #'] || ''), invDate: invDate, due: due, terms: terms, amount: amount, notes: String(p.notes || ''), billTo: site, billEmail: String(qo['Contact Email'] || ''), form: String(p.form || '') });
    var docFile = mkf.docFile, pdfFile = mkf.pdfFile, usedTpl = mkf.usedTpl, folder = mkf.folder, billTo = site, billEmail = String(qo['Contact Email'] || '');
    try {
    _acctPut(I, _acctNextRow(I), im, {
      'Invoice #': num, 'Invoice Date': invDate, 'Due Date': due, 'Quote #': q, 'PO #': String(po['PO #'] || ''), 'Site': site, 'Category': cat,
      'Bill To': billTo, 'Bill To Email': billEmail, 'Amount': amount, 'Amount Paid': 0, 'Balance': amount, 'Status': 'Sent', 'Terms': terms,
      'PDF Link': pdfFile.getUrl(), 'Notes': 'Doc: ' + docFile.getUrl() + (p.notes ? ' | ' + String(p.notes) : '')
    });
    _acctSet(P, pr, pm, { 'Invoice #': num, 'Status': 'Invoiced' });
    } catch (eW) { try { pdfFile.setTrashed(true); docFile.setTrashed(true); } catch (eX) {} throw eW; }
    SpreadsheetApp.flush();
    return { ok: true, invoice: num, pdf: pdfFile.getUrl(), doc: docFile.getUrl(), usedTemplate: usedTpl, folder: folder.getUrl() };
  } catch (e) { return { ok: false, error: e.message }; }
  finally { lock.releaseLock(); }
}


// ── CUSTOM FILTERS ───────────────────────────────────────────────────────────
// "Main Filter" holds one row per saved list: the rules in plain English and as
// data, plus the exact names picked (by email). "Sheets" lists the databases a
// filter can be built on. Every Level 1-2 user sees every list (v12.163); and
// can change it (v12.164); only the maker or Level 1 can delete one. Delete only marks the row, so a list can be brought back.
var CF_TAB = 'Main Filter';
var CF_SHEETS_TAB = 'Sheets';
var CF_HEADERS = ['ID', 'Name', 'Simple Filter', 'Combined Filter', 'Sheet', 'Rules', 'Members',
  'Member Count', 'Created By', 'Shared', 'Updated', 'Deleted', 'Special Notes 1', 'Special Notes 2', 'Special Notes 3', 'Snapshot', 'History Of', 'Data As Of'];
// A readable record, one row per person, of each historical list
var CF_HIST_TAB = 'History';
var CF_HIST_HEADERS = ['List ID', 'List Name', 'Data As Of', 'Email', 'Name', 'Role', 'Ranger Number', 'Schools', 'Other Details'];

function _cfTab(ss, name, headers) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  var cur = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0].map(String);
  var missing = headers.filter(function(h) { return cur.indexOf(h) === -1; });
  if (missing.length) {
    var start = (cur.length === 1 && cur[0] === '') ? 1 : cur.length + 1;
    if (sh.getMaxColumns() < start + missing.length - 1) sh.insertColumnsAfter(sh.getMaxColumns(), start + missing.length - 1 - sh.getMaxColumns());
    sh.getRange(1, start, 1, missing.length).setValues([missing]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}
function _cfRead(sh) {
  var data = sh.getDataRange().getValues();
  var h = data[0].map(String), rows = [];
  for (var r = 1; r < data.length; r++) {
    if (!data[r].join('')) continue;
    var o = { _row: r + 1, _raw: data[r] };
    h.forEach(function(k, i) { o[k] = data[r][i]; });
    rows.push(o);
  }
  return { h: h, rows: rows };
}
function _cfActor(p) {
  var me = _subActor(p, _subPeople());
  if (_ivStaffLevel(me.email) > 2) throw new Error('Custom filters are for Access Level 1-2 only.');
  me.lvl = _ivStaffLevel(me.email);
  return me;
}
function _cfOwner(row) { return String(row['Created By'] || '').trim().toLowerCase(); }
// _cfActor has already turned away everyone outside Levels 1-2
function _cfCanSee(me, row) { return me.lvl <= 2; }
function _cfCanEdit(me, row) { return me.lvl <= 2; }
function _cfCanDelete(me, row) { return me.lvl <= 1 || _cfOwner(row) === me.email; }
// Stops typed text from being read by Sheets as a formula
function _cfText(v, max) {
  v = String(v == null ? '' : v).slice(0, max || 45000);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
function _cfOut(me, row) {
  var rules = {};
  try { rules = JSON.parse(String(row['Rules'] || '{}')); } catch (e) {}
  var u = row['Updated'], hist = !!String(row['History Of'] || ''), asOf = row['Data As Of'] || u;
  var snap = [];
  if (hist) { try { snap = JSON.parse(String(row['Snapshot'] || '[]')); } catch (e) {} }
  return {
    history: hist, snapshot: snap, asOf: asOf instanceof Date ? asOf.toISOString() : String(asOf || ''),
    id: String(row['ID']), name: String(row['Name'] || ''), sheet: String(row['Sheet'] || 'Humans'),
    simple: String(row['Simple Filter'] || ''), combined: String(row['Combined Filter'] || ''), rules: rules,
    members: String(row['Members'] || '').split(',').map(function(x) { return x.trim().toLowerCase(); }).filter(String),
    notes: [1, 2, 3].map(function(n) { return String(row['Special Notes ' + n] || ''); }),
    createdBy: _cfOwner(row), shared: true, canEdit: _cfCanEdit(me, row), canDelete: _cfCanDelete(me, row),
    updated: u instanceof Date ? u.toISOString() : String(u || '')
  };
}
function _cfSeedSheets(ss) {
  var sh = _cfTab(ss, CF_SHEETS_TAB, ['ID', 'Name']);
  if (!_cfRead(sh).rows.some(function(r) { return String(r.Name).trim() === 'Humans'; })) sh.appendRow(['SH1', 'Humans']);
}
function handleGetCustomFilters(p) {
  try {
    var me = _cfActor(p);
    var ss = SpreadsheetApp.openById(CFILTERS_ID);
    _cfSeedSheets(ss);
    var t = _cfRead(_cfTab(ss, CF_TAB, CF_HEADERS));
    return { ok: true, filters: t.rows.filter(function(r) {
      return r['ID'] && !String(r['Deleted'] || '') && _cfCanSee(me, r);
    }).map(function(r) { return _cfOut(me, r); }) };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleSaveCustomFilter(p) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { ok: false, error: 'Busy, try again in a moment.' };
  try {
    var me = _cfActor(p);
    var name = String(p.name || '').trim().slice(0, 80);
    if (!name) return { ok: false, error: 'Give the list a name.' };
    var members = (p.members || []).map(function(x) { return String(x).trim().toLowerCase(); }).filter(String);
    if (!members.length) return { ok: false, error: 'Tick at least one name.' };
    var joined = members.join(',');
    var rules = JSON.stringify(p.rules || {});
    if (joined.length > 45000 || rules.length > 45000) return { ok: false, error: 'That list is too long to store.' };

    var ss = SpreadsheetApp.openById(CFILTERS_ID);
    _cfSeedSheets(ss);
    var sh = _cfTab(ss, CF_TAB, CF_HEADERS);
    var t = _cfRead(sh);
    var row = null;
    if (p.id) {
      row = t.rows.filter(function(r) { return String(r['ID']) === String(p.id); })[0];
      if (!row || String(row['Deleted'] || '')) return { ok: false, error: 'That list no longer exists.' };
      if (!_cfCanEdit(me, row)) return { ok: false, error: 'Only Access Level 1-2 can change lists.' };
      if (String(row['History Of'] || '')) return { ok: false, error: 'A historical list is frozen. Duplicate it instead.' };
    }
    var clash = t.rows.some(function(r) {
      return r !== row && !String(r['Deleted'] || '') && _cfOwner(r) === (row ? _cfOwner(row) : me.email) &&
        String(r['Name']).trim().toLowerCase() === name.toLowerCase();
    });
    if (clash) return { ok: false, error: 'There is already a list called ' + name + '.' };

    var id = row ? String(row['ID']) : 'CF' + Utilities.getUuid().replace(/-/g, '').slice(0, 8);
    var values = {
      'ID': id, 'Name': _cfText(name), 'Simple Filter': _cfText(p.simple), 'Combined Filter': _cfText(p.combined),
      'Sheet': 'Humans', 'Rules': rules, 'Members': _cfText(joined), 'Member Count': members.length,
      'Created By': row ? row['Created By'] : me.email, 'Shared': 'Yes', 'Updated': new Date(), 'Deleted': ''
    };
    // An app that has not updated yet sends no notes: leave the stored ones alone
    if (p.notes) [0, 1, 2].forEach(function(i) { values['Special Notes ' + (i + 1)] = _cfText(String(p.notes[i] || '').trim(), 5000); });
    var snapJson = JSON.stringify(p.snapshot || []);
    values['Snapshot'] = snapJson.length > 45000 ? '[]' : snapJson;
    values['Data As Of'] = values['Updated'];
    var history = (row && p.keepOld) ? _cfKeepOld(me, ss, sh, t, row) : null;
    var out = t.h.map(function(k, i) { return values.hasOwnProperty(k) ? values[k] : (row ? row._raw[i] : ''); });
    var at = row ? row._row : sh.getLastRow() + 1;
    sh.getRange(at, 1, 1, out.length).setValues([out]);
    var saved = {};
    // Sheets hides the apostrophe _cfText adds, so the reply must not show it either
    t.h.forEach(function(k, i) { saved[k] = typeof out[i] === 'string' ? out[i].replace(/^'(?=[=+\-@])/, '') : out[i]; });
    saved['Name'] = name;
    return { ok: true, filter: _cfOut(me, saved), history: history };
  } catch (e) { return { ok: false, error: e.message }; }
  finally { lock.releaseLock(); }
}
// Copies the list as it stood, with the details saved at that time, before it is overwritten
function _cfKeepOld(me, ss, sh, t, row) {
  var when = row['Data As Of'] || row['Updated'] || new Date();
  var stamp = Utilities.formatDate(new Date(when), 'America/Los_Angeles', 'MMM d, yyyy h:mm a');
  var id = 'CFH' + Utilities.getUuid().replace(/-/g, '').slice(0, 8);
  var name = String(row['Name']).slice(0, 80) + ' (' + stamp + ')';
  var changes = { 'ID': id, 'Name': _cfText(name), 'History Of': String(row['ID']), 'Data As Of': when };
  var out = t.h.map(function(k, i) {
    if (changes.hasOwnProperty(k)) return changes[k];
    var v = row._raw[i];
    return (typeof v === 'string' && k !== 'Rules' && k !== 'Snapshot') ? _cfText(v) : v;
  });
  sh.getRange(sh.getLastRow() + 1, 1, 1, out.length).setValues([out]);
  var snap = [];
  try { snap = JSON.parse(String(row['Snapshot'] || '[]')); } catch (e) {}
  if (snap.length) {
    var hs = _cfTab(ss, CF_HIST_TAB, CF_HIST_HEADERS);
    var rows = snap.map(function(x) {
      return [id, _cfText(name), when].concat([0, 1, 2, 3, 4, 5].map(function(i) { return _cfText(x[i], 5000); }));
    });
    var start = hs.getLastRow() + 1;
    if (hs.getMaxRows && hs.getMaxRows() < start + rows.length - 1) hs.insertRowsAfter(hs.getMaxRows(), start + rows.length - 1 - hs.getMaxRows());
    hs.getRange(start, 1, rows.length, rows[0].length).setValues(rows);
  }
  var copy = {};
  t.h.forEach(function(k, i) { copy[k] = typeof out[i] === 'string' ? out[i].replace(/^'(?=[=+\-@])/, '') : out[i]; });
  return _cfOut(me, copy);
}
function handleDeleteCustomFilter(p) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { ok: false, error: 'Busy, try again in a moment.' };
  try {
    var me = _cfActor(p);
    var sh = _cfTab(SpreadsheetApp.openById(CFILTERS_ID), CF_TAB, CF_HEADERS);
    var t = _cfRead(sh);
    var row = t.rows.filter(function(r) { return String(r['ID']) === String(p.id || ''); })[0];
    if (!row) return { ok: false, error: 'List not found.' };
    if (!_cfCanDelete(me, row)) return { ok: false, error: 'Only the person who made this list, or Level 1, can delete it.' };
    sh.getRange(row._row, t.h.indexOf('Deleted') + 1).setValue(new Date());
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
  finally { lock.releaseLock(); }
}


// ── WEBSITE (content for the public site) ────────────────────────────────────
// The "Website" sheet holds everything the public website shows. Level 1 always
// has access; Level 2 only when "Website" is switched on for Level 2 in Settings
// (Nav Visibility). Level 3 never. Deleting only fills in the Deleted column.
// Nothing here is written to the Activity feed, because Rangers can read that.
const WEBSITE_ID = '1uhOTrwkug--OPoP7EorU63E_cD0qEYCWPdiV4I9n6c8';
const WEB_PHOTO_FOLDERS = { page: '18Wt0rBECLnLkNRp6Xd64x2DBMyu9Oxq0', story: '1sGxFtqEv7xqg7KW3GsxMZfzACLWGXhJt', school: '11snFTxZjJoGGWK_5yE6XuQbEBsCFVUG1' };
const WEB_LAYOUTS = ['Big statement', 'Text', 'Text with photo', 'Wide photo', 'Photo gallery', 'Numbers', 'Stories', 'Questions', 'School finder', 'Call to action'];
// Each field: its kind, or the list of values it accepts
const WEB_TABS = {
  Settings:  { pre: 'ST', name: 'Setting', fixed: true, f: { 'Value': 'text' } },
  Pages:     { pre: 'PG', name: 'Page Name', f: { 'Page Name': 'text', 'Web Address': 'slug', 'Show On Site': 'bool', 'In Menu': 'bool', 'Menu Order': 'int', 'Headline': 'text', 'Intro': 'text', 'Main Photo': 'photo', 'Button Text': 'text', 'Button Link': 'link', 'Search Title': 'text', 'Search Description': 'text', 'Notes': 'text' } },
  Sections:  { pre: 'SC', name: 'Heading', f: { 'Page': 'page', 'Order': 'int', 'Show On Site': 'bool', 'Layout': WEB_LAYOUTS, 'Heading': 'text', 'Text': 'text', 'Photo': 'photo', 'Button Text': 'text', 'Button Link': 'link', 'Notes': 'text' } },
  Stories:   { pre: 'SY', name: 'Title', f: { 'Title': 'text', 'Status': ['Draft', 'Ready', 'Published'], 'Story Date': 'date', 'School': 'text', 'Summary': 'text', 'Story': 'text', 'Main Photo': 'photo', 'More Photos': 'photos', 'Written By': 'text', 'Feature On Home': 'bool', 'Web Address': 'slug', 'Notes': 'text' } },
  Photos:    { pre: 'PH', name: 'Name', f: { 'Name': 'text', 'Description': 'text', 'School': 'text', 'Show On Site': 'bool', 'Faces Checked': 'bool', 'Credit': 'text', 'Notes': 'text' } },
  Numbers:   { pre: 'NU', name: 'Label', f: { 'Label': 'text', 'Number': 'text', 'Source': ['Typed', 'Live: active schools'], 'Order': 'int', 'Show On Site': 'bool', 'Notes': 'text' } },
  Questions: { pre: 'QU', name: 'Question', f: { 'Question': 'text', 'Answer': 'text', 'For': ['Everyone', 'Schools', 'Donors', 'Rangers'], 'Order': 'int', 'Show On Site': 'bool' } }
};

function _webActor(p) {
  var me = _subActor(p, _subPeople());
  var lvl = _ivStaffLevel(me.email), ok = lvl === 1;
  if (lvl === 2) {
    var s = JSON.parse(PropertiesService.getScriptProperties().getProperty('app_settings') || '{}');
    var on = (s.navVisibility || {})['2'];
    ok = Array.isArray(on) && on.indexOf('website') > -1;
  }
  if (!ok) throw new Error('You do not have access to the Website tab.');
  return me;
}
function _webRead(ss, tab) {
  var sh = ss.getSheetByName(tab);
  if (!sh) throw new Error('The Website sheet has no "' + tab + '" tab.');
  var data = sh.getDataRange().getDisplayValues();
  var h = data[0].map(function(x) { return String(x).trim(); }), rows = [], free = 0;
  if (h.indexOf('ID') === -1) throw new Error('The "' + tab + '" tab has no ID column.');
  // Checkbox columns make empty rows look filled, so a row counts only when it has an ID
  for (var r = 1; r < data.length; r++) {
    var o = { _row: r + 1 };
    h.forEach(function(k, i) { if (k) o[k] = data[r][i]; });
    if (String(o.ID).trim()) rows.push(o); else if (!free) free = r + 1;
  }
  return { sh: sh, h: h, rows: rows, free: free || data.length + 1 };
}
function _webOut(tab, row) {
  var o = { ID: row.ID, Updated: row.Updated || '', 'Updated By': row['Updated By'] || '' };
  if (tab === 'Settings') { o.Setting = row.Setting; o['What It Does'] = row['What It Does']; }
  if (tab === 'Photos') o.Photo = row.Photo;
  Object.keys(WEB_TABS[tab].f).forEach(function(k) {
    o[k] = WEB_TABS[tab].f[k] === 'bool' ? String(row[k]).toUpperCase() === 'TRUE' : String(row[k] || '');
  });
  return o;
}
function _webClean(kind, v, field) {
  if (kind === 'bool') return v === true || String(v).toUpperCase() === 'TRUE';
  v = String(v == null ? '' : v).trim();
  if (v.length > 40000) throw new Error(field + ' is too long.');
  if (Array.isArray(kind)) { if (kind.indexOf(v) === -1) throw new Error('Choose a ' + field + ' from the list.'); return v; }
  if (!v) return '';
  if (kind === 'int') { var n = Math.round(Number(v)); if (!isFinite(n)) throw new Error(field + ' must be a number.'); return n; }
  if (kind === 'date') { if (!/^\d{4}-\d\d-\d\d$/.test(v)) throw new Error(field + ' must be a date.'); return v; }
  if (kind === 'slug') return '/' + v.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9\/]+/g, '-').replace(/\/+/g, '/').replace(/^[-\/]+|[-\/]+$/g, '');
  if (kind === 'link' && !/^(https:\/\/|mailto:|tel:|\/|#)/i.test(v)) throw new Error(field + ' must start with https:// or / or #');
  if (kind === 'photo' && !/^https:\/\//i.test(v)) throw new Error(field + ' must be a photo from the library.');
  if (kind === 'photos') return v.split(/\s+/).filter(function(u) { return /^https:\/\//i.test(u); }).join('\n');
  return v;
}
function _webPut(sh, row, col, kind, v) {
  var c = sh.getRange(row, col);
  if (kind === 'date') { c.setNumberFormat('yyyy-mm-dd').setValue(v); return; }
  if (typeof v !== 'string') { c.setValue(v); return; }
  if (/^[=+\-@]/.test(v)) { c.setNumberFormat('General').setValue("'" + v); return; }
  c.setNumberFormat('@').setValue(v);   // plain text, so "1/2" or "2010" stays as typed
}
function _webStamp(t, row, me) {
  var now = Utilities.formatDate(new Date(), 'America/Los_Angeles', 'yyyy-MM-dd HH:mm:ss');
  t.sh.getRange(row, t.h.indexOf('Updated') + 1).setNumberFormat('@').setValue(now);
  t.sh.getRange(row, t.h.indexOf('Updated By') + 1).setValue(me.email);
  return now;
}
function _webLog(ss, me, action, tab, id, name, changed, before) {
  try {
    var sh = ss.getSheetByName('Change Log');
    sh.appendRow([new Date(), me.email, action, tab, id, _cfText(name, 200), changed.join(', '), _cfText(JSON.stringify(before || {}), 45000)]);
  } catch (e) { Logger.log('website log: ' + e.message); }
}
function _webNextId(t, pre) {
  var max = 0;
  t.rows.forEach(function(r) { var m = String(r.ID).match(/(\d+)$/); if (m) max = Math.max(max, Number(m[1])); });
  return pre + ('00' + (max + 1)).slice(-Math.max(3, String(max + 1).length));
}
// Only files inside the Website Photos folders are ever switched between public and private
function _webPhotoFile(url) {
  var id = (String(url || '').match(/\/d\/([-\w]{20,})/) || [])[1];
  if (!id) return null;
  var f = DriveApp.getFileById(id), ps = f.getParents(), ours = Object.keys(WEB_PHOTO_FOLDERS).map(function(k) { return WEB_PHOTO_FOLDERS[k]; });
  while (ps.hasNext()) if (ours.indexOf(ps.next().getId()) > -1) return f;
  return null;
}
function _webSharePhoto(url, on) {
  var f = _webPhotoFile(url);
  if (!f) return;
  if (on) f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  else f.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.EDIT);
}
function _webActiveSchools() {
  var d = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites').getDataRange().getValues();
  var n = d[0].indexOf('Name'), t = d[0].indexOf('Type');
  return d.slice(1).filter(function(r) { var x = String(r[n]).trim(); return x && !/^test\b/i.test(x) && String(r[t]).trim() === 'Active Ranger Program'; }).length;
}
function _webLocked(fn) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { ok: false, error: 'Busy, try again in a moment.' };
  try { return fn(); } catch (e) { return { ok: false, error: e.message }; }
  finally { SpreadsheetApp.flush(); lock.releaseLock(); }
}
function handleGetWebsite(p) {
  try {
    _webActor(p);
    var ss = SpreadsheetApp.openById(WEBSITE_ID), out = { ok: true, tabs: {}, activeSchools: _webActiveSchools(), log: [] };
    Object.keys(WEB_TABS).forEach(function(tab) {
      out.tabs[tab] = _webRead(ss, tab).rows.filter(function(r) { return !String(r.Deleted || ''); }).map(function(r) { return _webOut(tab, r); });
    });
    var log = ss.getSheetByName('Change Log'), last = log.getLastRow();
    if (last > 1) {
      var from = Math.max(2, last - 29);
      out.log = log.getRange(from, 1, last - from + 1, 7).getDisplayValues().reverse();
    }
    return out;
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleSaveWebsite(p) {
  return _webLocked(function() {
    var me = _webActor(p), def = Object.prototype.hasOwnProperty.call(WEB_TABS, p.tab) ? WEB_TABS[p.tab] : null;
    if (!def) throw new Error('Unknown part of the website.');
    var ss = SpreadsheetApp.openById(WEBSITE_ID), t = _webRead(ss, p.tab), row = null;
    if (p.id) {
      row = t.rows.filter(function(r) { return r.ID === String(p.id) && !String(r.Deleted || ''); })[0];
      if (!row) throw new Error('That item no longer exists.');
      if (String(row.Updated || '') !== String(p.was || '')) throw new Error('Someone else changed this. Refresh and try again.');
    } else if (def.fixed) throw new Error('Settings can be changed but not added here.');
    var before = row ? _webOut(p.tab, row) : {}, next = {}, vals = p.values || {}, changed = [];
    Object.keys(def.f).forEach(function(k) {
      next[k] = Object.prototype.hasOwnProperty.call(vals, k) ? _webClean(def.f[k], vals[k], k)
        : row ? before[k] : def.f[k] === 'bool' ? false : Array.isArray(def.f[k]) ? def.f[k][0] : '';
      if (!row || String(next[k]) !== String(before[k])) changed.push(k);
    });
    if (!def.fixed && p.tab !== 'Sections' && !next[def.name]) throw new Error('Fill in ' + def.name + '.');
    if (p.tab === 'Settings' && / link$|^(Instagram|Facebook|YouTube|X)$/.test(row.Setting)) next.Value = _webClean('link', next.Value, row.Setting);
    if (p.tab === 'Sections' && !_webRead(ss, 'Pages').rows.some(function(r) { return r.ID === next.Page && !String(r.Deleted || ''); })) throw new Error('Choose the page this section belongs to.');
    if (p.tab === 'Photos') {
      if (!row) throw new Error('Upload the photo first.');
      if (next['Show On Site'] && !next['Faces Checked']) throw new Error("Check the photo for children's faces first, then tick Faces Checked.");
      if (next['Show On Site'] && !next.Description) throw new Error('Describe the photo first. Blind visitors and Google rely on it.');
    }
    if (p.tab === 'Stories') {
      if (!next['Web Address']) next['Web Address'] = _webClean('slug', next.Title, 'Web Address');
      if (next.Status === 'Published' && !next.Story) throw new Error('Write the story before you publish it.');
    }
    if (p.tab === 'Pages' && !next['Web Address']) next['Web Address'] = _webClean('slug', next['Page Name'], 'Web Address');
    if (def.f['Web Address'] && t.rows.some(function(r) { return r !== row && !String(r.Deleted || '') && r['Web Address'] === next['Web Address']; })) throw new Error('Another item already uses the web address ' + next['Web Address'] + '.');
    if (def.f['Web Address'] && row && next['Web Address'] !== before['Web Address'] && changed.indexOf('Web Address') === -1) changed.push('Web Address');
    if (row && !changed.length) return { ok: true, id: row.ID, item: before };
    // The photo's sharing changes first: if Drive refuses, nothing is recorded as public
    if (p.tab === 'Photos' && changed.indexOf('Show On Site') > -1) _webSharePhoto(row.Photo, next['Show On Site']);
    var at = row ? row._row : t.free, id = row ? row.ID : _webNextId(t, def.pre), was = {};
    if (!row) { if (at > t.sh.getMaxRows()) t.sh.insertRowsAfter(t.sh.getMaxRows(), 50); t.sh.getRange(at, t.h.indexOf('ID') + 1).setValue(id); }
    changed.forEach(function(k) {
      var c = t.h.indexOf(k);
      if (c === -1) throw new Error('The "' + p.tab + '" tab has no "' + k + '" column.');
      was[k] = row ? before[k] : '';
      _webPut(t.sh, at, c + 1, def.f[k], next[k]);
    });
    next.Updated = _webStamp(t, at, me); next['Updated By'] = me.email; next.ID = id;
    if (row) { if (p.tab === 'Settings') { next.Setting = row.Setting; next['What It Does'] = row['What It Does']; } if (p.tab === 'Photos') next.Photo = row.Photo; }
    _webLog(ss, me, row ? 'changed' : 'added', p.tab, id, next[def.name] || next.Layout || id, row ? changed : ['new'], row ? was : {});
    return { ok: true, id: id, item: next };
  });
}
function handleDeleteWebsite(p) {
  return _webLocked(function() {
    var me = _webActor(p), def = Object.prototype.hasOwnProperty.call(WEB_TABS, p.tab) ? WEB_TABS[p.tab] : null;
    if (!def || def.fixed) throw new Error('This cannot be deleted.');
    var ss = SpreadsheetApp.openById(WEBSITE_ID), t = _webRead(ss, p.tab);
    var row = t.rows.filter(function(r) { return r.ID === String(p.id || '') && !String(r.Deleted || ''); })[0];
    if (!row) throw new Error('That item no longer exists.');
    if (p.tab === 'Pages' && row['Web Address'] === '/') throw new Error('The home page cannot be deleted.');
    if (p.tab === 'Photos') _webSharePhoto(row.Photo, false);
    var now = _webStamp(t, row._row, me);
    t.sh.getRange(row._row, t.h.indexOf('Deleted') + 1).setNumberFormat('@').setValue(now);
    _webLog(ss, me, 'deleted', p.tab, row.ID, row[def.name] || row.Layout || row.ID, ['Deleted'], _webOut(p.tab, row));
    return { ok: true };
  });
}
// p.ids = every section of one page, in its new order
function handleOrderWebsite(p) {
  return _webLocked(function() {
    var me = _webActor(p), ss = SpreadsheetApp.openById(WEBSITE_ID), t = _webRead(ss, 'Sections'), c = t.h.indexOf('Order') + 1;
    var rows = t.rows.filter(function(r) { return r.Page === String(p.page || '') && !String(r.Deleted || ''); });
    var ids = (p.ids || []).map(String), have = rows.map(function(r) { return r.ID; });
    if (!ids.length || ids.slice().sort().join() !== have.slice().sort().join()) throw new Error('The sections changed. Refresh and try again.');
    rows.forEach(function(r) { t.sh.getRange(r._row, c).setValue(ids.indexOf(r.ID) + 1); });
    _webLog(ss, me, 'reordered', 'Sections', String(p.page), 'Page sections', ['Order'], { order: rows.slice().sort(function(a, b) { return a.Order - b.Order; }).map(function(r) { return r.ID; }) });
    return { ok: true };
  });
}
// New photos stay private until someone switches on Show On Site
function handleUploadWebsitePhoto(p) {
  return _webLocked(function() {
    var me = _webActor(p);
    if (!p.base64) throw new Error('Missing photo');
    if (!/^image\/(jpeg|png|webp|gif)$/i.test(p.mimeType || '')) throw new Error('Use a JPEG or PNG photo.');
    var name = String(p.name || p.filename || 'Photo').replace(/\.\w{2,5}$/, '').trim().slice(0, 120) || 'Photo';
    var ss = SpreadsheetApp.openById(WEBSITE_ID), t = _webRead(ss, 'Photos'), id = _webNextId(t, 'PH');
    var kind = Object.prototype.hasOwnProperty.call(WEB_PHOTO_FOLDERS, p.folder) ? p.folder : 'page';
    var ext = '.' + p.mimeType.split('/')[1].toLowerCase().replace('jpeg', 'jpg');
    var file = DriveApp.getFolderById(WEB_PHOTO_FOLDERS[kind]).createFile(Utilities.newBlob(Utilities.base64Decode(p.base64), p.mimeType, id + ' ' + name + ext));
    var url = 'https://lh3.googleusercontent.com/d/' + file.getId(), at = t.free;
    if (at > t.sh.getMaxRows()) t.sh.insertRowsAfter(t.sh.getMaxRows(), 50);
    var put = { 'ID': id, 'Name': _cfText(name, 120), 'Photo': url, 'School': _cfText(p.school, 200), 'Show On Site': false, 'Faces Checked': false };
    Object.keys(put).forEach(function(k) { t.sh.getRange(at, t.h.indexOf(k) + 1).setValue(put[k]); });
    _webStamp(t, at, me);
    _webLog(ss, me, 'uploaded', 'Photos', id, name, ['new'], {});
    return { ok: true, url: url, id: id };
  });
}
// Small preview for library photos that are still private
function handleWebsiteThumb(p) {
  try {
    _webActor(p);
    var f = _webPhotoFile(p.url), b = f && f.getThumbnail();
    return b ? { ok: true, data: 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes()) } : { ok: false, error: 'No preview' };
  } catch (e) { return { ok: false, error: e.message }; }
}


// ── WEBSITE FEED (read by the public website) ────────────────────────────────
// Returns only what is switched on for the public: no Notes, no names of who edited,
// nothing hidden, deleted or in draft. The website sends a private key; only the
// key's fingerprint is kept here, so this file does not reveal it.
const WEB_FEED_FINGERPRINT = '95472281338f81110219c1b6d9951da564ec2c5ee4cd9c3bf4f5afdc49db55a8';

function _webFeedKeyOk(key) {
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(key || ''));
  return b.map(function(x) { return ('0' + (x & 255).toString(16)).slice(-2); }).join('') === WEB_FEED_FINGERPRINT;
}
// Public details of active schools only: [name, city, district]. Kept for 10 minutes.
function _webFeedSchools() {
  var c = CacheService.getScriptCache();
  try { var hit = c.get('web_feed_schools'); if (hit) return JSON.parse(hit); } catch (e) {}
  var d = SpreadsheetApp.openById(SITES_ID).getSheetByName('Sites').getDataRange().getDisplayValues();
  var at = {}; ['Name', 'City', 'District', 'Type'].forEach(function(k) { at[k] = d[0].map(function(x) { return String(x).trim(); }).indexOf(k); });
  var out = d.slice(1).filter(function(r) {
    var x = String(r[at.Name]).trim();
    return x && !/^test\b/i.test(x) && String(r[at.Type]).trim() === 'Active Ranger Program';
  }).map(function(r) { return [at.Name, at.City, at.District].map(function(i) { return i < 0 ? '' : String(r[i]).trim(); }); });
  try { c.put('web_feed_schools', JSON.stringify(out), 600); } catch (e2) {}
  return out;
}
function handlePublicWebsiteFeed(p) {
  try {
    if (!_webFeedKeyOk(p.key)) return { ok: false, error: 'Not allowed' };
    var ss = SpreadsheetApp.openById(WEBSITE_ID);
    var yes = function(v) { return String(v).trim().toUpperCase() === 'TRUE'; };
    var gone = function(r) { return !!String(r.Deleted || '').trim(); };
    var live = function(tab) { return _webRead(ss, tab).rows.filter(function(r) { return !gone(r); }); };
    var shown = function(tab) { return live(tab).filter(function(r) { return yes(r['Show On Site']); }); };
    var by = function(k) { return function(a, b) { return (Number(a[k]) || 0) - (Number(b[k]) || 0); }; };
    var t = function(v) { return String(v == null ? '' : v).trim(); };
    var fileId = function(u) { return (t(u).match(/\/d\/([-\w]{20,})/) || [])[1] || ''; };

    // A photo is public only when it is switched on and its faces are checked. "starter" marks the first
    // five photos while nobody has edited their row: the website has its own copies of those.
    var photos = {}, library = [];
    _webRead(ss, 'Photos').rows.forEach(function(r) {
      var id = fileId(r.Photo), on = yes(r['Show On Site']) && yes(r['Faces Checked']);
      if (!id) return;
      if (gone(r)) { if (!photos[id]) photos[id] = null; return; }
      var starter = !on && !t(r.Updated) && yes(r['Faces Checked']);
      var o = on || starter ? { id: r.ID, url: on ? 'https://lh3.googleusercontent.com/d/' + id : '', alt: t(r.Description), name: t(r.Name), school: t(r.School), credit: t(r.Credit) } : null;
      photos[id] = o;
      if (o) library.push(o);
    });
    var pic = function(u) { return photos[fileId(u)] || null; };

    var pages = shown('Pages').sort(by('Menu Order')).map(function(r) {
      return { id: r.ID, name: t(r['Page Name']), path: t(r['Web Address']) || '/', menu: yes(r['In Menu']), headline: t(r.Headline), intro: t(r.Intro), photo: pic(r['Main Photo']),
        button: t(r['Button Text']), link: t(r['Button Link']), title: t(r['Search Title']), desc: t(r['Search Description']), sections: [] };
    });
    var page = {}; pages.forEach(function(x) { page[x.id] = x; });
    shown('Sections').sort(by('Order')).forEach(function(r) {
      if (page[r.Page]) page[r.Page].sections.push({ layout: t(r.Layout), heading: t(r.Heading), text: t(r.Text), photo: pic(r.Photo), button: t(r['Button Text']), link: t(r['Button Link']) });
    });
    var schools = _webFeedSchools(), settings = {};
    live('Settings').forEach(function(r) { settings[t(r.Setting)] = t(r.Value); });
    return {
      ok: true, pages: pages, settings: settings, library: library, schools: schools,
      numbers: shown('Numbers').sort(by('Order')).map(function(r) { return { label: t(r.Label), number: r.Source === 'Live: active schools' ? String(schools.length) : t(r.Number) }; }),
      questions: shown('Questions').sort(by('Order')).map(function(r) { return { q: t(r.Question), a: t(r.Answer), who: t(r.For) }; }),
      stories: live('Stories').filter(function(r) { return t(r.Status) === 'Published'; }).map(function(r) {
        return { path: t(r['Web Address']), title: t(r.Title), date: t(r['Story Date']), school: t(r.School), summary: t(r.Summary), text: t(r.Story), photo: pic(r['Main Photo']),
          more: t(r['More Photos']).split(/\s+/).map(pic).filter(Boolean), by: t(r['Written By']), home: yes(r['Feature On Home']) };
      }).sort(function(a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; })
    };
  } catch (e) { Logger.log('website feed: ' + e.message); return { ok: false, error: 'The website content could not be read.' }; }
}


// ── MESSAGES ─────────────────────────────────────────────────────────────────
// One row per conversation. Name = subject, Response = the latest reply in plain
// words; Replies and Read hold the full thread and who has seen it. No email is
// ever sent: people see messages only when they open the app. Each person only
// gets the conversations they sent or received.
var MSG_HEADERS = ['ID', 'Name', 'To', 'From', 'Response', 'Message', 'Sent', 'Updated', 'Important', 'Replies', 'Read', 'Done By'];

function _msgSheet() {
  var ss = SpreadsheetApp.openById(MSGS_ID);
  var first = ss.getSheets()[0];
  return _cfTab(ss, first.getName(), MSG_HEADERS);
}
// Everyone with an Access Level. "limited" = Level 3 who is not a Master Ranger:
// they can message only Master Rangers, and never see other limited people (v12.161)
function _msgPeople() {
  var d = humansData(), h = d.h;
  var ei = h.indexOf('Email'), ai = h.indexOf('Access Level'), fi = h.indexOf('First Name'), li = h.indexOf('Last Name'), ni = h.indexOf('Name');
  var ri = h.indexOf('Role'), xi = h.indexOf('Role Additional');
  var out = {};
  for (var r = 1; r < d.data.length; r++) {
    var email = String(d.data[r][ei] || '').trim().toLowerCase();
    var lvl = String(d.data[r][ai] == null ? '' : d.data[r][ai]).trim();
    if (!email || lvl === '') continue;
    var name = (String(d.data[r][fi] || '') + ' ' + String(d.data[r][li] || '')).trim() || String(d.data[r][ni] || '').trim() || email;
    var master = /master[ _]*ranger/i.test((ri < 0 ? '' : d.data[r][ri]) + ',' + (xi < 0 ? '' : d.data[r][xi]));
    out[email] = { name: name, master: master, limited: parseFloat(lvl) >= 3 && !master };
  }
  return out;
}
function _msgActor(p) {
  var me = String(p.actor || '').trim().toLowerCase(), people = _msgPeople();
  if (!me || !people[me]) throw new Error('Litterae is for people with app access.');
  return { email: me, people: people, limited: people[me].limited };
}
// What a limited person is allowed to see of a conversation: no other limited people
function _msgView(me, m) {
  if (!me.limited) return m;
  var ok = function(e) { return e === me.email || !(me.people[e] && me.people[e].limited); };
  m.to = m.to.filter(ok);
  m.replies = m.replies.filter(function(x) { return ok(x.by); });
  m.done = m.done.filter(ok);
  var read = {};
  Object.keys(m.read).forEach(function(e) { if (ok(e)) read[e] = m.read[e]; });
  m.read = read;
  return m;
}
function _msgList(v) { return String(v || '').split(',').map(function(x) { return x.trim().toLowerCase(); }).filter(String); }
function _msgJson(v, dflt) { try { return JSON.parse(String(v || '')) || dflt; } catch (e) { return dflt; } }
function _msgIso(v) { return v instanceof Date ? v.toISOString() : String(v || ''); }
function _msgMine(me, row) { return String(row['From']).trim().toLowerCase() === me || _msgList(row['To']).indexOf(me) !== -1; }
function _msgOut(row) {
  return {
    id: String(row['ID']), subject: String(row['Name'] || ''), to: _msgList(row['To']), from: String(row['From'] || '').trim().toLowerCase(),
    body: String(row['Message'] || ''), sent: _msgIso(row['Sent']), updated: _msgIso(row['Updated'] || row['Sent']),
    important: String(row['Important']) === 'Yes', replies: _msgJson(row['Replies'], []),
    read: _msgJson(row['Read'], {}), done: _msgList(row['Done By'])
  };
}
function _msgWrite(sh, h, rowNum, raw, changes) {
  var out = h.map(function(k, i) { return changes.hasOwnProperty(k) ? changes[k] : (raw ? raw[i] : ''); });
  // typed text must never be read by Sheets as a formula
  ['Name', 'Message', 'Response'].forEach(function(k) {
    var i = h.indexOf(k);
    // the leading apostrophe (hidden by Sheets) keeps "1/2" from becoming a date and "=..." a formula
    if (i !== -1 && out[i] !== '') out[i] = "'" + String(out[i]).slice(0, 45000);
  });
  sh.getRange(rowNum, 1, 1, out.length).setValues([out]);
  var saved = {};
  h.forEach(function(k, i) { saved[k] = typeof out[i] === 'string' ? out[i].replace(/^'/, '') : out[i]; });
  return _msgOut(saved);
}
function handleGetMessages(p) {
  try {
    var me = _msgActor(p);
    var t = _cfRead(_msgSheet());
    var list = t.rows.filter(function(r) { return r['ID'] && _msgMine(me.email, r); }).map(function(r) { return _msgView(me, _msgOut(r)); })
      .sort(function(a, b) { return a.updated < b.updated ? 1 : -1; }).slice(0, 200);
    var people = Object.keys(me.people).filter(function(e) { return !me.limited || me.people[e].master; })
      .map(function(e) { return { email: e, name: me.people[e].name, master: me.people[e].master }; })
      .sort(function(a, b) { return a.name.localeCompare(b.name); });
    return { ok: true, messages: list, people: people };
  } catch (e) { return { ok: false, error: e.message }; }
}
function handleSendMessage(p) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { ok: false, error: 'Busy, try again in a moment.' };
  try {
    var me = _msgActor(p);
    var to = (p.to || []).map(function(x) { return String(x).trim().toLowerCase(); })
      .filter(function(x, i, a) { return me.people[x] && (!me.limited || me.people[x].master) && x !== me.email && a.indexOf(x) === i; });
    var subject = String(p.subject || '').trim().slice(0, 100);
    var body = String(p.body || '').trim().slice(0, 4000);
    if (!to.length) return { ok: false, error: me.limited ? 'Choose a Master Ranger.' : 'Choose who it is for.' };
    if (!subject && !body) return { ok: false, error: 'Write something first.' };
    if (!subject) subject = body.split('\n')[0].slice(0, 60);
    var sh = _msgSheet(), t = _cfRead(sh);
    // the app supplies the ID so a retry after a dropped connection cannot send twice
    var id = /^M[a-z0-9]{8,20}$/.test(String(p.id || '')) ? String(p.id) : 'M' + Utilities.getUuid().replace(/-/g, '').slice(0, 10);
    var have = t.rows.filter(function(r) { return String(r['ID']) === id; })[0];
    if (have) return _msgMine(me.email, have) ? { ok: true, message: _msgView(me, _msgOut(have)) } : { ok: false, error: 'Please try again.' };
    var now = new Date().toISOString(), read = {};
    read[me.email] = now;
    var msg = _msgWrite(sh, t.h, sh.getLastRow() + 1, null, {
      'ID': id, 'Name': subject, 'To': to.join(','), 'From': me.email, 'Response': '', 'Message': body,
      'Sent': now, 'Updated': now, 'Important': p.important ? 'Yes' : '', 'Replies': '[]', 'Read': JSON.stringify(read), 'Done By': ''
    });
    return { ok: true, message: _msgView(me, msg) };
  } catch (e) { return { ok: false, error: e.message }; }
  finally { lock.releaseLock(); }
}
// Finds a conversation this person is part of and lets fn say what to change
function _msgChange(p, fn) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { ok: false, error: 'Busy, try again in a moment.' };
  try {
    var me = _msgActor(p);
    var sh = _msgSheet(), t = _cfRead(sh);
    var row = t.rows.filter(function(r) { return String(r['ID']) === String(p.id || ''); })[0];
    if (!row || !_msgMine(me.email, row)) return { ok: false, error: 'Message not found.' };
    var changes = fn(me, row);
    if (changes.error) return { ok: false, error: changes.error };
    return { ok: true, message: _msgView(me, _msgWrite(sh, t.h, row._row, row._raw, changes)) };
  } catch (e) { return { ok: false, error: e.message }; }
  finally { lock.releaseLock(); }
}
function handleReplyMessage(p) {
  return _msgChange(p, function(me, row) {
    var text = String(p.text || '').trim().slice(0, 2000);
    if (!text) return { error: 'Write something first.' };
    var replies = _msgJson(row['Replies'], []), read = _msgJson(row['Read'], {}), now = new Date().toISOString();
    var rid = String(p.replyId || '');
    if (rid && replies.some(function(x) { return x.id === rid; })) return {};
    replies.push({ id: rid, by: me.email, at: now, text: text, quick: !!p.quick });
    var json = JSON.stringify(replies);
    if (json.length > 45000) return { error: 'This conversation is full. Start a new message.' };
    read[me.email] = now;
    // a new reply brings the conversation back for everyone who had filed it away
    return { 'Replies': json, 'Read': JSON.stringify(read), 'Updated': now, 'Response': me.people[me.email].name + ': ' + text, 'Done By': '' };
  });
}
function handleMarkMessage(p) {
  return _msgChange(p, function(me, row) {
    var changes = {};
    if (p.read) {
      var read = _msgJson(row['Read'], {});
      read[me.email] = new Date().toISOString();
      changes['Read'] = JSON.stringify(read);
    }
    if (p.done !== undefined) {
      var done = _msgList(row['Done By']).filter(function(x) { return x !== me.email; });
      if (p.done) done.push(me.email);
      changes['Done By'] = done.join(',');
    }
    return changes;
  });
}
