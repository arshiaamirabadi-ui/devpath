import {weeks,skills,projects,resources,type Activity,type Track} from './content';
import {addDays,blankActivity,progress,todayISO,type PersonalState} from './logic';
import {milestoneWindows} from './studioflow-milestones';

const activities=weeks.flatMap(w=>w.activities).filter(a=>!a.optional);
export type Skill=typeof skills[number];
const mainProject=projects[0];
const milestones=mainProject.checklist.map((_,index)=>index);
export const projectEvidence:Record<string,{projectId:string;checks:number[]}[]>={};
for(const skill of skills){
 const checks=milestones.filter(index=>{
  // Preserve the scoring contract for every skill shared with the later curriculum.
  if(skill.weeks.some(week=>week>4))return skill.weeks.includes(mainProject.weeks[index]??-1);
  const window=milestoneWindows[index];
  return window && skill.weeks.some(week=>week>=window[0]&&week<=window[1]);
 });
 if(checks.length)projectEvidence[skill.id]=[{projectId:mainProject.id,checks}];
}
const skillLinks=new Map(skills.map(skill=>[skill.id,activities.filter(a=>skill.weeks.includes(a.week)&&(a.track===skill.track||a.track==='project'||skill.track==='backend'&&a.track==='systems'))]));
const reverseLinks=new Map(activities.map(a=>[a.id,skills.filter(s=>skillLinks.get(s.id)?.some(item=>item.id===a.id))]));
export const skillActivities=(id:string):Activity[]=>skillLinks.get(id)??[];
export const relatedSkills=(id:string)=>reverseLinks.get(id)??[];
const precise=(value:number)=>value>=100?100:Math.min(99.9,Math.round(value*10)/10);
const ratio=(list:Activity[],get:(a:Activity)=>number)=>{const weight=list.reduce((n,a)=>n+a.minutes,0);return weight?list.reduce((n,a)=>n+a.minutes*get(a),0)/weight:0};
function projectPractice(id:string,state:PersonalState){const refs=(projectEvidence[id]??[]).flatMap(ref=>ref.checks.map(check=>({id:ref.projectId,check})));return refs.length?refs.filter(r=>state.projects[r.id]?.checks.includes(r.check)).length/refs.length:0}
export const autoLabels=['آغاز راه','در حال یادگیری','توانایی عملی','آمادهٔ توضیح'] as const;
export function skillReport(id:string,state:PersonalState){
 const list=skillActivities(id),get=(a:Activity)=>state.activities[a.id]??blankActivity;
 const completion=progress(list,state),read=ratio(list,a=>Number(get(a).read)),explained=ratio(list,a=>Number(get(a).explained));
 const project=projectPractice(id,state),practice=Math.max(ratio(list,a=>Number(get(a).practiced||!!get(a).output)),project);
 const score=Math.round(completion*.5+read*15+practice*25+explained*10);
 const autoLevel=completion===100&&practice>=.5?(explained===1&&read===1?3:2):score>0?1:0;
 const self=state.skills[id];
 return {id,activities:list,completion,read:Math.round(read*100),practice:Math.round(practice*100),explained:Math.round(explained*100),project:Math.round(project*100),score,autoLevel,selfLevel:self?.level??0,selfEvidence:self?.evidence??'',projects:projectEvidence[id]??[]};
}
function activityLearning(a:Activity,state:PersonalState){
 const v=state.activities[a.id]??blankActivity;
 const project=Math.max(0,...relatedSkills(a.id).map(s=>projectPractice(s.id,state)));
 return Number(v.status==='done')*50+Number(v.read)*15+Math.max(Number(v.practiced||!!v.output),project)*25+Number(v.explained)*10;
}
export function learningOverview(state:PersonalState,today=todayISO()){
 const reports=skills.map(s=>({...s,...skillReport(s.id,state)}));
 const weekReports=weeks.map(w=>({number:w.number,title:w.title,month:w.month,completion:progress(w.activities,state),learning:precise(ratio(w.activities.filter(a=>!a.optional),a=>activityLearning(a,state)))}));
 const first=weekReports.findIndex(w=>w.completion<100),index=first<0?weeks.length-1:first;
 const voyage=first<0?100:Math.round((first+Math.max(weekReports[index].completion,weekReports[index].learning)/100)/weeks.length*1000)/10;
 const studyDays=Array.from({length:30},(_,i)=>{const date=addDays(today,i-29);return {date,minutes:state.sessions.filter(s=>s.date===date).reduce((n,s)=>n+s.minutes,0)}});
 const tracks=(['backend','ai','systems','project'] as Track[]).map(track=>{const list=activities.filter(a=>a.track===track);return {id:track,completion:progress(list,state),learning:precise(ratio(list,a=>activityLearning(a,state))),skills:reports.filter(s=>s.track===track)}});
 const checks=projects.reduce((n,p)=>n+p.checklist.length,0),checked=projects.reduce((n,p)=>n+(state.projects[p.id]?.checks.filter(i=>i<p.checklist.length).length??0),0);
 return {completion:progress(activities,state),learning:precise(ratio(activities,a=>activityLearning(a,state))),currentWeek:weekReports[index].number,currentMonth:weekReports[index].month,voyage,finished:first<0,reports,weeks:weekReports,tracks,studyDays,done:activities.filter(a=>state.activities[a.id]?.status==='done').length,total:activities.length,practiced:reports.filter(s=>s.autoLevel>=2).length,explained:reports.filter(s=>s.autoLevel===3).length,started:reports.filter(s=>s.score>0).length,selfSupported:reports.filter(s=>s.selfLevel>0&&s.selfEvidence.trim()).length,projectProgress:checks?Math.round(checked/checks*100):0,delivered:projects.filter(p=>p.checklist.every((_,i)=>state.projects[p.id]?.checks.includes(i))).length,next:activities.find(a=>state.activities[a.id]?.status!=='done'),logbook:state.notes.filter(n=>n.text.trim()).length,reviews:Object.values(state.reviews).filter(r=>Object.values(r).some(v=>v.trim())).length,sources:resources.filter(r=>state.resources[r.id]?.status==='read').length};
}
export const projectTrack=(id:string):Track=>projects.find(p=>p.id===id)?'project':'backend';
