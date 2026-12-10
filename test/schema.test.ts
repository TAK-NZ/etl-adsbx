import test from 'node:test';
import assert from 'node:assert';
import ETL, { SchemaType, DataFlowType } from '@tak-ps/etl';
// task.ts calls Task.init() at module scope which requires an ETL environment,
// so these must be set before the dynamic import below
process.env.ETL_API = process.env.ETL_API || 'http://localhost:5001';
process.env.ETL_LAYER = process.env.ETL_LAYER || '1';
process.env.ETL_TOKEN = process.env.ETL_TOKEN || 'etl.test-token';
const { default: Task, OUTPUT_SCHEMA_ID } = await import('../task.js');
test('submitted schema id is one the Task publishes', async () => {
    const task = await Task.init();
    const output = await task.schema(SchemaType.Output, DataFlowType.Incoming);
    const ids = ETL.namedSchemas(output).map((s: { id: string }) => s.id);
    assert.ok(ids.includes(OUTPUT_SCHEMA_ID), `Task publishes ${ids.join(', ')} but submits ${OUTPUT_SCHEMA_ID}`);
});
