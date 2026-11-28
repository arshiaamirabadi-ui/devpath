import type {Pair} from './python-foundations';

interface MockQuestion {
 prompt:Pair;
 answer:readonly [Pair,Pair];
}

export const mockSections=[
 {title:['Python و ساختار داده','Python and data structures'],max:25,minutes:18,points:[15,10]},
 {title:['SQL','SQL'],max:20,minutes:14,points:[12,8]},
 {title:['API، امنیت و اشکال‌زدایی','API, security and debugging'],max:25,minutes:18,points:[15,10]},
 {title:['طراحی','Design'],max:15,minutes:13,points:[9,6]},
 {title:['رفتار حرفه‌ای، دفاع و انگلیسی','Behavior, defense and English'],max:15,minutes:12,points:[9,6]},
] as const;

export const mockForms:{name:string;questions:readonly MockQuestion[]}[]=[
 {name:'A',questions:[
  {prompt:['اولین Task ثبت‌شده برای هر ID را از یک stream نگه دار و ترتیب اولین مشاهده را حفظ کن. با [7, 4, 7] توضیح بده چرا دو حلقه لازم نیست.','Keep the first Task for each ID from a stream, in first-seen order. With [7, 4, 7], explain how to avoid nested scans.'],answer:[['با set برای seen و list خروجی [7, 4] بساز. نسخهٔ اول هر Task حفظ می‌شود.','Use a seen set and output list to produce [7, 4], preserving the first Task.'],['ورودی خالی و ID تکراری را تست کن و زمان مورد انتظار O(n) و فضای O(n) را توضیح بده.','Test an empty stream and duplicates, and justify expected O(n) time and O(n) space.']]},
  {prompt:['از projects و tasks گزارشی بنویس که پروژهٔ خالی را با صفر و پروژهٔ دوم را با یک Task todo نشان دهد.','Query projects and tasks so an empty Project reports zero and another reports one todo Task.'],answer:[['LEFT JOIN، شرط todo داخل ON، COUNT روی ID فرزند و GROUP BY پروژه.','Use LEFT JOIN with todo in ON, COUNT of the child ID, and GROUP BY Project.'],['نتیجهٔ صفر و یک را با fixture نشان بده و اثر جابه‌جایی شرط به WHERE را توضیح بده.','Show zero and one with a fixture and explain the effect of moving the condition to WHERE.']]},
  {prompt:['یک صاحب پروژه و یک غیرعضو از مسیر تغییر Task استفاده می‌کنند. توکن منقضی و Origin غیرمجاز را هم بررسی کن.','An owner and a non-member use a Task write route. Also check an expired token and a disallowed Origin.'],answer:[['ابتدا هویت ۴۰۱ و مجوز پروژه ۴۰۳ را تشخیص بده. برای ردها هیچ write نباشد.','Distinguish 401 identity failure from 403 Project scope denial. Assert no writes on denial.'],['نبود header مجوز Origin را بررسی کن و توضیح بده CORS جانشین کنترل دسترسی سرور نیست.','Check the absent allow-origin header and explain why CORS cannot substitute for server authorization.']]},
  {prompt:['artifact r7 از بیرون ۲۰۰ می‌دهد اما expected r8 است. چطور rollout را می‌سنجی و در صورت خطا برمی‌گردی؟','The external response is HTTP 200 for r7, but r8 is expected. How do you assess rollout and recover?'],answer:[['شناسهٔ نسخه، HTTPS، seed و log هم‌بسته را بررسی کن. پاسخ نسخهٔ قدیمی کافی نیست.','Check release identity, HTTPS, seed behavior, and correlated logs. A success from the previous release is insufficient.'],['بازگشت artifact را از سازگاری schema و restore در DB جدا تفکیک کن.','Distinguish artifact rollback from schema compatibility and isolated database restore.']]},
  {prompt:['یک خطای یکپارچگی StudioFlow را با ساختار موقعیت، اقدام و نتیجه تعریف کن. به انگلیسی نتیجه را در دو جمله دفاع کن.','Describe a StudioFlow integrity failure using situation, action, and result. Defend the outcome in two English sentences.'],answer:[['نقش خودت، اقدام و شاهد تکرارپذیر را روشن کن.','State your role, action, and reproducible evidence.'],['به انگلیسی قابل فهم یک محدودیت یا چیز آموخته‌شده را مشخص کن.','Name a limitation or lesson learned in clear English.']]},
 ]},
 {name:'B',questions:[
  {prompt:['در IDهای مرتب [3, 9, 14, 20] برای 14 و 15 جست‌وجو کن. با دادهٔ نامرتب راهکار جایگزین بده.','Search sorted IDs [3, 9, 14, 20] for 14 and 15. Give an alternative for unsorted input.'],answer:[['ردگیری دستی یا bisect_left با بررسی محدوده و برابری پذیرفته است. اندیس ۱۴ برابر ۲ است. برای ۱۵، محل درج ۳ است و مقدار ۲۰ برابر نیست.','A manual trace or bisect_left with bounds and equality checks is valid. 14 is at index 2. For 15, the insertion index is 3 but its value is 20.'],['بازهٔ خالی را تست کن و هزینهٔ O(log n) در دادهٔ مرتب و گزینهٔ خطی یا dict را توجیه کن.','Test the empty case and justify O(log n) for sorted data and a linear or dict alternative.']]},
  {prompt:['با EXISTS فقط پروژه‌های با Task دارای وضعیت todo را برگردان و نام پروژه را فقط در جدول والد نگه دار.','Use EXISTS to return only Projects with Tasks whose status is todo. Keep Project names in the parent table.'],answer:[['زیرپرس‌وجوی هم‌بسته روی project_id و todo و یک ردیف برای هر والد.','Use a correlated subquery on project_id and todo, with one row per parent.'],['fixture شامل والد خالی و والد با دو todo و یک done بده. والد دوم باید یک بار نمایش داده شود و دلیل حذف دادهٔ تکراری نام را شرح بده.','Use an empty parent and a parent with two todo Tasks plus a done Task. Show the second parent exactly once and explain eliminating duplicated names.']]},
  {prompt:['مسیر report را با ساعت ساختگی برای ۴۲۹ و مسیر /ready را با fixture پایهٔ عدم دسترسی DB برای ۵۰۳ بررسی کن. از روی شاهد، علت هرکدام را بگو و log را بررسی کن.','Test the report route for 429 using a fixture clock. Test /ready for 503 using a fixture where the database is unavailable. Explain both outcomes from their evidence and check the log.'],answer:[['در بازهٔ کنترل‌شده سقف را پر کن، درخواست بعدی ۴۲۹ و بعد از بازه ۲۰۰ شود. برای ۵۰۳، /ready را با DB ناآماده اجرا و نتیجه را به log همان رخداد وصل کن.','Fill a controlled limit, check 429 on the next request and 200 after its reset. Force DB unavailability and link the /ready 503 to its matching log event.'],['request_id و status ثبت و نبودن token یا password در log تست شود.','Record request ID and status and test that tokens and passwords are absent from logs.']]},
  {prompt:['دو replica با cache محلی، update را هم‌زمان نمی‌بینند. طرح کوچک با TTL، invalidation و fallback بده.','Two replicas with local caches disagree after an update. Give a small TTL, invalidation, and fallback design.'],answer:[['PostgreSQL منبع حقیقت بماند. hit و miss را روی دو درخواست نام‌گذاری کن و TTL و invalidation پس از commit را جدا کن.','Keep PostgreSQL authoritative. Label hit/miss for two requests and distinguish TTL from post-commit invalidation.'],['یک حالت شکست cache و هزینهٔ انتخاب modular monolith یا microservices را توضیح بده.','Explain one cache failure and a tradeoff between a modular monolith and microservices.']]},
  {prompt:['یک انتخاب فنی که بعد از اندازه‌گیری عوض کردی شرح بده. نتیجه و اقدام بعدی را به انگلیسی دفاع کن.','Describe a technical choice you changed after measuring. Defend the outcome and next step in English.'],answer:[['قبل و بعد با معیار، نقش خود و شاهد مشخص باشد.','Give the before/after metric, your role, and evidence.'],['نتیجه و اقدام بعدی در انگلیسی روشن و مستند باشد.','Explain the result and next step in clear English tied to evidence.']]},
 ]},
];

export const retakeBlueprint:readonly Pair[]=[
 ['یک ورودی تازه برای lookup یا صف بده، یک حالت مرزی پنهان کن و هزینه را بخواه. کلید امتیاز: رفتار درست و شاهد هزینه/لبه.','Supply a fresh lookup or queue input and a hidden boundary case. Ask for cost. Score correct behavior and cost/boundary evidence.'],
 ['از مدل Project/Task یک هدف گزارش تازه با دادهٔ خالی یا تکراری بساز. کلید امتیاز: query و خروجی fixture با توضیح ردیف‌ها.','Write a new Project/Task report goal with empty or repeated data. Score the query and fixture output with a row explanation.'],
 ['یک ترکیب تازه از مالکیت، اعتبارسنجی، سقف یا readiness بده. کلید امتیاز: پاسخ دفاعی و آزمون عدم نوشتن یا log امن.','Give a fresh combination of ownership, validation, throttling or readiness. Score the defensive response and no-write or safe-log test.'],
 ['یک عدد بار جدید یا خرابی متفاوت در cache، worker یا rollout بده. کلید امتیاز: طرح و شاهد فرکانس، بازیابی یا tradeoff.','Change the load or the failure in caching, workers or rollout. Score the design and evidence for frequency, recovery or a tradeoff.'],
 ['دفاع یک تصمیم دیگر را از StudioFlow بخواه. کلید امتیاز: نقش و شاهد، سپس توضیح کوتاه انگلیسی با یک محدودیت.','Ask for a different StudioFlow decision. Score role and evidence, then a short English explanation with one limitation.'],
];

export function assessMock(scores:readonly number[]) {
 if(scores.length!==mockSections.length||scores.some((value,index)=>!Number.isInteger(value)||value<0||value>mockSections[index].max))throw new RangeError('Invalid mock scores');
 const total=scores.reduce((sum,value)=>sum+value,0);
 const weakSections=mockSections.flatMap(({max},index)=>scores[index]<Math.ceil(max*0.75)?[index]:[]);
 return {total,weakSections,passed:total>=85&&weakSections.length===0};
}

export function meetsMockTarget(attempts:readonly {form:string;scores:readonly number[]}[]) {
 const [first,second]=attempts.slice(-2);
 if(!first||!second)return false;
 const normalize=(form:string)=>form.trim().toUpperCase();
 const firstId=normalize(first.form),secondId=normalize(second.form);
 const seen=new Set(attempts.slice(0,-2).map(attempt=>normalize(attempt.form)));
 return Boolean(firstId&&secondId&&firstId!==secondId&&!seen.has(firstId)&&!seen.has(secondId)
  &&assessMock(first.scores).passed&&assessMock(second.scores).passed);
}
