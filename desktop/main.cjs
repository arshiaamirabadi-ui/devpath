const { app, BrowserWindow, Menu, net, protocol, session, shell } = require('electron');
const { mkdirSync } = require('node:fs');
const { isAbsolute, join } = require('node:path');
const { pathToFileURL } = require('node:url');

const scheme = 'devpath';
const origin = 'devpath://workspace';
const assets = join(__dirname, 'renderer');
const profile = app.commandLine.getSwitchValue('user-data-dir') || join(app.getPath('appData'), 'DevPath', 'Desktop');
if (!isAbsolute(profile)) throw new Error('The DevPath data directory must be absolute.');
mkdirSync(profile, { recursive: true });
app.setPath('userData', profile);
app.setAppUserModelId('io.github.arshiaamirabadi.devpath.desktop');

protocol.registerSchemesAsPrivileged([{
  scheme,
  privileges: { standard: true, secure: true, supportFetchAPI: true, codeCache: true },
}]);

const policy = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firestore.googleapis.com",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "form-action 'none'",
].join('; ');

function isWorkspace(url) {
  return url.protocol === scheme + ':' && url.host === 'workspace' && !url.username && !url.password;
}

async function serveAsset(request) {
  const url = new URL(request.url);
  if (request.method !== 'GET' || !isWorkspace(url)) return new Response(null, { status: 404 });
  const pathname = url.pathname === '/' ? '/index.html' : url.pathname;
  // Vite emits ASCII filenames. Disallow encoded separators, ADS, and dot segments on Windows.
  if (!/^\/(?:[A-Za-z0-9_-][A-Za-z0-9_.-]*\/)*[A-Za-z0-9_-][A-Za-z0-9_.-]*$/.test(pathname)) {
    return new Response(null, { status: 404 });
  }
  try {
    const response = await net.fetch(pathToFileURL(join(assets, pathname.slice(1))).href);
    if (pathname !== '/index.html') return response;
    const headers = new Headers(response.headers);
    headers.set('Content-Security-Policy', policy);
    return new Response(response.body, { status: response.status, headers });
  } catch {
    return new Response(null, { status: 404 });
  }
}

function openResource(raw) {
  const url = new URL(raw);
  if (url.protocol === 'https:' && !url.username && !url.password) {
    void shell.openExternal(url.href).catch(error => console.warn('Could not open the resource', error));
  }
}

let window;
async function createWindow() {
  protocol.handle(scheme, serveAsset);
  const browserSession = session.defaultSession;
  browserSession.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
  browserSession.setPermissionCheckHandler(() => false);

  window = new BrowserWindow({
    width: 1240,
    height: 850,
    minWidth: 390,
    minHeight: 600,
    backgroundColor: '#0a0c13',
    icon: join(assets, 'icons', 'devpath.png'),
    webPreferences: { sandbox: true, nodeIntegration: false, contextIsolation: true },
  });
  Menu.setApplicationMenu(null);
  const contents = window.webContents;
  contents.on('will-navigate', event => {
    if (isWorkspace(new URL(event.url))) return;
    event.preventDefault();
    openResource(event.url);
  });
  contents.setWindowOpenHandler(({ url }) => {
    openResource(url);
    return { action: 'deny' };
  });
  browserSession.on('will-download', (_event, item, source) => {
    const filename = item.getFilename();
    if (source !== contents || !item.getURL().startsWith('blob:' + origin + '/') ||
        !/^devpath-backup-\d{4}-\d{2}-\d{2}\.json$/.test(filename)) {
      item.cancel();
      return;
    }
    item.setSaveDialogOptions({
      title: 'DevPath',
      defaultPath: join(app.getPath('downloads'), filename),
      filters: [{ name: 'DevPath JSON', extensions: ['json'] }],
    });
  });
  await window.loadURL(origin + '/');
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!window || window.isDestroyed()) return;
    if (window.isMinimized()) window.restore();
    window.focus();
  });
  app.on('window-all-closed', () => app.quit());
  app.whenReady().then(createWindow).catch(error => {
    console.error(error);
    app.exit(1);
  });
}
