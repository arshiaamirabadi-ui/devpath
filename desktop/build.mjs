import { packager } from '@electron/packager';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { access, copyFile, mkdir, mkdtemp, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = dirname(fileURLToPath(import.meta.url));
const root = dirname(source);
const { version, config } = JSON.parse(await readFile(join(source, 'package.json'), 'utf8'));
if (process.platform !== 'win32') throw new Error('Run Windows packaging on Windows.');
if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error('Invalid DevPath version.');

const releases = join(root, 'releases', 'windows-v' + version);
await mkdir(releases, { recursive: true });
const archive = join(releases, 'DevPath-Windows-x64-' + version + '.zip');
const installer = join(releases, 'DevPath-Setup-x64-' + version + '.exe');
const executableBundle = join(releases, 'DevPath-win32-x64');
for (const path of [archive, executableBundle, archive + '.sha256', installer, installer + '.sha256']) {
  const exists = await access(path).then(() => true, error => {
    if (error.code === 'ENOENT') return false;
    throw error;
  });
  if (exists) throw new Error('Output already exists: ' + path);
}

const electronZipDir = process.env.DEVPATH_ELECTRON_ZIP_DIR;
if (electronZipDir) {
  const filename = 'electron-v' + config.electronVersion + '-win32-x64.zip';
  const checksums = await readFile(join(electronZipDir, 'SHASUMS256.txt'), 'utf8');
  const expected = checksums.split(/\r?\n/).map(line => line.trim().split(/\s+/))
    .find(([, name]) => name?.replace(/^\*/, '') === filename)?.[0];
  if (!expected || await sha256(join(electronZipDir, filename)) !== expected.toLowerCase()) {
    throw new Error('The supplied Electron ZIP does not match its release checksum.');
  }
}
const scratch = await mkdtemp(join(releases, '.build-'));
try {
  const application = join(scratch, 'app');
  await mkdir(application);
  const renderer = join(application, 'renderer');
  run(process.execPath, [join(root, 'node_modules', 'typescript', 'bin', 'tsc'), '-b'], root);
  run(process.execPath, [
    join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'build', '--mode', 'desktop', '--outDir', renderer,
  ], root);

  await copyFile(join(source, 'main.cjs'), join(application, 'main.cjs'));
  await writeFile(join(application, 'package.json'), JSON.stringify({ name: 'devpath', productName: 'DevPath', version, main: 'main.cjs' }));
  const icon = join(scratch, 'devpath.ico');
  await writeWindowsIcon(icon);
  const [bundle] = await packager({
    dir: application,
    out: scratch,
    name: 'DevPath',
    platform: 'win32',
    arch: 'x64',
    electronVersion: config.electronVersion,
    electronZipDir,
    appVersion: version,
    asar: true,
    icon,
    win32metadata: { CompanyName: 'DevPath', FileDescription: 'DevPath', ProductName: 'DevPath' },
  });
  await copyFile(join(source, 'README.md'), join(bundle, 'README.md'));

  const zipped = join(scratch, basename(archive));
  const setup = join(scratch, basename(installer));
  const uninstallFiles = join(scratch, 'uninstall-files.nsh');
  await writeFile(uninstallFiles, (await uninstallCommands(bundle, bundle)).join('\n') + '\n');
  run(process.env.DEVPATH_MAKENSIS || 'makensis.exe', [
    '/V2', '/DVERSION=' + version, '/DBUNDLE=' + bundle, '/DOUTPUT=' + setup,
    '/DICON=' + icon, '/DUNINSTALL_FILES=' + uninstallFiles, join(source, 'installer.nsi'),
  ], root);
  run('tar.exe', ['-a', '-cf', zipped, '-C', scratch, basename(bundle)], root);
  for (const output of [zipped, setup]) {
    await writeFile(output + '.sha256', await sha256(output) + '  ' + basename(output) + '\n');
  }
  await rename(bundle, executableBundle);
  await rename(zipped, archive);
  await rename(setup, installer);
  await rename(zipped + '.sha256', archive + '.sha256');
  await rename(setup + '.sha256', installer + '.sha256');
  console.log(installer);
} finally {
  await rm(scratch, { recursive: true, force: true, maxRetries: 3 });
}

async function sha256(file) {
  const digest = createHash('sha256');
  for await (const chunk of createReadStream(file)) digest.update(chunk);
  return digest.digest('hex');
}

async function uninstallCommands(bundle, folder) {
  const commands = [];
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    const target = relative(bundle, path);
    if (!/^[A-Za-z0-9_. \\-]+$/.test(target)) throw new Error('Unsupported installer filename: ' + target);
    if (entry.isDirectory()) {
      commands.push(...await uninstallCommands(bundle, path), 'RMDir "$INSTDIR\\' + target + '"');
    } else if (entry.isFile()) commands.push('Delete "$INSTDIR\\' + target + '"');
    else throw new Error('Unsupported installer file type: ' + target);
  }
  return commands;
}

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, stdio: 'inherit', windowsHide: true });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(command + ' failed with status ' + result.status);
}

async function writeWindowsIcon(path) {
  const pngs = await Promise.all(['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi'].map(density =>
    readFile(join(root, 'android', 'app', 'src', 'main', 'res', 'mipmap-' + density, 'ic_launcher.png')),
  ));
  const directory = Buffer.alloc(6 + 16 * pngs.length);
  directory.writeUInt16LE(1, 2);
  directory.writeUInt16LE(pngs.length, 4);
  let offset = directory.length;
  pngs.forEach((png, i) => {
    const entry = 6 + 16 * i;
    directory[entry] = png.readUInt32BE(16);
    directory[entry + 1] = png.readUInt32BE(20);
    directory.writeUInt16LE(1, entry + 4);
    directory.writeUInt16LE(32, entry + 6);
    directory.writeUInt32LE(png.length, entry + 8);
    directory.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  await writeFile(path, Buffer.concat([directory, ...pngs]));
}
