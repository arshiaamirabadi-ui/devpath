import type {Pair} from './python-foundations';

export const interviewMinutes=20;
export const mockMinutes=75;

// The original foundation steps remain the timing source.
export const foundationInterviewBlocks=[
 {title:['تمرین مستقل و بازبینی','Independent practice and review'],minutes:135},
 {title:['تمرین مستقل و ارزیابی','Independent practice and assessment'],minutes:135},
 {title:['تست و اشکال‌زدایی','Test and debug'],minutes:105},
 {title:['تست و تحلیل','Test and analyze'],minutes:105},
] as const;

export const interviews:readonly {prompt:Pair;evidence:Pair}[]=[
 {prompt:["در نمونهٔ CLI همین هفته، پیش‌بینی کن وقتی کاربر glossary می‌نویسد چه چیزی چاپ می‌شود. اگر بدون تایپ فرمان Enter بزند، چه پیامی می‌بیند؟","In this week’s CLI example, predict what prints when the user enters glossary. What message appears if they press Enter without typing a command?"],evidence:["هر دو ورودی را با input نمونه امتحان کن. تعداد سطرهای واژه‌نامه و پیام راهنما را با پیش‌بینی‌ات مقایسه کن.","Try both inputs using the example. Compare the number of glossary lines and the usage message with your predictions."]},
 {prompt:["در گزارش بسته‌ها، نتیجهٔ دادهٔ نمونه و فهرست خالی را قبل از اجرا پیش‌بینی کن. بگو کدام شهر در گزارش می‌ماند و چرا.","Predict the package report for the sample data and for an empty list. Explain which cities appear and why."],evidence:["هر دو حالت را اجرا کن و دستی، شمارش هر شهر، نام‌های مرتب و خروجی خالی را با پیش‌بینی‌ات مقایسه کن.","Run both cases and manually compare the city counts, sorted names and empty output with your prediction."]},
 {prompt:["تابعی برای پذیرش عنوان بساز که ورودی را تغییر ندهد. رفتار عنوان فقط فاصله را قبل از تست بگو.","Write a title validator that leaves input unchanged. Predict whitespace-only behavior before testing."],evidence:["خروجی معتبر و ValueError را مستقل اثبات کن.","Prove the valid result and the ValueError independently."]},
 {prompt:["اگر ذخیرهٔ JSON پس از تغییر داده شکست بخورد، کدام نسخه باید باقی بماند؟ یک مورد فایل خراب را با بخش خطای درس توضیح بده.","If JSON saving fails after an edit, which version should remain? Explain one malformed-file case using the guide."],evidence:["برابری بایت‌های قبل و بعد و گزارش بدون دادهٔ خراب را نشان بده.","Show identical before/after bytes and the existing report result."]},
 {prompt:["برای n شناسه، یک بار lookup خطی و ساخت index برای lookupهای تکراری را مقایسه کن. یک شناسهٔ غایب را پیش‌بینی کن.","Compare one linear lookup with building an index for repeated lookups over n IDs. Predict a missing ID."],evidence:["یک تست absent و هزینهٔ ساخت و lookup را ثبت کن.","Record a missing-ID check and the build and lookup costs."]},
 {prompt:["برای ساخت Task از POST و از GET برای نمایش استفاده کن. وضعیت پروژهٔ ناموجود و title نامعتبر را جدا پیش‌بینی کن.","Use POST to create a Task and GET to view it. Predict distinct outcomes for a missing Project and invalid title."],evidence:["دو نمونهٔ پاسخ و علت کدها را بده.","Provide both response examples and justify their statuses."]},
 {prompt:["در FastAPI عنوان عددی و title فقط فاصله را پیش‌بینی کن. بگو چه زمانی سرویس نباید اجرا شود.","Predict integer-title and whitespace-only requests in FastAPI. Explain when the service should stay untouched."],evidence:["وضعیت، Location مسیر موفق و عدم نوشتن مسیر رد را تست کن.","Assert status, happy-path Location, and no write on rejection."]},
 {prompt:["با EXISTS پروژه‌های دارای todo را پیدا کن. پیش‌بینی کن برای گزارش همهٔ پروژه‌ها LEFT JOIN چه تفاوتی دارد.","Use EXISTS to find Projects with a todo Task. Predict how LEFT JOIN differs for an all-Project report."],evidence:["خروجی fixture خالی و پُر برای هر دو query ثبت شود.","Record outputs from both queries for empty and populated fixtures."]},
 {prompt:["یک Session در flush موفق است ولی قبل از commit خطا دارد. Session تازه چه می‌بیند؟","A Session flushes then fails before commit. What does a fresh Session see?"],evidence:["rollback و مشاهدهٔ نسخهٔ قبلی را نشان بده.","Demonstrate rollback and what the fresh Session observes."]},
 {prompt:["مسیر خطا را از router تا service و repository رسم کن. کدام لایه باید mock شود؟","Draw an error path through router, service, and repository. Which seam should be faked?"],evidence:["یک fake و یک assertion دربارهٔ تعداد write بده.","Provide a fake and a write-count assertion."]},
 {prompt:["برای رمز غلط، توکن منقضی و توکن معتبر بدون مالکیت پاسخ مورد انتظار را پیش‌بینی کن.","Predict the responses for a wrong password, expired token, and valid token without ownership."],evidence:["ماتریس ۴۰۱/۴۰۳ و شاهد عدم نوشتن را بده.","Give the 401/403 matrix and no-write evidence."]},
 {prompt:["توضیح بده چرا override وابستگی پس از شکست تست هم پاک می‌شود. سپس پاسخ پیش‌درخواست با دو Origin را پیش‌بینی کن.","Explain why an override is cleared even when a test fails. Predict preflight results for two Origins."],evidence:["یک fixture و دو assertion برای header بده.","Give a fixture and two header assertions."]},
 {prompt:["کاربر editor در A و viewer در B است. رفتار read و write در هر دو را قبل از اجرا بگو.","A user edits in A and views in B. Predict read and write in each Project."],evidence:["ماتریس کوچک و دادهٔ دست‌نخورده پس از denied write را ثبت کن.","Record the matrix and unchanged data after denied writes."]},
 {prompt:["دو نویسنده نسخهٔ ۱ را می‌خوانند و یک ثبت تاریخچه عمداً شکست می‌خورد. حالت پس از commit و rollback را بگو.","Two writers see version 1, and one history write is deliberately failed. Describe both committed and rolled-back states."],evidence:["خط زمانی، شمار history و version را ثبت کن.","Record the timeline, history count, and version."]},
 {prompt:["worker پس از commit و پیش از ack متوقف می‌شود. نتیجهٔ دو delivery را با همان کلید پیش‌بینی کن.","A worker stops after commit and before ack. Predict two deliveries using the same key."],evidence:["شمار اثر ذخیره شده و محدودیت مدل را بده.","Report the persisted effect count and the model’s limit."]},
 {prompt:["DB اتصال می‌پذیرد و migration هنوز اجرا نشده است. status دو endpoint را بگو.","The DB accepts connections before migration completes. Predict both endpoint statuses."],evidence:["۲۰۰ liveness و ۵۰۳ readiness را با علت ثبت کن.","Record liveness 200 and readiness 503 with the cause."]},
 {prompt:["وقتی DNS درست است ولی HTTP ۵۰۲ می‌رسد، مسیر TCP/TLS و upstream را مرحله‌بندی کن.","DNS works but HTTP returns 502. Walk TCP, TLS, and the upstream in order."],evidence:["فرمان check مستقیم و proxied و اولین فرضیهٔ ردشده را بده.","Give direct/proxy check commands and the first ruled-out hypothesis."]},
 {prompt:["رانر تست سبز است اما checksum artifact روی میزبان تفاوت دارد. گام بعد چیست؟","Tests pass but the host receives a different artifact checksum. What happens next?"],evidence:["سند gate و نام artifact را با exit وضعیت ثبت کن.","Record the gate result, artifact identity, and exit status."]},
 {prompt:["یک درخواست ۵۰۳ را از request_id در log تا child span دنبال کن. کدام فیلد حذف می‌شود؟","Trace a 503 from request ID in the log to a child span. Which field is excluded?"],evidence:["یک رکورد مصنوعی parse‌شده و assertion عدم افشا بده.","Give a parsed synthetic record and a no-disclosure assertion."]},
 {prompt:["چرا یک زمان cache گرم برای انتخاب index کافی نیست؟ p95 را روی مجموعهٔ ثابت حساب کن.","Why is one warm-cache timing insufficient to choose an index? Compute p95 on fixed inputs."],evidence:["تعداد نمونه، p95 و برابری ردیف‌ها را ثبت کن.","Record the sample count, p95, and row equivalence."]},
 {prompt:["نسخه برمی‌گردد اما یک رکورد از DB کم است. تفاوت rollback کد و restore داده را توضیح بده.","Code rolls back but a row is missing. Explain code rollback versus data restore."],evidence:["مقصد جدا، نتیجهٔ شمار/رابطه و زمان بازیابی را بده.","Give the isolated destination, row/relationship results, and recovery time."]},
 {prompt:["دو replica یک Project را از cache قدیمی می‌خوانند. رفتار TTL و fallback را پیش‌بینی و تصمیم معماری را توجیه کن.","Two replicas read stale Project cache entries. Predict TTL and fallback and justify an architecture choice."],evidence:["جدول درخواست‌ها و یک تست cache miss ثبت کن.","Record the request table and a cache-miss check."]},
 {prompt:["از روی readiness محلی و پاسخ HTTPS کلاینت دوم بگو آیا نسخهٔ جدید قابل تأیید است.","From local readiness and a second client’s HTTPS response, decide whether the new release is verified."],evidence:["نسخه، URL، فرمان و دلیل قبول یا رد را ثبت کن.","Record the release, URL, command, and acceptance decision."]},
 {prompt:["در دو دقیقه مسیر اجرای تازهٔ StudioFlow و یک tradeoff واقعی را به انگلیسی توضیح بده.","In two minutes, explain StudioFlow clean startup and one real tradeoff in English."],evidence:["دستور قابل اجرا، شاهد و محدودیت را در دفاع بیاور.","Cite a reproducible command, evidence, and a limitation."]},
];

export const blockChecks:readonly Pair[]=[
 [
  "با همان شاهد JSON، یک خطای بارگذاری و عکس‌العمل CLI را جدا بازآزمایی کن.",
  "With the existing JSON evidence, independently retest one loading error and the CLI response."
 ],
 [
  "از قرارداد HTTP تا گزارش SQL، یک پروژهٔ خالی را مسیر‌به‌مسیر بررسی کن.",
  "Cross-check one empty Project from the HTTP contract to the SQL report."
 ],
 [
  "فقط یک مورد از validation یا ownership را از ماتریس به fixture مستقل تبدیل کن.",
  "Turn one validation or ownership case from the matrix into an independent fixture."
 ],
 [
  "از اجرای Compose یک خطای readiness را بازتولید و علت را در مسیر DB تا worker شرح بده.",
  "Reproduce one Compose readiness failure and explain the DB-to-worker chain."
 ],
 [
  "یک رخداد ۵۰۳ یا اختلاف plan را با شواهد نسخه، log و دادهٔ ثابت توضیح بده.",
  "Explain one 503 or plan discrepancy with the release, log, and fixed-data evidence."
 ],
 [
  "با شواهد نسخهٔ راه‌دور و یک اجرای تازه، یک شکاف portfolio را اولویت‌بندی و دوباره بررسی کن.",
  "Prioritize and recheck one portfolio gap using remote-version evidence and a clean run."
 ]
];
