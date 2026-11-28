import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const binary = process.env.NGINX_BINARY;
if (!binary) throw new Error('Set NGINX_BINARY to a local Nginx executable.');
const root = dirname(fileURLToPath(import.meta.url));
const prefix = mkdtempSync(resolve(root, '../../nginx-starter-check-')).replaceAll('\\', '/')+'/';
const sample = resolve(root,'../examples/python-tool-starters/week17/studioflow.conf').replaceAll('\\', '/');
mkdirSync(prefix+'logs');
mkdirSync(prefix+'temp');
writeFileSync(prefix+'nginx.conf', 'events {}\nhttp { include "'+sample+'"; }\n');
const settings = ['-p', prefix, '-c', 'nginx.conf'];
const syntax = spawnSync(binary, [...settings, '-t'], {windowsHide:true, encoding:'utf8'});
assert.equal(syntax.status, 0, syntax.error?.message || syntax.stderr);
console.log(syntax.stderr.trim());

let closeConnection=false;

function upstream() {
  return new Promise((ok, failed) => {
    const server = createServer((request, response) => {
      if(closeConnection){
        response.socket.destroy();
        return;
      }
      response.writeHead(request.url === '/ready' ? 200 : 404);
      response.end();
    });
    server.once('error', failed);
    server.listen(8000, '127.0.0.1', () => ok(server));
  });
}

async function proxyStatus(expected) {
  for (let attempt=0; attempt<30; attempt++) {
    const response = await fetch('http://127.0.0.1:8080/api/ready', {signal:AbortSignal.timeout(800)}).catch(() => null);
    if (response?.status === expected) return;
    await delay(200);
  }
  throw new Error('Proxy did not return status '+expected);
}

const server = await upstream();
const nginx = spawn(binary, [...settings, '-g', 'daemon off;'], {windowsHide:true, stdio:'ignore'});
try {
  await proxyStatus(200);
  closeConnection=true;
  await proxyStatus(502);
  closeConnection=false;
  await proxyStatus(200);
  console.log('PASS: actual Nginx proxy rewritten path and 200 → 502 → 200 (synthetic upstream)');
} finally {
  server.close();
  spawnSync(binary, [...settings, '-s', 'quit'], {windowsHide:true});
  nginx.kill();
}
