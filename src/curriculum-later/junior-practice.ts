import type {Pair} from '../python-foundations';
import collections from '../../examples/python-junior/collections_lab.py?raw';
import identity from '../../examples/python-junior/identity_lab.py?raw';
import api from '../../examples/python-junior/api_controls_lab.py?raw';
import logging from '../../examples/python-junior/logging_lab.py?raw';
import cache from '../../examples/python-junior/cache_lab.py?raw';
import exists from '../../examples/python-junior/report_exists.sql?raw';
import backup from '../../examples/python-junior/backup_lab.py?raw';
import releaseRoutes from '../../examples/python-junior/release_routes.py?raw';
import verifyRelease from '../../examples/python-junior/verify_release.py?raw';
import releaseDockerfile from '../../examples/python-junior/Dockerfile.release?raw';
import releasePackage from '../../examples/python-junior/package-release.sh?raw';
import demoSeed from '../../examples/python-junior/seed_demo.sql?raw';
import nginx from '../../examples/python-junior/studioflow.remote.conf?raw';
import compose from '../../examples/python-junior/compose.remote.yaml?raw';
import restore from '../../examples/python-junior/restore_check.sql?raw';

export interface PracticeNote {
 title:Pair;
 text:readonly Pair[];
 files?:readonly (readonly [string,string])[];
 commands?:string;
}

const p=(fa:string,en:string):Pair=>[fa,en];

export const juniorPractice:Partial<Record<string,PracticeNote>>={
 '05-exercises':{
  title:p('انتخاب ساختار با هزینهٔ روشن','Choose a data structure with a clear cost'),
  text:[
   p('۳۰ دقیقه از تمرین فعلی را به این نمونه بده. برای یک lookup، scan خطی O(n) است. ساخت dict هم O(n) هزینه و حافظه دارد، اما lookup تکراری معمولاً O(1) است. علت هزینه را با تعداد عناصر توضیح بده.','Use 30 minutes of the existing practice for this example. One scan costs O(n). Building a dict costs O(n) time and memory, while repeated lookups are typically O(1). Explain the costs in terms of item count.'),
   p('صف گزارش FIFO است و deque از ابتدای آن برمی‌دارد. تاریخچهٔ undo به ترتیب LIFO بازمی‌گردد و list.pop آخرین مورد را می‌گیرد. برای جست‌وجوی دودویی روی IDهای مرتب [3, 9, 14, 20]، برای 15 محل درج 3 است، اما چون ID در آن محل 20 است، نتیجه غایب است. bisect_left همین محل را در O(log n) پیدا می‌کند. اول داخل بازه بودن و سپس برابری را بررسی کن.','The report queue is FIFO and deque removes from the front. Undo is LIFO and list.pop removes the last entry. For binary search on sorted IDs [3, 9, 14, 20], 15 belongs at insertion index 3. The value there is 20, so 15 is absent. bisect_left finds that position in O(log n). Check bounds, then equality.'),
   p('افزودن یک شناسهٔ غایب و چند مورد هم‌اولویت را قبل از اجرا پیش‌بینی کن و دو assert مستقل بنویس.','Predict a missing ID and a few equal-priority entries before running, then write two independent assertions.'),
  ],
  files:[['collections_lab.py',collections]],
 },
 '08-exercises':{
  title:p('آمادگی PostgreSQL و سؤال رابطه‌ای','PostgreSQL preflight and a relational query'),
  text:[
   p('قبل از بلوک تمرین، psql --version و اتصال SELECT 1 را در ۱۰ دقیقه بررسی کن. اگر سرور محلی نداری از DB آزمایشی آماده یا مدل SQLite راهنما استفاده کن و اجرای PostgreSQL را جدا برای جلسهٔ بعد ثبت کن. اجرای SQLite شاهد psql نیست.','Use 10 practice minutes for psql --version and a SELECT 1 connection check. If you lack a local server, use a disposable lab database or the guide’s SQLite model and schedule the PostgreSQL run separately. SQLite evidence does not establish psql execution.'),
   p('در ۲۰ دقیقه از همان تمرین، قبل از ROLLBACK در فایل Week 08 پرس‌وجوی EXISTS را اجرا کن. نام Project فقط در والد ذخیره می‌شود. تغییر یک نام فقط یک ردیف را عوض می‌کند و Taskها با project_id آن را می‌خوانند. EXISTS برای هر والد پاسخ بله/خیر می‌دهد، پس دو Task ردیف والد را تکرار نمی‌کنند.','Use 20 minutes of the same practice to run EXISTS before ROLLBACK in the Week 08 fixture. Store the Project name once in its parent row. A rename updates one row and Tasks use project_id. EXISTS returns a yes/no per parent, so two Tasks cannot duplicate the parent.'),
   p('با دو Task todo در Render و صفر در Film خروجی EXISTS را پیش‌بینی و با گزارش LEFT JOIN مقایسه کن.','Predict EXISTS for two todo Tasks in Render and none in Film, then compare it with LEFT JOIN.'),
  ],
  files:[['report_exists.sql',exists]],
 },
 '11-lesson':{
  title:p('هویت و توکن در محدودهٔ کوچک','A bounded identity and token contract'),
  text:[
   p('۴۰ دقیقه از مسیر هدایت‌شدهٔ فعلی را صرف همین نمونه کن. Argon2id digest جایگزین رمز خام است. رمز اشتباه فقط یک نتیجهٔ رد عمومی می‌دهد. در API، توکن را فقط با الگوریتم و کلید تنظیم‌شده، exp و در صورت تعریف iss و aud معتبر بپذیر. رد هویت ۴۰۱ است و رد مالکیت بعد از احراز هویت ۴۰۳. کلید واقعی خارج از config نسخه‌دار و log می‌ماند.','Use 40 minutes of the existing guided section for this example. Keep an Argon2id digest in place of the plaintext password. Wrong passwords receive one generic rejection. Verify tokens with the configured algorithm, key, expiry and configured issuer/audience. Report identity failure as 401 and scope denial after identity as 403. Real keys stay out of tracked config and logs.'),
   p('OAuth مجوز واگذارشده را تعریف می‌کند. OIDC برای ورود هویت را روی OAuth اضافه می‌کند. access token کوتاه‌عمر برای API است و refresh token فقط برای گرفتن access token تازه نزد issuer استفاده می‌شود. ID token در نقش credential API استفاده نمی‌شود. برای ورود واگذارشده از issuer موجود و Authorization Code با PKCE استفاده کن. RFC 9700 الگوی Password Grant را کنار گذاشته است. ساخت سرویس هویت و refresh rotation خارج از تحویل الزامی‌اند.','OAuth defines delegated authorization. OIDC adds identity for sign-in. A short-lived access token goes to the API and a refresh token goes only to its issuer for renewal. An ID token has a separate identity role. For delegated sign-in use an established issuer and Authorization Code with PKCE. RFC 9700 rules out the Password Grant. A full identity service and refresh rotation are outside the required slice.'),
   p('نمونه hash و بررسی claim را جدا اجرا کن. برای پروژه، خطای یک نمونهٔ اشتباه یا منقضی را به ۴۰۱ نگاشت کن و عدم نوشتن را تست کن. این کنترل‌ها به OWASP API2 و کنترل مالکیت به API1 مربوط‌اند.','Run the hash and claim checks separately. In the project map rejected or expired credentials to 401 and assert no write. These controls relate to OWASP API2, while ownership relates to API1.'),
  ],
  files:[['identity_lab.py',identity]],
  commands:'python -m pip install PyJWT argon2-cffi\npython identity_lab.py',
 },
 '12-exercises':{
  title:p('ماتریس دفاعی کوچک API','A small defensive API matrix'),
  text:[
   p('۶۰ دقیقه از بلوک پیاده‌سازی فعلی را صرف دو Origin و یک سقف گزارش کن. برای Origin مجاز Allow-Origin را بخوان و برای Origin نامجاز نبود header را چک کن. با ساعت fixture دو درخواست ۲۰۰، درخواست سوم ۴۲۹ و بعد از reset دوباره ۲۰۰ را تست کن. سقف تک‌فرایندی فقط نمونه است. در محیط چند replica به سیاست مشترک نیاز داری.','Use 60 minutes of the current implementation block for two Origins and one report limit. Check Allow-Origin for the permitted Origin and its absence for the other. With a fixture clock, check two 200s, then 429, then 200 after reset. The single-process limiter illustrates the contract. Multiple replicas need a shared policy.'),
   p('CORS رفتار خواندن پاسخ در مرورگر را کنترل می‌کند. برای write با cookie خودکار، سیاست SameSite و کنترل CSRF متناسب با جریان را انتخاب کن. برای bearer صریح در Authorization، خطر نشت از XSS مهم است. خروجی نامطمئن را به‌صورت متن رندر کن و از درج HTML نامطمئن خودداری کن. access token را در log یا خطا چاپ نکن.','CORS governs browser access to responses. For browser-sent cookies on writes, choose SameSite and CSRF controls appropriate to the flow. With an explicit Authorization bearer, XSS can expose credentials. Render untrusted output as text and avoid inserting untrusted HTML. Keep access tokens out of errors and logs.'),
   p('سقف مصرف به OWASP API4، سیاست Origin به پیکربندی API8 و اعتبار هویت به API2 مربوط است. فقط دادهٔ ساختگی و انتظارهای دفاعی استفاده کن.','Resource limits relate to OWASP API4, Origin configuration to API8, and identity validation to API2. Use synthetic inputs and defensive assertions only.'),
  ],
  files:[['api_controls_lab.py',api]],
  commands:'python -m pip install fastapi httpx\npython api_controls_lab.py',
 },
 '13-exercises':{
  title:p('مرز داده و مالکیت','Scope at the data boundary'),
  text:[
   p('۳۰ دقیقه از تمرین policy را به query پارامتری و آزمون عدم نوشتن اختصاص بده. نام «Director’s cut» را به شکل پارامتر bind کن و شناسهٔ Project و عضویت تأییدشده را در شرط بنویس. در fixture، owner یک ردیف عوض می‌کند و غیرعضو صفر. بعد از رد، همان مقدار قبلی باقی می‌ماند.','Use 30 minutes of existing policy practice for bound parameters and no-write tests. Bind “Director’s cut” as data and include the Project ID and verified membership in the predicate. In the fixture the owner changes one row and the non-member changes zero. The denied request preserves the prior value.'),
   p('برای role جداگانه یک ماتریس دو پروژه و یک نام role نامعتبر نگه دار. این کار API1 و API5 را پوشش می‌دهد. فقط نوع رخداد و شناسهٔ همبستگی را log کن و نبود credential در config/log را با fixture ثابت کن.','Keep a two-Project role matrix and an unknown role case. This covers API1 and API5. Log the event type and correlation ID and prove credentials are absent from config/log output with a fixture.'),
   p('نمونهٔ پارامتر و رد نوشتن در فایل Week 12 است. فقط مرز مالکیت را به مدل عضویت فعلی StudioFlow وصل کن.','The Week 12 file already models bound values and denied writes. Connect its scope concept to StudioFlow’s current membership model.'),
  ],
 },
 '14-exercises':{
  title:p('شاهد ACID و زمان‌بندی کارها','ACID evidence and execution models'),
  text:[
   p('۳۰ دقیقه از تمرین دو Session را به جدول شاهد بده. A یعنی status و history با هم commit یا rollback می‌شوند. C یعنی قیدها و گذار معتبر پابرجاست. I یعنی نسخهٔ کهنه در رقابت رد می‌شود. D را با خواندن نتیجهٔ commit‌شده از اتصال تازه و در صورت امکان بعد از restart DB آزمایشی نشان بده. نمونهٔ SQLite حافظه‌ای دوام پس از restart را اثبات نمی‌کند.','Use 30 minutes of the existing two-session exercise for the evidence table. A: status and history commit or roll back together. C: constraints and allowed transitions hold. I: a stale version loses the race. D: read a committed result from a new connection and, if possible, after restarting the lab database. In-memory SQLite cannot establish restart durability.'),
   p('فرایندها فضای حافظهٔ جدا دارند و threadها در همان فرایند حافظه را شریک‌اند. هم‌زمانی یعنی کارها هم‌پوشانی زمانی دارند. اجرای موازی یعنی هم‌زمان روی هسته‌های جدا اجرا می‌شوند. در سناریوی دو گزارش، انتظار I/O می‌تواند هم‌پوشان باشد و کار CPU را می‌توان در worker فرایندی جدا اجرا کرد. دو زمان‌بندی را رسم کن و هیچ تضمین سرعتی ندِه.','Processes have separate memory and threads share their process memory. Concurrency allows work to overlap in time. Parallelism executes at the same instant on different cores. For two reports, I/O waits can overlap and CPU work can use separate worker processes. Sketch both schedules without promising a speedup.'),
  ],
 },
 '15-lesson':{
  title:p('پیش‌بررسی Linux یا WSL','Linux or WSL preflight'),
  text:[
   p('در ۱۰ دقیقه از اجرای هدایت‌شده، یک shell Linux/WSL، Python و دسترسی broker آزمایشی را بررسی کن. ابتدا python --version و rabbitmq-diagnostics -q ping را بزن. اگر Linux یا broker در دسترس نیست، با مدل Python شروع کن و اجرای broker را طبق Week 16 روی آزمایشگاه Linux یا کانتینر ثبت کن.','Use 10 minutes of guided time to check a Linux/WSL shell, Python and a practice broker. Start with python --version and rabbitmq-diagnostics -q ping. If Linux or the broker is unavailable, start with the Python model and schedule the real broker check in the Week 16 Linux lab or container.'),
  ],
 },
 '17-exercises':{
  title:p('مسیر شبکه و مالک فرایند','Network path and process ownership'),
  text:[
   p('۳۰ دقیقه از تمرین proxy را به چهار مشاهده بده: DNS نام را به IP می‌برد، TCP اتصال پورت را می‌سازد، TLS هویت hostname را تأیید می‌کند و HTTP status مسیر را نشان می‌دهد. روی میزبان آزمایشی با getent hosts، ss -ltn، curl -v و curl -i شواهد هر لایه را جدا یادداشت کن. برای HTTPS زنجیرهٔ گواهی و hostname را اعتبارسنجی کن.','Use 30 minutes of current proxy practice for four observations: DNS maps the hostname, TCP connects to the port, TLS verifies the hostname, and HTTP reports route status. On the lab host record the layers with getent hosts, ss -ltn, curl -v, and curl -i. Validate the HTTPS certificate chain and hostname.'),
   p('با ps مالک فرایند و با ls -l مالک config را ببین. کاربر سرویس غیر root باشد و مجوز نوشتن فقط برای محل دادهٔ لازم باشد. یک خطای مسیر مستقیم و proxied را به همان لایه نسبت بده.','Use ps for process ownership and ls -l for configuration ownership. Run the service as a non-root user with writes only where needed. Locate one direct-versus-proxied failure in the correct layer.'),
  ],
 },
 '18-exercises':{
  title:p('انتقال همان نسخهٔ آزموده‌شده','Promote the exact tested artifact'),
  text:[
   p('۴۰ دقیقه از تمرین gate را به این قرارداد بده. تنظیمات لازم مانند DATABASE_URL و RELEASE_ID را پیش از شروع بررسی کن. نبودن مقدار باید با نام فیلد و exit غیرصفر آشکار شود، بدون چاپ مقدار. config استقرار را با docker compose config --quiet بررسی کن.','Use 40 minutes of the gate exercise for this contract. Validate required settings such as DATABASE_URL and RELEASE_ID before startup. Missing values should report the field name and exit nonzero without printing values. Run docker compose config --quiet on the deployment config.'),
   p('پس از تست، تصویر با شناسهٔ commit بساز و smoke داخل همان تصویر بزن. docker save و sha256sum را طبق فایل workflow اجرا کن. در میزبان دوم checksum و release را قبل از docker load تطبیق بده. تغییر بایت یا gate قرمز باید انتقال را متوقف کند. برای تمرین محلی می‌توان میزبان دوم را با محیط آموزشی جایگزین کرد و نوع شاهد را روشن نوشت.','After tests, build an image tagged with the commit and smoke-test that image. Use docker save and sha256sum as shown in the workflow. On the receiving host verify release and checksum before docker load. A digest mismatch or failed gate stops promotion. A local rehearsal can use a separate lab environment with the evidence labeled accordingly.'),
  ],
 },
 '19-exercises':{
  title:p('یک رخداد ساختاریافته با logging','One structured event with Python logging'),
  text:[
   p('۲۰ دقیقه از تمرین مشاهده‌پذیری را جایگزین لاگ دستی کن. با logging یک خط JSON برای ۵۰۳ و request_id ثابت بنویس. خط را parse کن، status را با trace تطبیق بده و نبود token ساختگی را assert کن.','Replace 20 minutes of manual log work in the observability exercise. Use logging to emit one JSON line for a 503 and known request ID. Parse the line, correlate its status with the trace, and assert the synthetic token is absent.'),
  ],
  files:[['logging_lab.py',logging]],
 },
 '21-main-project':{
  title:p('پشتیبان و بازیابی در پایگاه جدا','Back up and restore to an isolated database'),
  text:[
   p('۶۰ دقیقه از گام اثبات بازیابی موجود را به پیش‌تمرین restore بده. هر دو نام DB آموزشی‌اند. مقصد باید تازه و جدا باشد. پیش از dump و پس از restore شمار ردیف‌ها، نبود یتیم، و خروجی مرتب گزارش را مقایسه کن. برای عضویت یا تاریخچهٔ مدل خودت یک قید اضافه هم بررسی کن.','Use 60 minutes of the current recovery verification for this restore rehearsal. Both database names are training names. Restore into a fresh, separate destination. Compare counts, absence of orphans, and ordered report results before and after. Check one additional membership or history invariant in your schema.'),
   p('اگر ابزار PostgreSQL در دسترس نیست، نمونهٔ backup_lab.py را محلی اجرا و PostgreSQL را در گزارش باز بگذار. مقصد دورریختنی را از قبل آماده کن. شکست restore یا validation باعث توقف می‌شود و زمان بازیابی، نسخهٔ schema و تفاوت‌ها را ثبت می‌کنی. منبع آموزش در این تمرین فقط خوانده می‌شود.','If PostgreSQL tooling is unavailable, run backup_lab.py locally and keep PostgreSQL verification open. Prepare a disposable destination. A restore or validation error stops the rehearsal. Record recovery time, schema version, and any differences. The source database is read-only for this exercise.'),
  ],
  commands:'psql -X -v ON_ERROR_STOP=1 -d studioflow_lab -f restore_check.sql > before.txt\npg_dump -Fc --dbname=studioflow_lab --file=studioflow-lab.dump\ncreatedb studioflow_restore_lab\npg_restore --exit-on-error --single-transaction --no-owner --no-privileges --dbname=studioflow_restore_lab studioflow-lab.dump\npsql -X -v ON_ERROR_STOP=1 -d studioflow_restore_lab -f restore_check.sql > after.txt\ngit diff --no-index -- before.txt after.txt',
  files:[['restore_check.sql',restore],['backup_lab.py',backup]],
 },
 '22-exercises':{
  title:p('کش و دو replica روی کاغذ','Cache and a two-replica exercise'),
  text:[
   p('۴۵ دقیقه از مقایسهٔ فعلی را به این مدل و طرح اختصاص بده. TTL حداکثر زمان ماندن دادهٔ قدیمی را کاهش می‌دهد و invalidation پس از commit نسخهٔ قدیمی را حذف می‌کند. PostgreSQL منبع حقیقت است و نقص cache به خواندن DB برمی‌گردد. برای زمان‌های before/at TTL و خطای cache سه assert بنویس.','Use 45 minutes of the existing comparison for this model and design. TTL limits staleness time and invalidation after commit removes old entries. PostgreSQL stays authoritative and a cache failure falls back to the database. Write three assertions before/at expiry and after a cache failure.'),
   p('چهار درخواست را به ترتیب A/B/A/B به دو replica بده. اگر B unhealthy است، انتخاب سالم را توضیح بده و نشان بده cache محلی ممکن است بین دو replica متفاوت باشد. یک modular monolith برای این دامنه هزینهٔ عملیات کمتری دارد. microservices استقلال آزادسازی می‌دهد ولی شبکه و consistency اضافه می‌کند. تصمیم StudioFlow را با بار اندازه‌گیری‌شده توجیه کن.','Send four requests A/B/A/B across two replicas. If B is unhealthy, explain choosing a healthy replica and how local caches can disagree. A modular monolith has a lower operational cost here. Microservices can release independently and add network and consistency responsibilities. Justify StudioFlow’s choice with measured load.'),
  ],
  files:[['cache_lab.py',cache]],
 },
 '23-main-project':{
  title:p('ساخت نسخهٔ قابل رهگیری و استقرار آزمایشی','Build a traceable release and rehearse deployment'),
  text:[
   p('برای افزودن مسیرها به نمونهٔ هفتهٔ ۱۶، پس از ساخت app در app.py این دو سطر را اضافه کن: from release_routes import routes و app.include_router(routes). schema و migration همان است. گزارش demo فقط رکورد ساختگی ۷ را می‌خواند. فایل seed را در DB آموزشی اجرا کن.','Extend the Week 16 app.py with from release_routes import routes and app.include_router(routes) after creating app. Keep its schema and migration. The demo report reads only synthetic Project 7. Run the seed file in the lab database.'),
   p('در نسخهٔ کامل StudioFlow، مراحل COPY و وابستگی‌های فعلی image و migrationهای تا هفتهٔ ۲۲ را نگه دار و بخش درج شناسه و فایل‌های نمونه را به آن‌ها اضافه کن. مسیر import بررسی liveness را با برنامهٔ خودت هماهنگ کن. اگر جدول Project متفاوت است، query و seed را با فیلدهای الزامی همان مدل هماهنگ کن و فقط دادهٔ ساختگی را در محیط تمرین نمایش بده.','For the full StudioFlow app, keep the existing image COPY steps, dependencies and migrations through Week 22, and add the revision-writing step and sample files to that build. Adapt the liveness check import to your app. If its Project table differs, adapt the query and seed to its required fields and expose only synthetic data in the training environment.'),
   p('پس از تکمیل کار هفته‌های ۱۹ تا ۲۲، ابزارها و تنظیمات نمونه را به commit نهایی اضافه کن. در گردش‌کار هفتهٔ ۱۸ job تست را نگه دار، گام build را با bash package-release.sh عوض کن و مسیر upload را release-*/* قرار بده. گردش‌کار را روی commit نهایی دوباره اجرا کن. تصویر آزمایشی تازه را از خروجی همان اجرا بردار.','After completing Weeks 19–22, add these files to the final commit. Keep the Week 18 test job, run bash package-release.sh in the build step, and point artifact upload at release-*/*. Rerun this workflow on the final commit and take its new candidate artifact.'),
   p('برای بازگشت، یک commit پایهٔ سالم با همین مسیرهای شاهد آماده کن و با همین گردش‌کار بستهٔ جدا برای آن بساز. نسخه و checksum هر بسته و پشتیبان هفتهٔ ۲۱ را پیش از تغییر ثبت کن. شناسهٔ /release از فایل درج‌شده هنگام ساخت image خوانده می‌شود. RELEASE_ID در Compose فقط برچسب انتخاب image است.','Prepare a known-good baseline commit with the same evidence endpoints and produce its own bundle with this workflow. Record both revisions, checksums and the Week 21 backup before changing the host. /release reads a file baked into the image at build time. The Compose RELEASE_ID only selects the image tag.'),
   p('برای تحویل تمرینی، پس از تطبیق fingerprint میزبان، هر دو پوشهٔ کامل را بفرست. هر پوشه compose.yaml، compose.remote.yaml، نمونهٔ Nginx، seed و بررس‌گر را دارد. به CA آزمایشگاه در کلاینت دوم اعتماد بده. Nginx روی همان میزبان به loopback متصل است و DB داخلی می‌ماند. مسیر گواهی/کلید فایل Nginx را به مقدار آزمایشگاه تغییر بده و پس از نصب فایل در include فعال nginx -t اجرا کن. env و کلید واقعی بیرون مخزن بمانند.','Verify the lab host fingerprint and transfer both complete folders. Each carries compose.yaml, compose.remote.yaml, the Nginx template, seed and verifier. Trust the lab CA on the second client. Nginx uses loopback to reach the API, and the database remains internal. Configure lab certificate paths, install the Nginx file into the active include and run nginx -t. Keep environment secrets and private keys outside Git.'),
   p('در شکست smoke، قبل از تغییر image سازگاری schema جاری با نسخهٔ قبلی را از migrationها و شاهد تست بررسی کن. فقط در حالت سازگار، API قبلی را با همان DB و بدون اجرای دوبارهٔ migration اجرا کن. اگر سازگاری نامعلوم یا رد شد، توقف کن و مسیر بازیابی پشتیبان در DB جدا و کنترل یکپارچگی هفتهٔ ۲۱ را اجرا کن. خروجی بیرونی نسخه و seed را پس از برگشت دوباره ثبت کن.','On smoke failure, examine migrations and test evidence to verify that the current schema supports the previous image before changing it. For a compatible schema, restore the previous API against the same database without rerunning migrations. If compatibility is unknown or fails, stop and use Week 21’s isolated restore and integrity checks. Repeat the outside release and seed check after recovery.'),
   p('اجرای محلی checker یا smoke با localhost شاهد تمرین محلی است. شاهد استقرار از کلاینت دوم شامل HTTPS معتبر، release مورد انتظار، گزارش و timestamp است.','A local checker or localhost smoke run is local rehearsal evidence. Deployment evidence comes from a second client with trusted HTTPS, the expected release, the report and a timestamp.'),
  ],
  files:[
   ['release_routes.py',releaseRoutes],['verify_release.py',verifyRelease],
   ['Dockerfile.release',releaseDockerfile],['package-release.sh',releasePackage],
   ['seed_demo.sql',demoSeed],['compose.remote.yaml',compose],['studioflow.remote.conf',nginx],
  ],
  commands:[
   '# Workstation: use the approved commit IDs recorded before transfer',
   "candidate='RECORDED_CANDIDATE_COMMIT'",
   "previous='RECORDED_PREVIOUS_COMMIT'",
   'ssh learner@lab.example "mkdir -p ~/studioflow-lab"',
   'scp -r "release-$candidate" "release-$previous" learner@lab.example:~/studioflow-lab/',
   '# Lab host: check both bundles, then load both images',
   'ssh learner@lab.example',
   'cd ~/studioflow-lab',
   "candidate='RECORDED_CANDIDATE_COMMIT'",
   "previous='RECORDED_PREVIOUS_COMMIT'",
   'cd "release-$candidate"',
   'sha256sum --check SHA256SUMS',
   'docker load --input studioflow-image.tar',
   '(cd "../release-$previous" && sha256sum --check SHA256SUMS && docker load --input studioflow-image.tar)',
   'docker compose -p studioflow-lab --env-file /path/to/training.env -f compose.yaml -f compose.remote.yaml config --quiet',
   'docker compose -p studioflow-lab --env-file /path/to/training.env -f compose.yaml -f compose.remote.yaml up -d --wait --no-build',
   "docker compose -p studioflow-lab --env-file /path/to/training.env -f compose.yaml -f compose.remote.yaml exec -T db sh -c 'psql -v ON_ERROR_STOP=1 -U \"$POSTGRES_USER\" -d \"$POSTGRES_DB\"' < seed_demo.sql",
   'sudo nginx -t',
   'sudo nginx -s reload',
   '# Another client: expected commit comes from the verified candidate bundle',
   "candidate='RECORDED_CANDIDATE_COMMIT'",
   'date -u',
   'curl --fail --silent --show-error --max-time 10 https://lab.example/ready',
   'python verify_release.py "$candidate" --base-url https://lab.example',
   '# Back on the lab host, use the recorded previous commit.',
   '# Only after schema compatibility is established. previous.env selects the previous image.',
   'cd "$HOME/studioflow-lab/release-$previous"',
   'docker compose -p studioflow-lab --env-file /path/to/previous.env -f compose.yaml -f compose.remote.yaml up -d --no-build --no-deps api',
   '# Repeat /ready and verify_release.py using the recorded previous commit.',
  ].join('\n'),
 },
};

export const revisedEvidenceKey=(kind:'interview'|'review'|'deployment',week:number)=>kind+'-v2-w'+String(week).padStart(2,'0');

export function hasRecordedEvidence(notes:readonly {target:string;text:string}[],target:string,key:string){
 return notes.some(note=>note.target===target&&note.text.trim().startsWith(key+':')&&note.text.trim().slice(key.length+1).trim().length>0);
}
