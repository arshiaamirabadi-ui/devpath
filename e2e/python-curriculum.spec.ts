import {test,expect} from '@playwright/test';
import {projects,weeks} from '../src/content';
import {freshState} from '../src/logic';

const persian=/[\u0621-\u064a\u067e\u0686\u0698\u06a9\u06af\u06cc]/;
const studioFlowProject=projects.find(project=>project.id==='python-studioflow-v1')!;

test('the reading shortcut focuses the readings in Persian and English',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/#/activity/python-w04-lesson');
 const guide=page.getByTestId('lesson-guide-python-w04-lesson');
 const readings=guide.locator('[data-section="readings"]');
 await guide.getByRole('button',{name:'منابع مطالعه',exact:true}).click();
 await expect(readings).toBeFocused();
 await expect(readings.locator('.lesson-source').first()).toBeInViewport();
 await page.getByRole('button',{name:'Switch to English',exact:true}).click();
 await expect(page.locator('html')).toHaveAttribute('lang','en');
 await guide.getByRole('button',{name:'Reading',exact:true}).click();
 await expect(readings).toBeFocused();
 await expect(readings.locator('.lesson-source').first()).toBeInViewport();
});

test('Weeks 1–4 open the current lessons, exercises, and StudioFlow projects',async({page})=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/#/');
 await expect(page.getByRole('heading',{name:'سلام، به مسیرت خوش آمدی',exact:true})).toBeVisible();

 for(const week of weeks.slice(0,4)){
  await page.goto(`/#/week/${week.number}`);
  await expect(page.locator('main h1')).toBeVisible();
  for(const activity of week.activities){
   await page.goto(`/#/week/${week.number}`);
   const row=page.getByTestId(`activity-row-${activity.id}`);
   await expect(row).toBeVisible();
   if(activity.level==='main-project')await expect(row).toContainText('StudioFlow');
   await row.locator(`a[href="#/activity/${activity.id}"]`).first().click();
   await expect(page).toHaveURL(new RegExp(`#/activity/${activity.id}$`));
   const guide=page.getByTestId(`lesson-guide-${activity.id}`);
   await expect(guide).toBeVisible();
   await expect(guide.locator('.lesson-code code')).not.toBeEmpty();
   await expect(guide.locator('.lesson-readings li').first()).toBeVisible();
   await expect(guide.locator('.exercise-box')).toBeVisible();
   await expect(guide.locator('.exercise-box dd').nth(0)).not.toBeEmpty();
   await expect(guide.locator('.exercise-box dd').nth(1)).not.toBeEmpty();
  }
 }

 const optional=weeks[3].activities.find(activity=>activity.miniProject)!;
 await page.goto(`/#/activity/${optional.id}`);
 await expect(page.locator('main')).toContainText('اختیاری');
 await expect(page.locator('main')).toContainText('۶۰ دقیقه');
 await expect(page.locator('main')).toContainText('خارج از ۹۰۰ دقیقه');
 expect(errors).toEqual([]);
});

test('StudioFlow stages retain their checkbox mapping and progress after refresh',async({page})=>{
 const previous=freshState();
 previous.projects[studioFlowProject.id]={checks:[1,6],repo:'',demo:'',docs:'',notes:''};
 await page.addInitScript(state=>{
  if(!localStorage.getItem('rahgo.personal.v1'))localStorage.setItem('rahgo.personal.v1',JSON.stringify(state));
 },previous);
 await page.goto(`/#/project/${studioFlowProject.id}`);
 const stages=page.locator('.project-check-guide');
 await expect(stages).toHaveCount(studioFlowProject.checklist.length);
 const first=page.getByTestId('project-check-stage-0');
 const second=page.getByTestId('project-check-stage-1');
 const membership=page.getByTestId('project-check-stage-6').getByRole('checkbox');
 await expect(membership).toHaveAccessibleName('عضویت و مجوزهای Project');
 await expect(membership).toBeChecked();
 await expect(second.getByRole('checkbox')).toBeChecked();
 await expect(second.locator('.checklist-row')).toContainText(studioFlowProject.checklist[1]);
 await expect(first.locator('.checklist-row')).toContainText(studioFlowProject.checklist[0]);
 await expect(first).toContainText('هدف مرحله');
 await expect(first).toContainText('پیش‌نیازها');
 await expect(first).toContainText('هفتهٔ آغاز');
 await expect(first).toContainText('معیار تکمیل');
 await expect(first).toContainText('شواهد موردنیاز');
 await first.locator('input[type="checkbox"]').check();
 await page.reload();
 await expect(page.getByTestId('project-check-stage-0').locator('input[type="checkbox"]')).toBeChecked();
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('rahgo.personal.v1')!).projects['python-studioflow-v1'].checks);
 expect(saved).toEqual([1,6,0]);
 await page.getByRole('button',{name:'Switch to English',exact:true}).click();
 await expect(first).toContainText('Required evidence');
 await expect(first).toContainText('Start week 1');
 await expect(first).toContainText('Target week 4');
 await expect(first.getByRole('checkbox')).toBeChecked();
 await expect(membership).toHaveAccessibleName('Project membership and permissions');
 await expect(membership).toBeChecked();
});

test('Weeks 1–4 remain readable in Persian RTL and English LTR at desktop, tablet, and mobile widths',async({page},info)=>{
 const errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/#/');
 await expect(page.getByRole('heading',{name:'سلام، به مسیرت خوش آمدی',exact:true})).toBeVisible();
 for(const [language,direction] of [['fa','rtl'],['en','ltr']] as const){
  if(language==='en')await page.getByRole('button',{name:'Switch to English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('dir',direction);
  for(const width of [1440,768,390]){
   await page.setViewportSize({width,height:900});
   for(const week of weeks.slice(0,4)){
    await page.goto(`/#/week/${week.number}`);
    await expect(page.locator('main h1')).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${language}, ${width}px, week ${week.number}`).toBe(true);
    const lesson=week.activities.find(activity=>activity.level==='lesson')!;
    await page.goto(`/#/activity/${lesson.id}`);
    const guide=page.getByTestId(`lesson-guide-${lesson.id}`);
    await expect(guide).toBeVisible();
    const text=await guide.innerText();
    if(language==='en')expect(text,lesson.id).not.toMatch(persian);
    else expect(text,lesson.id).toMatch(persian);
    const overflow=await page.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:innerWidth,elements:Array.from(document.querySelectorAll<HTMLElement>('body *')).map(element=>({tag:element.tagName,cls:String(element.className),width:Math.round(element.getBoundingClientRect().width),left:Math.round(element.getBoundingClientRect().left),right:Math.round(element.getBoundingClientRect().right),scroll:element.scrollWidth,client:element.clientWidth})).filter(element=>element.right>innerWidth+1||element.left< -1).slice(0,8)}));
    expect(overflow.width<=overflow.viewport,`${language}, ${width}px, ${lesson.id}: ${JSON.stringify(overflow)}`).toBe(true);
    await expect(guide.locator('.lesson-readings')).toContainText(language==='en'?'Suggested reading time':'زمان پیشنهادی');
    if(week.number===3)await guide.locator('.exercise-box').screenshot({path:info.outputPath(`${language}-${width}-exercise.png`)});
   }
  }
 }
 expect(errors).toEqual([]);
});

test('Weeks 5–24 render their active content in Persian and English',async({page},info)=>{
 test.setTimeout(180000);
 const errors:string[]=[];
 page.on('pageerror',error=>errors.push(error.message));
 await page.setViewportSize({width:390,height:844});
 await page.goto('/#/week/5');
 await expect(page.getByTestId('activity-row-python-w05-lesson')).toBeVisible();
 for(const language of ['fa','en'] as const){
  if(language==='en')await page.getByRole('button',{name:'Switch to English',exact:true}).click();
  await expect(page.locator('html')).toHaveAttribute('dir',language==='fa'?'rtl':'ltr');
  for(const week of weeks.slice(4)){
   for(const activity of week.activities){
    await page.goto('/#/activity/'+activity.id);
    const guide=page.getByTestId('lesson-guide-'+activity.id);
    await expect(guide).toBeVisible();
    await expect(guide.locator('.lesson-readings')).toContainText(language==='en'?'Suggested reading time':'زمان پیشنهادی');
    await expect(guide.locator('.lesson-readings a').first()).toHaveAttribute('href',/^https:\/\//);
    await expect(guide.locator('.lesson-code code').first()).toContainText('assert');
    await expect(guide.locator('.exercise-box dd').nth(1)).not.toBeEmpty();
    const body=await guide.innerText();
    if(language==='en')expect(body,activity.id).not.toMatch(persian);
    else expect(body,activity.id).toMatch(persian);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),activity.id).toBe(true);
    if(activity.recoveryMinutes)await expect(guide.locator('.lesson-steps li').last()).toContainText(language==='en'?'120 minutes':'۱۲۰ دقیقه');
    if(activity.id==='python-w16-main-project')await page.screenshot({path:info.outputPath(language+'-week16-project.png')});
   }
  }
 }
 expect(errors).toEqual([]);
});

test('tool starters open their real setup files in both languages',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/#/activity/python-w08-exercises');
 for(const language of ['fa','en'] as const){
  if(language==='en')await page.getByRole('button',{name:'Switch to English',exact:true}).click();
  for(const [id,file,command] of [
   ['08','report.sql','psql -X'],
   ['15','report_jobs.py','celery -A'],
   ['16','compose.yaml','docker compose'],
   ['17','studioflow.conf','nginx -t'],
   ['18','.github/workflows/checks.yml','python -m unittest'],
  ]){
   await page.goto('/#/activity/python-w'+id+'-exercises');
   await page.getByRole('button',{name:language==='en'?'Practical starter':'شروع عملی',exact:true}).click();
   const starter=page.locator('[data-section="tool-starter"]');
   await expect(starter).toBeFocused();
   await expect(starter).toContainText(command);
   await starter.locator('summary').click();
   await expect(starter.getByText(file,{exact:true})).toBeVisible();
   if(language==='en')expect(await starter.innerText()).not.toMatch(persian);
   else expect(await starter.innerText()).toMatch(persian);
  }
 }
});

test('interviews and revised deployment evidence are visible and separate from existing checkmarks',async({page})=>{
 test.setTimeout(120000);
 const sample=freshState();
 sample.activities['python-w23-main-project']={status:'done',read:true,practiced:true,explained:true,output:''};
 sample.projects['python-studioflow-v1']={checks:[13],repo:'',demo:'',docs:'',notes:'Old AI evidence'};
 await page.addInitScript(state=>{if(!localStorage.getItem('rahgo.personal.v1'))localStorage.setItem('rahgo.personal.v1',JSON.stringify(state));},sample);
 await page.goto('/#/activity/python-w23-main-project');
 await expect(page.getByTestId('junior-evidence-deployment')).toHaveAttribute('data-recorded','false');
 await expect(page.getByRole('combobox',{name:'وضعیت فعالیت',exact:true})).toHaveValue('done');
 await page.getByLabel('یادداشت تازه',{exact:true}).fill('deployment-v2-w23: synthetic outside smoke for release r7');
 await page.getByRole('button',{name:'ذخیره یادداشت',exact:true}).click();
 await expect(page.getByTestId('junior-evidence-deployment')).toHaveAttribute('data-recorded','true');
 await page.reload();
 await expect(page.getByRole('combobox',{name:'وضعیت فعالیت',exact:true})).toHaveValue('done');
 await expect(page.getByTestId('junior-evidence-deployment')).toHaveAttribute('data-recorded','true');
 for(const language of ['fa','en'] as const){
  if(language==='en')await page.getByRole('button',{name:'Switch to English',exact:true}).click();
  for(const week of weeks){
   const exercise=week.activities.find(a=>a.level==='exercise'&&!a.optional)!;
   await page.goto('/#/activity/'+exercise.id);
   const interview=page.locator('[data-section="junior-interview"]');
   await expect(interview).toBeVisible();
   await expect(interview).toContainText(language==='fa'?'۲۰ دقیقه':'20 minutes');
   expect(persian.test(await interview.innerText())).toBe(language==='fa');
   if(week.number<=4){
    const allocation=interview.getByTestId('foundation-interview-allocation');
    await expect(allocation).toBeVisible();
    await expect(allocation).toContainText(language==='fa'?'۲۴۰ دقیقه':'240 minutes');
   }
  }
  const mock=page.locator('[data-section="mock-interviews"]');
  await expect(mock).toBeVisible();
  await mock.locator(':scope > details > summary').first().click();
  await expect(mock.locator(':scope > details').first().getByRole('heading')).toHaveCount(5);
  const retake=mock.locator('[data-section="mock-retake"]');
  await retake.locator('summary').click();
  await expect(retake).toContainText(language==='fa'?'C1 و D1':'C1 and D1');
  for(const week of [4,8,12,16,20,24]){
   await page.goto('/#/activity/python-w'+String(week).padStart(2,'0')+'-main-project');
   await expect(page.locator('[data-section="junior-block-review"]')).toContainText(language==='fa'?'۱۲۰ دقیقه':'120-minute');
  }
  await page.goto('/#/activity/python-w21-main-project');
  await expect(page.locator('[data-section="junior-practice"]')).toContainText('pg_restore');
  await page.goto('/#/activity/python-w23-main-project');
  await expect(page.locator('[data-section="junior-practice"]')).toContainText('Dockerfile.release');
  await page.goto('/#/activity/python-w23-mini-project');
  await expect(page.locator('[data-section="junior-interview"]')).toHaveCount(0);
  await expect(page.getByTestId('lesson-guide-python-w23-mini-project').locator('code').first()).toContainText('valid_stub');
 }
});
