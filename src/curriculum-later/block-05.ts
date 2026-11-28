import {p,reading,type WeekPlan} from './guide';

const example5=String.raw`def normalize_title(value: str) -> str:
    title = value.strip()
    if not title:
        raise ValueError("title is required")
    return title

assert normalize_title("  Render shot  ") == "Render shot"
try:
    normalize_title(" \t ")
except ValueError as exc:
    assert str(exc) == "title is required"
else:
    raise AssertionError("blank title accepted")
`;

const example6=String.raw`from http import HTTPStatus

def create_status(title: str, project_exists: bool) -> HTTPStatus:
    if not title.strip():
        return HTTPStatus.UNPROCESSABLE_ENTITY
    if not project_exists:
        return HTTPStatus.NOT_FOUND
    return HTTPStatus.CREATED

assert create_status("Render", True) == 201
assert create_status("Render", False) == 404
assert create_status("  ", True) == 422
`;

const example7=String.raw`from fastapi import FastAPI, HTTPException, Response
from fastapi.testclient import TestClient
from pydantic import BaseModel, StrictStr, field_validator

class TaskInput(BaseModel):
    title: StrictStr

    @field_validator("title")
    @classmethod
    def clean(cls, value):
        if not value.strip():
            raise ValueError("title is required")
        title = value.strip()
        if len(title) > 40:
            raise ValueError("title exceeds 40 characters")
        return title

app = FastAPI()
tasks = []

@app.post("/projects/{project_id}/tasks", status_code=201)
def create(project_id: int, body: TaskInput, response: Response):
    if project_id != 7:
        raise HTTPException(status_code=404, detail="project not found")
    task = {"id": len(tasks) + 1, "title": body.title}
    tasks.append(task)
    response.headers["Location"] = f"/projects/{project_id}/tasks/{task['id']}"
    return task

@app.get("/projects/{project_id}/tasks/{task_id}")
def read_task(project_id: int, task_id: int):
    if project_id == 7 and 0 < task_id <= len(tasks):
        return tasks[task_id - 1]
    raise HTTPException(status_code=404, detail="task not found")

client = TestClient(app)
assert client.post("/projects/7/tasks", json={"title": 42}).status_code == 422
assert client.post("/projects/99/tasks", json={"title": "Render"}).status_code == 404
assert client.post("/projects/7/tasks", json={"title": "x" * 41}).status_code == 422
assert not tasks
created = client.post("/projects/7/tasks", json={"title": " Render "})
assert created.status_code == 201 and created.headers["Location"] == "/projects/7/tasks/1"
assert created.json()["title"] == "Render"
assert client.get(created.headers["Location"]).json() == created.json()
`;

const example8=String.raw`import sqlite3

with sqlite3.connect(":memory:") as db:
    db.executescript("""
      PRAGMA foreign_keys = ON;
      CREATE TABLE projects (id INTEGER PRIMARY KEY);
      CREATE TABLE tasks (
        id INTEGER PRIMARY KEY,
        project_id INTEGER NOT NULL REFERENCES projects(id)
      );
      INSERT INTO projects VALUES (1), (2);
      INSERT INTO tasks VALUES (10, 2), (11, 2);
    """)
    counts = db.execute("""
      SELECT p.id, COUNT(t.id) FROM projects p
      LEFT JOIN tasks t ON t.project_id = p.id
      GROUP BY p.id ORDER BY p.id
    """).fetchall()
    assert counts == [(1, 0), (2, 2)]
    try:
        db.execute("INSERT INTO tasks VALUES (12, 99)")
    except sqlite3.IntegrityError:
        assert db.execute("SELECT COUNT(*) FROM tasks").fetchone() == (2,)
    else:
        raise AssertionError("orphan accepted")
`;

export const block05:WeekPlan[]=[
 {
  week:5,
  topic:p("قرارداد نوع و تست مستقل", "Type contracts and isolated tests"),
  prerequisite:p("CLI و فایل JSON هفتهٔ ۴ و تابع‌های کوچک پایتون.", "Week 4's JSON-backed CLI and small Python functions."),
  concept:p("annotation نوع مورد انتظار را مشخص می‌کند. اعتبارسنجی هنگام اجرا همچنان باید در مرز ورود داده انجام شود. آزمون تابع خالص بدون فایل یا شبکه تکرارپذیر است.", "An annotation documents the expected type. Runtime validation still belongs at the input boundary. A pure-function test is repeatable without files or networking."),
  choice:p("ابتدا نرمال‌سازی عنوان را از CLI جدا کن تا همان قرارداد بعداً در API نیز قابل استفاده باشد. خطای مقدار خالی را به ValueError بسپار و ترجمهٔ آن به پیام کاربر را در CLI نگه دار.", "Extract title normalization from the CLI so the API can reuse its contract later. Raise ValueError for a blank value and translate it into user feedback in the CLI."),
  failure:p("اگر فقط مسیر موفق را بررسی کنی، عنوانی که پس از strip خالی است ممکن است وارد storage شود. مقدار 42 را در مرز JSON رد کن و مطمئن شو فایل ذخیره نمی‌شود.", "A happy-path-only check can allow a title that becomes empty after strip into storage. Reject 42 at the JSON boundary and verify that the file is never saved."),
  explain:p("ورودی فاصله‌دار و نتیجهٔ strip را روی کاغذ دنبال کن. بلوک else تضمین می‌کند اگر خطای مورد انتظار رخ ندهد، خود تست شکست بخورد.", "Trace the spaced input through strip on paper. The else block makes the check fail if the expected error never occurs."),
  read:reading("Python typing", "https://docs.python.org/3/library/typing.html",
   p("ابتدای صفحه تا توضیح بررسی‌نشدن annotation در زمان اجرا، سپس Type aliases؛ مثال‌های generic را رد کن.", "Read the introduction through the runtime caveat, then “Type aliases”. Skip the generic examples."),
   p("تابع نمونه را annotation بزن و در دو خط بنویس کدام خطای ورودی فقط با آزمون زمان اجرا ثابت می‌شود.", "Annotate the example function and write two lines explaining which input failure requires a runtime test.")),
  further:reading("pytest fixtures", "https://docs.pytest.org/en/stable/how-to/fixtures.html",
   p("Fixtures as Function arguments و fixtureهای مستقل هر تست.", "Read “Fixtures as Function arguments” and how each test gets a fresh fixture."),
   p("تابع ثبت‌کنندهٔ ذخیره را به fixture مستقل برای دو تست تبدیل کن.", "Turn the recording writer into a fresh fixture for two tests."), 15),
  lesson:{
   task:p("نمونه را با python اجرا کن؛ قبل از افزودن تست فاصلهٔ Unicode، خروجی را پیش‌بینی کن.", "Run the example with python. Predict the result before adding a Unicode-space case."),
   input:p("عنوان معتبر با فاصلهٔ ابتدا و انتها و یک عنوان شامل tab.", "A valid title padded with spaces and a title containing only a tab."),
   expected:p("عنوان تمیز برمی‌گردد و ورودی خالی با ValueError رد می‌شود.", "The trimmed title is returned and the blank input raises ValueError."),
   hint:p("مقدار بازگشتی یا نوع خطا را بررسی کن؛ به چاپ وابسته نباش.", "Assert a return value or exception type rather than printed output."),
   code:example5,
  },
  exercise:{
   task:p("پیش از پیاده‌سازی، قرارداد حداکثر ۴۰ کاراکتر پس از trim را اضافه کن. سپس با pytest حد مرزی و حالت بدون ذخیره را بنویس.", "Extend the contract to forty characters after trimming. Write pytest cases for the length boundary and no-save behavior before changing the implementation."),
   input:p("عنوان‌های ۴۰ و ۴۱ کاراکتری، رشتهٔ فاصله و JSON با عنوان عددی.", "Titles of forty and forty-one characters, whitespace, and JSON with a numeric title."),
   expected:p("مورد اول قبول؛ سه ورودی دیگر رد؛ در حالت رد ذخیره فراخوانی نمی‌شود.", "The first succeeds. The other three fail without calling save."),
   hint:p("برای مشاهدهٔ فراخوانی ذخیره، یک تابع ثبت‌کنندهٔ کوچک جایگزین کن.", "Observe saving through a small recording function."),
   code:example5,
  },
  project:{
   goal:p("قواعد Task را از CLI StudioFlow جدا کن و ثبت و گزارش هفتهٔ ۴ را با تست رگرسیون نگه دار.", "Extract StudioFlow Task rules from the CLI and preserve Week 4 write and report behavior with regression tests."),
   contract:p("فرمان و قالب فایل موجود ثابت‌اند. تابع دامنه عنوان متنی تمیز یا ValueError تولید می‌کند؛ مسیر report روی فایل قبلی کار می‌کند.", "Keep existing commands and file format. The domain function returns a normalized title or raises ValueError. The report still reads the previous file."),
   failure:p("برای عنوان عددی یا خالی، ثبت باید پیش از نوشتن متوقف شود. بایت‌های فایل را قبل و بعد مقایسه کن.", "An integer or blank title stops the write before saving. Compare file bytes before and after."),
   done:p("pytest با عنوان معتبر، دو مرز طول، رد ورودی و report فایل قدیمی سبز باشد؛ diff یک commit متمرکز قابل توضیح باشد.", "pytest passes for a valid title, both length boundaries, input rejection and reporting on a prior file. Explain the focused commit diff."),
   evidence:p("خروجی pytest -q، diff شاخهٔ تمرینی git switch -c week05-domain و یک جمله دربارهٔ مالکیت اعتبارسنجی در CLI و دامنه.", "Provide pytest -q output, the diff from a practice branch created with git switch -c week05-domain, and a sentence on CLI versus domain validation ownership."),
  },
 },
 {
  week:6,
  topic:p("پیام HTTP و قرارداد OpenAPI", "HTTP messages and the OpenAPI contract"),
  prerequisite:p("توابع دامنه و ثبت و گزارش تست‌شدهٔ هفتهٔ ۵.", "Week 5's domain functions and tested write and report behavior."),
  concept:p("پیام HTTP روش، مسیر، سربرگ و گاهی بدنه دارد. کد وضعیت نتیجه را برای مصرف‌کننده قابل تشخیص می‌کند. قرارداد REST قبل از انتخاب framework قابل طراحی است.", "HTTP has a method, target, headers and sometimes a body. Status codes communicate outcomes. A REST contract can be designed before picking a framework."),
  choice:p("POST برای ساخت Task و GET برای خواندن Project مناسب است. ۲۰۱ با Location نشانی منبع را اعلام می‌کند؛ ۴۰۴ برای پروژهٔ ناموجود از خطای اعتبارسنجی فیلد متمایز است.", "Use POST for task creation and GET for reading a project. A 201 with Location identifies the created resource. A missing project gives 404, which is distinct from field validation."),
  failure:p("اگر شکست و موفقیت هر دو ۲۰۰ باشند، مصرف‌کننده ناچار به تفسیر پیام می‌شود. وضعیت و بدنه را مستقل آزمون کن.", "If failure and success both return 200, a consumer must parse a message to distinguish them. Check status and body independently."),
  explain:p("نمونه فقط جدول تصمیم است. شرط عنوان قبل از وجود پروژه اجرا می‌شود. درخواست دارای هر دو نقص را بساز و اولویت را پیش‌بینی کن.", "The example is a decision table. Title validation runs before checking project existence. Construct a request with both defects and predict precedence."),
  read:reading("MDN HTTP messages", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages",
   p("HTTP requests و HTTP responses؛ request line و status line را با مثال بخوان.", "Read “HTTP requests” and “HTTP responses”, focusing on request and status lines."),
   p("یک درخواست POST، پاسخ ۲۰۱ و جفت درخواست GET و پاسخ ۴۰۴ را به فرم متن HTTP بنویس.", "Write a raw HTTP POST and 201 response, then a GET and 404 exchange.")),
  further:reading("OpenAPI 3.1", "https://spec.openapis.org/oas/v3.1.0.html#operation-object",
   p("جدول Operation Object و فیلدهای requestBody و responses.", "Read the Operation Object table, focusing on requestBody and responses."),
   p("بدنهٔ POST و سه پاسخ جدول تصمیم را به همان فیلدها نگاشت کن.", "Map the POST body and the three decision-table responses to those fields."), 15),
  lesson:{
   task:p("نمونهٔ تصمیم را اجرا و برای عنوان هم‌زمان خالی و پروژهٔ ناموجود یک assert اضافه کن.", "Run the decision example and add an assertion for blank title and missing project together."),
   input:p("عنوان معتبر/نامعتبر و پروژهٔ موجود/ناموجود.", "Valid or invalid title and a known or missing project."),
   expected:p("ترتیب مشخص و قابل بازبینی ۴۲۲، سپس ۴۰۴، سپس ۲۰۱.", "The explicit order is 422, then 404, then 201."),
   hint:p("در این هفته شبکه و FastAPI لازم نیست. تصمیم را در یک جدول بنویس.", "Draft a decision table locally. Networking and FastAPI come later."),
   code:example6,
  },
  exercise:{
   task:p("قرارداد OpenAPI را برای POST و GET بنویس. سه نمونهٔ درخواست/پاسخ آماده کن و از روی نمونهٔ ۴۲۲ یک تست قرارداد مستقل بساز.", "Write an OpenAPI draft for POST and GET. Produce three request/response examples and turn the 422 example into an independent contract check."),
   input:p("شناسهٔ ۷، عنوان «Render»، عنوان خالی و شناسهٔ ۹۹.", "ID 7, title “Render”, blank title, and unknown ID 99."),
   expected:p("۲۰۱ با Location، ۴۰۴ با خطای ثابت و ۴۲۲ با فیلد عنوان قابل تشخیص باشد.", "Specify 201 with Location, 404 with a stable error, and 422 identifying title."),
   hint:p("شناسه‌ها و نمونه‌های GET و POST را تطبیق بده تا قرارداد قابل مرور شود.", "Use matching resource IDs across GET and POST examples."),
   code:example6,
  },
  project:{
   goal:p("قرارداد HTTP نسخهٔ اول StudioFlow را از عملیات دامنهٔ هفتهٔ ۵ استخراج کن.", "Derive StudioFlow's v1 HTTP contract from Week 5 domain operations."),
   contract:p("POST /projects/{id}/tasks، GET /projects/{id} و مسیر خواندن Task در Location را با JSON، فیلدهای لازم، قالب خطا و Location برای ساخت مستند کن.", "Specify POST /projects/{id}/tasks and GET /projects/{id}, along with the Task read route referenced by Location, with JSON fields, the error shape and Location on creation."),
   failure:p("عنوان خالی و پروژهٔ ناموجود پاسخ‌های با کد متفاوت می‌گیرند. GET اثر نوشتنی ندارد.", "Blank title and a missing project have distinct statuses. GET performs no write."),
   done:p("قرارداد OpenAPI و سه نمونه با جدول تصمیم هم‌خوان‌اند؛ هم‌تیمی می‌تواند فقط از روی قرارداد مسیر معتبر و دو شکست را پیش‌بینی کند.", "The OpenAPI draft and three examples agree with the decision table. A reviewer can predict success and both failure outcomes from the contract alone."),
   evidence:p("فایل openapi.yaml، نمونه‌های HTTP و نتیجهٔ بررسی جدول تصمیم را تحویل بده.", "Provide openapi.yaml, HTTP examples and the decision-table check result."),
  },
 },
 {
  week:7,
  topic:p("اعتبارسنجی درخواست در FastAPI", "FastAPI request validation"),
  prerequisite:p("جدول پاسخ و پیش‌نویس OpenAPI هفتهٔ ۶.", "Week 6's response table and OpenAPI draft."),
  concept:p("FastAPI درخواست را به پارامتر تابع و مدل Pydantic وصل می‌کند. مدل شکل داده را کنترل می‌کند و سرویس وجود پروژه و قواعد دامنه را بررسی می‌کند.", "FastAPI binds a request to function parameters and a Pydantic model. The model checks shape, while the service checks project existence and domain rules."),
  choice:p("نوع strict از پذیرفتن ضمنی عدد به جای عنوان جلوگیری می‌کند. اعتبارسنجی title در مرز، پاسخ خطای یکنواخت و قابل تست می‌دهد.", "Strict typing prevents silent coercion into a title. Boundary validation produces a consistent, testable error response."),
  failure:p("اگر mutation قبل از بررسی پروژه اجرا شود ممکن است Task بدون والد ایجاد شود. تعداد رکوردها را برای هر درخواست شکست‌خورده ثابت نگه دار.", "Mutating before the project lookup can create an orphan Task. Assert the record count stays constant after rejected requests."),
  explain:p("قبل از خواندن route، وضعیت ورودی عددی را پیش‌بینی کن. TestClient درخواست را در همان فرایند اجرا می‌کند. سپس required بودن title را در /openapi.json پیدا کن.", "Predict the status for an integer title before reading the route. TestClient issues the request in-process. Then locate title in the required list in /openapi.json."),
  read:reading("FastAPI Request Body", "https://fastapi.tiangolo.com/tutorial/body/",
   p("Create your data model و Declare it as a parameter؛ قسمت Automatic docs را هم ببین.", "Read “Create your data model”, “Declare it as a parameter”, and “Automatic docs”."),
   p("یک جدول بنویس که برای project_id و title نشان دهد کدام از مسیر و کدام از بدنه استخراج می‌شود.", "Tabulate whether project_id and title come from the path or body.")),
  lesson:{
   task:p("با نصب fastapi و httpx نمونه را اجرا کن. title را حذف کن و پاسخ و تعداد رکوردها را بررسی کن.", "Install fastapi and httpx, run the sample, then omit title and inspect the response and record count."),
   input:p("عنوان «Render»، عنوان عددی، و Project 99.", "Title “Render”, an integer title, and Project 99."),
   expected:p("۲۰۱ با Location، سپس ۴۲۲ و ۴۰۴ بدون Task اضافه.", "201 with Location, then 422 and 404 without extra Tasks."),
   hint:p("TestClient در یک فرایند است. پیمایش شبکه یا DB برای اثبات قرارداد لازم نیست.", "Use the in-process TestClient to prove the route contract without networking or a database."),
   code:example7,
  },
  exercise:{
   task:p("GET /projects/{id} را اضافه کن. ترتیب Taskها را صریح کن و یک تست مستقل برای خالی بودن فهرست بساز.", "Add GET /projects/{id}, specify Task order, and independently test an empty list."),
   input:p("پروژهٔ خالی، عنوان فقط فاصله و پروژهٔ دارای دو Task با شناسه‌های قابل مقایسه.", "An empty project, a whitespace title, and a project with two comparable Task IDs."),
   expected:p("GET خالی ۲۰۰ با []؛ عنوان فقط فاصله ۴۲۲؛ فهرست با ترتیب قراردادی.", "Empty GET returns 200 and []. Blank title returns 422. The list matches the documented order."),
   hint:p("قاعده trim را از هفتهٔ ۵ استفاده کن و تست مسیر را از تست واحد جدا نگه دار.", "Reuse Week 5 trimming and keep endpoint tests separate from unit tests."),
   code:example7,
  },
  project:{
   goal:p("قرارداد هفتهٔ ۶ را در StudioFlow با FastAPI و ذخیره‌ساز موقت پیاده کن.", "Implement the Week 6 StudioFlow contract with FastAPI and temporary in-memory storage."),
   contract:p("GET و POST شکل پاسخ مشخص دارند. Pydantic ورودی را کنترل می‌کند و سرویس از مدل حافظه‌ای استفاده می‌کند. بازنشانی برنامه حافظه را خالی می‌کند.", "GET and POST have defined response shapes. Pydantic validates input and the service uses in-memory storage. Restarting clears this storage."),
   failure:p("ورودی نامعتبر و پروژهٔ ناموجود هیچ Taskی نمی‌سازند. تست‌ها از state تازه آغاز شوند.", "Invalid input and unknown projects create no Tasks. Tests start from fresh state."),
   done:p("تست‌های ۲۰۰، ۲۰۱، ۴۰۴ و ۴۲۲، Location و schema لازم سبز باشند. تغییر قرارداد از پیش‌نویس را توضیح بده.", "Tests pass for 200, 201, 404, 422, Location and required schema fields. Explain any deviation from the draft contract."),
   evidence:p("لینک تست‌ها، خروجی pytest و نمونهٔ OpenAPI تولیدشده.", "Provide the tests, pytest output and a generated OpenAPI excerpt."),
  },
 },
 {
  week:8,
  topic:p("کلیدها، JOIN و گزارش SQL", "Keys, joins and SQL reporting"),
  prerequisite:p("شناسه‌ها و رابطهٔ Project و Task از هفتهٔ ۷؛ دسترسی به PostgreSQL آزمایشی برای تحویل نهایی.", "Week 7's Project/Task identities and relationship, plus disposable PostgreSQL for the final deliverable."),
  concept:p("PK هویت رکورد است و FK از وابستگی بدون والد جلوگیری می‌کند. LEFT JOIN سمت چپ را برای پروژهٔ بی‌Task نگه می‌دارد. COUNT ستون nullable در این ردیف صفر می‌دهد.", "A primary key identifies a row. A foreign key rejects orphan references. LEFT JOIN retains projects without Tasks, where COUNT on the nullable right-side column gives zero."),
  choice:p("برای حذف Project دارای Task از RESTRICT شروع کن تا حذف عمدی داده آشکار باشد. وضعیت Task را با CHECK محدود کن؛ این دو قاعده در هر مسیر ورود برقرار می‌مانند.", "Start with RESTRICT for a Project with Tasks so destructive removal requires a deliberate decision. Constrain Task status with CHECK so every write path follows the rule."),
  failure:p("COUNT(*) برای Project خالی نتیجهٔ ۱ دارد. فیلتر وضعیت در WHERE می‌تواند Project خالی یا بدون وضعیت هدف را حذف کند.", "COUNT(*) yields one for an empty Project. Filtering right-side status in WHERE can remove empty projects or those with no matching status."),
  explain:p("نمونهٔ Python از SQLite حافظه‌ای برای خود JOIN استفاده می‌کند. قبل از اجرا COUNT(tasks.id) را با COUNT(*) عوض کن و نتیجهٔ دو پروژه را پیش‌بینی کن. FK در نمونه صریح روشن است.", "The Python example uses in-memory SQLite for the join model. Predict both project counts after changing COUNT(tasks.id) to COUNT(*). Foreign keys are explicitly enabled in the model."),
  read:reading("PostgreSQL Joins Between Tables", "https://www.postgresql.org/docs/current/tutorial-join.html",
   p("از نمونهٔ JOIN تا LEFT OUTER JOIN و نام مستعار جدول‌ها.", "Read from the first join example through LEFT OUTER JOIN and table aliases."),
   p("روی کاغذ سه ردیف میانی join نمونه را رسم و محل مقدار NULL را علامت بزن.", "Draw the three intermediate joined rows and mark where NULL appears.")),
  lesson:{
   task:p("نمونه را اجرا کن؛ یک بار count(*) را بررسی کن و دلیل نتیجهٔ پروژهٔ خالی را توضیح بده.", "Run the example, check count(*) once, and explain the result for an empty project."),
   input:p("دو پروژه با شمار صفر و دو و یک Task با والد ۹۹.", "Two projects with zero and two tasks plus a Task referencing project 99."),
   expected:p("گزارش ۰ و ۲؛ ثبت Task بدون والد رد می‌شود.", "The report shows 0 and 2, and the orphan insert is rejected."),
   hint:p("فیلتر برای child را در ON آزمایش کن تا Project بدون مورد منطبق باقی بماند.", "Test placing a child filter in ON to keep projects without matching Tasks."),
   code:example8,
  },
  exercise:{
   task:p("روی PostgreSQL، شمار Taskهای todo را با JOIN و GROUP BY بنویس و تست‌های قید و ترتیب را در یک تراکنش آزمایشی اجرا کن.", "Write a todo-task count with JOIN and GROUP BY in PostgreSQL. Check constraints and ordering in a disposable transaction."),
   input:p("یک پروژه خالی، یکی با Taskهای done و todo، یکی با همه done؛ وضعیت نامعتبر و FK نامعتبر.", "An empty project, one with todo and done tasks, one with only done tasks, plus invalid status and foreign key."),
   expected:p("سه پروژه به ترتیب شناسه با شمار ۰، ۱ و ۰؛ هر دو ثبت نامعتبر رد شوند.", "All three projects appear in ID order with counts 0, 1 and 0. Both invalid inserts fail."),
   hint:p("برای هر خطای مورد انتظار SAVEPOINT یا تراکنش مستقل بگذار.", "Use a savepoint or separate transaction for each expected failure."),
   code:example8,
  },
  project:{
   goal:p("schema و گزارش پایهٔ StudioFlow را در PostgreSQL بساز و یک فایل seed قابل تکرار بده.", "Create StudioFlow's first PostgreSQL schema and report with a reproducible seed."),
   contract:p("projects و tasks با PK و FK، وضعیت‌های todo، in_progress و done از CLI و حذف RESTRICT. فایل گزارش برای پروژهٔ خالی هم ردیف می‌دهد. مسیر API حافظه‌ای هفتهٔ ۷ فعلاً محفوظ است.", "Use projects and tasks with PK, FK, a constraint for the CLI's todo, in_progress and done statuses, and RESTRICT. The report includes empty projects. Week 7's in-memory API remains available during this slice."),
   failure:p("Task با والد ناموجود یا وضعیت نامعتبر ذخیره نمی‌شود. مقدار صفر در گزارش با یک fixture مستقل بررسی می‌شود.", "Reject Tasks with a missing parent or invalid status. Check the zero report count with a separate fixture."),
   done:p("اجرای schema و seed از DB آزمایشی خالی، نتیجهٔ ۰ و ۲ و شکست هر دو قید ثبت شود. در بخش مرور یک نقص هفتهٔ ۵ تا ۸ را رفع کن.", "Record schema and seed execution on a clean test database, counts 0 and 2, and both constraint failures. Use recovery time to fix one gap from Weeks 5–8."),
   evidence:p("schema.sql، seed.sql، report.sql، فرمان‌های psql و خروجی موفقیت و رد.", "Provide schema.sql, seed.sql, report.sql, psql commands, and success and rejection output."),
  },
 },
];
