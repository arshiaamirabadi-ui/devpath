import {p,reading,type WeekPlan} from './guide';

const example17=String.raw`def proxy_status(upstream_status: int | None) -> int:
    return 502 if upstream_status is None else upstream_status

assert proxy_status(200) == 200
assert proxy_status(503) == 503
assert proxy_status(None) == 502
`;

const example18=String.raw`def promote(current, candidate, *, tests, build):
    return candidate if tests and build else current

version = promote("v1", "v2", tests=True, build=True)
assert version == "v2"
assert promote(version, "v3", tests=False, build=True) == "v2"
assert promote(version, "v4", tests=True, build=False) == "v2"
`;

const example19=String.raw`import json

def event(fields):
    allowed = ("request_id", "route", "status")
    return json.dumps({key: fields[key] for key in allowed}, sort_keys=True)

line = event({"request_id": "demo-1", "route": "/projects/{id}", "status": 503,
              "credential": "synthetic-private-value"})
assert json.loads(line)["status"] == 503
assert "synthetic-private-value" not in line and "credential" not in line
`;

const example20=String.raw`from math import ceil

def p95(samples):
    ordered = sorted(samples)
    if not ordered:
        raise ValueError("samples required")
    return ordered[ceil(.95 * len(ordered)) - 1]

baseline = list(range(11, 31))
candidate = list(range(6, 26))
assert (p95(baseline), p95(candidate)) == (29, 24)
`;

export const block17:WeekPlan[]=[
 {
  week:17,
  topic:p("مسیر اجرای Linux و reverse proxy", "Linux runtime and reverse proxy"),
  prerequisite:p("Compose، readiness و API هفتهٔ ۱۶؛ محیط لینوکس آزمایشی برای تحویل واقعی.", "Week 16 Compose, readiness and API, plus a disposable Linux environment for the real deliverable."),
  concept:p("reverse proxy درخواست را می‌گیرد و به upstream می‌فرستد. سرویس فایل‌پیکربندی و فرایند جدا دارد. سلامت مستقیم API با سلامت مسیر proxy یکی نیست.", "A reverse proxy receives a request and forwards it upstream. The service has its own configuration and process. Direct API health differs from proxied health."),
  choice:p("یک upstream روی loopback و یک proxy عمومی در محیط آزمایشی کافی است. نگاشت مسیر و محدودهٔ اعتماد هدرها را مستند کن.", "Use one loopback upstream and one proxy in the disposable environment. Document path mapping and which forwarding headers are trusted."),
  failure:p("اگر upstream خاموش شود proxy می‌تواند ۵۰۲ بدهد. پاسخ محتوای درخواست یا secret ندارد و علت داخلی در log سرور دیده می‌شود.", "An unavailable upstream can produce a 502. The reply omits request content and secrets, while server logs show the internal cause."),
  explain:p("نمونه status تقریب تشخیصی است؛ ۵۰۲ یعنی proxy در دسترس است ولی upstream جواب نداده. نتیجهٔ /ready با ۵۰۳ در خود برنامه فرق دارد.", "The status model distinguishes a reachable proxy with a failed upstream (502) from the application's own readiness response (503)."),
  read:reading("NGINX Reverse Proxy", "https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/",
   p("Passing a Request to a Proxied Server و Passing Request Headers.", "Read “Passing a Request to a Proxied Server” and “Passing Request Headers”."),
   p("در فایل Nginx آزمایشی location /api/ { proxy_pass http://127.0.0.1:8000/; } را امتحان کن. پیش‌بینی کن /api/ready به کدام URI می‌رسد و با حذف slash آخر چه عوض می‌شود.", "Try location /api/ { proxy_pass http://127.0.0.1:8000/; } in a disposable Nginx config. Predict the upstream URI for /api/ready, then remove the final slash and compare.")),
  lesson:{
   task:p("وضعیت upstream خاموش و upstream آماده‌نبودن را به هر سه مسیر نمونه نگاشت کن.", "Map an unreachable or unready upstream to the expected outcomes in the sample."),
   input:p("upstream در دسترس با ۲۰۰ یا ۵۰۳ و upstream خاموش.", "A reachable upstream returning 200 or 503, and an unreachable upstream."),
   expected:p("۲۰۰، ۵۰۳ و ۵۰۲ علت‌های قابل تشخیص دارند.", "200, 503 and 502 remain distinguishable."),
   hint:p("اول curl مستقیم سپس curl از مسیر proxy؛ مشاهدات را کنار هم ثبت کن.", "Run curl directly and through the proxy, then compare the observations."),
   code:example17,
  },
  exercise:{
   task:p("روی لینوکس آزمایشی nginx -t، curl محلی و curl روی proxy را اجرا کن. upstream را تنها در همین محیط موقت متوقف و برگردان.", "In disposable Linux, run nginx -t and curl upstream and proxy. Stop and restore the upstream only in that environment."),
   input:p("config معتبر، مسیر /ready و upstream موقتاً خاموش.", "A valid configuration, /ready, and a briefly stopped upstream."),
   expected:p("nginx -t موفق؛ health ابتدا ۲۰۰، سپس ۵۰۲، سپس ۲۰۰.", "nginx -t passes and proxied health reads 200, 502, then 200."),
   hint:p("از service و فایل آزمایشی استفاده کن که آدرس تولید را نمی‌شناسد.", "Use disposable services and configs without production addresses."),
   code:example17,
  },
  project:{
   goal:p("مسیر اجرای Linux و reverse proxy StudioFlow را تمرین و مستند کن.", "Rehearse and document StudioFlow's Linux and reverse-proxy deployment path."),
   contract:p("config Nginx، کاربر سرویس، متغیرهای محیط و نقطهٔ health؛ backend محدود به شبکهٔ داخلی آزمایش باشد.", "Provide Nginx config, service user, environment settings and health route. Bind the backend to the private test network."),
   failure:p("قطعی upstream با پاسخ بیرونی و رخداد سرور قابل تمایز باشد؛ مراحل بازگرداندن به ترتیب مشخص باشند.", "Distinguish upstream outage using public status and server evidence. Define recovery steps in order."),
   done:p("syntax check، ۲۰۰/۵۰۲/۲۰۰ و rollback کانفیگ با سه فرمان ثبت شود.", "Record syntax validation, 200/502/200, and the configuration rollback commands."),
   evidence:p("قطعهٔ کانفیگ، فرمان‌ها، نتایج و بخش رفع اشکال README.", "Provide configuration, commands, outcomes and the troubleshooting README section."),
  },
 },
 {
  week:18,
  topic:p("دروازهٔ CI، artifact و بازگشت", "CI gate, artifacts and rollback"),
  prerequisite:p("دروازهٔ تست هفتهٔ ۱۲ و استقرار آزمایشی هفتهٔ ۱۷.", "Week 12's test gate and Week 17's deployment rehearsal."),
  concept:p("CI در ماشین تازه وابستگی‌ها، آزمون و build را تکرار می‌کند. CD از همان artifact بعد از قبولی استفاده می‌کند.", "CI repeats dependencies, tests and builds on a clean runner. CD promotes the same artifact after checks pass."),
  choice:p("انتشار را در workflow به نیاز موفقیت test و build محدود کن؛ job بررسی PR بدون مجوز انتشار و secret است.", "Gate release on successful test and build jobs. The PR job needs neither release permissions nor secrets."),
  failure:p("test قرمز یا migration ناسازگار نباید artifact را ارتقا دهد. مسیر بازگشت کد را از هر تغییر داده جدا کن.", "A failed test or incompatible migration must block promotion. Treat code rollback separately from state changes."),
  explain:p("در مدل فقط وقتی هر دو check عبور کنند نسخهٔ staging عوض می‌شود. دنبالهٔ valid سپس failed را پیش‌بینی کن.", "The model updates staging only if both checks pass. Predict the result of a passing run followed by a failing one."),
  read:reading("GitHub Actions workflow syntax", "https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax",
   p("jobs.<job_id>.needs، permissions و on.pull_request را در همین ترتیب بخوان.", "Read jobs.<job_id>.needs, permissions and on.pull_request in that order."),
   p("نمودار jobها و سطح دسترسی هر کدام را قبل از نوشتن YAML ثبت کن.", "Sketch the job dependency graph and each permission before writing YAML.")),
  lesson:{
   task:p("مدل گیت را اجرا و failure build را جداگانه آزمایش کن.", "Run the gate model and check a separate build failure."),
   input:p("نسخهٔ قبلی، نسخهٔ جدید سبز و نسخهٔ بعد با test یا build ناموفق.", "An existing version, a passing new version and a later version with a failing check."),
   expected:p("فقط نسخهٔ سبز staging را تغییر می‌دهد.", "Only the passing version changes staging."),
   hint:p("خروج موفق یک job بررسی مستقل نسخهٔ schema نیست؛ نتیجهٔ migration را در runbook check کن.", "A successful job does not verify schema compatibility on its own. Check migrations in the runbook."),
   code:example18,
  },
  exercise:{
   task:p("YAML تمرینی را با lint و اجرای فرمان‌های همان workflow به صورت محلی بسنج. نمودار گیت و شاخهٔ شکست را بازبینی کن.", "Lint the practice YAML and run the same workflow commands locally. Review the dependency graph and failure branch."),
   input:p("یک test سبز و یک test عمداً قرمز در کپی scratch.", "One passing test and one intentionally failing scratch-copy test."),
   expected:p("jobهای وابسته برای حالت قرمز اجرا نمی‌شوند؛ محیط محلی exit غیرصفر دارد.", "Dependent jobs are skipped on failure and the local command exits nonzero."),
   hint:p("اگر runner واقعی sandbox نداری، نتیجهٔ workflow را «بررسی ایستا» و فرمان‌ها را «اجراشده» ثبت کن.", "If a disposable runner is unavailable, record YAML as statically checked and the commands as executed."),
   code:example18,
  },
  project:{
   goal:p("فرمان کیفیت و build StudioFlow را در workflow تمرینی CI/CD و runbook staging قرار بده.", "Put StudioFlow quality and build checks into a practice CI/CD workflow and staging runbook."),
   contract:p("jobهای test، build و gate با DAG صریح، مجوز حداقلی و نسخهٔ artifact مشخص. مستند staging شامل health و compatibility است.", "Define test, build and gate through an explicit DAG, least privilege and a versioned artifact. Document staging health and compatibility."),
   failure:p("کار ناموفق هیچ ارتقایی ندارد؛ افزونهٔ schema سازگار یا روش بازیابی تازه لازم است.", "A failed job causes no promotion. Define additive schema compatibility or a tested recovery method before deploying."),
   done:p("نتیجهٔ مسیر سبز و قرمز با exit code، منع secret در log و روش بازگشت نسخهٔ قبلی مستند.", "Record passing and failing runs, exit codes, secret-free logs, and the previous-version recovery procedure."),
   evidence:p("YAML، نمودار، خروجی دو مسیر و runbook کوتاه.", "Provide YAML, the graph, both run results and a short runbook."),
  },
 },
 {
  week:19,
  topic:p("رخداد، metric و trace قابل پیگیری", "Correlated logs, metrics and traces"),
  prerequisite:p("مسیر staging هفتهٔ ۱۸ و اجزای API، DB و worker.", "Week 18 staging and the existing API, DB and worker."),
  concept:p("log اتفاق موردی، metric شمارش و duration جمعی، و trace مسیر یک درخواست را نشان می‌دهند. request_id رخدادها را بدون payload وصل می‌کند.", "Logs describe events, metrics aggregate counts and durations, and traces show a request's path. A request ID links events without including payloads."),
  choice:p("برای شروع event، route template، request_id، نتیجه و زمان کافی است. metric را با شناسهٔ درخواست برچسب نزن.", "Start with event, route template, request ID, outcome and duration. Avoid request IDs as metric dimensions."),
  failure:p("payload، credential یا شناسهٔ کاربر در telemetry ریسک افشا دارد. redaction را با fixture ساختگی بررسی کن و recorder را ساده نگه دار.", "Payloads, credentials and user identifiers can leak through telemetry. Verify redaction with synthetic fixtures and keep recording simple."),
  explain:p("تابع فقط فیلدهای مجاز را برمی‌دارد. با اضافه‌کردن یک فیلد ساختگی به ورودی، نتیجهٔ serialize را پیش‌بینی کن.", "The function selects only allowed keys. Add a synthetic field and predict the serialized result."),
  read:reading("OpenTelemetry Python instrumentation", "https://opentelemetry.io/docs/languages/python/instrumentation/",
   p("Setup، Traces و Creating spans؛ export راه‌دور الزامی نیست.", "Read “Setup”, “Traces” and “Creating spans”. A remote exporter is optional."),
   p("یک parent span برای درخواست و child برای خواندن DB رسم کن و سه attribute کم‌ریسک انتخاب کن.", "Sketch a request parent span and DB child span and choose three low-risk attributes.")),
  lesson:{
   task:p("نمونهٔ allowlist را اجرا و یک فیلد ساختگی دیگر اضافه کن.", "Run the allowlist model and supply an additional synthetic field."),
   input:p("request_id، route template و فیلد ساختگی secret.", "A request ID, route template and synthetic secret."),
   expected:p("ردیف log فقط allowlist را دارد و secret چاپ نمی‌شود.", "The log contains only allowlisted fields and no secret."),
   hint:p("فیلد route از template می‌آید تا شناسهٔ متغیر در metric وارد نشود.", "Use a route template so changing resource IDs stay out of metric labels."),
   code:example19,
  },
  exercise:{
   task:p("با opentelemetry-sdk یک TracerProvider و ConsoleSpanExporter محلی بساز. روی request span یک child با نام db.ready ثبت کن و پاسخ ۵۰۳ را با route و request_id دنبال کن.", "Use opentelemetry-sdk to create a TracerProvider and local ConsoleSpanExporter. Add db.ready as a child of the request span and follow a 503 by route and request ID."),
   input:p("یک درخواست سالم و یک آماده‌نبودن DB با fixture و دو شناسهٔ ساختگی.", "One healthy request and one DB-not-ready fixture, with two synthetic request IDs."),
   expected:p("spanها قابل دنبال کردن، outcome قابل تمایز و در خروجی هیچ فیلد ممنوع وجود ندارد.", "Spans are traceable, outcomes distinguishable, and output contains none of the prohibited fields."),
   hint:p("مدت را با ساعت monotonic حساب کن و assertion را به elapsed ثابت گره نزن.", "Measure duration with a monotonic clock and avoid asserting runtime-specific elapsed values."),
   code:example19,
  },
  project:{
   goal:p("برای API و مسیر گزارش StudioFlow شواهد قابل تشخیص اضافه کن.", "Add diagnostic signals for StudioFlow's API and report workflow."),
   contract:p("log ساختاریافته با request_id، شمار خطا و latency با route template، trace نمونه و runbook از symptom تا check.", "Provide structured logs with request IDs, error and latency metrics by route template, an example trace and a symptom-to-check runbook."),
   failure:p("DB آماده نباشد باید outcome قابل مشاهده دهد. fixture دارای secret به telemetry منتقل نشود.", "A DB-not-ready case produces a visible outcome. A fixture containing secret data does not reach telemetry."),
   done:p("برای موفقیت و ۵۰۳ trace، log و شمار ثبت شود؛ یک تست مستقل allowlist خطای ناخواسته را بگیرد.", "Capture trace, log and metrics for success and 503. An independent allowlist test detects accidental exposure."),
   evidence:p("نمونهٔ پاک‌شدهٔ log و trace، تست و راهنمای رخداد.", "Provide sanitized trace and log samples, the test and the incident guide."),
  },
 },
 {
  week:20,
  topic:p("برنامهٔ SQL، شاخص و p95", "SQL plans, indexes and p95"),
  prerequisite:p("queryهای PostgreSQL، مسیر گزارش و اندازه‌گیری هفتهٔ ۱۹.", "PostgreSQL queries, the report path and Week 19 instrumentation."),
  concept:p("EXPLAIN برنامهٔ تخمینی و EXPLAIN ANALYZE آمار اجرای واقعی می‌دهد. ایندکس هزینهٔ write دارد و plan به توزیع داده وابسته است.", "EXPLAIN estimates a plan and EXPLAIN ANALYZE reports actual execution. Indexes add write cost, and plans depend on data distribution."),
  choice:p("با dataset ثابت، query واقعی گزارش و baseline شروع کن. یک ایندکس کاندید را جدا ارزیابی کن و خروجی query را ثابت نگه دار.", "Start with a fixed dataset, actual report query and baseline. Evaluate one index candidate at a time and preserve query results."),
  failure:p("یک اجرای سریع با cache گرم شاهد کافی نیست. تعداد نمونه، warmup و تغییرپذیری را ثبت کن.", "One fast warm-cache run is insufficient. Record sample count, warm-up and variability."),
  explain:p("نمونه nearest-rank p95 برای دادهٔ از پیش ثبت‌شده را حساب می‌کند. این داده ساختگی است و ادعای سرعت StudioFlow ایجاد نمی‌کند.", "The model computes nearest-rank p95 from fixed samples. The values are synthetic and make no claim about StudioFlow performance."),
  read:reading("PostgreSQL Using EXPLAIN", "https://www.postgresql.org/docs/current/using-explain.html",
   p("Basics و EXPLAIN ANALYZE؛ روی rows، actual time و تفاوت عدد تخمینی تمرکز کن.", "Read “Basics” and “EXPLAIN ANALYZE”, focusing on estimated rows, actual rows and timing."),
   p("روی یک SELECT آزمایشی دو خط plan را بخوان و تخمین و مشاهده را جدا گزارش کن.", "Annotate two lines from a test SELECT plan and separate estimates from observations.")),
  lesson:{
   task:p("نمونهٔ percentile را اجرا و یک نمونهٔ tail اضافه کن. قبل از اجرا رتبه را حساب کن.", "Run the percentile sample and add a tail observation. Compute the rank before running."),
   input:p("۲۰ اندازهٔ baseline و ۲۰ اندازهٔ کاندید.", "Twenty baseline and twenty candidate measurements."),
   expected:p("p95 با رتبهٔ ۱۹ محاسبه می‌شود و نمونهٔ تکی endpoint کافی نیست.", "At n=20, p95 uses rank 19. A single endpoint timing proves little."),
   hint:p("برای اجرای واقعی، برنامه را با دادهٔ ساختگی و SELECT مقایسه کن.", "Use synthetic data and a SELECT when comparing real plans."),
   code:example20,
  },
  exercise:{
   task:p("برای گزارش واقعی PostgreSQL seed ثابت بساز. ۵ warmup و ۲۰ زمان برای هر حالت، plan و هزینهٔ write را ثبت کن.", "Seed the real PostgreSQL report fixture. Record five warmups and twenty measurements per condition, plus query plans and write-cost observations."),
   input:p("قرارداد گزارش یکسان، ایندکس کاندید و یک هدف اندازه‌گیری از پیش نوشته‌شده.", "One report contract, a candidate index and a pre-declared measurement objective."),
   expected:p("ردیف‌ها برابر، دادهٔ اندازه‌گیری قابل تکرار و پذیرش یا رد ایندکس با دلیل ثبت شود.", "Rows match, measurement is reproducible, and the index is accepted or rejected with reasons."),
   hint:p("درصد پیشرفت بدون تعداد نمونه و شرایط محیطی قابل تفسیر نیست.", "Relative gain needs a sample count and environmental conditions."),
   code:example20,
  },
  project:{
   goal:p("عملکرد گزارش StudioFlow را با مقایسهٔ یک تغییر بررسی کن.", "Evaluate StudioFlow report performance against one controlled change."),
   contract:p("seed نسخه‌دار، خروجی برابر، معیار p95 و برنامهٔ PostgreSQL قبل و بعد، بدون الزام به بهبود ساختگی.", "Use a versioned seed, equal output, p95 and PostgreSQL plans before and after. No artificial improvement is required."),
   failure:p("اگر p95 بهبود ندارد یا write گران‌تر است، ایندکس را با دلیل رد کن.", "Reject the candidate with a reason if p95 fails to improve or write cost is unacceptable."),
   done:p("دو plan، سری نمونه و نتیجهٔ منطقی بررسی شده؛ یک مورد هفتهٔ ۱۷ تا ۲۰ در مرور تکمیل شود.", "Review both plans, raw samples and the conclusion. Close a Week 17–20 gap during recovery."),
   evidence:p("seed، فرمان، اندازه‌ها، چک برابری و تصمیم merge یا رد.", "Provide seed, command, timings, equality check and the decision."),
  },
 },
];
