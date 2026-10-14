const SHEET_NAME = 'Comments';
const HEADERS = [
  'id',
  'created_at',
  'updated_at',
  'route_key',
  'state_key',
  'author_name',
  'body',
  'target_text',
  'page_url',
  'user_id',
  'target_selector',
  'anchor_x',
  'anchor_y',
  'viewport_x',
  'viewport_y',
  'deleted_at',
];
const PUBLIC_FIELDS = HEADERS.filter((header) => header !== 'user_id' && header !== 'deleted_at');

function getSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function readRows_(sheet) {
  const values = sheet.getDataRange().getValues();
  const headers = values.shift();
  return values.map((row, index) => {
    const record = {};
    headers.forEach((header, column) => {
      const value = row[column];
      record[header] = value instanceof Date ? value.toISOString() : value;
    });
    return { rowNumber: index + 2, record };
  });
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

// Sheets runs cell values that start with these characters as formulas.
function safeText_(value, maxLength) {
  const text = String(value == null ? '' : value).slice(0, maxLength);
  return /^[=+\-@]/.test(text) ? `'${text}` : text;
}

function safeRatio_(value) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(1, Math.max(0, number)) : 0.5;
}

function doGet(event) {
  const params = event.parameter || {};
  const comments = readRows_(getSheet_())
    .map(({ record }) => record)
    .filter(
      (record) =>
        !record.deleted_at &&
        record.route_key === params.route_key &&
        record.state_key === params.state_key,
    )
    .map((record) => {
      const comment = { owned: Boolean(params.user_id) && record.user_id === params.user_id };
      PUBLIC_FIELDS.forEach((field) => {
        comment[field] = record[field];
      });
      return comment;
    });
  return json_({ ok: true, comments });
}

function doPost(event) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const request = JSON.parse(event.postData.contents);
    const sheet = getSheet_();
    const now = new Date().toISOString();

    if (!request.user_id) return json_({ ok: false, error: 'Reviewer is missing.' });

    if (request.action === 'create') {
      const comment = request.comment || {};
      if (!String(comment.author_name || '').trim() || !String(comment.body || '').trim()) {
        return json_({ ok: false, error: 'Add your name and a comment.' });
      }
      const record = {
        id: Utilities.getUuid(),
        created_at: now,
        updated_at: now,
        route_key: safeText_(comment.route_key, 80),
        state_key: safeText_(comment.state_key, 80),
        author_name: safeText_(comment.author_name, 80),
        body: safeText_(comment.body, 2000),
        target_text: safeText_(comment.target_text, 160),
        page_url: safeText_(comment.page_url, 500),
        user_id: safeText_(request.user_id, 80),
        target_selector: safeText_(comment.target_selector, 500),
        anchor_x: safeRatio_(comment.anchor_x),
        anchor_y: safeRatio_(comment.anchor_y),
        viewport_x: safeRatio_(comment.viewport_x),
        viewport_y: safeRatio_(comment.viewport_y),
        deleted_at: '',
      };
      sheet.appendRow(HEADERS.map((header) => record[header]));
      return json_({ ok: true });
    }

    const match = readRows_(sheet).find(({ record }) => record.id === request.id);
    if (!match || match.record.deleted_at) return json_({ ok: false, error: 'Comment not found.' });
    if (match.record.user_id !== request.user_id) {
      return json_({ ok: false, error: 'You can only change your own comments.' });
    }

    const column = (header) => HEADERS.indexOf(header) + 1;
    if (request.action === 'update') {
      if (!String(request.body || '').trim()) return json_({ ok: false, error: 'Comment is empty.' });
      sheet.getRange(match.rowNumber, column('body')).setValue(safeText_(request.body, 2000));
      sheet.getRange(match.rowNumber, column('updated_at')).setValue(now);
      return json_({ ok: true });
    }
    if (request.action === 'delete') {
      sheet.getRange(match.rowNumber, column('deleted_at')).setValue(now);
      return json_({ ok: true });
    }
    return json_({ ok: false, error: 'Unknown action.' });
  } finally {
    lock.releaseLock();
  }
}
