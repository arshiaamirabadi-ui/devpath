import {p,reading,type WeekPlan} from './guide';

const example21=String.raw`def retry(operation, wait):
    delays = (1, 2)
    for attempt in range(3):
        try:
            return operation()
        except TimeoutError:
            if attempt == 2:
                raise
            wait(delays[attempt])

outcomes = iter((False, False, True))
waits = []

def run_report():
    if not next(outcomes):
        raise TimeoutError("transient")
    return "done"

assert retry(run_report, waits.append) == "done"
assert waits == [1, 2]
`;

const example22=String.raw`def backlog(arrivals, capacity, minutes):
    queued = 0
    for _ in range(minutes):
        queued = max(0, queued + arrivals - capacity)
    return queued

assert backlog(30, 20, 5) == 50
assert backlog(30, 40, 5) == 0
`;

const example23=String.raw`seen = []

def suggest(record, adapter, enabled=False):
    if not enabled:
        return None
    try:
        result = adapter({"category": record["category"]})
    except TimeoutError:
        return None
    return result if isinstance(result, str) and result in {"review", "render"} else None

def valid_stub(payload):
    seen.append(payload)
    return "review"

sample = {"category": "art", "notes": "synthetic confidential field"}
assert suggest(sample, valid_stub) is None and not seen
assert suggest(sample, valid_stub, enabled=True) == "review"
assert seen == [{"category": "art"}]
assert suggest(sample, lambda _: "unknown", enabled=True) is None
`;

const example24=String.raw`required = {"migration", "health", "test", "report", "recovery"}

def missing(observed):
    return sorted(required - set(observed))

assert missing(["migration", "health", "test", "recovery"]) == ["report"]
assert missing(required | {"video"}) == []
`;

export const block21:WeekPlan[]=[
 {
  week:21,
  topic:p("retry محدود و تمرین بازیابی", "Bounded retries and recovery drills"),
  prerequisite:p("job و retry هفتهٔ ۱۵، runbook و telemetry، و محیط آزمایشی قابل بازیابی.", "Week 15 jobs and retries, telemetry and runbook, plus a disposable recoverable environment."),
  concept:p("timeout مدت انتظار هر تلاش را محدود می‌کند. backoff فاصلهٔ تلاش‌ها را افزایش می‌دهد و jitter آن‌ها را پخش می‌کند. بودجهٔ کل باید قابل اندازه‌گیری باشد.", "Timeout bounds each attempt. Backoff spaces retries out and jitter spreads them. The total time budget must be measurable."),
  choice:p("فقط شکست گذرا روی کار idempotent retry شود. بقیه خطاها آشکار بمانند. ساعت و تابع انتظار را در تست جایگزین کن.", "Retry only transient failures on idempotent work. Surface other failures. Inject clock and wait in tests."),
  failure:p("retry چندلایه می‌تواند بار را چند برابر کند. اگر سقف گذشت، job شکست نهایی می‌گیرد و گزارش قبلی حذف نمی‌شود.", "Layered retries can multiply load. At the limit mark terminal failure and preserve existing reports."),
  explain:p("نمونه بدون sleep انتظارها را جمع می‌کند. شمار تلاش‌ها یکی بیشتر از تعداد فاصله‌هاست. شکست دائمی را به‌عنوان تغییر مستقل بیفزا.", "The example records waits without sleeping. There is one more attempt than delay. Add a permanent-failure case as an independent change."),
  read:reading("AWS Timeouts, retries and backoff with jitter", "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
   p("Timeouts، Retries and backoff و Jitter؛ روی فرض idempotency تمرکز کن.", "Read “Timeouts”, “Retries and backoff” and “Jitter”, focusing on idempotency."),
   p("برای سه تلاش سقف زمان و یک مورد عدم retry بنویس.", "Define a total budget for three attempts and one condition excluded from retry.")),
  lesson:{
   task:p("پیش از اجرا سه تلاش را زمان‌بندی و برنامه را با fail-until=1 تغییر بده.", "Plan three attempts before running, then change the fixture to fail once."),
   input:p("دو خطای گذرا سپس موفقیت، با فاصلهٔ ۱ و ۲ واحد.", "Two transient failures then success, with delays of one and two units."),
   expected:p("تلاش سوم موفق؛ انتظارها دقیقاً ۱ و ۲؛ برنامه هیچ sleep واقعی ندارد.", "The third attempt succeeds, waits are exactly 1 and 2, and the sample does not sleep."),
   hint:p("در محصول deadline برای هر تلاش و بودجهٔ کل را جدا کن.", "In the product, specify per-attempt and total deadlines separately."),
   code:example21,
  },
  exercise:{
   task:p("شکست قطع worker را در محیط موقت تکرار کن و زیر بار ثابت، تکرار پیام و زمان بازیابی را ثبت کن.", "Rehearse a worker outage in the disposable environment. Record redelivery and recovery time under fixed load."),
   input:p("یک گزارش قبلی، دو job جدید، fail یک‌باره و خطای دائم.", "An existing report, two new jobs, one transient failure and one permanent failure."),
   expected:p("قبلی حفظ؛ موفق دقیقاً یک اثر؛ دائم پس از سقف در runbook قابل ردیابی.", "The prior report survives, success has one effect, and terminal failure is traceable through the runbook."),
   hint:p("فرمان توقف صرفاً برای worker آزمایشی باشد؛ وضعیت اولیه را قبل از تمرین ثبت کن.", "Stop only the disposable worker and record initial state before the drill."),
   code:example21,
  },
  project:{
   goal:p("بازیابی گزارش StudioFlow را با retry محدود و تمرین عملی اثبات کن.", "Prove StudioFlow report recovery with bounded retries and a drill."),
   contract:p("انواع خطا، بودجهٔ retry، وضعیت نهایی و روش ازسرگیری با همان کلید نوشته شود.", "Specify failure classes, retry budget, final status and restart using the same key."),
   failure:p("تلاش بی‌پایان، اثر تکراری و حذف دادهٔ قبلی مجاز نیست؛ همه در تست کنترل شوند.", "Test that attempts stop, effects are unique, and prior records survive."),
   done:p("حداکثر سه تلاش مطابق سیاست، یک اثر و زمان بازیابی مشاهده‌شده ثبت شود؛ سناریوی fail ثابت قابل بازاجرا باشد.", "Record a maximum of three attempts under the policy, one effect, and observed recovery time. The failure fixture is repeatable."),
   evidence:p("تست ساعت ساختگی، خروجی تمرین و runbook اصلاح‌شده.", "Provide the fake-clock test, drill result and updated runbook."),
  },
 },
 {
  week:22,
  topic:p("ظرفیت، backlog و تصمیم معماری", "Capacity, backlog and architecture decisions"),
  prerequisite:p("API، صف، مشاهده‌پذیری و اندازه‌گیری بازیابی.", "API, queueing, observability and recovery measurements."),
  concept:p("فرض حجم کار به انتخاب معماری جهت می‌دهد. نرخ ورودی بالاتر از ظرفیت خدمت backlog می‌سازد. retry باید به معنای تکرار امن عمل باشد.", "Workload assumptions shape architecture. Arrival above service capacity creates backlog. Retrying needs safe repeat semantics."),
  choice:p("یک design note با دو گزینهٔ محدود بنویس. با اعداد واضح، ابتدا یک worker یا ظرفیت بیشتر را مقایسه کن.", "Write a short design note with two bounded options. With explicit numbers, compare one worker against adding capacity."),
  failure:p("در بار ۳۰ job در دقیقه و ظرفیت ۲۰، صف در پنج دقیقه ۵۰ job جمع می‌کند. فرض اولیه و خطای محاسبه را بخشی از review کن.", "At 30 arrivals and 20 completions per minute, five minutes create 50 queued jobs. Review the initial assumptions and calculations."),
  explain:p("مدل در هر دقیقه arrivals را اضافه و capacity را کم می‌کند. max از منفی‌شدن backlog جلوگیری می‌کند. افت یا تغییر ظرفیت را در دقیقهٔ سوم مدل کن.", "The model adds arrivals and subtracts capacity each minute. The clamp keeps backlog nonnegative. Model a capacity drop or change in minute three."),
  read:reading("RFC 9110 HTTP Semantics", "https://www.rfc-editor.org/rfc/rfc9110.html#name-idempotent-methods",
   p("بخش Idempotent Methods و مثال تکرار در شکست اتصال.", "Read “Idempotent Methods” and its connection-failure example."),
   p("توضیح بده چرا دوباره‌ارسال POST گزارش به کلید پایدار نیاز دارد و پاسخ تکرار را طراحی کن.", "Explain why repeating a report POST needs a stable key and specify the repeat response.")),
  lesson:{
   task:p("ظرفیت ثابت را به جدول دقیقه‌ای تبدیل کن و یک افت را پیش‌بینی کن.", "Replace fixed capacity with a minute-by-minute schedule and predict one drop."),
   input:p("نرخ ۳۰، ظرفیت ۲۰ و سپس حالت ظرفیت ۴۰.", "Arrival rate 30, service capacity 20, then an alternate capacity of 40."),
   expected:p("backlog پس از پنج دقیقه در حالت اول ۵۰ و در حالت دوم صفر است.", "After five minutes backlog is 50 in the first case and zero in the second."),
   hint:p("مدل زمان واقعی نیست؛ افزایش worker در عمل ممکن است به DB محدود شود.", "The model is simplified. In practice, DB throughput can constrain new workers."),
   code:example22,
  },
  exercise:{
   task:p("با دادهٔ هفته‌های ۲۰ و ۲۱، دو طرح را تحت peak پنج‌دقیقه‌ای مقایسه و یک پیش‌بینی را با اجرای آزمایشی کنترل کن.", "Compare two designs during a five-minute peak using Weeks 20 and 21 evidence. Check one prediction in a disposable run."),
   input:p("نرخ هدف، ظرفیت مشاهده‌شده، رفتار retry، خطای یک worker و محدودیت DB.", "Target rate, observed capacity, retry behavior, one worker outage and a DB limit."),
   expected:p("واحدها و فرض‌ها صریح، تفاوت پیش‌بینی و واقعیت توضیح‌پذیر و تصمیم reversible باشد.", "Units and assumptions are explicit, prediction errors are explained, and the decision is reversible."),
   hint:p("با اعداد اندازه‌گیری‌نشده برچسب «فرض» بزن.", "Label unmeasured quantities as assumptions."),
   code:example22,
  },
  project:{
   goal:p("یک یادداشت طراحی ظرفیت StudioFlow با توصیهٔ قابل آزمون بنویس.", "Write StudioFlow's capacity design note with a testable recommendation."),
   contract:p("محدوده، نرخ هدف، ظرفیت، شکست، دو گزینه، روش rollback و زمان بازبینی مشخص‌اند.", "Specify scope, target rate, capacity, failures, two options, rollback and review timing."),
   failure:p("از ادعای ظرفیت بدون workload اجتناب کن و شکاف مدل و آزمایش را ثبت کن.", "Tie capacity claims to a workload and record any model-to-test gap."),
   done:p("محاسبه تکرارپذیر و یک پیش‌بینی آزموده شده؛ تصمیم با حد آستانه و دلیل روشن.", "Make calculations repeatable, verify one prediction, and explain the decision threshold."),
   evidence:p("یادداشت معماری، جدول بار، محاسبه و پیوند به شواهد ۲۰ و ۲۱.", "Provide the design note, load table, calculations and links to Week 20/21 evidence."),
  },
 },
 {
  week:23,
  topic:p("مرز داده و fallback برای قابلیت اختیاری", "Data boundaries and fallback for an optional feature"),
  prerequisite:p("کنترل دسترسی، telemetry، timeout و یادداشت ظرفیت.", "Access policy, telemetry, timeouts and the capacity note."),
  concept:p("قابلیت مولد باید مرز داده و قرارداد خروجی صریح داشته باشد. پاسخ adapter بیرونی دادهٔ نامطمئن است و یک توصیهٔ نمایشی نباید مجوز نوشتن بگیرد.", "A generative feature needs explicit data and output boundaries. Adapter output is untrusted, and a display suggestion gets no write permission."),
  choice:p("فقط پیشنهاد برچسب با فیلدهای ساختگی ارزیابی شود. پرچم پیش‌فرض خاموش، stub آفلاین و fallback «بدون پیشنهاد» کافی است.", "Evaluate label suggestions with synthetic fields. Use a disabled-by-default flag, an offline stub and a no-suggestion fallback."),
  failure:p("timeout، خروجی خارج از enum و ورودی فاقد مجوز به هیچ پیشنهاد و هیچ نوشتنی منجر می‌شوند.", "Timeout, out-of-enum output and unauthorized inputs produce no suggestion and no write."),
  explain:p("تابع فقط category را به stub می‌دهد. مقدار دوم از فهرست مجاز نیست. یک stub با TimeoutError اضافه کن و رفتار fallback را پیش‌بینی کن.", "The function passes only category to the stub. The second result is outside the enum. Add a stub raising TimeoutError and predict fallback."),
  read:reading("OWASP LLM Prompt Injection Prevention Cheat Sheet", "https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html",
   p("فقط User Input Validation، Output Monitoring and Validation و Least Privilege در بخش دفاع را بخوان.", "Read the defensive “User Input Validation”, “Output Monitoring and Validation”, and “Least Privilege” sections only."),
   p("جدول ورودی مجاز، خروجی مجاز، اعمال ممنوع و fallback تهیه کن.", "Build a table for allowed input, allowed output, disallowed actions and fallback.")),
  lesson:{
   task:p("نمونه را اجرا؛ با flag خاموش assert کن stub فراخوانی نشده و با flag روشن enum را بسنج.", "Run the example. Check zero stub calls with the flag off and the allowed enum with it on."),
   input:p("دستهٔ ساختگی، یادداشت حذف‌شدنی و دو پاسخ allowlisted یا نامعتبر.", "Synthetic category, excluded notes and two outputs, one allowed and one invalid."),
   expected:p("فقط دسته انتقال می‌یابد؛ پاسخ نامعتبر None است؛ flag خاموش هیچ تماس ندارد.", "Only category is passed, invalid output yields None, and the disabled flag makes no call."),
   hint:p("در تمرین offline، هزینه و latency سرویس واقعی را unknown گزارش کن.", "In the offline exercise, record real-provider latency and cost as unknown."),
   code:example23,
  },
  exercise:{
   task:p("یک stub زمان‌گذشته و ورودی خارج از scope پروژه بساز. assert کن خروجی و DB هیچ تغییری ندارند.", "Add a timing-out stub and an out-of-scope request. Assert no usable output and no database change."),
   input:p("flag خاموش و روشن، هویت بی‌مجوز، enum نامعتبر، timeout و پاسخ معتبر.", "Flag off/on, denied identity, invalid enum, timeout and one valid output."),
   expected:p("فقط حالت معتبر پیشنهاد نمایشی دارد؛ تماس نامجاز صفر و نوشتن در همهٔ حالت‌ها صفر.", "Only the valid case yields a display suggestion. Unauthorized calls and all writes remain zero."),
   hint:p("ماتریس را با recorder مستقل و DB fixture کوچک بررسی کن.", "Check the matrix with a separate recorder and a small database fixture."),
   code:example23,
  },
  project:{
   goal:p("امکان‌سنجی آفلاین یک پیشنهاد اختیاری برای StudioFlow را تحویل بده.", "Deliver an offline feasibility assessment of an optional StudioFlow suggestion."),
   contract:p("پیشنهاد صرفاً نمایشی، پیش‌فرض خاموش، داده ساختگی، enum و fallback مشخص. provider و هزینهٔ واقعی برای تحویل الزامی نیست.", "Use display-only output, default off, synthetic data, an enum and a fallback. A real provider and spend are optional."),
   failure:p("وقتی ورودی یا پاسخ نامعتبر یا adapter کند است API عادی کار می‌کند؛ اثر روی رکوردها صفر.", "Ordinary API behavior continues through invalid inputs, invalid output and adapter timeouts. Rows remain unchanged."),
   done:p("ماتریس آفلاین، علت حدود داده و تصمیم ادامه/توقف با دادهٔ نامعلوم provider ثبت شوند.", "Provide the offline matrix, justified data boundaries and a continue/stop decision that records provider unknowns."),
   evidence:p("قرارداد، stub، نتایج تست و یادداشت تصمیم.", "Provide contract, stub, test results and decision note."),
  },
 },
 {
  week:24,
  topic:p("راه‌اندازی از نسخهٔ تازه و شواهد تحویل", "Clean setup and release evidence"),
  prerequisite:p("همهٔ تحویل‌های StudioFlow، runbook، دادهٔ ساختگی و گزارش تست.", "All StudioFlow deliverables, runbook, synthetic data and test notes."),
  concept:p("پورتفولیو باید مسیر clone تا smoke test و پیوند هر ادعا به شاهد را کامل کند. release candidate یک نسخهٔ مشخص و تکرارپذیر است.", "A portfolio needs a clone-to-smoke-test path and evidence for each claim. A release candidate is an identifiable, repeatable version."),
  choice:p("README را بر اجرای سریع و محدودیت‌ها متمرکز کن. دمو فقط یک سناریوی سرراستِ ثبت، دسترسی، گزارش و بازیابی را نشان دهد.", "Focus README on a quick start and limits. Demo one straightforward create/access/report/recovery scenario."),
  failure:p("دستورهایی که فقط روی ماشین نویسنده کار می‌کنند یا برای migration ورودی پنهان دارند از آزمون clone تازه رد می‌شوند.", "Commands that work only on the author's machine or rely on hidden migration inputs fail a fresh-clone review."),
  explain:p("نمونهٔ gate هر شاهد الزامی غایب را گزارش می‌کند. خروجی با افزودن یک رخداد نامرتبط عوض نمی‌شود.", "The gate model lists missing required evidence. Adding an unrelated artifact leaves the result unchanged."),
  read:reading("GitHub About READMEs", "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes",
   p("About README files و فهرست محتوای معمول، مخصوصاً شروع کار و پشتیبانی.", "Read “About README files” and typical contents, especially getting started and support."),
   p("از README موجود فقط دستورهای اجرای تازه را بردار و در پوشهٔ تمیز بدون تکیه به حافظهٔ شخصی اجرا کن.", "Use only the README quick-start steps from a clean directory, without relying on personal setup knowledge.")),
  optionalReading:reading("Django REST Framework Requests and Responses", "https://www.django-rest-framework.org/tutorial/2-requests-and-responses/",
   p("Request objects، Response objects و جدول Status codes.", "Read “Request objects”, “Response objects” and “Status codes”."),
   p("رفتار status یک درخواست بدنهٔ نامعتبر را بین دو مثال مقایسه کن.", "Compare status handling for one invalid request body in your two examples."), 10),
  lesson:{
   task:p("برای پنج شاهد الزامی نمونه، مجموعهٔ حاضر و ناقص را بساز و خروجی را پیش‌بینی کن.", "Construct complete and incomplete evidence sets, then predict gate output."),
   input:p("migration، health، test، report و recovery، با حالت غیبت report.", "Migration, health, test, report and recovery, including a missing-report case."),
   expected:p("فهرست کامل خالی و حالت نقص دقیقاً report را نشان می‌دهد.", "The complete list yields no gaps and the incomplete case identifies report."),
   hint:p("خروج از گیت با موفقیت فقط وجود شاهد را می‌سنجد. خواننده باید صحت شاهد را هم بررسی کند.", "A passing gate only confirms that evidence exists. Reviewers still check the evidence itself."),
   code:example24,
  },
  exercise:{
   task:p("در پوشهٔ تازه راه‌اندازی، migration، smoke test و سناریوی rollback را با دادهٔ ساختگی تکرار کن.", "From a clean directory, repeat startup, migration, smoke testing and rollback with synthetic data."),
   input:p("برچسب نسخهٔ محلی، env نمونه و یک مسیر اختلال قابل برگشت.", "A local version marker, example env and one reversible failure scenario."),
   expected:p("همهٔ فرمان‌ها و نتایج به همان نسخه پیوند می‌خورند؛ نقص‌ها با مراحل بازتولید ثبت‌اند.", "Commands and outcomes correspond to one version. Record any gap with reproduction steps."),
   hint:p("برای محیط تازه از DB و volume آموزشی جدا استفاده کن.", "Use a separate training database and volume for the clean run."),
   code:example24,
  },
  project:{
   goal:p("release candidate محلی و پروندهٔ مرور StudioFlow را بساز.", "Prepare a local StudioFlow release candidate and review packet."),
   contract:p("README، دمو با دادهٔ ساختگی، نتیجهٔ تست، دستور نصب/بازگشت، پیوند شواهد امنیت، گزارش و بازیابی.", "Include README, synthetic demo, test results, install/recovery steps, and links to security, reporting and recovery evidence."),
   failure:p("migration یا smoke test ناموفق ارسال را متوقف می‌کند؛ محدودیت شناخته‌شده در README قابل مشاهده باشد.", "Failed migrations or smoke tests stop handoff. Known limitations are visible in README."),
   done:p("یک نفر از محیط تمیز مسیر را تکرار کند یا اجرای clean با نتیجه‌ها ضبط شود. یک شکاف بلوک را در زمان مرور حل کن.", "Have a reviewer reproduce the clean setup, or capture the clean run and results. Resolve one block gap during recovery time."),
   evidence:p("نسخهٔ محلی، README، خروجی clean run و فهرست شواهد همراه محدودیت‌ها.", "Provide the local version, README, clean-run output and evidence index with limitations."),
  },
  optional:{
   task:p("اختیاری: قرارداد GET و POST را با Django REST Framework مقایسه کن و فقط یک نمونهٔ مستقل بنویس.", "Optional: compare the GET/POST contract with Django REST Framework in a standalone example."),
   input:p("یک payload معتبر، یک فیلد نامعتبر و نمونهٔ پاسخ FastAPI هفتهٔ ۷.", "One valid payload, one invalid field and the Week 7 FastAPI response example."),
   expected:p("دو پاسخ نمونه و دو تفاوت validation/status ثبت شوند؛ معماری StudioFlow همان مسیر اصلی را دارد.", "Record two example responses and two validation/status differences. StudioFlow keeps its existing path."),
   hint:p("در خواندنی اختیاری DRF بخش‌های Request objects و Response objects را ببین.", "Use “Request objects” and “Response objects” from the optional DRF reading."),
   code:example24,
  },
 },
];
