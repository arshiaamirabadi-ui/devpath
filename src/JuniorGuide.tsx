import {Code2,ListChecks,Target} from 'lucide-react';
import {getLanguage} from './locale';
import {useStore} from './store';
import {LessonHeading} from './ui';
import type {Activity} from './content';
import type {Pair} from './python-foundations';
import {blockChecks,foundationInterviewBlocks,interviews,interviewMinutes,mockMinutes} from './junior-interviews';
import {mockForms,mockSections,retakeBlueprint} from './junior-mocks';
import {hasRecordedEvidence,juniorPractice,revisedEvidenceKey} from './curriculum-later/junior-practice';

const tr=(fa:string,en:string)=>getLanguage()==='fa'?fa:en;
const pair=(value:Pair)=>tr(...value);

function Evidence({activity,kind}:{activity:Activity;kind:'interview'|'review'|'deployment'}){
 const {state}=useStore();
 const key=revisedEvidenceKey(kind,activity.week);
 const recorded=hasRecordedEvidence(state.notes,activity.id,key);
 return <p className="muted" data-testid={'junior-evidence-'+kind} data-recorded={recorded}>
  {recorded?tr('شاهد جداگانه ثبت شده است. اعتبار پاسخ را با معیار مقایسه کن.','A separate evidence note is recorded. Check its contents against the criteria.'):tr('هنوز شاهد جداگانه ثبت نشده است.','No separate evidence note is recorded.')}
  {' '}{tr('در یادداشت همین فعالیت پس از این پیشوند شاهد را بنویس','Start a note on this activity with this prefix, followed by your evidence')}{' '}
  <code dir="ltr">{key}:</code>
 </p>;
}

function MockGuide(){
 return <section className="lesson-section" data-section="mock-interviews">
  <LessonHeading compact={false} icon={ListChecks} tone="violet">{tr('دو مصاحبهٔ آزمایشی استخدام','Two job interview mocks')}</LessonHeading>
  <p>{tr('دو فرم A و B هر کدام ۷۵ دقیقه‌اند و در همان ۲۴۰ دقیقهٔ تمرین جا دارند. هر فرم را مستقل و بدون AI حل کن. پاسخ‌نامه را بعد از پایان هر دو فرم باز کن.','Forms A and B take 75 minutes each within your 240-minute practice. Solve both independently without AI. Open the rubrics after finishing both.')}</p>
  <p>{tr('برای هر معیار، پاسخ کامل امتیاز کامل، پاسخ درست اما ناقص نصف رو به پایین و پاسخ نادرست یا بی‌شاهد صفر می‌گیرد. امتیاز کل از جمع به دست می‌آید و گرد نمی‌شود. حداقل هر بخش ۷۵٪ رو به بالا گرد می‌شود: ۱۹، ۱۵، ۱۹، ۱۲ و ۱۲. برای قبولی دوره، در دو فرم متفاوت متوالی دست‌کم ۸۵ بگیر و حداقل امتیاز هر بخش را هم کسب کن.','Award full points for a complete criterion, half rounded down for a correct but incomplete one, and zero for incorrect or unsupported work. Sum the points without rounding. Round each 75% section floor up: 19, 15, 19, 12 and 12. For the course target earn at least 85 and meet every section floor on two consecutive different forms.')}</p>
  <p>{tr('اگر جمع زیر ۸۵ است دامنهٔ تمرین را مرور کن. اگر کف بخشی رد شده، همان مهارت را ترمیم کن. امکان دارد هر دو علت هم‌زمان رخ دهند. تلاش ناموفق رشته را قطع می‌کند. برای بازآزمون مستقل، از دستور ساخت فرم‌های تازه در پایین استفاده کن. مرور اختیاری با همراه یا AI بعد از ثبت امتیاز است.','A total below 85 calls for wider review. A missed section floor calls for targeted practice. Both reasons can apply. A failing attempt breaks the sequence. For an independent retake, use the fresh-form instructions below. Optional peer or AI feedback comes after scoring.')}</p>
  {mockForms.map(form=><details key={form.name}><summary>{tr('فرم','Form')} {form.name} ({mockMinutes} {tr('دقیقه','minutes')})</summary>
   {form.questions.map((question,index)=>{
    const section=mockSections[index];
    return <div className="resource-compact" key={index}>
     <h4>{pair(section.title)} · {section.minutes} {tr('دقیقه','minutes')} · {section.max} {tr('امتیاز','points')}</h4>
     <p>{pair(question.prompt)}</p>
     <details><summary>{tr('پاسخ و معیار امتیازدهی','Answer and scoring guide')}</summary>
      <ul>{question.answer.map((criterion,i)=><li key={i}>{section.points[i]} — {pair(criterion)}</li>)}</ul>
     </details>
    </div>;
   })}
  </details>)}
  <details data-section="mock-retake"><summary>{tr('ساخت دو فرم تازهٔ بازآزمون','Prepare two fresh retake forms')}</summary>
   <p>{tr('در نوبت بازآزمون، همراهت دو فرم بی‌پاسخ با شناسه‌های تازه مثل C1 و D1 و همین وزن‌ها، زمان و دو معیار برای هر بخش آماده کند. دست‌کم داده و یکی از شرایط اصلی هر مسئله عوض شود. تغییر اسم یا عدد بدون تغییر تصمیم کافی نیست. سؤال یا پاسخ دیده‌شده تکرار نشود. همراه سؤال‌ها را با فرم‌های قبلی بسنجد و کلید را تا پایان هر دو فرم جدا نگه دارد.','For a retake, have a partner prepare two unseen forms with fresh IDs such as C1 and D1, using the same weights, timing and two criteria per section. Change the data and at least one decision-bearing condition in every task. Renaming or renumbering the same task is insufficient. Compare against past prompts and keep both keys sealed until both attempts finish.')}</p>
   <ol>{retakeBlueprint.map((rule,i)=><li key={i}><strong>{pair(mockSections[i].title)}</strong> {pair(rule)}</li>)}</ol>
   <p>{tr('در یک نوبت تمرین بعدی، دو فرم تازه جای همان دو بازهٔ ۷۵ دقیقه‌ای را می‌گیرند. شناسه، سناریو و امتیاز را ثبت کن. فرم دیده‌شده یا شناسهٔ تکراری در دو قبولی متوالی شمرده نمی‌شود.','In a later practice session, the two fresh forms replace the two 75-minute slots. Record each ID, scenario and score. Seen prompts and reused form IDs do not count toward the consecutive passes.')}</p>
  </details>
 </section>;
}

export default function JuniorGuide({activity}:{activity:Activity}){
 if(activity.optional)return null;
 const {week,level}=activity;
 const practice=juniorPractice[activity.id.slice('python-w'.length)];
 const interview=level==='exercise'?interviews[week-1]:undefined;
 const foundation=foundationInterviewBlocks[week-1];
 const review=level==='main-project'&&week%4===0?blockChecks[week/4-1]:undefined;
 return <>
  {week===23&&<aside className="lesson-section" data-section="curriculum-revision">
   <h3>{tr('پیشرفت قبلی و شاهد استقرار','Existing progress and deployment evidence')}</h3>
   <p>{tr('تیک‌های قبلی حفظ می‌شوند و ممکن است مربوط به تمرین AI قبلی باشند. برای مهارت استقرار، شاهد جدید را در پروژهٔ اصلی هفتهٔ ۲۳ جدا ثبت کن. تمرین AI در مینی‌پروژهٔ اختیاری است.','Existing checkmarks remain and may refer to the earlier AI exercise. Record new deployment evidence separately on the Week 23 main project. The AI exercise is in the optional mini-project.')}</p>
   {level==='main-project'&&<Evidence activity={activity} kind="deployment"/>}
  </aside>}
  {practice&&<section className="lesson-section" data-section="junior-practice">
   <LessonHeading compact={false} icon={Code2} tone="blue">{pair(practice.title)}</LessonHeading>
   {practice.text.map((line,index)=><p key={index}>{pair(line)}</p>)}
   {practice.commands&&<div className="lesson-code"><pre dir="ltr"><code>{practice.commands}</code></pre></div>}
   {practice.files?.length&&<details><summary>{tr('فایل نمونه','Example file')}</summary>
    {practice.files.map(([name,code])=><div className="lesson-code" key={name}><span dir="ltr">{name}</span><pre dir="ltr"><code>{code}</code></pre></div>)}
   </details>}
  </section>}
  {interview&&<section className="lesson-section" data-section="junior-interview">
   <LessonHeading compact={false} icon={Target} tone="violet">{tr('تمرین مصاحبهٔ مستقل','Independent interview practice')}</LessonHeading>
   <p>{tr('۲۰ دقیقه از تمرین همین هفته: ۳ دقیقه پیش‌بینی، ۱۰ دقیقه حل بدون AI، ۵ دقیقه تست و ۲ دقیقه توضیح. بعد از ثبت نتیجه می‌توانی بازخورد بگیری.','Use 20 minutes from this week’s practice: 3 predict, 10 solve without AI, 5 test, and 2 explain. Get optional feedback after recording your result.')}</p>
   {foundation&&<p data-testid="foundation-interview-allocation">{tr(
    `از زیربخش «${foundation.title[0]}» با بودجهٔ ${foundation.minutes} دقیقه، ${interviewMinutes} دقیقه را به مصاحبه و ${foundation.minutes-interviewMinutes} دقیقه را به کارهای همان زیربخش اختصاص بده. مجموع تمرین ۲۴۰ دقیقه است.`,
    `From “${foundation.title[1]}” (${foundation.minutes} minutes), use ${interviewMinutes} for the interview and ${foundation.minutes-interviewMinutes} for that section’s other work. Practice still totals 240 minutes.`,
   )}</p>}
   <p>{pair(interview.prompt)}</p><p>{pair(interview.evidence)}</p>
   <Evidence activity={activity} kind="interview"/>
  </section>}
  {review&&<section className="lesson-section" data-section="junior-block-review">
   <LessonHeading compact={false} icon={ListChecks} tone="blue">{tr('سنجش پایان بلوک','End-of-block check')}</LessonHeading>
   <p>{tr('۲۰ دقیقه از ۱۲۰ دقیقهٔ مرور همین بلوک را به این سنجش بده. در ۱۰۰ دقیقهٔ باقی‌مانده یک شکاف را رفع و شاهد را دوباره اجرا کن.','Use 20 minutes of this block’s 120-minute review for this check. Spend the remaining 100 minutes closing one gap and rerunning the evidence.')}</p>
   <p>{pair(review)}</p><Evidence activity={activity} kind="review"/>
  </section>}
  {week===24&&level==='exercise'&&<MockGuide/>}
 </>;
}
