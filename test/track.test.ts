import test from 'node:test';
import assert from 'node:assert';

// task.ts calls Task.init() at module scope which requires an ETL environment,
// so these must be set before the dynamic import below
process.env.ETL_API = process.env.ETL_API || 'http://localhost:5001';
process.env.ETL_LAYER = process.env.ETL_LAYER || '1';
process.env.ETL_TOKEN = process.env.ETL_TOKEN || 'etl.test-token';

const { trackProperties } = await import('../task.js');

test('unknown speed and track are left out, not sent as NaN or 0', () => {
    assert.deepEqual(trackProperties(undefined, undefined), {});
    assert.deepEqual(trackProperties(Number.NaN, Number.NaN), {});
});

test('a track of due north and a speed of 0 are kept', () => {
    assert.deepEqual(trackProperties(0, 0), { speed: 0, course: 0 });
});
