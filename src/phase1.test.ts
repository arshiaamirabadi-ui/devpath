import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {it,expect} from 'vitest';
import {months,projects,resources,skills,weeks} from './content';
import {lessonGuides} from './lessons';
import {applyLocale,tx} from './locale';

it('preserves the pre-edit Weeks 5–24 curriculum fingerprint',()=>{
 const later=weeks.filter(w=>w.number>=5),ids=new Set(later.flatMap(w=>w.activities.map(a=>a.id)));
 const payload={weeks:later,guides:Object.fromEntries(Object.entries(lessonGuides).filter(([id])=>ids.has(id))),months:months.filter(m=>m.number>=2),skills,resources:resources.filter(r=>!['python-pathlib','python-dataclasses','python-json'].includes(r.id)),projects};
 const actual=createHash('sha256').update(JSON.stringify(payload)).digest('hex');
 const expected=readFileSync(resolve(process.cwd(),'tests/fixtures/weeks-05-24.sha256'),'utf8').trim();
 expect(actual).toBe(expected);
});

it('keeps the 24-week workload, project, identities, and optional time valid',()=>{
 expect(weeks.map(w=>w.number)).toEqual(Array.from({length:24},(_,i)=>i+1));
 const activities=weeks.flatMap(w=>w.activities);expect(new Set(activities.map(a=>a.id)).size).toBe(activities.length);
 expect(projects.map(p=>p.id)).toContain('python-studioflow-v1');
 for(const w of weeks){const required=w.activities.filter(a=>!a.optional);expect(required.reduce((n,a)=>n+a.minutes,0),`week ${w.number}`).toBe(900);expect(required.filter(a=>a.level==='lesson')).toHaveLength(1);expect(required.filter(a=>a.level==='exercise')).toHaveLength(1);const mains=required.filter(a=>a.level==='main-project');expect(mains).toHaveLength(1);expect(mains[0].description).toContain('StudioFlow');}
 expect(activities.filter(a=>a.miniProject).every(a=>a.optional&&a.minutes===60)).toBe(true);
 for(const n of [4,8,12,16,20,24]){const w=weeks[n-1],m=w.activities.find(a=>a.level==='main-project')!;expect(m.recoveryMinutes).toBe(120);expect(m.minutes).toBe(300);expect(m.description).toContain('۱۸۰ دقیقه');expect(m.description).toContain('۱۲۰ دقیقه');}
 expect(weeks.slice(0,4).flatMap(w=>w.activities).map(a=>a.title+' '+a.description).join(' ')).not.toMatch(/FastAPI|PostgreSQL|SQLAlchemy|Alembic|Redis|Celery|Docker|Kubernetes/i);
 for(const a of activities)for(const id of a.resourceIds)expect(resources.some(r=>r.id===id),`${a.id}: ${id}`).toBe(true);
});

it('gives Weeks 1–4 real teaching, runnable examples, prerequisites, exercises, and English text',()=>{
 applyLocale('en');try{for(const w of weeks.slice(0,4)){const lesson=w.activities.find(a=>a.level==='lesson')!,exercise=w.activities.find(a=>a.level==='exercise'&&!a.optional)!,main=w.activities.find(a=>a.level==='main-project')!;
  for(const a of [lesson,exercise,main]){const g=lessonGuides[a.id];expect(g.intro.join(' ').length,a.id).toBeGreaterThan(180);expect(g.steps.length,a.id).toBeGreaterThanOrEqual(3);expect(g.exercise.task.length,a.id).toBeGreaterThan(15);expect(g.exercise.input.length,a.id).toBeGreaterThan(3);expect(g.exercise.expected.length,a.id).toBeGreaterThan(10);expect(g.resourceSections.length,a.id).toBeGreaterThan(0);expect(g.backendApplication,a.id).toBeTruthy();expect(g.studioFlowApplication,a.id).toContain('StudioFlow');expect(g.example?.code,a.id).toBeTruthy();
   const en=[...g.intro,...g.steps.flatMap(s=>[s.title,s.body]),g.exercise.task,g.exercise.input,g.exercise.expected,g.exercise.hint,g.example?.explanation??''].map(tx).join(' ');expect(en,a.id).not.toMatch(/[\u0621-\u064a\u067e\u0686\u0698\u06a9\u06af\u06cc]/);
  }
 }
 const w4mini=weeks[3].activities.find(a=>a.miniProject)!;expect(lessonGuides[w4mini.id].intro.join(' ')).toContain('اختیاری');expect(w4mini.description).toContain('خارج از ۹۰۰ دقیقه');
 }finally{applyLocale('fa')}
});
