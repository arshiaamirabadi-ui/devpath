import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createServer} from 'vite';

const vite = await createServer({server:{middlewareMode:true,hmr:false},appType:'custom'});
try {
  const {lessonGuides} = await vite.ssrLoadModule('/src/lessons.ts');
  const code = lessonGuides['python-w04-main-project'].example.code;
  const script = fileURLToPath(new URL('../tests/foundations_storage_test.py', import.meta.url));
  const result = spawnSync(process.env.PYTHON || 'python', ['-B', script], {
    input:code,
    stdio:['pipe','inherit','inherit'],
  });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  await vite.close();
}
