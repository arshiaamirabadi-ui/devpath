import {describe,it,expect} from 'vitest';
import {weeks,skills,projects} from './content';
import {blankActivity,freshState,parseBackup} from './logic';
import {skillReport,learningOverview,skillActivities,projectEvidence,relatedSkills} from './learning';

describe('connected learning evidence',()=>{
 it('has traceable required activities and valid project check references for every skill',()=>{
  for(const skill of skills){expect(skillActivities(skill.id).length).toBeGreaterThan(0);for(const ref of projectEvidence[skill.id]??[]){const p=projects.find(p=>p.id===ref.projectId)!;expect(p).toBeDefined();for(const i of ref.checks)expect(p.checklist[i]).toBeTruthy();}}
 });
 it('leaves no required learning activity disconnected from skills',()=>{for(const a of weeks.flatMap(w=>w.activities).filter(a=>!a.optional))expect(relatedSkills(a.id).length,a.id).toBeGreaterThan(0)});
 it('advances only related skills on completion and reverses without mutating the saved self assessment',()=>{
  const skill=skills[0];const s=freshState();s.skills[skill.id]={level:2,evidence:'تمرین مستقل',levels:{}};
  const lesson=skillActivities(skill.id)[0];s.activities[lesson.id]={...blankActivity,status:'done'};
  expect(skillReport(skill.id,s).completion).toBeGreaterThan(0);expect(skillReport(skills.find(x=>x.track==='ai')!.id,s).score).toBe(0);expect(skillReport(skill.id,s).autoLevel).toBe(1);
  s.activities[lesson.id].status='todo';expect(skillReport(skill.id,s).score).toBe(0);expect(s.skills[skill.id].level).toBe(2);
 });
 it('combines lesson, practice and explanation witnesses; a done checkbox alone is not full learning',()=>{
  const skill=skills[0];const s=freshState();for(const a of skillActivities(skill.id))s.activities[a.id]={...blankActivity,status:'done'};
  expect(skillReport(skill.id,s).completion).toBe(100);expect(skillReport(skill.id,s).score).toBeLessThan(100);expect(skillReport(skill.id,s).autoLevel).toBe(1);
  for(const a of skillActivities(skill.id))s.activities[a.id]={...blankActivity,status:'done',read:true,practiced:true,explained:true};
  expect(skillReport(skill.id,s).score).toBe(100);expect(skillReport(skill.id,s).autoLevel).toBe(3);
 });
 it('connects precise project checks to relevant skill practice and retracts on undo',()=>{
  const skill=skills.find(x=>x.track==='backend')!;const s=freshState();const before=skillReport(skill.id,s).score;
  const ref=projectEvidence[skill.id]?.[0];if(!ref||!ref.checks.length)throw new Error('Expected a mapped StudioFlow check');
  s.projects[ref.projectId]={checks:[ref.checks[0]],repo:'',demo:'',docs:'',notes:''};expect(skillReport(skill.id,s).score).toBeGreaterThan(before);
  s.projects[ref.projectId].checks=[];expect(skillReport(skill.id,s).score).toBe(before);
 });
 it('does not count time, bookmarks, optional CUDA or opening a source as learned',()=>{
  const s=freshState();s.sessions=[{id:'s',activityId:'python-w01-lesson',date:'2026-11-14',minutes:60}];s.resources.csharp={status:'read',bookmark:true};s.activities['legacy-cuda-optional']={...blankActivity,status:'done',read:true,practiced:true,explained:true};
  const report=learningOverview(s,'2026-11-15');expect(report.completion).toBe(0);expect(report.learning).toBe(0);expect(report.currentWeek).toBe(1);expect(report.studyDays.reduce((n,d)=>n+d.minutes,0)).toBe(60);
 });
 it('keeps the ship at the first unfinished week despite later work; completes and reverses the odyssey accurately',()=>{
  const s=freshState();for(const a of weeks[20].activities)s.activities[a.id]={...blankActivity,status:'done'};
  expect(learningOverview(s).currentWeek).toBe(1);expect(learningOverview(s).voyage).toBe(0);
  for(const a of weeks[0].activities)s.activities[a.id]={...blankActivity,status:'done'};expect(learningOverview(s).currentWeek).toBe(2);expect(learningOverview(s).voyage).toBeCloseTo(100/24,1);
  for(const w of weeks)for(const a of w.activities)s.activities[a.id]={...blankActivity,status:'done',read:true,practiced:true,explained:true};expect(learningOverview(s).voyage).toBe(100);expect(learningOverview(s).learning).toBe(100);
  s.activities['python-w01-lesson'].status='todo';expect(learningOverview(s).currentWeek).toBe(1);expect(learningOverview(s).voyage).toBeLessThan(100/24);
  expect(parseBackup(JSON.stringify(s))).toEqual(s);
 });
});
