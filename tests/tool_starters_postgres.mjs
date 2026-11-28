import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const entry = process.env.PGLITE_ENTRY;
if (!entry) throw new Error('Set PGLITE_ENTRY to a local installed PGlite module entry point.');
const { PGlite } = await import(pathToFileURL(resolve(entry)).href);
const fixture = readFileSync(new URL('../examples/python-tool-starters/week08/report.sql', import.meta.url), 'utf8');
const db = new PGlite();
try {
  const queryRows = async sql => {
    const results = await db.exec(sql);
    return results.find(result => result.fields.some(field => field.name === 'task_count'))
      .rows.map(row => [row.id, row.name, Number(row.task_count)]);
  };
  assert.deepEqual(await queryRows(fixture), [[1, 'Film', 0], [2, 'Render', 2]]);
  const todo = fixture.replace('ON t.project_id = p.id', "ON t.project_id = p.id AND t.status = 'todo'");
  assert.deepEqual(await queryRows(todo), [[1, 'Film', 0], [2, 'Render', 1]]);
  const orphan = fixture.replace('SELECT p.id', "INSERT INTO tasks VALUES (12, 99, 'todo');\nSELECT p.id");
  await assert.rejects(db.exec(orphan), {code:'23503'});
  await db.exec('ROLLBACK');
  assert.deepEqual(await queryRows(fixture), [[1, 'Film', 0], [2, 'Render', 2]]);
  console.log('PASS: PostgreSQL fixture, todo variant, FK rejection and clean rerun (PGlite engine)');
} finally {
  await db.close();
}
