import {p,reading,type WeekPlan} from './guide';

const example13=String.raw`permissions = {"viewer": {"read"}, "editor": {"read", "write"}}
memberships = {(7, 1): "editor", (7, 2): "viewer"}

def allowed(user, project, action):
    role = memberships.get((user, project))
    return action in permissions.get(role, set())

assert allowed(7, 1, "write")
assert allowed(7, 2, "read")
assert not allowed(7, 2, "write")
assert not allowed(7, 3, "read")
`;

const example14=String.raw`import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
  CREATE TABLE tasks (id INTEGER PRIMARY KEY, version INT, status TEXT);
  CREATE TABLE history (status TEXT NOT NULL);
  INSERT INTO tasks VALUES (7, 1, 'todo');
""")

def change(version, status):
    with db:
        cursor = db.execute(
            "UPDATE tasks SET status=?, version=version+1 WHERE id=7 AND version=?",
            (status, version),
        )
        if not cursor.rowcount:
            return False
        db.execute("INSERT INTO history VALUES (?)", (status,))
    return True

assert change(1, "in_progress")
assert not change(1, "done")
assert db.execute("SELECT status FROM history").fetchall() == [("in_progress",)]
`;

const example15=String.raw`effects = {}

def consume(delivery_key: str, report: str) -> bool:
    if delivery_key in effects:
        return False
    effects[delivery_key] = report
    return True

assert consume("report-7", "first result")
assert not consume("report-7", "duplicate result")
assert effects == {"report-7": "first result"}
`;

const example16=String.raw`def readiness(db_ready: bool, schema_ready: bool):
    if not db_ready:
        return 503, "database unavailable"
    if not schema_ready:
        return 503, "schema not ready"
    return 200, "ready"

assert readiness(False, False) == (503, "database unavailable")
assert readiness(True, False) == (503, "schema not ready")
assert readiness(True, True) == (200, "ready")
`;

export const block13:WeekPlan[]=[
 {
  week:13,
  topic:p("نقش و عضویت در محدودهٔ پروژه", "Roles and Project-scoped membership"),
  prerequisite:p("مالکیت و آزمون انکار هفته‌های ۱۱ و ۱۲.", "Weeks 11 and 12's ownership policy and denial tests."),
  concept:p("RBAC مجوز عمل را از نقش می‌گیرد، اما عضویت باید همراه شناسهٔ پروژه خوانده شود. یک فرد در دو پروژه می‌تواند دو نقش داشته باشد.", "RBAC derives permissions from roles, but membership must be looked up by project. The same person can have different roles in two projects."),
  choice:p("برای شروع از owner، editor و viewer و یک جدول عمل‌ها استفاده کن. نقش ناشناخته به صورت پیش‌فرض اجازه ندارد.", "Start with owner, editor and viewer, and one action table. Unknown roles are denied by default."),
  failure:p("عضویت پروژهٔ A برای پروژهٔ B معتبر نیست. در آزمون خروجی و عدم تغییر رکورد را بررسی کن.", "A membership in Project A grants nothing in Project B. Assert both the response and absence of mutation."),
  explain:p("نگاشت membership با کلید مرکب کاربر/پروژه خوانده می‌شود. اگر lookup را به کاربر تنها تغییر دهی، نتیجهٔ پروژهٔ دوم را پیش‌بینی کن.", "Membership uses the compound user/project key. Predict the second project's outcome if lookup uses only the user."),
  read:reading("OWASP Authorization Cheat Sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
   p("Deny by Default، Validate the Permissions on Every Request و آزمون policy.", "Read “Deny by Default”, “Validate the Permissions on Every Request”, and the authorization testing guidance."),
   p("ماتریس نقش/عمل بساز و ردیف پیش‌فرض را مشخص کن.", "Build a role/action matrix and identify its default row.")),
  lesson:{
   task:p("جدول را برای viewer، editor و بدون عضویت کامل و اجرا کن.", "Complete and run the table for viewer, editor and no membership."),
   input:p("کاربر ۷ در ۱ editor و در ۲ viewer، بدون عضویت در ۳.", "User 7 edits Project 1, views Project 2, and has no membership in Project 3."),
   expected:p("ثبت در ۱ مجاز؛ مشاهدهٔ ۲ مجاز؛ ثبت ۲ و مشاهدهٔ ۳ رد.", "Write in 1 and read in 2 are allowed. Write in 2 and read in 3 are denied."),
   hint:p("اجازه را از نقش و محدودهٔ پروژه به صورت هم‌زمان به دست بیاور.", "Derive authorization from role and project scope together."),
   code:example13,
  },
  exercise:{
   task:p("مجوز invite و جدول دارای قید unique را اضافه کن؛ مسیر HTTP را در دو پروژه با یک کاربر تست کن.", "Add invite permission and a uniquely constrained membership table. Test an HTTP route across two projects with one user."),
   input:p("owner مجاز، viewer نامجاز، عضویت تکراری و نقش ناشناخته.", "Allowed owner, denied viewer, duplicate membership and unknown role."),
   expected:p("فقط owner دعوت می‌کند؛ عضویت تکراری رکورد دوم ندارد و نقش ناشناخته رد می‌شود.", "Only owners can invite. A duplicate creates no second row, and unknown roles are denied."),
   hint:p("fixture پروژهٔ دوم شناسهٔ متفاوت دارد ولی کاربر همان است.", "Keep the user fixed while changing the project fixture."),
   code:example13,
  },
  project:{
   goal:p("عضویت پروژه را روی policy مالکیت StudioFlow اضافه کن.", "Extend StudioFlow's ownership policy with scoped project membership."),
   contract:p("جدول عضویت با قید کاربر/پروژه و policy مرکزی برای read، edit و invite. مالک‌های قدیمی دسترسی حفظ می‌کنند.", "Use a unique user/project membership table and central read/edit/invite policy. Existing owners retain access."),
   failure:p("کاربر خارج از پروژه، نقش ناشناخته یا درخواست نامجاز نباید رکورد را تغییر دهد.", "Non-members, unknown roles and denied actions leave records unchanged."),
   done:p("ماتریس API روی دو پروژه و migration مالک‌های قبلی سبز؛ رد نوشتن در DB بررسی شود.", "Pass the two-project API matrix and existing-owner migration checks. Assert the DB is unchanged after denied writes."),
   evidence:p("ماتریس، migration، تست برگشت‌پذیر و شاهد عدم تغییر.", "Provide the matrix, migration, repeatable tests and no-mutation evidence."),
  },
 },
 {
  week:14,
  topic:p("تغییر وضعیت اتمی و نسخهٔ رکورد", "Atomic status changes and record versions"),
  prerequisite:p("Session و migration، scope کاربر/پروژه و DB آزمایشی.", "Sessions, migrations, scoped membership and a disposable database."),
  concept:p("تغییر وضعیت و ثبت رخداد یک عملیات اتمی است. بررسی شمارهٔ نسخه در همان UPDATE می‌تواند نوشتن با نسخهٔ قدیمی را تشخیص دهد.", "Changing status and writing history form one atomic operation. A version predicate in the UPDATE can detect a stale write."),
  choice:p("از optimistic concurrency برای تعارض پراکنده استفاده کن. تعداد ردیف تغییرکرده صفر یعنی کاربر باید دادهٔ تازه بگیرد.", "Use optimistic concurrency for infrequent conflicts. Zero updated rows means the client needs refreshed data."),
  failure:p("خواندن نسخه و نوشتن بدون شرط می‌تواند تغییر دیگری را بازنویسی کند. اگر ثبت رخداد شکست خورد، تغییر status هم rollback شود.", "Reading a version followed by an unconditional write can overwrite another change. Roll back status if history insertion fails."),
  explain:p("نمونهٔ SQLite رفتار update شرطی را نشان می‌دهد. PostgreSQL را با دو Session جدا و تراکنش مستقل بسنج.", "The SQLite model demonstrates a conditional update. Verify PostgreSQL behavior with two independent Sessions and transactions."),
  read:reading("PostgreSQL Transaction Isolation", "https://www.postgresql.org/docs/current/transaction-iso.html",
   p("جدول isolation و بخش Read Committed Isolation، به‌خصوص بازبینی شرط UPDATE.", "Read the isolation table and “Read Committed Isolation”, especially rechecking an UPDATE condition."),
   p("خط زمانی A و B را بنویس که هر دو نسخهٔ ۱ را دیده‌اند.", "Draw an A/B timeline where both initially observe version 1.")),
  lesson:{
   task:p("دو عملیات با نسخهٔ ۱ بزن و قبل از اجرا شمار رخدادها را بنویس.", "Send two changes with version 1 and predict the history count."),
   input:p("Task با وضعیت todo و نسخهٔ ۱ و مراحل in_progress و done.", "A todo Task at version 1, with proposed statuses in_progress and done."),
   expected:p("اولی موفق، دومی stale، فقط یک رخداد و نسخهٔ ۲.", "The first succeeds, the second is stale, and one event plus version 2 remains."),
   hint:p("در SQL پارامتر بده و rowcount را پیش از درج بخوان.", "Bind SQL parameters and inspect rowcount before inserting history."),
   code:example14,
  },
  exercise:{
   task:p("روی PostgreSQL دو Session داشته باش. پس از commit اول، درخواست دوم با نسخهٔ قدیمی را اجرا کن. سپس شکست history را تزریق کن.", "Use two PostgreSQL Sessions. After the first commit, issue the stale update from the second. Then inject a history write failure."),
   input:p("دو نسخهٔ اولیهٔ یکسان و یک تاریخچه که در تست عمداً رد می‌شود.", "Two matching initial versions and a fixture that deliberately rejects a history row."),
   expected:p("یکی موفق و یکی ۴۰۹؛ در خطای رخداد وضعیت و نسخه هر دو ثابت‌اند.", "One success and one 409. On history failure, status and version both remain unchanged."),
   hint:p("ترتیب دو Session را با مانع یا قدم تست قطعی کن، بدون sleep.", "Control session ordering with synchronization or explicit test steps."),
   code:example14,
  },
  project:{
   goal:p("تغییر وضعیت StudioFlow را با تاریخچه و کنترل هم‌زمانی پایدار کن.", "Make StudioFlow status transitions atomic and concurrency-aware with history."),
   contract:p("PATCH نسخهٔ فعلی می‌گیرد؛ گذار مجاز status و رخداد دارای actor بررسی‌شده ثبت می‌شوند. تعارض ۴۰۹ قابل تشخیص است.", "PATCH accepts the current version, validates the transition, and records history with a verified actor. Conflicts have a recognizable 409."),
   failure:p("رد policy، نسخهٔ کهنه یا نقص تاریخچه، نباید تغییر نیمه‌کاره ایجاد کند.", "Denied access, stale versions and history failures leave no partial update."),
   done:p("یک موفقیت، یک تعارض و یک rollback با دو Session واقعی و بررسی رکوردها اثبات شوند.", "Prove success, conflict and rollback with real database sessions and row assertions."),
   evidence:p("migration، جدول گذار، خط زمانی و گزارش آزمون تراکنش.", "Provide migration, transition table, timeline and transaction test output."),
  },
 },
 {
  week:15,
  topic:p("تحویل دوباره و اجرای کار پس‌زمینه", "Redelivery and background jobs"),
  prerequisite:p("تراکنش و رخداد هفتهٔ ۱۴. برای تمرین هدایت‌شده Python کافی است.", "Week 14 transactions and events. Guided practice only needs Python."),
  concept:p("broker پیام را تحویل می‌دهد و worker اثر را اجرا می‌کند. ارسال دوباره ممکن است. کلید پایدار و قید یکتا تحویل تکراری را به یک اثر محدود می‌کند.", "A broker delivers messages and a worker applies effects. Redelivery is possible. A stable key and unique constraint limit duplicate effects."),
  choice:p("تولید گزارش زمان‌بر را به Celery و RabbitMQ منتقل کن. Redis فقط گزینهٔ cache وضعیت با TTL است؛ حقیقت گزارش در PostgreSQL است.", "Move long-running report generation to Celery and RabbitMQ. Redis is an optional TTL status cache. PostgreSQL remains the source of truth."),
  failure:p("توقف worker بعد از commit و قبل از acknowledgement باعث تحویل مجدد می‌شود. شکست دائم را پس از تعداد تلاش محدود آشکار کن.", "A crash after committing and before acknowledgement permits redelivery. Surface permanent failure after a bounded number of attempts."),
  explain:p("در مدل، کلید report-7 دو بار تحویل می‌شود. ابتدا پیش‌بینی کن کدام مقدار ذخیره می‌شود؛ dict فقط مدل است و قید یکتا برای اجرای هم‌زمان لازم است.", "The model delivers report-7 twice. Predict which value persists. The dict models the decision; concurrent workers need a database uniqueness guarantee."),
  read:reading("RabbitMQ Consumer Acknowledgements", "https://www.rabbitmq.com/docs/confirms",
   p("بخش‌های Consumer Acknowledgements و Automatic requeueing؛ publisher confirms را فعلاً مرور سطحی کن.", "Read “Consumer Acknowledgements” and “Automatic requeueing”. Only skim publisher confirms."),
   p("خط زمانی ذخیره، توقف، acknowledgement و تحویل دوباره را رسم کن.", "Draw the timeline for persistence, crash, acknowledgement and redelivery.")),
  further:reading("Celery Tasks", "https://docs.celeryq.dev/en/stable/userguide/tasks.html#retrying",
   p("Retrying، به‌ویژه max_retries و countdown.", "Read “Retrying”, focusing on max_retries and countdown."),
   p("در جدول خطا مشخص کن سقف شامل چند تلاش کل است و کدام خطا باید تکرار شود.", "In the failure table, connect the retry cap to total attempts and specify retry-eligible failures."), 20),
  lesson:{
   task:p("نمونه را اجرا و ورودی تحویل دوم را دست‌کاری کن تا تضمین اولین نتیجه را ببینی.", "Run the sample and change the second payload to observe how the first result is preserved."),
   input:p("دو تحویل با کلید report-7 و خروجی‌های متفاوت.", "Two deliveries with key report-7 and distinct candidate results."),
   expected:p("اولی اثر دارد، دومی اثر ندارد و همان نتیجهٔ اولیه می‌ماند.", "The first affects state, the second has no effect, and the original result stays."),
   hint:p("قبل از شروع broker، قرارداد job و deduplication را مستقل تست کن.", "Test the job contract and deduplication before starting a broker."),
   code:example15,
  },
  exercise:{
   task:p("در یک محیط محلی غیرتولیدی، برای Celery دو حالت retry اضافه کن و با ثبت تعداد تلاش، گذرا و دائم را جدا کن.", "In a disposable local setup, add two Celery retry cases and distinguish transient and permanent failures by attempt count."),
   input:p("خطای یک‌باره، خطای دائمی و دو پیام با کلید یکسان.", "A one-off error, a permanent error and two messages with the same key."),
   expected:p("اولی در تلاش دوم موفق، دومی حداکثر پس از سه تلاش ناموفق، و کلید تکراری یک خروجی دارد.", "The first succeeds on attempt two, the second fails after at most three attempts, and duplicate keys yield one result."),
   hint:p("fake را برای این exercise اول اجرا کن. با سرویس محلی موجود آزمون broker را اضافه کن. می‌توان اجرای واقعی broker را در محیط کانتینری هفتهٔ ۱۶ انجام داد.", "Run the fake first. Add the broker check with an available local service. The real broker verification can run in Week 16's container environment."),
   code:example15,
  },
  project:{
   goal:p("گزارش StudioFlow را به job پس‌زمینه با وضعیت قابل خواندن تبدیل کن.", "Turn StudioFlow's report generation into a background job with readable status."),
   contract:p("درخواست ۲۰۲ با job_id، خواندن وضعیت pending/succeeded/failed، کلید درخواست در محدودهٔ پروژه به همان job_id نگاشت شود و اثر یکتا بماند. payload متفاوت با همان کلید تعارض است. job پیش از تحویل ثبت می‌شود.", "Return 202 with job_id and expose pending/succeeded/failed. Scope the request key to its Project and return the same job_id for repeated input. A changed payload with the same key conflicts. Persist the job before delivery and enforce a unique effect."),
   failure:p("تحویل تکراری و retry دادهٔ مضاعف نسازند. job تأییدنگرفته قابل بازبینی و ارسال دوباره با همان کلید باشد.", "Redelivery and retries create no duplicate data. An unconfirmed job can be inspected and re-enqueued with the same key."),
   done:p("آزمون قطعی مدل برای duplicate، خطای گذرا و شکست نهایی سبز و آمادهٔ اجرا با broker. نتیجهٔ broker در هفتهٔ ۱۶ ثبت شود اگر این هفته فراهم نیست.", "Pass deterministic duplicate, transient and terminal-failure checks and prepare the broker run. Record broker results in Week 16 if unavailable here."),
   evidence:p("قرارداد job، خروجی تست، شمار اثر و وضعیت اجرای broker.", "Provide the job contract, test results, effect count and broker verification status."),
  },
  optional:{
   task:p("اختیاری: مصرف‌کنندهٔ دوم با همان قرارداد job بساز و دوباره‌تحویل را مقایسه کن.", "Optional: build a second consumer against the same job contract and compare redelivery."),
   input:p("یک job ساختگی با دو تحویل و یک شکست گذرا.", "One synthetic job, delivered twice and interrupted once."),
   expected:p("consumer اضافه نیز فقط یک اثر ثبت کند؛ تغییر backend لازم نیست.", "The alternate consumer also persists one effect. No backend change is required."),
   hint:p("از کلید نمونه استفاده کن و آزمون قرارداد را بین دو adapter به اشتراک بگذار.", "Reuse the sample key and run the same contract check against both adapters."),
   code:example15,
  },
 },
 {
  week:16,
  topic:p("Compose، آمادگی سرویس و ماندگاری داده", "Compose, readiness and persistence"),
  prerequisite:p("API، DB، migration، تست محلی و قرارداد job هفتهٔ ۱۵.", "API, database, migrations, local tests and Week 15's job contract."),
  concept:p("image محیط اجرای تغییرناپذیر و volume دادهٔ پایدار است. ترتیب ایجاد service با آماده‌بودن DB فرق دارد.", "An image captures the runtime environment and a volume persists data. Service creation order differs from database readiness."),
  choice:p("Compose خدمات API، DB و در صورت اجرای مسیر worker، broker/worker را در محیط آموزشی می‌آورد. pg_isready و اجرای migration جدا باشند.", "Use Compose for API and DB, and for broker/worker when exercising the job path. Keep pg_isready separate from migration execution."),
  failure:p("DB می‌تواند process روشن و پذیرش اتصال خاموش داشته باشد. readiness پیش از آماده‌شدن schema نباید ۲۰۰ بدهد.", "A database process can be running before accepting connections. Readiness cannot return 200 before schema initialization."),
  explain:p("مدل Python وضعیت‌های startup را جدا می‌کند. در Compose از healthcheck DB و اجرای موفق migration برای رسیدن به حالت آخر استفاده کن.", "The Python model separates startup states. In Compose, DB health and successful migrations lead to the final state."),
  read:reading("Docker Compose Startup Order", "https://docs.docker.com/compose/how-tos/startup-order/",
   p("Control startup و shutdown و Example، با توجه به service_healthy و service_completed_successfully.", "Read startup/shutdown control and the example, focusing on service_healthy and service_completed_successfully."),
   p("ترتیب DB سالم، migration موفق و شروع API را با علت هر یال رسم کن.", "Draw healthy DB, completed migration and API startup in order, and explain each dependency.")),
  lesson:{
   task:p("مدل را اجرا و اثر جابه‌جایی migration و DB را پیش‌بینی کن.", "Run the model and predict the effect of swapping migration and database readiness."),
   input:p("سه snapshot از DB خراب، schema ناآماده و آماده.", "Snapshots for an unavailable DB, a missing schema and readiness."),
   expected:p("۵۰۳، ۵۰۳ و ۲۰۰ با دلیل قابل تشخیص.", "503, 503 and 200, each with a distinguishable reason."),
   hint:p("readiness برای پذیرش ترافیک است. liveness صرفاً زنده‌بودن فرایند را می‌سنجد.", "Readiness controls traffic. Liveness reports that the process is alive."),
   code:example16,
  },
  exercise:{
   task:p("در پوشهٔ آزمایشی docker compose config و docker compose up --build را اجرا کن. داده بساز، با docker compose restart db پایگاه داده را راه‌اندازی دوباره کن و health و وجود داده را قبل و بعد بسنج.", "In a disposable project directory, run docker compose config and docker compose up --build. Seed data, run docker compose restart db, and check health and persistence before and after."),
   input:p("شروع با DB خالی، migration موفق، یک Project ثابت و restart.", "An empty DB, a successful migration, one known Project and a restart."),
   expected:p("اول ۵۰۳ یا انتظار startup؛ سپس ۲۰۰؛ Project پس از restart خوانده می‌شود.", "Initially either 503 or startup waits. Then 200, with the Project still readable after restart."),
   hint:p("برای db یک named volume تعریف کن. API را به DB با service_healthy و به سرویس migration یک‌باره با service_completed_successfully وصل کن.", "Define a named volume for db. Make API depend on DB with service_healthy and the one-shot migration service with service_completed_successfully."),
   code:example16,
  },
  project:{
   goal:p("راه‌اندازی تکرارپذیر StudioFlow و بررسی مسیر broker باقی‌مانده را در محیط توسعه آماده کن.", "Make StudioFlow startup reproducible and run the pending broker path in the development environment."),
   contract:p("Dockerfile با کاربر غیر root، فایل Compose، volume، نمونهٔ محیط بی‌secret، readiness و migration مشخص.", "Provide a non-root Dockerfile, Compose, volume, secret-free env example, readiness and a defined migration step."),
   failure:p("با DB ناآماده درخواست موفق گزارش نشود. دادهٔ آزمایشی با restart می‌ماند.", "An unavailable DB cannot report successful readiness. Fixture data survives restart."),
   done:p("clone تازه، آزمون health، حفظ داده و یک اجرای گزارش با دوباره‌تحویل ثبت شود؛ یک مورد بلوک را در مرور تکمیل کن.", "Record clean startup, health, data persistence and a report job with redelivery. Complete one block gap during review."),
   evidence:p("Dockerfile، Compose، فرمان‌ها، خروجی health/persistence و نتیجهٔ worker.", "Provide Dockerfile, Compose, commands, health/persistence output and the worker result."),
  },
 },
];
