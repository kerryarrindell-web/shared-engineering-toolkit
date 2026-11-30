// Normalised personal-records CSV. Vendor exports require a separately verified mapping.
const header = 'employee_id,kind,start_at,end_at,unpaid_break_minutes';
const timestamp = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/;

function toInstant(value) {
  if (!timestamp.test(value)) throw new Error('Timestamp requires an explicit offset');
  const calendar = new Date(value.slice(0, 10) + 'T00:00:00Z');
  const instant = Date.parse(value);
  if (!Number.isFinite(instant) || !Number.isFinite(+calendar) ||
      calendar.toISOString().slice(0, 10) !== value.slice(0, 10) ||
      Number(value.slice(11, 13)) > 23) {
    throw new Error('Invalid timestamp');
  }
  return instant;
}

export function previewEmploymentRecords(csv, employeeId) {
  if (typeof csv !== 'string' || csv.length > 256_000 || !/^[A-Za-z0-9_-]{1,64}$/.test(employeeId ?? '')) {
    throw new Error('Invalid file or employee identifier');
  }
  const [columns, ...lines] = csv.replace(/^\uFEFF/, '').replace(/\r?\n$/, '').split(/\r?\n/);
  if (columns !== header || !lines.length || lines.length > 1000) throw new Error('Unsupported CSV schema');
  const ids = new Set();
  const lastEnd = new Map();
  const rows = lines.map(line => {
    const fields = line.split(',');
    if (fields.length !== 5) throw new Error('Invalid CSV row');
    const [id, kind, startAt, endAt, minutes] = fields;
    if (id !== employeeId) throw new Error('File contains a different employee');
    if (!['scheduled', 'attendance', 'approved'].includes(kind)) throw new Error('Invalid record kind');
    if (!/^\d{1,4}$/.test(minutes)) throw new Error('Unpaid break minutes required');
    const start = toInstant(startAt);
    const end = toInstant(endAt);
    const duration = (end - start) / 60_000;
    const unpaidBreakMinutes = Number(minutes);
    if (duration <= 0 || duration > 1440 || unpaidBreakMinutes >= duration) {
      throw new Error('Invalid shift or break duration');
    }
    const key = [kind, start, end].join(':');
    if (ids.has(key)) throw new Error('Duplicate shift');
    ids.add(key);
    return {kind, startAt, endAt, unpaidBreakMinutes, start, end};
  }).sort((a, b) => a.start - b.start);
  return rows.map(({start, end, ...row}) => {
    if (start < (lastEnd.get(row.kind) ?? -Infinity)) throw new Error('Overlapping shifts of the same kind');
    lastEnd.set(row.kind, end);
    return {...row, confirmed: false};
  });
}
