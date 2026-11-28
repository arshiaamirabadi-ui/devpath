import {expect,it} from 'vitest';
import {blankActivity,freshState,parseBackup,progress} from './logic';
import {weeks,instructionalWeeks,skills,resources,projects} from './content';
import {learningOverview} from './learning';
import {applyLocale,prepareLocale,tx} from './locale';
import {checklistGuides,lessonGuides} from './lessons';
import {blockChecks,foundationInterviewBlocks,interviews,interviewMinutes,mockMinutes} from './junior-interviews';
import {assessMock,meetsMockTarget,mockForms,mockSections,retakeBlueprint} from './junior-mocks';
import {hasRecordedEvidence,revisedEvidenceKey} from './curriculum-later/junior-practice';

it('keeps interview and mock time inside the 360-hour historical plan',()=>{
 expect(interviews).toHaveLength(24);
 expect(new Set(interviews.map(item=>item.prompt[1])).size).toBe(24);
 expect(blockChecks).toHaveLength(6);
 expect(interviewMinutes).toBe(20);
 expect(mockSections.reduce((sum,section)=>sum+section.minutes,0)).toBe(mockMinutes);
 expect(mockSections.map(section=>section.max)).toEqual([25,20,25,15,15]);
 expect(mockSections.every(({points,max})=>points[0]+points[1]===max)).toBe(true);
 expect(mockForms.map(form=>form.questions.length)).toEqual([5,5]);
 expect(retakeBlueprint).toHaveLength(mockSections.length);
 expect(weeks.flatMap(w=>w.activities).filter(a=>!a.optional).reduce((sum,a)=>sum+a.minutes,0)).toBe(360*60);
});

it('draws foundation interview time from the named canonical exercise steps',async()=>{
 await prepareLocale('en');
 try{
  for(const [index,block] of foundationInterviewBlocks.entries()){
   const exercise=weeks[index].activities.find(activity=>activity.level==='exercise'&&!activity.optional)!;
   expect(exercise.minutes).toBe(240);
   const titles=lessonGuides[exercise.id].steps.map(step=>tx(step.title));
   expect(titles).toContain(`${block.title[1]}, ${block.minutes} minutes`);
   expect(titles.reduce((total,title)=>total+Number(title.match(/(\d+) minutes/)?.[1]),0)).toBe(240);
  }
  expect(interviews[0].prompt[1]).toMatch(/glossary.*press Enter/);
  expect(interviews[0].prompt[1]).not.toMatch(/argv|exit code/);
  expect(interviews[1].evidence[1]).toMatch(/manually.*empty output/);
 }finally{applyLocale('fa')}
});

it('accurately displays deliverables at the original checklist positions',async()=>{
 const project=projects[0];
 const guides=checklistGuides[project.id];
 expect(guides).toHaveLength(project.checklist.length);
 expect(project.checklist[6]).toContain('تخصیص');
 await prepareLocale('en');
 try{
  expect(tx(guides[2].completionCriteria)).toContain('GET/POST');
  expect(tx(guides[3].objective)).toContain('User accounts arrive with authentication');
  expect(tx(guides[6].displayTitle)).toBe('Project membership and permissions');
  expect(guides[6].steps.map(step=>tx(step))).toContain('Separate read, edit and invite permissions.');
 }finally{applyLocale('fa')}
});

it('distinguishes a low total from a weak section and requires passing different adjacent forms',()=>{
 const passes=[22,17,23,12,12];
 expect(assessMock(passes)).toEqual({total:86,weakSections:[],passed:true});
 expect(assessMock([19,15,19,12,12])).toEqual({total:77,weakSections:[],passed:false});
 expect(assessMock([25,20,25,15,0])).toEqual({total:85,weakSections:[4],passed:false});
 expect(assessMock([25,20,18,15,15])).toEqual({total:93,weakSections:[2],passed:false});
 expect(assessMock([20,17,22,13,13]).passed).toBe(true);
 expect(()=>assessMock([25,20,25,15,15.1])).toThrow(RangeError);
 expect(meetsMockTarget([{form:'A',scores:passes},{form:'B',scores:passes}])).toBe(true);
 expect(meetsMockTarget([{form:'A',scores:passes},{form:'A',scores:passes}])).toBe(false);
 expect(meetsMockTarget([{form:'A',scores:passes},{form:'B',scores:[25,20,25,15,0]},{form:'A',scores:passes}])).toBe(false);
 expect(meetsMockTarget([{form:'A',scores:passes},{form:'B',scores:passes},{form:'C1',scores:passes},{form:'D1',scores:passes}])).toBe(true);
 expect(meetsMockTarget([{form:'C1',scores:passes},{form:'d1',scores:passes},{form:' c1 ',scores:passes}])).toBe(false);
});

it('keeps legacy ticks and optional AI separate from deployment and interview evidence',()=>{
 const state=freshState();
 const week=weeks[22];
 for(const activity of week.activities.filter(a=>!a.optional))state.activities[activity.id]={...blankActivity,status:'done',read:true,practiced:true,explained:true};
 const main='python-w23-main-project',practice='python-w23-exercises',optional='python-w23-mini-project';
 const deployment=revisedEvidenceKey('deployment',23);
 const interview=revisedEvidenceKey('interview',23);
 state.projects['python-studioflow-v1']={checks:[13],repo:'',demo:'',docs:'',notes:'Old AI record'};
 state.notes.push({id:'old-ai',target:main,text:'AI stub evidence from the old curriculum',updatedAt:'2026-11-28T10:00:00Z'});
 expect(hasRecordedEvidence(state.notes,main,deployment)).toBe(false);
 expect(hasRecordedEvidence(state.notes,practice,interview)).toBe(false);
 expect(progress(week.activities,state)).toBe(100);
 const historical=learningOverview(state,'2026-11-28').completion;
 state.activities[optional]={...blankActivity,status:'done'};
 state.notes.push({id:'deploy',target:main,text:deployment+': redacted external smoke for r7',updatedAt:'2026-11-28T10:01:00Z'});
 state.notes.push({id:'interview',target:practice,text:interview+': expected release r7 and HTTPS 200',updatedAt:'2026-11-28T10:02:00Z'});
 const restored=parseBackup(JSON.stringify(state));
 expect(restored).toEqual(state);
 expect(hasRecordedEvidence(restored.notes,main,deployment)).toBe(true);
 expect(hasRecordedEvidence(restored.notes,practice,interview)).toBe(true);
 expect(hasRecordedEvidence(restored.notes,main,interview)).toBe(false);
 expect(learningOverview(restored,'2026-11-28').completion).toBe(historical);
 expect(restored.projects['python-studioflow-v1'].checks).toEqual([13]);
 expect(week.activities.find(a=>a.id===optional)).toMatchObject({optional:true,minutes:60});
});

it('aligns teaching labels and resource weeks while retaining historical skill ranges',()=>{
 const skill=(suffix:string)=>skills.find(s=>s.id==='python-'+suffix)!;
 expect(skill('ci-cd').weeks).toEqual([21]);
 expect(instructionalWeeks(skill('ci-cd'))).toEqual([18,23]);
 expect(instructionalWeeks(skill('observability'))).toEqual([19,23]);
 expect(instructionalWeeks(skill('django-drf'))).toEqual([24]);
 expect(resources.find(r=>r.id==='drf')).toMatchObject({supplemental:true,weeks:[24]});
});
