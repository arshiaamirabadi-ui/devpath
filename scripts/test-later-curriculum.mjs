import { spawnSync } from 'node:child_process';
import { createServer } from 'vite';

const vite = await createServer({server:{middlewareMode:true,hmr:false}, appType:'custom'});
try {
  const {weeks} = await vite.ssrLoadModule('/src/content.ts');
  const {lessonGuides} = await vite.ssrLoadModule('/src/lessons.ts');
  const samples = new Map();
  for (const activity of weeks.slice(4).flatMap(week => week.activities)) {
    const code = lessonGuides[activity.id].example.code;
    samples.set(code, [...(samples.get(code) ?? []), activity.id]);
  }
  for (const [code, ids] of samples) {
    const result = spawnSync(process.env.PYTHON || 'python', ['-B', '-'], {
      input:code, encoding:'utf8', timeout:20000,
    });
    if (result.error) throw new Error('Could not run '+ids.join(', '), {cause:result.error});
    if (result.status !== 0) {
      console.error('FAIL '+ids.join(', ')+'\n'+result.stderr);
      process.exitCode = 1;
    } else {
      console.log('PASS '+ids.join(', '));
    }
  }
  console.log(samples.size+' distinct curriculum examples checked');
} finally {
  await vite.close();
}
