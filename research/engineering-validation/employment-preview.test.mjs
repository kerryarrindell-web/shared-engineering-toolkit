import assert from 'node:assert/strict';
import {test} from 'node:test';
import {previewEmploymentRecords} from './employment-preview.mjs';

const header = 'employee_id,kind,start_at,end_at,unpaid_break_minutes';
const night = 'EMP1,attendance,2026-10-24T20:00+01:00,2026-10-25T08:00Z,30';
const preview = (...rows) => previewEmploymentRecords([header, ...rows].join('\r\n'), 'EMP1');

test('preserves an overnight DST record and its evidence category', () => {
  assert.deepEqual(preview(night), [{
    kind: 'attendance', startAt: '2026-10-24T20:00+01:00', endAt: '2026-10-25T08:00Z',
    unpaidBreakMinutes: 30, confirmed: false
  }]);
  assert.equal(preview(night, night.replace('attendance', 'scheduled')).length, 2);
});

test('rejects a mixed employee export as a whole', () => {
  assert.throws(() => preview(night, night.replace('EMP1', 'EMP2')), /different employee/);
});

test('rejects malformed dates, duplicate records and overlap', () => {
  assert.throws(() => preview(night.replace('10-24', '09-31')), /Invalid timestamp/);
  assert.throws(() => preview(night, night), /Duplicate/);
  assert.throws(() => preview(night, night.replace('20:00', '21:00')), /Overlapping/);
});

test('requires explicit timezone and unpaid break values', () => {
  assert.throws(() => preview(night.replace('+01:00', '')), /offset/);
  assert.throws(() => preview(night.slice(0, -2)), /break minutes/);
});
