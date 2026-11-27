import {expect,it} from 'vitest';
import {projects,skills,weeks} from './content';
import {projectEvidence,skillReport} from './learning';
import {checklistGuides,lessonGuides} from './lessons';
import {applyLocale,prepareLocale,tx} from './locale';
import {foundations} from './python-foundations';
import {freshState} from './logic';

it('renders all thirteen foundation guides with paired content, scoped readings, and exact study blocks',async()=>{
 const activities=weeks.slice(0,4).flatMap(week=>week.activities);
 expect(Object.keys(foundations).sort()).toEqual(activities.map(activity=>activity.id).sort());
 await prepareLocale('en');
 try{
  for(const activity of activities){
   const source=foundations[activity.id];
   const rendered=lessonGuides[activity.id];
   const minutes=source.steps.map(([title])=>Number(title[1].match(/(\d+) minutes$/)?.[1]));
   expect(minutes.reduce((total,count)=>total+count,0),activity.id).toBe(activity.minutes);
   expect(rendered.example?.code,activity.id).toBe(source.code);
   expect(rendered.intro.map(tx),activity.id).toEqual(source.intro.map(paragraph=>paragraph[1]));
   expect(Object.values(rendered.exercise).map(tx),activity.id).toEqual([
    source.task[1],source.input[1],source.expected[1],source.hint[1],
   ]);
   expect(source.readings.every(reading=>reading.url.startsWith('https://')&&reading.minutes>0),activity.id).toBe(true);
   expect(rendered.resourceSections.map(reading=>reading.url),activity.id).toEqual(source.readings.map(reading=>reading.url));
  }
  expect(foundations['python-w04-main-project'].steps.at(-1)?.[0][1]).toContain('120 minutes');
 }finally{applyLocale('fa')}
});

it('offers foundation skills only relevant project milestones and preserves stage identity',()=>{
 const project=projects.find(project=>project.id==='python-studioflow-v1')!;
 const guide=checklistGuides[project.id];
 const earlySkills=skills.filter(skill=>skill.weeks.every(week=>week<=4));
 expect(earlySkills.length).toBeGreaterThan(0);
 for(const skill of earlySkills){
  const checks=projectEvidence[skill.id]?.[0]?.checks??[];
  expect(checks,skill.id).toEqual(expect.arrayContaining([0,1]));
  for(const index of checks)expect(guide[index].startWeek,skill.id).toBeLessThanOrEqual(4);
 }
 expect(guide[2].startWeek).toBe(6);
 expect(guide[3].startWeek).toBe(8);
 expect(guide.map(stage=>stage.stageTitle)).toEqual(project.checklist);
});

it('retains the legacy interpretation of saved checks for every skill touching Week 5 or later',()=>{
 const project=projects.find(project=>project.id==='python-studioflow-v1')!;
 const laterSkills=skills.filter(skill=>skill.weeks.some(week=>week>4));
 expect(laterSkills.some(skill=>skill.weeks.some(week=>week<=4))).toBe(true);
 const indices=project.checklist.map((_,index)=>index);
 const savedSets=[[],...indices.map(index=>[index]),[0,1,4,8,12],indices];
 for(const skill of laterSkills){
  const legacyChecks=indices.filter(index=>skill.weeks.includes(project.weeks[index]??-1));
  expect(projectEvidence[skill.id]?.[0]?.checks??[],skill.id).toEqual(legacyChecks);
  for(const checks of savedSets){
   const state=freshState();
   state.projects[project.id]={checks,repo:'',demo:'',docs:'',notes:''};
   const before=JSON.stringify(state);
   const fraction=legacyChecks.length?legacyChecks.filter(index=>checks.includes(index)).length/legacyChecks.length:0;
   expect(skillReport(skill.id,state),skill.id).toMatchObject({
    score:Math.round(fraction*25),
    project:Math.round(fraction*100),
   });
   expect(JSON.stringify(state)).toBe(before);
  }
 }
});
