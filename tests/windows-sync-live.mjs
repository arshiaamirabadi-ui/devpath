import assert from 'node:assert/strict';
import { readFile, mkdtemp } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { chromium, _electron as electron } from 'playwright';

const config = await readFile(new URL('../src/firebase-config.ts', import.meta.url), 'utf8');
const key = config.match(/AIza[\w-]+/)[0];
const project = 'devpath-e0b3c';
const email = 'devpath-windows-qa-' + randomUUID() + '@example.test';
const password = 'Qa-' + randomUUID() + '!';
const auth = async (action, body) => {
 const response = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:' + action + '?key=' + key, {
  method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)
 });
 assert.equal(response.ok,true,'Firebase Auth ' + action + ' HTTP ' + response.status);
 return response.json();
};
const fixture = await auth('signUp',{email,password,returnSecureToken:true});
const records = 'https://firestore.googleapis.com/v1/projects/' + project + '/databases/(default)/documents/users/' + fixture.localId + '/records';
const headers = {'Authorization':'Bearer ' + fixture.idToken,'Content-Type':'application/json'};
const cleanup = async () => {
 try {
  const response = await fetch(records,{headers});
  assert.equal(response.ok,true,'List synthetic records for cleanup');
  const {documents=[]}= await response.json();
  for(const doc of documents) {
   if (/\/records\/settings~/.test(doc.name)) continue;
   const value=/\/records\/lastActivity~value$/.test(doc.name)?{stringValue:'""'}:{nullValue:null};
   assert.match(doc.name,/\/records\/(notes~|activities~|lastActivity~value$)/,'Cleanup only touches synthetic fixture records');
   const result=await fetch('https://firestore.googleapis.com/v1/'+doc.name,{method:'PATCH',headers,body:JSON.stringify({fields:{value}})});
   assert.equal(result.ok,true,'Clear synthetic record');
  }
 } finally { await auth('delete',{idToken:fixture.idToken}); }
};
let desktop,browser;
try {
 const profile = await mkdtemp(join(tmpdir(),'devpath-windows-live-'));
 desktop = await electron.launch({executablePath:process.env.DEVPATH_QA_ELECTRON,args:['--user-data-dir='+profile],timeout:30000});
 browser = await chromium.launch({channel:'msedge',headless:true});
 const windows = await desktop.firstWindow();
 const web = await browser.newPage();
 const local = 'devpath://workspace/#/';
 const site = 'https://arshiaamirabadi-ui.github.io/devpath/#/';
 const account = page => page.locator('.account-panel');
 const ready = page => account(page).getByText('با فضای ابری هماهنگ است',{exact:true}).waitFor({timeout:45000});
 async function signIn(page,base) {
  await page.goto(base+'settings');
  const panel=account(page);
  await panel.getByLabel('ایمیل',{exact:true}).fill(email);
  await panel.getByLabel('رمز عبور',{exact:true}).fill(password);
  await panel.getByRole('button',{name:'ورود با ایمیل',exact:true}).click();
  await ready(page);
 }
 async function note(page,text) {
  await page.getByRole('textbox',{name:'یادداشت تازه',exact:true}).fill(text);
  await page.getByRole('button',{name:'ذخیره یادداشت',exact:true}).click();
 }
 const expectNote=(page,text)=>page.getByText(text,{exact:true}).waitFor({timeout:45000});
 await signIn(windows,local);
 await signIn(web,site);
 await Promise.all([windows.goto(local+'notes'),web.goto(site+'notes')]);
 const winText = 'Windows sync verification note';
 const webText = 'Web sync verification note';
 await note(windows,winText);
 await expectNote(web,winText);
 await note(web,webText);
 await expectNote(windows,webText);
 const lesson='activity/python-w08-exercises';
 const activityState=page=>page.getByRole('combobox',{name:'وضعیت فعالیت',exact:true});
 const expectState=(page,value)=>page.waitForFunction(expected=>
  Array.from(document.querySelectorAll('select')).some(select=>
   Array.from(select.options).some(option=>option.value==='doing')&&select.value===expected
  ),value,{timeout:45000});
 await Promise.all([windows.goto(local+lesson),web.goto(site+lesson)]);
 await activityState(windows).selectOption('done');
 await expectState(web,'done');
 await activityState(web).selectOption('doing');
 await expectState(windows,'doing');

 const offlineText='Windows offline sync verification note';
 await Promise.all([windows.goto(local+'notes'),web.goto(site+'notes')]);
 await desktop.context().setOffline(true);
 await note(windows,offlineText);
 await expectNote(windows,offlineText);
 assert.equal(await web.getByText(offlineText,{exact:true}).count(),0);
 await desktop.context().setOffline(false);
 await expectNote(web,offlineText);
 console.log('PASS Windows application and public DevPath website synchronized notes and activity progress in both directions and submitted an offline note after reconnecting.');
} finally {
 await Promise.allSettled([desktop?.close(),browser?.close()]);
 await cleanup();
}
