import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {it,expect} from 'vitest';
import {months,projects,resources,skills,weeks} from './content';
import {checklistGuides,lessonGuides} from './lessons';
import {applyLocale,prepareLocale,tx} from './locale';
import {blankActivity,freshState,parseBackup} from './logic';
import {learningOverview,projectEvidence,skillActivities,skillReport} from './learning';
import {laterWeeks} from './curriculum-later';

const baseline=JSON.parse(readFileSync(resolve(process.cwd(),'tests/fixtures/curriculum-continuity.json'),'utf8'));
const hash=(value:unknown)=>createHash('sha256').update(JSON.stringify(value)).digest('hex');

it('preserves the published Persian and English Weeks 1–4 content',async()=>{
 const early=weeks.slice(0,4);
 const earlyGuides=Object.fromEntries(early.flatMap(w=>w.activities.map(a=>[a.id,lessonGuides[a.id]])));
 const original={early,earlyGuides,month:months[0]};
 await prepareLocale('en');
 try {
  const english=JSON.parse(JSON.stringify(original),(_key,value)=>typeof value==='string'?tx(value):value);
  expect(hash({...original,english})).toBe(baseline.foundations);
 }finally{applyLocale('fa')}
});

it('preserves ordered curriculum identities and StudioFlow evidence indices',()=>{
 const identities={
  weeks:weeks.map(w=>[w.number,w.activities.filter(a=>a.id!=='python-w23-mini-project').map(a=>[a.id,a.level,a.minutes,a.optional,a.recoveryMinutes,a.miniProject])]),
  skills:skills.map(s=>s.id),
  projects:projects.map(p=>[p.id,p.checklist]),
  projectEvidence,
 };
 expect(hash(identities)).toBe(baseline.identities);
});

it('reads an existing version-1 backup and preserves its progress interpretation',()=>{
 const state=freshState();
 state.settings.startDate='2026-11-14';
 for(const week of weeks.filter(w=>w.number%2===1)){
  state.activities[week.activities[0].id]={...blankActivity,status:'done',read:true,practiced:week.number%3===0,output:'https://example.com/evidence'};
 }
 state.projects['python-studioflow-v1']={checks:[0,3,6,9,12],repo:'',demo:'',docs:'',notes:'synthetic'};
 state.activities['legacy-cuda-optional']={...blankActivity,status:'done',explained:true};
 state.resources.csharp={status:'read',bookmark:true};
 const restored=parseBackup(JSON.stringify(state));
 expect(restored).toEqual(state);
 const survey=skills.map(skill=>[skill.id,skillActivities(skill.id).map(a=>a.id),skillReport(skill.id,restored).score]);
 expect(hash({survey,completion:learningOverview(restored,'2026-11-28').completion})).toBe(baseline.progress);
});

it('installs scoped lectures, independent practice and project contracts for Weeks 5–24',async()=>{
 await prepareLocale('en');
 try {
  expect(laterWeeks.map(plan=>plan.week)).toEqual(weeks.slice(4).map(week=>week.number));
  const stages=checklistGuides['python-studioflow-v1'];
  expect(stages.slice(8,13).map(stage=>[stage.startWeek,stage.targetWeek])).toEqual([[15,16],[16,16],[18,23],[19,19],[20,21]]);
  for(const plan of laterWeeks){
   const week=weeks[plan.week-1];
   for(const activity of week.activities){
    const guide=lessonGuides[activity.id];
    const minutes=guide.steps.map(step=>Number(tx(step.title).match(/(\d+) minutes$/)?.[1]));
    expect(minutes.reduce((sum,mins)=>sum+mins,0),activity.id).toBe(activity.minutes);
    const readingMinutes=guide.resourceSections.reduce((total,r)=>total+Number(tx(r.read).match(/(\d+) minutes\.$/)?.[1]),0);
    expect(readingMinutes,activity.id).toBeLessThanOrEqual(week.number===24&&activity.level==='exercise'&&!activity.optional?minutes.at(-1)!:minutes[0]);
    if(activity.recoveryMinutes)expect(minutes.at(-1)).toBe(activity.recoveryMinutes);
    expect(guide.example?.code).toContain('assert');
    expect(guide.resourceSections.every(r=>r.url.startsWith('https://')&&r.read.includes('دقیقه')&&r.action)).toBe(true);
    for(const entry of [...guide.intro,guide.connections,...guide.checks,...guide.steps.flatMap(step=>[step.title,step.body]),...Object.values(guide.exercise)]) {
     expect(tx(entry),activity.id).not.toMatch(/[\u0600-\u06ff]/);
    }
    if(activity.level==='main-project')expect(guide.checks.map(tx)).toEqual([plan.project.done[1],plan.project.evidence[1]]);
   }
   expect(lessonGuides[week.activities[0].id].exercise.task).not.toBe(lessonGuides[week.activities[1].id].exercise.task);
  }
 }finally{applyLocale('fa')}
});

it('adds real tool starters only to required activities and keeps their Python models',async()=>{
 await prepareLocale('en');
 try {
  const targets=[8,15,16,17,18];
  const commands=['psql','celery','docker compose','nginx -t','python -m unittest'];
  const files=['report.sql','report_jobs.py','compose.yaml','studioflow.conf','.github/workflows/checks.yml'];
  for(const week of weeks)for(const activity of week.activities){
   const guide=lessonGuides[activity.id];
   const index=activity.optional?-1:targets.indexOf(week.number);
   if(index<0){expect(guide.toolStarter,activity.id).toBeUndefined();continue}
   const starter=guide.toolStarter!;
   expect(starter.commands).toContain(commands[index]);
   expect(starter.files.some(([name,body])=>name===files[index]&&body.trim())).toBe(true);
   expect(guide.example?.language).toBe('Python');
   expect(tx(guide.steps[1].body)).toContain('Practical starter');
   expect([starter.title,starter.setup,starter.explanation,starter.practice].map(tx).join(' ')).not.toMatch(/[\u0600-\u06ff]/);
  }
  expect(lessonGuides['python-w14-lesson'].example?.code).toContain("VALUES (7, 1, 'todo')");
 }finally{applyLocale('fa')}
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
