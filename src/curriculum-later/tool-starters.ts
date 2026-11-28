import reportSql from '../../examples/python-tool-starters/week08/report.sql?raw';
import worker from '../../examples/python-tool-starters/week15/report_jobs.py?raw';
import requirements from '../../examples/python-tool-starters/week16/requirements.txt?raw';
import dockerfile from '../../examples/python-tool-starters/week16/Dockerfile?raw';
import compose from '../../examples/python-tool-starters/week16/compose.yaml?raw';
import api from '../../examples/python-tool-starters/week16/app.py?raw';
import migrate from '../../examples/python-tool-starters/week16/migrate.py?raw';
import migrationEnv from '../../examples/python-tool-starters/week16/migrations/env.py?raw';
import revision from '../../examples/python-tool-starters/week16/migrations/versions/starter_001.py?raw';
import nginx from '../../examples/python-tool-starters/week17/studioflow.conf?raw';
import workflow from '../../examples/python-tool-starters/week18/checks.yml?raw';
import healthTest from '../../examples/python-tool-starters/week18/tests/test_health.py?raw';

import type {Pair} from '../python-foundations';
import {p} from './guide';

interface Starter {
 title:Pair;
 setup:Pair;
 commands:string;
 expected:string;
 explanation:Pair;
 practice:Pair;
 files:readonly (readonly [name:string, body:string])[];
}

export const toolStarters:Partial<Record<number,Starter>>={
 8:{
  title:p('شروع عملی با PostgreSQL و psql','First run with PostgreSQL and psql'),
  setup:p(
   'پس از مدل SQLite، از PostgreSQL محلی با اجازهٔ اتصال و ساخت جدول موقت استفاده کن. studydb را با نام پایگاه آزمایشی خودت جایگزین کن و report.sql را در همان پوشه ذخیره کن. از تنظیمات اتصال حساب محلی استفاده کن.',
   'After the SQLite model, use a local PostgreSQL database with permission to connect and create temporary tables. Replace studydb with your practice database and save report.sql in the current folder. Use your local account connection settings.'
  ),
  commands:'psql -X -d studydb -v ON_ERROR_STOP=1 -f report.sql',
  expected:[
   ' id |  name  | task_count',
   '----+--------+------------',
   '  1 | Film   |          0',
   '  2 | Render |          2',
  ].join('\n'),
  explanation:p(
   'SQLite داخل فرایند Python بود و FK را با PRAGMA روشن کردی. psql به سرور PostgreSQL وصل می‌شود و قید FK در این schema فعال است. TEMP جدول‌ها را به همان نشست محدود می‌کند، ROLLBACK تغییرهای تمرین را برمی‌گرداند و ON_ERROR_STOP با خطا اجرای فایل را متوقف می‌کند.',
   'SQLite ran in the Python process and needed a PRAGMA to enable foreign keys. psql connects to PostgreSQL, where this schema enforces the FK directly. TEMP scopes the tables to the session, ROLLBACK undoes the fixture, and ON_ERROR_STOP stops the file on an error.'
  ),
  practice:p(
   'در کپی فایل، شمارش را به todo محدود کن. پیش‌بینی کن چرا شرط status در ON پروژهٔ خالی را نگه می‌دارد و WHERE می‌تواند آن را حذف کند. پس از مشاهدهٔ ۰ و ۱، در اجرای جداگانه یک Task با project_id برابر ۹۹ درج کن و خطای FK و کد خروج غیرصفر را ثبت کن.',
   'In a copy, count only todo tasks. Predict why filtering status in ON keeps the empty Project while a WHERE filter can remove it. Observe counts of 0 and 1. In a separate run insert a Task with project_id 99 and record the FK error and nonzero exit.'
  ),
  files:[['report.sql',reportSql]],
 },
 15:{
  title:p('شروع عملی با Celery و RabbitMQ','First run with Celery and RabbitMQ'),
  setup:p(
   'روی Linux یا WSL دو ترمینال در یک پوشهٔ آزمایشی باز کن و RabbitMQ محلی را با روش نصب سیستم‌عامل راه بینداز. برای نمونه، فایل report_jobs.py را در همان پوشه ذخیره کن. اگر RabbitMQ محلی نداری ابتدا مدل Python را انجام بده و دستورهای broker هفتهٔ ۱۶ را برای اجرای واقعی به کار ببر. آزمون ping کانتینری را جایگزین ping محلی کن.',
   'On Linux or WSL, open two terminals in the same practice directory and start a local RabbitMQ instance using your platform setup. Save report_jobs.py in that directory. If a local broker is unavailable, run the Python model first and use the Week 16 broker steps for the live check. Use the container ping from that week in place of the host ping.'
  ),
  commands:[
   'python -m pip install celery',
   'rabbitmq-diagnostics -q ping',
   'celery -A report_jobs:app worker --loglevel=INFO --pool=solo',
   '',
   '# Second terminal, after the worker is ready',
   'python report_jobs.py project-7-report 2',
   'python report_jobs.py project-7-report 2',
   'python -c "import sqlite3; db=sqlite3.connect(\'reports-demo.sqlite3\'); print(db.execute(\'SELECT * FROM reports\').fetchall())"',
  ].join('\n'),
  expected:"[('project-7-report', 2)]",
  explanation:p(
   'هر ارسال شناسهٔ پیام جدا دارد و هر دو پیام یک کلید کسب‌وکار دارند. قید کلید اصلی در SQLite یک اثر را نگه می‌دارد. اینجا فقط یک worker محلی و ثبت اثر تمرینی داریم. برای پروژه، کلید و وضعیت job را در PostgreSQL پیاده کن و پیام قبل از commit نتیجه تأیید نشود.',
   'The submissions have separate message IDs and share a business key. SQLite’s primary key keeps one effect. This starter uses one local worker and a practice effect store. In the project, persist the key and job status in PostgreSQL, and leave the message unacknowledged until the result commits.'
  ),
  practice:p(
   'پیش‌بینی کن دو ارسال با کلید یکسان و count متفاوت چه اثری دارند. با یک کلید تازه آزمایش کن، سپس کد را تغییر بده تا count منفی رد شود. از روی log و جدول نشان بده رد داده ردیف جدیدی نمی‌سازد. retry محدود تمرین اصلی را خودت اضافه کن.',
   'Predict what happens when two submissions share a key and differ in count. Check with a new key, then change the task to reject a negative count. Use the log and table to prove there is no new row. Add the exercise’s bounded retry yourself.'
  ),
  files:[['report_jobs.py',worker]],
 },
 16:{
  title:p('شروع عملی با Docker، Compose و migration','First run with Docker, Compose and a migration'),
  setup:p(
   'در یک پوشهٔ آزمایشی تازه، فایل‌ها را با مسیرهای نشان‌داده‌شده ذخیره کن و Docker و افزونهٔ Compose را آماده داشته باش. رمز Compose صرفاً دادهٔ ساختگی محیط آموزشی است و DB روی میزبان منتشر نمی‌شود. اگر در ویندوز curl به‌صورت alias است از curl.exe استفاده کن.',
   'Save the files at the paths shown in a fresh practice directory and have Docker with Compose available. The Compose password is a synthetic practice value and the database has no host port. On Windows, use curl.exe if curl resolves to a shell alias.'
  ),
  commands:[
   'docker compose config --quiet',
   'docker compose up -d --build',
   'docker compose ps --all',
   'docker compose logs migrate',
   'curl -i http://127.0.0.1:8000/ready',
   'docker compose exec db psql -U studioflow -d studioflow -c "INSERT INTO starter_projects VALUES (7) ON CONFLICT DO NOTHING"',
   'docker compose restart db',
   'docker compose exec db psql -U studioflow -d studioflow -c "SELECT id FROM starter_projects"',
   '',
   '# Optional broker setup for the Week 15 live check',
   'docker run --rm --name studioflow-broker -p 127.0.0.1:5672:5672 -e RABBITMQ_DEFAULT_USER=studioflow -e RABBITMQ_DEFAULT_PASS=demo-only rabbitmq:4',
   '',
   '# In a second terminal verify the container is ready',
   'docker exec studioflow-broker rabbitmq-diagnostics -q ping',
   '# Set this in both Linux/WSL terminals used for Week 15',
   'export STUDIOFLOW_BROKER_URL=amqp://studioflow:demo-only@127.0.0.1:5672//',
  ].join('\n'),
  expected:'migrate: Exited (0)\nGET /ready: HTTP 200 {"status":"ready"}\nSELECT after database restart: id = 7',
  explanation:p(
   'pg_isready آمادگی پذیرش اتصال را می‌سنجد. سرویس migrate پس از آماده‌شدن DB به revision سر می‌زند و API منتظر موفقیت آن می‌ماند. /ready وجود جدول برنامه را در هر درخواست می‌سنجد. پیش از فرمان SELECT صبر کن تا DB دوباره healthy شود. برای دستور broker یک ترمینال جدا باز کن و سپس دستورات Week 15 را اجرا کن.',
   'pg_isready checks whether the server accepts connections. The migrate service applies the revision after DB health, and the API waits for migration success. /ready probes the application table on each request. Wait for DB health after restart before running SELECT. For the broker command use a separate terminal and then run the Week 15 steps.'
  ),
  practice:p(
   'پس از ۲۰۰، در همین محیط آزمایشی docker compose stop db را اجرا و پاسخ ۵۰۳ /ready و ۲۰۰ /live را ثبت کن. پس از راه‌اندازی مجدد، داده را بخوان. در کپی نمونه یک migration افزایشی و یک assertion برای قرارداد schema خودت اضافه کن.',
   'After the 200 check, run docker compose stop db in this disposable stack. Record 503 from /ready and 200 from /live. Restart the database and read the saved row. In a copy, add an additive migration and an assertion for your own schema contract.'
  ),
  files:[['requirements.txt',requirements],['Dockerfile',dockerfile],['compose.yaml',compose],['app.py',api],['migrate.py',migrate],['migrations/env.py',migrationEnv],['migrations/versions/starter_001.py',revision]],
 },
 17:{
  title:p('شروع عملی با Nginx و درخواست آزمایشی','First run with Nginx and a test request'),
  setup:p(
   'محیط Linux آزمایشی با Nginx و دسترسی به فایل پیکربندی لازم است. API هفتهٔ ۱۶ و Nginx را روی یک میزبان و فضای شبکه اجرا کن تا هر دو 127.0.0.1 را یکسان ببینند. studioflow.conf را در پوشهٔ include فعال داخل http بگذار. با nginx -T محل include را پیدا کن.',
   'Use disposable Linux with Nginx and access to its configuration. Run the Week 16 API and Nginx on the same host and network namespace so both see the same loopback. Place studioflow.conf in an active include under http. Use nginx -T to locate that include.'
  ),
  commands:[
   'sudo nginx -t',
   'sudo nginx -s reload',
   'curl -i http://127.0.0.1:8000/ready',
   'curl -i http://127.0.0.1:8080/api/ready',
  ].join('\n'),
  expected:'nginx: configuration file test is successful\nGET upstream /ready: HTTP 200\nGET proxy /api/ready: HTTP 200',
  explanation:p(
   'اگر Nginx هنوز فعال نیست، بعد از تست syntax با روش مدیریت سرویس میزبان آن را شروع کن. slash آخر proxy_pass باعث می‌شود پیشوند /api/ با / جایگزین شود. آزمون مستقیم و عبوری نشان می‌دهد مسیر در کدام لایه تغییر کرده است.',
   'If Nginx is not running yet, start it through the host service manager after syntax validation. The trailing slash on proxy_pass replaces the /api/ location prefix with /. Direct and proxied requests show which layer rewrites the path.'
  ),
  practice:p(
   'قبل از تغییر پیش‌بینی کن حذف slash آخر چه URI به API می‌دهد. در کپی config تغییر بده و پس از nginx -t پاسخ ۴۰۴ را بسنج. نسخهٔ قبلی را برگردان. فقط در محیط آزمایشی API را متوقف کن و پاسخ‌های proxy را قبل، حین و بعد ثبت کن. رد اتصال معمولاً ۵۰۲ و پایان مهلت اتصال ۵۰۴ است.',
   'Predict which URI reaches the API when the final slash is removed. In a config copy, make the change, validate syntax and check for 404. Restore the working config. Stop and restart only the disposable API and record the proxy status before, during and after. A refused connection usually yields 502 and a connecting timeout yields 504.'
  ),
  files:[['studioflow.conf',nginx]],
 },
 18:{
  title:p('شروع عملی با گیت تست و build','First run with a test and build gate'),
  setup:p(
   'از همان پوشهٔ Week 16 با requirements.txt و Dockerfile شروع کن. فایل test_health.py را در tests و checks.yml را در .github/workflows بگذار. فرمان‌های local را اول اجرا کن. برای اجرای واقعی workflow از مخزن آموزشی خودت با Actions فعال استفاده کن.',
   'Start from the Week 16 directory with requirements.txt and Dockerfile. Put test_health.py in tests and checks.yml in .github/workflows. Run the local commands first. A live workflow run requires your own practice repository with Actions enabled.'
  ),
  commands:[
   'python -m pip install -r requirements.txt',
   'python -m unittest discover -s tests',
   'docker build -t studioflow-check .',
  ].join('\n'),
  expected:'Local unit tests: 2 passed\nActions success: test → build\nActions failure: test failed → build skipped',
  explanation:p(
   'تست readiness ورودی DB را جایگزین می‌کند و پایگاه واقعی لازم ندارد. needs باعث می‌شود build در شکست تست اجرا نشود. workflow مجوز خواندن دارد و image فقط روی runner ساخته می‌شود.',
   'The readiness test replaces its DB check and needs no real database. needs gates build on the test job’s success. The workflow can read contents and builds the image on the runner.'
  ),
  practice:p(
   'در یک کپی موقت انتظار ۵۰۳ را ۲۰۰ کن و exit غیرصفر محلی را ثبت کن. سپس آن را برگردان و یک تست مستقل برای آماده‌بودن schema یا خطای اتصال بساز. اگر Actions در دسترس است دو وضعیت job را ثبت کن و در غیر این صورت نتیجهٔ فرمان محلی را از بررسی وابستگی YAML جدا بنویس.',
   'In a scratch copy, change the expected 503 to 200 and record the nonzero local exit. Restore it and write your own test for ready schema or a connection error. If Actions is available record both job states. Otherwise record local command results and YAML dependency review separately.'
  ),
  files:[['tests/test_health.py',healthTest],['.github/workflows/checks.yml',workflow]],
 },
};
