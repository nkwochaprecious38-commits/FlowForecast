import test from 'node:test';
import assert from 'node:assert/strict';
import { suggestMatch, forecast13, agingBuckets, dso, roi, type Inv } from '../src/lib/ar.ts';

const mk = (o: Partial<Inv>): Inv => ({ id: 'x', customer_id: 'c1', number: 'INV-1', amount: 100, balance: 100, issue_date: '2026-01-01', due_date: '2026-02-01', paid_date: null, status: 'open', promise_date: null, ...o });

test('exact amount with customer', () => {
  const s = suggestMatch({ amount: 250, customer_id: 'c1' }, [mk({ id: 'a', balance: 250 }), mk({ id: 'b', balance: 90 })]);
  assert.equal(s?.invoiceIds[0], 'a'); assert.ok(s!.confidence >= 0.9);
});
test('reference names invoices', () => {
  const s = suggestMatch({ amount: 300, reference: 'Pay INV-7 and INV-8', customer_id: null }, [mk({ id: 'a', number: 'INV-7', balance: 100 }), mk({ id: 'b', number: 'INV-8', balance: 200 })]);
  assert.deepEqual(s?.invoiceIds.sort(), ['a', 'b']); assert.ok(s!.confidence > 0.95);
});
test('subset sum', () => {
  const s = suggestMatch({ amount: 175.5, customer_id: 'c1' }, [mk({ id: 'a', balance: 100 }), mk({ id: 'b', balance: 75.5 }), mk({ id: 'c', balance: 900 })]);
  assert.deepEqual(s?.invoiceIds.sort(), ['a', 'b']);
});
test('partial', () => {
  const s = suggestMatch({ amount: 50, customer_id: 'c1' }, [mk({ id: 'a', balance: 100 })]);
  assert.equal(s?.allocations[0].amount, 50); assert.ok(s!.confidence < 0.5);
});
test('forecast uses promise date and sums to open AR', () => {
  const f = forecast13([mk({ id: 'a', balance: 100, promise_date: '2026-03-10' }), mk({ id: 'b', balance: 50, due_date: '2026-03-20' })], '2026-03-02');
  assert.equal(Math.round(f.total + f.beyond), 150);
  assert.equal(f.weeks[1].forecast, 100);
});
test('aging + dso + roi', () => {
  const b = agingBuckets([mk({ due_date: '2026-01-01', balance: 10 })], '2026-03-01'); assert.equal(b[2].amount, 10);
  assert.ok(dso([mk({ issue_date: '2026-02-01' })], 90, '2026-03-01') > 0);
  assert.ok(roi(100e6, 60, 5, 85000, 'average').total > 0);
});
