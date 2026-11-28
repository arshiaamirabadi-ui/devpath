import type {FoundationGuide,Pair,Reading} from '../python-foundations';
import {interviewMinutes,mockMinutes} from '../junior-interviews';

type Role='lesson'|'exercises'|'main-project'|'mini-project';
type Segment=[title:Pair,minutes:number,instruction:Pair];
export const p=(fa:string,en:string):Pair=>[fa,en];

export interface Lab {
 task:Pair;
 input:Pair;
 expected:Pair;
 hint:Pair;
 code:string;
 explanation?:Pair;
}
export interface Slice {
 goal:Pair;
 contract:Pair;
 failure:Pair;
 done:Pair;
 evidence:Pair;
}
export interface WeekPlan {
 week:number;
 topic:Pair;
 prerequisite:Pair;
 concept:Pair;
 choice:Pair;
 failure:Pair;
 explain:Pair;
 read:Reading;
 further?:Reading;
 optionalReading?:Reading;
 lesson:Lab;
 exercise:Lab;
 project:Slice;
 optional?:Lab;
}

export function reading(title:string,url:string,scope:Pair,action:Pair,minutes=25):Reading {
 return {id:url,title,url,minutes,focus:scope,read:scope,action};
}

function time([title,minutes,instruction]:Segment):[Pair,Pair] {
 const fa=String(minutes).replace(/[0-9]/g,n=>'۰۱۲۳۴۵۶۷۸۹'[Number(n)]);
 return [p(title[0]+'، '+fa+' دقیقه',title[1]+', '+minutes+' minutes'),instruction];
}

const review=p('۲۰ دقیقه مرور قرارداد خروجی‌های این بلوک، ۷۰ دقیقه رفع یک نقص ثبت‌شده یا تکمیل شاهد قبلی، ۳۰ دقیقه اجرای دوباره و ثبت نتیجه. قابلیت جدید فقط در ۱۸۰ دقیقهٔ بخش ساخت انجام می‌شود.','Spend 20 minutes reviewing the block’s contracts, 70 fixing one recorded gap or completing missing evidence, and 30 rerunning checks and recording the result. New features belong in the 180-minute build block.');
const predict=p('پیش از اجرا خروجی را بنویس و دلیلش را بگو. یک ورودی را تغییر بده، نتیجهٔ تازه را پیش‌بینی کن، بعد اجرا و تفاوت را ثبت کن.','Write the expected result and explain why before running. Change one input, predict again, then run and record the difference.');
const evidence=p('ورودی، پیش‌بینی، خروجی واقعی و دلیل تفاوت احتمالی را همراه یک آزمون مستقل ثبت کن.','Record input, prediction, actual output, and the reason for any difference, alongside an independent check.');
const limit=p('نمونه را محلی و با دادهٔ ساختگی اجرا کن. اگر ابزار سرویس را نداری، ابتدا مدل محلی را انجام بده و بررسی یکپارچه را در گزارش باز بگذار.','Run the example locally with synthetic data. If service tooling is unavailable, complete the local model first and record the integration check as outstanding.');

function guide(plan:WeekPlan,role:Role):FoundationGuide {
 const project=role==='main-project';
 const lesson=role==='lesson';
 const optional=role==='mini-project';
 const lab=optional?plan.optional!:lesson?plan.lesson:plan.exercise;
 const recovery=plan.week%4===0;
 const readings=optional?[plan.optionalReading??{...plan.read,minutes:10}]:[plan.read,...(plan.further?[plan.further]:[])];
 const readingTask=p(readings.map(r=>r.action[0]).join(' '),readings.map(r=>r.action[1]).join(' '));
 const steps:Segment[]=project?[
  [p('قرارداد و معیار','Contract and criteria'),recovery?35:55,plan.project.contract],
  [p('ساخت برش','Implement the slice'),recovery?85:145,plan.project.goal],
  [p('اثبات حالت شکست','Prove failure behavior'),recovery?60:100,plan.project.done],
  ...(recovery?[[p('مرور و جبران بلوک','Block recovery and review'),120,review] as Segment]:[]),
 ]:lesson?[
  [p('مطالعهٔ هدفمند و پرسش مفهوم','Focused reading and concept check'),75,readingTask],
  [p('اجرای هدایت‌شده و خواندن کد','Guided run and code reading'),100,plan.explain],
  [p('پیش‌بینی مستقل و تغییر ورودی','Independent prediction and input change'),110,lab.task],
  [p('خطایابی و مرور','Debug and review'),75,plan.failure],
 ]:plan.week===24&&!optional?[
  [p('مرور سریع و تمرین مصاحبه','Short recap and interview practice'),interviewMinutes,p('پرسش مصاحبهٔ همین هفته را مستقل حل کن.','Answer the weekly interview question independently.')],
  [p('مصاحبهٔ آزمایشی A','Mock interview A'),mockMinutes,p('فرم A را مستقل و بدون نگاه به پاسخ‌نامه حل کن. پاسخ‌نامه تا پایان هر دو فرم بسته می‌ماند.','Complete Form A independently. Keep the answer guide closed until both forms are finished.')],
  [p('مصاحبهٔ آزمایشی B','Mock interview B'),mockMinutes,p('فرم B را مستقل و قبل از دیدن پاسخ‌نامهٔ هر دو فرم حل کن.','Complete Form B independently before opening either answer guide.')],
  [p('امتیازدهی، مرور و آماده‌سازی','Scoring, review and preparation'),70,p('دو فرم را امتیاز بده و خواندنی کوتاه را مرور و شاهد اجرای تازه را از پروژهٔ همین هفته آماده کن.','Score both forms, complete the short reading, and prepare the clean-run evidence from this week’s project.')],
 ]:[
  [p('نمونه و پیش‌بینی','Worked seed and prediction'),optional?20:60,p(readingTask[0]+' '+predict[0],readingTask[1]+' '+predict[1])],
  [p('پیاده‌سازی مستقل','Independent implementation'),optional?25:110,lab.task],
  [p('آزمون و شاهد','Test and evidence'),optional?15:50,lab.expected],
 ];
 if(!project&&!lesson&&!optional&&plan.week!==24)steps.push([p('مصاحبهٔ مستقل','Independent interview'),interviewMinutes,p('مسئلهٔ مصاحبهٔ همین فعالیت را حل کن و شاهد را جدا ثبت کن.','Solve this activity’s interview question and save its evidence separately.')]);
 return {
  intro:project?[plan.project.goal,plan.project.contract,plan.project.failure]:lesson?[plan.concept,plan.choice,plan.failure]:[lab.task,lab.expected,lab.hint],
  objective:project?plan.project.done:lab.task,
  topics:[plan.topic],
  backend:plan.choice,
  studio:p('StudioFlow: '+plan.project.goal[0],'StudioFlow: '+plan.project.goal[1]),
  alternative:limit,
  prerequisite:plan.prerequisite,
  steps:steps.map(time),
  task:project?plan.project.goal:lab.task,
  input:project?plan.project.contract:lab.input,
  expected:project?plan.project.done:lab.expected,
  hint:project?plan.project.failure:lab.hint,
  checks:project?[plan.project.done,plan.project.evidence]:[lab.expected,evidence],
  pitfalls:[plan.failure],
  code:lab.code,
  explanation:project?p('نمونه کوچک، فرضیهٔ فنی همین پروژه را جدا می‌کند. قرارداد تحویل و آزمون یکپارچه را روی StudioFlow اجرا کن. '+(lab.explanation??plan.explain)[0],'The small example isolates this project’s technical hypothesis. Apply the deliverable contract and integration checks to StudioFlow. '+(lab.explanation??plan.explain)[1]):lab.explanation??plan.explain,
  readings,
 };
}

export function activitiesFor(plans:WeekPlan[]):Record<string,FoundationGuide> {
 return Object.fromEntries(plans.flatMap(plan=>{
  const base='python-w'+String(plan.week).padStart(2,'0');
  const roles:Role[]=plan.optional?['lesson','exercises','main-project','mini-project']:['lesson','exercises','main-project'];
  return roles.map(role=>[base+'-'+role,guide(plan,role)]);
 }));
}
