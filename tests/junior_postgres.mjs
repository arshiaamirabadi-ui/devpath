import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const entry=process.env.PGLITE_ENTRY;
if(!entry)throw new Error('Set PGLITE_ENTRY to PGlite dist/index.js');
const {PGlite}=await import(pathToFileURL(resolve(entry)).href);
const fromRoot=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const fixture=fromRoot('examples/python-tool-starters/week08/report.sql');
const supplemental=fromRoot('examples/python-junior/report_exists.sql');
const integrity=fromRoot('examples/python-junior/restore_check.sql');
const db=new PGlite();
try {
 const query=fixture.replace('ROLLBACK;',supplemental+'\n'+integrity+'\nROLLBACK;');
 const results=await db.exec(query);
 assert.deepEqual(results.find(result=>result.fields.some(field=>field.name==='name')&&result.fields.length===2).rows,[{id:2,name:'Render'}]);
 assert.deepEqual(results.find(result=>result.fields.some(field=>field.name==='orphan_task')).rows,[]);
 assert.deepEqual(results.find(result=>result.fields.some(field=>field.name==='records')).rows.map(({record_type,records})=>[record_type,Number(records)]),[['projects',2],['tasks',2]]);
 assert.equal(results.find(result=>result.fields.some(field=>field.name==='task_id')).rows.length,3);
 const seed=fromRoot('examples/python-junior/seed_demo.sql');
 // Mirrors the id-only table from Week 16's starter_001 migration for this seed test.
 await db.exec('CREATE TABLE starter_projects (id integer PRIMARY KEY)');
 await db.exec(seed);
 await db.exec(seed);
 assert.deepEqual((await db.query('SELECT id FROM starter_projects WHERE id = $1',[7])).rows,[{id:7}]);
 console.log('PASS: Week 08 EXISTS, Week 21 integrity, and Week 23 idempotent seed on PostgreSQL engine (PGlite)');
}finally{await db.close()}
