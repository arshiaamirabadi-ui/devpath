import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {projects,resources,skills,weeks} from '../src/content';

test('dashboard defers heavy sections; raised cards and buttons respond to hover and press',async({page},testInfo)=>{
 const requested:string[]=[];page.on('request',r=>requested.push(r.url()));
 await page.goto('/#/');await expect(page.getByRole('heading',{name:'سلام، به مسیرت خوش آمدی',exact:true})).toBeVisible();
 expect(requested.some(url=>/\/(Diagram|pages|LessonContent)\.tsx|\/lessons-(backend|ai|systems)\.ts/.test(url))).toBe(false);
 const today=page.getByRole('link',{name:'برنامه امروز',exact:true}).last();await today.hover();
 await expect(today).toHaveCSS('transform','none');await expect(today).toHaveCSS('color','rgb(255, 255, 255)');await page.mouse.down();await expect(today).toHaveCSS('box-shadow',/inset/);await page.mouse.up();await expect(page).toHaveURL(/#\/today$/);
 await page.goto('/#/projects');const card=page.locator('.project-card').first();await expect(card).toHaveAttribute('data-tone','amber');await card.hover();await expect.poll(()=>card.evaluate(e=>getComputedStyle(e).transform)).not.toBe('none');await page.screenshot({path:testInfo.outputPath('project-hover-dark.png')});
 await card.click();await expect(page).toHaveURL(/#\/project\//);
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/#/projects');await page.locator('.project-card').first().hover();await expect(page.locator('.project-card').first()).toHaveCSS('transform','none');
});

test('Yekan Bakh loads; lesson navigation works; every section fits mobile in both themes',async({page},testInfo)=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/#/activity/python-w01-lesson');
 const fonts=await page.evaluate(async()=>{await Promise.all([400,600,700].map(w=>document.fonts.load(`${w} 16px "Yekan Bakh"`)));return Array.from(document.fonts).filter(f=>f.family.includes('Yekan Bakh')).map(f=>f.status)});
 expect(fonts).toHaveLength(3);expect(fonts.every(s=>s==='loaded')).toBe(true);
 await page.getByRole('button',{name:'تمرین درس',exact:true}).click();await expect(page.locator('.exercise-box')).toBeFocused();await expect(page).toHaveURL(/activity\/python-w01-lesson$/);
 for(const theme of ['light','dark']){
  await page.evaluate(theme=>{const state=JSON.parse(localStorage.getItem('rahgo.personal.v1')!);state.settings.theme=theme;localStorage.setItem('rahgo.personal.v1',JSON.stringify(state))},theme);await page.reload();
  for(const width of [320,1440]){
   await page.setViewportSize({width,height:1000});
   for(const route of ['','progress','skill/python-postgresql','today','roadmap','week/1','activity/python-w01-lesson','projects','project/python-studioflow-v1','resources','skills','review','notes','guide','settings','diagram']){
    await page.goto('/#/'+route);await expect(page.locator('main')).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${theme} ${width} ${route}`).toBe(true);
    if(['today','roadmap','skills','progress','week/1','project/python-studioflow-v1','resources','settings'].includes(route))await page.screenshot({path:testInfo.outputPath(`${theme}-${width}-${route.replaceAll('/','-')}.png`)});
   }
  }
 }
 expect(errors).toEqual([]);
});
test('complete learning flow persists and restores exact personal data',async({page},testInfo)=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');await expect(page.getByRole('progressbar',{name:'پیشرفت مسیر',exact:true})).toHaveAttribute('value','0');
  const weekOneLesson=weeks[0].activities.find(activity=>activity.level==='lesson')!;
  await page.goto('/#/week/1');await page.getByTestId('activity-row-'+weekOneLesson.id).getByRole('link',{name:weekOneLesson.title,exact:true}).click();
 await page.getByRole('combobox',{name:'وضعیت فعالیت',exact:true}).selectOption('done');await page.getByLabel('مطالعه کردم',{exact:true}).check();
 await page.getByLabel('مدت به دقیقه',{exact:true}).fill('45');await page.getByRole('button',{name:'ذخیره زمان',exact:true}).click();
 await page.getByLabel('یادداشت تازه',{exact:true}).fill('تست ماندگاری: شرط و حلقه');await page.getByRole('button',{name:'ذخیره یادداشت',exact:true}).click();
 await page.reload();await expect(page.getByRole('combobox',{name:'وضعیت فعالیت',exact:true})).toHaveValue('done');await expect(page.getByText('تست ماندگاری: شرط و حلقه',{exact:true})).toBeVisible();await expect(page.getByText('۴۵ دقیقه',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'اصلاح',exact:true}).click();await page.getByLabel('مدت به دقیقه',{exact:true}).fill('60');await page.getByRole('button',{name:'ذخیره زمان',exact:true}).click();await expect(page.getByText('۶۰ دقیقه',{exact:true})).toBeVisible();
 await page.getByRole('link',{name:'تنظیمات و پشتیبان',exact:true}).click();const [dl]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'خروجی JSON',exact:true}).click()]);const path=testInfo.outputPath('backup.json');await dl.saveAs(path);const backup=JSON.parse(await readFile(path,'utf8'));expect(backup.sessions).toHaveLength(1);expect(backup.sessions[0].minutes).toBe(60);expect(backup.notes[0].text).toBe('تست ماندگاری: شرط و حلقه');
 // Changing status proves restoration actually changes state, beyond simply reloading the same data.
 await page.goto('/#/activity/python-w01-lesson');await page.getByRole('combobox',{name:'وضعیت فعالیت',exact:true}).selectOption('todo');
 await page.goto('/#/settings');await page.getByLabel('فایل بازیابی JSON',{exact:true}).setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('{"version":99}')});await expect(page.getByRole('alert')).toBeVisible();
 await page.getByLabel('فایل بازیابی JSON',{exact:true}).setInputFiles(path);await expect(page.getByRole('region',{name:'پیش‌نمایش بازیابی'})).toBeVisible();await page.getByRole('button',{name:'تأیید جایگزینی تمام داده‌ها',exact:true}).click();await expect(page.getByText('بازیابی با موفقیت انجام شد.',{exact:true})).toBeVisible();
 await page.goto('/#/activity/python-w01-lesson');await expect(page.getByRole('combobox',{name:'وضعیت فعالیت',exact:true})).toHaveValue('done');await expect(page.getByText('۶۰ دقیقه',{exact:true})).toBeVisible();await expect(page.getByText('تست ماندگاری: شرط و حلقه',{exact:true})).toBeVisible();
 await page.getByRole('combobox',{name:'وضعیت فعالیت',exact:true}).selectOption('todo');await expect(page.getByRole('progressbar',{name:'پیشرفت مسیر',exact:true})).toHaveAttribute('value','0');expect(errors).toEqual([]);
});
test('all routes work; real filters and review, projects, skills persist',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/#/roadmap');await expect(page.locator('.week-tile')).toHaveCount(weeks.length);
 for(const week of weeks){await page.goto('/#/week/'+week.number);await expect(page.locator('h1')).toBeVisible();await expect(page.locator('.activity-row')).toHaveCount(week.activities.length)}
 const firstResource=resources[0];await page.goto('/#/resources');await expect(page.locator('.resource-card')).toHaveCount(resources.length);await page.getByRole('searchbox',{name:'جست‌وجوی منابع'}).fill(firstResource.title);await expect(page.locator('.resource-card')).toHaveCount(1);await page.getByRole('button',{name:'نشان‌کردن '+firstResource.title,exact:true}).click();await page.reload();await page.getByRole('combobox',{name:'وضعیت',exact:true}).selectOption('bookmarked');await expect(page.locator('.resource-card')).toHaveCount(1);
 await page.goto('/#/review');await page.getByLabel('چه چیزی یاد گرفتم؟',{exact:true}).fill('Python و تست');await page.getByRole('button',{name:'ذخیره مرور هفته'}).click();await page.reload();await expect(page.getByLabel('چه چیزی یاد گرفتم؟',{exact:true})).toHaveValue('Python و تست');
 await page.goto('/#/projects');await expect(page.locator('.project-card')).toHaveCount(projects.length);await page.locator('.project-card').first().click();await page.locator('.checklist-row input').first().check();await page.reload();await expect(page.locator('.checklist-row input').first()).toBeChecked();
 await page.goto('/#/skills');await page.getByRole('combobox',{name:'سطح فعلی',exact:true}).first().selectOption('1');await page.getByLabel('شاهد این سطح (پروژه، تمرین یا یادداشت)',{exact:true}).first().fill('CLI نمونه');await page.reload();await expect(page.getByRole('combobox',{name:'سطح فعلی',exact:true}).first()).toHaveValue('1');
 await page.goto('/#/notes');await page.getByLabel('یادداشت تازه',{exact:true}).fill('<img src=x onerror=alert(1)>');await page.getByRole('button',{name:'ذخیره یادداشت'}).click();await expect(page.getByText('<img src=x onerror=alert(1)>',{exact:true})).toBeVisible();expect(await page.locator('.note img').count()).toBe(0);expect(errors).toEqual([]);
});
test('interactive diagram selects topics, follows dependencies and links to learning weeks',async({page},testInfo)=>{
 await page.goto('/#/diagram');await expect(page.locator('.graph-node')).toHaveCount(skills.filter(skill=>skill.track==='backend').length);await page.getByRole('button',{name:'همه مسیرها',exact:false}).click();await expect(page.locator('.graph-node')).toHaveCount(skills.length+projects.length);await page.getByLabel('جست‌وجوی موضوع در دیاگرام',{exact:true}).fill('PostgreSQL');await page.locator('.graph-results button').first().click();const detail=page.getByRole('complementary',{name:'جزئیات موضوع انتخابی'});await expect(detail.getByRole('heading',{name:'پیش‌نیازهای مستقیم'})).toBeVisible();await expect(detail.locator('.map-related button').first()).toBeVisible();await expect(page.locator('.graph-edge.active').first()).toBeAttached();await detail.getByRole('button',{name:'FastAPI و Pydantic',exact:true}).click();await expect(detail.getByRole('heading',{name:'FastAPI و Pydantic',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'بزرگ‌نمایی',exact:true}).click();await page.getByRole('button',{name:'کوچک‌نمایی',exact:true}).click();await page.getByRole('button',{name:'اندازه صفحه',exact:true}).click();await page.screenshot({path:testInfo.outputPath('diagram-desktop.png'),fullPage:true});
 await page.getByRole('searchbox').count();await page.getByLabel('جست‌وجوی موضوع در دیاگرام',{exact:true}).fill('FastAPI');await expect(page.locator('.graph-results button')).toHaveCount(1);await page.locator('.graph-results button').click();await expect(detail.getByRole('heading',{name:/FastAPI/})).toBeVisible();
 await detail.getByRole('link',{name:'شروع درس‌های مرتبط',exact:true}).click();await expect(page).toHaveURL(/week\/7/);await page.goto('/#/diagram');await page.setViewportSize({width:320,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);await page.screenshot({path:testInfo.outputPath('diagram-mobile.png'),fullPage:true});
});
test('responsive RTL layouts and mobile navigation',async({page},testInfo)=>{
 await page.goto('/');for(const width of [320,390,768,1024,1440]){await page.setViewportSize({width,height:1000});await expect(page.locator('html')).toHaveAttribute('dir','rtl');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);await page.screenshot({path:testInfo.outputPath('dashboard-'+width+'.png'),fullPage:true});}
 await page.setViewportSize({width:390,height:844});await page.getByRole('button',{name:'بازکردن منو',exact:true}).click();await page.getByRole('link',{name:'کتابخانه منابع',exact:true}).click();await expect(page.locator('h1')).toHaveText('کتابخانه منابع');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
});
test('lessons include real explanations, assigned readings and practice; project checks show how to build and verify',async({page},testInfo)=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
  const firstWeek=weeks[0],firstLesson=firstWeek.activities.find(activity=>activity.level==='lesson')!;
  await page.goto('/#/week/1');const first=page.getByTestId('activity-row-'+firstLesson.id);await first.locator('.activity-lesson-preview>summary').click();
  await expect(first.getByRole('heading',{name:'این درس چه چیزی یاد می‌دهد؟',exact:true})).toBeVisible();await expect(first.getByRole('heading',{name:'از کدام منبع و کدام بخش بخوانم؟',exact:true})).toBeVisible();await expect(first.locator('.lesson-code code')).not.toBeEmpty();await expect(page.getByRole('progressbar',{name:'پیشرفت مسیر',exact:true})).toHaveAttribute('value','0');
  await first.getByRole('link',{name:'رفتن به میز مطالعه و ثبت خروجی',exact:true}).click();await expect(page).toHaveURL(new RegExp('activity\\/'+firstLesson.id+'$'));await expect(page.locator('.lesson-source').first()).toHaveAttribute('href',/^https:\/\//);await expect(page.locator('.lesson-steps li')).toHaveCount(4);await expect(page.getByRole('combobox',{name:'وضعیت فعالیت',exact:true})).toHaveValue('todo');
 await page.screenshot({path:testInfo.outputPath('lesson-desktop.png'),fullPage:false});
 for(const week of weeks.filter(week=>[1,2,3,4,8,12,17,20,24].includes(week.number)))for(const activity of week.activities){await page.goto('/#/activity/'+activity.id);const guide=page.getByTestId('lesson-guide-'+activity.id);await expect(guide).toBeVisible();await expect(guide.locator('.lesson-readings li').first()).toBeVisible();await expect(guide.getByRole('heading',{name:'تمرین همین درس',exact:true})).toBeVisible();await expect(guide.locator('.exercise-box dd').nth(0)).not.toBeEmpty();await expect(guide.locator('.exercise-box dd').nth(1)).not.toBeEmpty();}
 await page.goto('/#/project/python-studioflow-v1');const item=page.getByTestId('project-check-stage-0');await expect(item.locator('details')).toHaveAttribute('open','');await expect(item.locator('.check-verification')).toBeVisible();await expect(item).toContainText('پیش‌نیازها');await expect(item.locator('.button-row a').first()).toHaveAttribute('href',/#\/activity\/python-w01-/);await item.locator('.button-row a').first().click();await expect(page).toHaveURL(/activity\/python-w01-/);
 await page.setViewportSize({width:320,height:844});await page.goto('/#/activity/python-w01-lesson');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);await expect(page.locator('.lesson-code')).toBeVisible();await page.screenshot({path:testInfo.outputPath('lesson-mobile.png'),fullPage:false});expect(errors).toEqual([]);
});
test('map wheel zoom anchors the cursor and middle mouse drags without scrolling the page',async({page},testInfo)=>{
 await page.goto('/#/diagram');const viewport=page.getByRole('region',{name:'بوم تعاملی نقشه',exact:true}),world=page.getByTestId('map-world');await expect(page.locator('.map-node')).toHaveCount(skills.filter(skill=>skill.track==='backend').length);await viewport.scrollIntoViewIfNeeded();
 const rect=(await viewport.boundingBox())!;const point={x:rect.x+rect.width*.6,y:rect.y+220};const local={x:point.x-rect.x,y:point.y-rect.y};
 const before={scale:Number(await world.getAttribute('data-scale')),x:Number(await world.getAttribute('data-x')),y:Number(await world.getAttribute('data-y'))};const pageY=await page.evaluate(()=>window.scrollY);
 await page.mouse.move(point.x,point.y);await page.mouse.wheel(0,-100);await expect.poll(async()=>Number(await world.getAttribute('data-scale'))).toBeGreaterThan(before.scale);
 const after={scale:Number(await world.getAttribute('data-scale')),x:Number(await world.getAttribute('data-x')),y:Number(await world.getAttribute('data-y'))};
 // Browser wheel events round pointer coordinates to CSS pixels.
 expect(Math.abs((local.x-after.x)/after.scale-(local.x-before.x)/before.scale)).toBeLessThan(1);expect(Math.abs((local.y-after.y)/after.scale-(local.y-before.y)/before.scale)).toBeLessThan(1);expect(await page.evaluate(()=>window.scrollY)).toBe(pageY);
 await page.mouse.wheel(0,100);await expect.poll(async()=>Number(await world.getAttribute('data-scale'))).toBeLessThan(after.scale);
 const x=Number(await world.getAttribute('data-x')),y=Number(await world.getAttribute('data-y'));
 await page.mouse.move(point.x,point.y);await page.mouse.down({button:'middle'});await expect(viewport).toHaveClass(/is-grabbing/);await page.mouse.move(point.x+80,point.y+60,{steps:5});await expect.poll(async()=>Number(await world.getAttribute('data-x'))).toBeCloseTo(x+80,1);await page.mouse.up({button:'middle'});
 await expect.poll(async()=>Number(await world.getAttribute('data-x'))).toBeCloseTo(x+80,1);expect(Number(await world.getAttribute('data-y'))).toBeCloseTo(y+60,1);expect(await page.evaluate(()=>window.scrollY)).toBe(pageY);
 await expect(viewport).not.toHaveClass(/is-grabbing/);await page.getByRole('button',{name:'اندازه صفحه',exact:true}).click();expect(Number(await world.getAttribute('data-scale'))).toBeCloseTo(before.scale,3);
 await page.screenshot({path:testInfo.outputPath('map-redesign-desktop.png'),fullPage:false});await page.setViewportSize({width:390,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
 await page.screenshot({path:testInfo.outputPath('map-redesign-mobile.png'),fullPage:false});
});
