import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { access, mkdir, mkdtemp, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { _electron as electron } from 'playwright';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const { version } = JSON.parse(await readFile(join(root, 'desktop', 'package.json'), 'utf8'));
const releases = join(root, 'releases', 'windows-v' + version);
const evidence = await mkdtemp(join(releases, 'smoke-'));
const profile = join(evidence, 'profile');
const archive = join(releases, 'DevPath-Windows-x64-' + version + '.zip');
const extract = join(evidence, 'extracted');
await mkdir(extract);
const unpack = spawnSync('tar.exe', ['-xf', archive, '-C', extract], { windowsHide: true, stdio: 'inherit' });
if (unpack.error) throw unpack.error;
assert.equal(unpack.status, 0);

const executable = join(extract, 'DevPath-win32-x64', 'DevPath.exe');
const installed = join(releases, 'DevPath-win32-x64', 'DevPath.exe');
const origin = 'devpath://workspace/';
const activity = 'python-w08-exercises';
const route = name => origin + '#/' + name;
const note = 'Windows smoke — synthetic progress';
const errors = [];
const installer = join(releases, 'DevPath-Setup-x64-' + version + '.exe');
let desktop;
let page;

const launch = async (binary, expectedVersion = version) => {
  await access(binary);
  desktop = await electron.launch({
    executablePath: binary,
    args: ['--user-data-dir=' + profile],
    timeout: 30000,
  });
  page = await desktop.firstWindow();
  page.setDefaultTimeout(10000);
  page.on('pageerror', error => errors.push(error.message));
  await page.locator('main h1').waitFor();
  const details = await desktop.evaluate(({ app }) => ({
    version: app.getVersion(), architecture: process.arch, profile: app.getPath('userData'),
  }));
  assert.deepEqual(details, { version: expectedVersion, architecture: 'x64', profile });
  assert.equal(await page.evaluate(() => location.origin), 'devpath://workspace');
  assert.equal(await page.evaluate(() => typeof require), 'undefined');
};

function runInstaller(binary, args) {
  const result = spawnSync(binary, args, { windowsHide: true, windowsVerbatimArguments: true, stdio: 'inherit', timeout: 120000 });
  if (result.error) throw result.error;
  assert.equal(result.status, 0);
}

try {
  const previousZip = process.env.DEVPATH_PREVIOUS_WINDOWS_ZIP;
  const previousVersion = process.env.DEVPATH_PREVIOUS_WINDOWS_VERSION;
  let previousExecutable;
  if (previousZip && previousVersion) {
    const previous = join(evidence, 'previous');
    await mkdir(previous);
    const result = spawnSync('tar.exe', ['-xf', previousZip, '-C', previous], { windowsHide: true, stdio: 'inherit' });
    if (result.error) throw result.error;
    assert.equal(result.status, 0);
    previousExecutable = join(previous, 'DevPath-win32-x64', 'DevPath.exe');
  }
  await launch(previousExecutable ?? executable, previousExecutable ? previousVersion : version);
  assert.equal(await page.locator('html').getAttribute('lang'), 'fa');
  assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');
  await page.goto(route('activity/' + activity));
  const starter = () => page.locator('[data-section="tool-starter"]');
  await starter().locator('summary').click();
  await starter().getByText('report.sql', { exact: true }).waitFor();
  await page.getByRole('combobox', { name: 'وضعیت فعالیت', exact: true }).selectOption('done');
  await page.getByLabel('مطالعه کردم', { exact: true }).check();
  await page.getByLabel('مدت به دقیقه', { exact: true }).fill('35');
  await page.getByRole('button', { name: 'ذخیره زمان', exact: true }).click();
  await page.getByLabel('یادداشت تازه', { exact: true }).fill(note);
  await page.getByRole('button', { name: 'ذخیره یادداشت', exact: true }).click();
  await page.getByText(note, { exact: true }).waitFor();
  await page.screenshot({ path: join(evidence, 'persian.png') });
  const original = await page.evaluate(() => JSON.parse(localStorage.getItem('rahgo.personal.v1')));
  if (previousExecutable) {
    await desktop.close();
    await launch(executable);
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('rahgo.personal.v1'))), original);
    await page.goto(route('activity/' + activity));
    await page.getByText(note, { exact: true }).waitFor();
  }

  await page.getByRole('button', { name: 'Switch to English', exact: true }).click();
  await page.locator('html[lang="en"][dir="ltr"]').waitFor();
  await desktop.context().setOffline(true);
  assert.equal(await page.evaluate(() => navigator.onLine), false);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await starter().getByRole('heading', { name: 'First run with PostgreSQL and psql' }).waitFor();
  const status = () => page.getByRole('combobox', { name: 'Activity status', exact: true });
  assert.equal(await status().inputValue(), 'done');
  await page.screenshot({ path: join(evidence, 'english-offline.png') });
  await page.goto(route('activity/python-w16-main-project'));
  await page.getByRole('heading', { name: 'First run with Docker, Compose and a migration' }).waitFor();
  await page.goto(route('activity/python-w24-main-project'));
  await page.getByTestId('lesson-guide-python-w24-main-project').getByText('Block recovery and review, 120 minutes', { exact: true }).waitFor();
  await page.goto(route('activity/' + activity));

  await page.goto(route('settings'));
  await page.getByRole('heading', { name: 'Account and device sync', exact: true }).waitFor();
  await page.getByRole('button', { name: 'Sign in with email', exact: true }).waitFor();
  const backup = join(evidence, 'backup.json');
  await desktop.evaluate(({ session }, destination) => {
    session.defaultSession.prependOnceListener('will-download', (_event, item) => item.setSavePath(destination));
  }, backup);
  await page.getByRole('button', { name: 'Export JSON', exact: true }).click();
  let state;
  for (let attempt = 0; attempt < 50; attempt++) {
    try { state = JSON.parse(await readFile(backup, 'utf8')); break; }
    catch (error) {
      if (error.code !== 'ENOENT' && !(error instanceof SyntaxError)) throw error;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }
  assert.equal(state?.version, 1);
  assert.equal(state.activities[activity].status, 'done');
  assert.equal(state.activities[activity].read, true);
  assert.equal(state.sessions[0].minutes, 35);
  assert.equal(state.notes[0].text, note);

  await page.goto(route('activity/' + activity));
  await status().selectOption('todo');
  await page.goto(route('settings'));
  const input = page.locator('main input[type=file]');
  await input.setInputFiles({ name: 'invalid.json', mimeType: 'application/json', buffer: Buffer.from('{"version":99}') });
  await page.getByRole('alert').waitFor();
  assert.equal(await page.evaluate(id => JSON.parse(localStorage.getItem('rahgo.personal.v1')).activities[id].status, activity), 'todo');
  await input.setInputFiles(backup);
  await page.getByRole('button', { name: 'Confirm replacement of all data', exact: true }).click();
  await page.goto(route('activity/' + activity));
  assert.equal(await status().inputValue(), 'done');
  await page.getByText(note, { exact: true }).waitFor();

  await desktop.close();
  await launch(installed);
  await page.locator('html[lang="en"][dir="ltr"]').waitFor();
  await page.goto(route('activity/' + activity));
  assert.equal(await status().inputValue(), 'done');
  await page.getByText(note, { exact: true }).waitFor();
  assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('rahgo.personal.v1'))), state);
  if (previousExecutable) {
    await desktop.close();
    await launch(previousExecutable, previousVersion);
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('rahgo.personal.v1'))), state);
    console.log('PASS: previous ZIP → candidate ZIP → previous ZIP with one synthetic profile.');
  }
  if (process.env.DEVPATH_TEST_INSTALLER === '1') {
    await desktop.close();
    desktop = undefined;
    const directory = join(evidence, 'DevPath Installed');
    runInstaller(installer, ['/S', '/D=' + directory]);
    const installedExe = join(directory, 'DevPath.exe');
    const uninstall = join(directory, 'Uninstall.exe');
    try {
      await launch(installedExe);
      assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('rahgo.personal.v1'))), state);
      await page.goto(route('settings'));
      await page.getByRole('button', { name: 'Sign in with email', exact: true }).waitFor();
      if (process.env.DEVPATH_TEST_AUTH === '1') {
        await verifyEmailSignIn();
      }
    } finally {
      if (desktop) await desktop.close();
      desktop = undefined;
      runInstaller(uninstall, ['/S', '_?=' + directory]);
    }
    await assert.rejects(access(installedExe), { code: 'ENOENT' });
    await launch(executable);
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem('rahgo.personal.v1'))), state);
    console.log('PASS: install, launch, uninstall and reuse the same guest profile from the portable app.');
  }
  assert.deepEqual(errors, []);
  console.log('PASS: packaged x64, Persian and English, offline reload, JSON export/restore, invalid backup rejection, and progress after closing and relaunching from another folder.');
  console.log('Evidence: ' + evidence);
} finally {
  if (desktop) await desktop.close().catch(() => {});
}

async function verifyEmailSignIn() {
  const account = page.locator('.account-panel');
  const email = `windows-smoke-${Date.now()}@example.test`;
  const password = 'DevPath-local-test-123!';
  const signIn = account.getByRole('button', { name: 'Sign in with email', exact: true });

  // Map Auth requests to the local emulator. All other cloud requests are blocked for this test.
  const context = desktop.context();
  await context.route('https://firestore.googleapis.com/**', request => request.abort());
  await context.route('https://identitytoolkit.googleapis.com/**', async route => {
    const url = new URL(route.request().url());
    const body = route.request().postData();
    const result = await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com' + url.pathname + url.search, {
      method: route.request().method(), headers: { 'Content-Type': 'application/json' }, body: body ?? undefined,
    });
    await route.fulfill({ status: result.status, contentType: 'application/json', body: await result.text() });
  });
  await account.getByRole('button', { name: 'Create a new account', exact: true }).click();
  await account.getByLabel('Email', { exact: true }).fill(email);
  await account.getByLabel('Password', { exact: true }).fill(password);
  await account.getByRole('button', { name: 'Create email account', exact: true }).click();
  const signOut = account.getByRole('button', { name: 'Sign out', exact: true });
  await signOut.waitFor();
  await account.getByText(email, { exact: true }).waitFor();
  await signOut.click();
  await signIn.waitFor();
  await account.getByLabel('Email', { exact: true }).fill(email);
  await account.getByLabel('Password', { exact: true }).fill(password);
  await signIn.click();
  await signOut.waitFor();
  await account.getByText(email, { exact: true }).waitFor();
  console.log('PASS: create account, sign out, and sign back in through the Firebase Auth emulator inside the installed Windows app.');
}
