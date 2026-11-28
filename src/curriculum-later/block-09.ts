import {p,reading,type WeekPlan} from './guide';

const example9=String.raw`from sqlalchemy import Integer, String, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column

class Base(DeclarativeBase):
    pass

class Task(Base):
    __tablename__ = "tasks"
    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    title: Mapped[str] = mapped_column(String(40))

engine = create_engine("sqlite://")
Base.metadata.create_all(engine)
with Session(engine) as session, session.begin():
    session.add(Task(title="Kept"))
try:
    with Session(engine) as session, session.begin():
        session.add(Task(title="Rolled back"))
        session.flush()
        raise RuntimeError("cancel")
except RuntimeError:
    pass
with Session(engine) as session:
    assert session.scalars(select(Task.title)).all() == ["Kept"]
`;

const example10=String.raw`from collections.abc import Callable

def add_task(title: str, write: Callable[[str], None]) -> None:
    normalized = title.strip()
    if not normalized:
        raise ValueError("empty title")
    write(normalized)

writes = []
add_task(" Render ", writes.append)
try:
    add_task(" ", writes.append)
except ValueError:
    pass
else:
    raise AssertionError("missing validation")
assert writes == ["Render"]
`;

const example11=String.raw`def read_status(identity: int | None, owner_id: int) -> int:
    if identity is None:
        return 401
    if identity != owner_id:
        return 403
    return 200

assert [read_status(identity, 7) for identity in (None, 2, 7)] == [401, 403, 200]
`;

const example12=String.raw`from fastapi import Depends, FastAPI
from fastapi.testclient import TestClient

app = FastAPI()

def identity():
    return "base"

@app.get("/who")
def who(user=Depends(identity)):
    return {"user": user}

client = TestClient(app)
try:
    app.dependency_overrides[identity] = lambda: "fixture"
    assert client.get("/who").json() == {"user": "fixture"}
finally:
    app.dependency_overrides.clear()
assert client.get("/who").json() == {"user": "base"}
`;

const migrationExample=String.raw`from alembic.migration import MigrationContext
from alembic.operations import Operations
from sqlalchemy import Column, String, create_engine, inspect, text

engine = create_engine("sqlite://")
with engine.begin() as conn:
    conn.execute(text("CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT NOT NULL)"))
    conn.execute(text("INSERT INTO tasks VALUES (7, 'Render')"))

    migration = Operations(MigrationContext.configure(conn))
    migration.add_column("tasks", Column("priority", String(8), nullable=True))
    assert conn.execute(text("SELECT priority FROM tasks WHERE id=7")).scalar_one() is None
    conn.execute(text("UPDATE tasks SET priority='high' WHERE id=7"))
    assert conn.execute(text("SELECT priority FROM tasks WHERE id=7")).scalar_one() == "high"

    with migration.batch_alter_table("tasks", recreate="always") as batch:
        batch.drop_column("priority")
    assert {column["name"] for column in inspect(conn).get_columns("tasks")} == {"id", "title"}
    assert conn.execute(text("SELECT title FROM tasks WHERE id=7")).scalar_one() == "Render"
`;

export const block09:WeekPlan[]=[
 {
  week:9,
  topic:p("Session، تراکنش و migration", "Sessions, transactions and migrations"),
  prerequisite:p("schema و دادهٔ PostgreSQL هفتهٔ ۸ و API هفتهٔ ۷.", "Week 8 PostgreSQL schema and data plus the Week 7 API."),
  concept:p("Session تغییرهای ORM را در یک واحد کار پیگیری می‌کند. flush داده را به DB می‌فرستد و commit آن را پایدار می‌کند. Alembic تاریخچهٔ تغییر schema را نگه می‌دارد.", "A Session tracks ORM changes for a unit of work. Flush sends changes to the database and commit makes them durable. Alembic versions database schema changes."),
  choice:p("مرز تراکنش یک عملیات سرویس باشد و migration افزایشی برای priority از داده‌های قبلی محافظت کند.", "Give each service operation one transaction boundary. Add priority through an additive migration to preserve existing data."),
  failure:p("بعد از IntegrityError از همان تراکنش شکست‌خورده بدون rollback استفاده نکن. مدل تغییرکرده خودبه‌خود schema موجود را تغییر نمی‌دهد.", "After IntegrityError, roll back the failed transaction before reuse. Changing a model does not update an existing schema."),
  explain:p("در SQLite و SQLAlchemy نمونه، خطای عمدی پس از flush باعث rollback می‌شود. Session تازه نشان می‌دهد کدام ردیف واقعاً پایدار است.", "In this SQLite and SQLAlchemy model, an intentional error after flush rolls back. A fresh Session shows which row actually persisted."),
  read:reading("SQLAlchemy Session Basics", "https://docs.sqlalchemy.org/en/20/orm/session_basics.html",
   p("Framing out a begin / commit / rollback block و Flushing.", "Read “Framing out a begin / commit / rollback block” and “Flushing”."),
   p("بگویید در هر بلوک نمونه چه چیزی flush، commit یا rollback می‌شود.", "Annotate the sample blocks with what flushes, commits or rolls back.")),
  further:reading("Alembic Tutorial", "https://alembic.sqlalchemy.org/en/latest/tutorial.html#running-our-first-migration",
   p("Running our First Migration و مسیر upgrade/downgrade.", "Read “Running our First Migration” and the upgrade/downgrade flow."),
   p("برای revision آزمایشی دو فرمان و اثر هر کدام روی schema قبلی را بنویس.", "Write both commands for your test revision and explain each effect on the previous schema."), 20),
  lesson:{
   task:p("با sqlalchemy نمونه را اجرا کن و جای raise و flush را عوض کن.", "Run the SQLAlchemy example and swap the positions of raise and flush."),
   input:p("یک ردیف اولیه و یک ردیف در تراکنش شکست‌خورده.", "One committed row and one attempted in a failing transaction."),
   expected:p("Session تازه فقط ردیف اولیه را می‌بیند.", "The fresh Session shows only the committed row."),
   hint:p("مشاهده را در Session جدا انجام بده تا اثر کش را با ذخیره اشتباه نگیری.", "Observe through a new Session to avoid confusing identity-map state with storage."),
   code:example9,
  },
  exercise:{
   task:p("در DB آزمایشی migration افزایشی priority بساز. revision تولیدشده را بخوان و upgrade، downgrade و upgrade مجدد را اجرا کن.", "On a disposable database add an additive priority migration. Read the revision, then upgrade, downgrade and upgrade again."),
   input:p("دو Task قبلی، priority nullable و یک Task با مقدار high.", "Two existing Tasks, nullable priority, and a new Task with high priority."),
   expected:p("ابتدا مقدار Task قدیمی NULL؛ پس از downgrade فقط دادهٔ priority از دست می‌رود؛ عنوان‌ها ثابت می‌مانند.", "Old priorities begin as NULL. Downgrade removes priority data only. Titles remain intact."),
   hint:p("بخش Running our First Migration از راهنمای Alembic لینک‌شده را بخوان؛ دادهٔ آزمایش را قبل و بعد مقایسه کن.", "Read “Running our First Migration” in the linked Alembic tutorial and compare the fixture before and after."),
   code:migrationExample,
   explanation:p("بعد از نصب alembic این نمونه تغییر ستون را در SQLite و در حافظه اجرا می‌کند. در downgrade عنوان را دوباره بخوان و توضیح بده چرا دادهٔ ستون حذف‌شده بازنمی‌گردد.", "After installing alembic, run this SQLite in-memory column migration. Read the title again after downgrade and explain why the removed column’s values are lost."),
  },
  project:{
   goal:p("ذخیره‌ساز موقت API را با PostgreSQL و migrationهای بازبینی‌شده جایگزین کن.", "Replace the API's temporary store with PostgreSQL and reviewed migrations."),
   contract:p("راه‌اندازی با Alembic؛ یک Session در واحد کار؛ پاسخ‌های هفتهٔ ۷ و schema پایهٔ هفتهٔ ۸ حفظ می‌شوند.", "Bootstrap with Alembic, use one Session per unit of work and preserve Week 7 responses and the Week 8 data shape."),
   failure:p("عملیات نیمه‌کاره row اضافه نمی‌کند و یک revision شکست‌خورده در گزارش اجرایی آشکار است.", "An interrupted operation leaves no extra row. A failed revision produces a visible deployment failure."),
   done:p("migration روی DB تازه و snapshot قبلی موفق؛ تست read/write و rollback در PostgreSQL و تست API سبز.", "Migrate both a fresh database and a prior snapshot. PostgreSQL read, write and rollback tests plus API tests pass."),
   evidence:p("revisionها، خروجی current و upgrade، گزارش preservation و تست rollback.", "Provide revisions, current/upgrade output, preservation results and the rollback test."),
  },
 },
 {
  week:10,
  topic:p("مرز router، service و repository", "Router, service and repository boundaries"),
  prerequisite:p("API و مخزن تراکنشی هفتهٔ ۹.", "Week 9's API and transactional repository."),
  concept:p("در modular monolith همهٔ ماژول‌ها یک فرایند دارند، اما وابستگی‌ها از route به سرویس و از سرویس به قرارداد ذخیره می‌رود.", "A modular monolith runs in one process. Dependencies run from route to service and from service to the storage contract."),
  choice:p("ابتدا فقط مرز Task را جدا کن. قرارداد کوچک با تابع یا Protocol پس از اثبات نیاز، تعویض DB با fake را ممکن می‌کند.", "Start with the Task boundary. A small callable or protocol at the storage seam enables use of a fake where justified."),
  failure:p("اگر سرویس HTTPException یا Session سراسری بخواند، تست واحد آن به HTTP یا DB گره می‌خورد.", "A service that depends on HTTPException or a global Session ties unit tests to HTTP or database state."),
  explain:p("در نمونه تابع سرویس فقط callable write را می‌شناسد. جایگزین هم‌امضا برای ذخیره کن و ببین رد ورودی هنوز write را دور می‌زند.", "The service knows only a write callable. Substitute a callable with the same signature and check that rejected input still bypasses writes."),
  read:reading("FastAPI Bigger Applications", "https://fastapi.tiangolo.com/tutorial/bigger-applications/",
   p("APIRouter و Include an APIRouter in the main FastAPI.", "Read “APIRouter” and “Include an APIRouter in the main FastAPI”."),
   p("نمودار import مربوط به سه ماژول را بنویس و یک جهت وابستگی ممنوع بده.", "Sketch imports among three modules and name one prohibited dependency direction.")),
  lesson:{
   task:p("ثبت‌کننده را با تابعی که خطای مشخص می‌دهد جایگزین کن و پیش‌بینی کن خطا کجا مدیریت می‌شود.", "Replace the recorder with a callable raising a known error and predict which layer handles it."),
   input:p("عنوان معتبر و عنوان خالی و یک ذخیره‌ساز شکست‌خورده.", "Valid and blank titles plus a failing storage callable."),
   expected:p("معتبر ذخیره؛ خالی بدون فراخوانی؛ خطای ذخیره برای لایهٔ فراخواننده قابل مشاهده.", "Valid title is written, blank title skips the write, and the storage error remains visible to the caller."),
   hint:p("service را بدون واردکردن FastAPI فراخوانی کن.", "Call the service without importing FastAPI."),
   code:example10,
  },
  exercise:{
   task:p("Task route را به APIRouter منتقل کن و یک fake ثبت‌کننده برای service بساز.", "Move the Task route to an APIRouter and give the service a recording fake."),
   input:p("درخواست قبلی و یک fake که عملیات نوشتن را ثبت یا رد می‌کند.", "An existing request and a fake that records or rejects writes."),
   expected:p("پاسخ و OpenAPI ثابت؛ fake در مسیر معتبر یک و در اعتبارسنجی شکست‌خورده صفر فراخوانی دارد.", "Response and OpenAPI remain stable. The fake observes one write for valid input and none for rejection."),
   hint:p("پیش از جابه‌جایی رفتار را ثبت کن و diff را مرحله‌ای بررسی کن.", "Capture current behavior first, then inspect each refactoring step."),
   code:example10,
  },
  project:{
   goal:p("برش Task را بدون تغییر بیرونی به router، service و repository تفکیک کن.", "Separate the Task slice into router, service and repository while preserving external behavior."),
   contract:p("route ورودی HTTP، service قواعد و repository persistence را کنترل می‌کند. یک commit برای جابه‌جایی و یک diff کوچک برای seam کافی است.", "The route owns HTTP, the service rules, and the repository persistence. Use a move-only commit and a small seam diff."),
   failure:p("خطای دامنه همان وضعیت قبلی و شکست DB بدون پاسخ موفق نگاشت شود.", "Map domain failures to their existing status and storage failures to a non-success response."),
   done:p("تست API قبل و بعد برابر؛ تست service بدون DB؛ هیچ import از repository به router وجود ندارد.", "Before/after API checks match, service tests need no DB, and the repository never imports the router."),
   evidence:p("نمودار import، diff و خروجی دو سطح آزمون.", "Provide the import graph, diff and both test outputs."),
  },
 },
 {
  week:11,
  topic:p("هویت تأییدشده و مالکیت پروژه", "Verified identity and Project ownership"),
  prerequisite:p("مسیرهای API، دادهٔ PostgreSQL و service جداگانهٔ هفتهٔ ۱۰.", "API routes, PostgreSQL data, and the Week 10 service boundary."),
  concept:p("Authentication هویت کاربر را اثبات می‌کند. Authorization اجازهٔ عمل روی رکورد مشخص را بررسی می‌کند. اعتبار token فقط به معنی هویت معتبر است.", "Authentication verifies identity. Authorization checks permission for a specific resource. A valid token establishes identity only."),
  choice:p("شناسهٔ مالک را از هویت تأییدشده بگیر و در سرور مقایسه کن. برای مدیریت hash و token از کتابخانهٔ راهنما استفاده کن.", "Derive ownership from verified identity and compare on the server. Use the guide's libraries for password hashing and token handling."),
  failure:p("token منقضی باید ۴۰۱ و کاربر معتبر خارج از مالکیت ۴۰۳ بگیرد. credential و token را در fixture و log واقعی ذخیره نکن.", "Expired tokens yield 401 and authenticated non-owners yield 403. Keep real credentials and tokens out of fixtures and logs."),
  explain:p("تابع نمونه تصمیم دسترسی بعد از اعتبارسنجی credential را مدل می‌کند. None یعنی هویت اثبات نشده. آزمایش token واقعی در API انجام می‌شود.", "The sample models access decisions after credential validation. None denotes a missing verified identity. Real token validation is exercised at the API boundary."),
  read:reading("RFC 9700: OAuth 2.0 Security","https://www.rfc-editor.org/rfc/rfc9700.html#section-2.4",
   p("بخش ۲٫۲ جلوگیری از replay و ۲٫۴ عدم استفاده از Password Grant را بخوان.","Read section 2.2 on replay prevention and section 2.4 on Password Grant."),
   p("دلیل جدایی endpoint API از issuer و عمر access token را در دو سطر ثبت کن.","Explain why the API trusts a distinct issuer and why an access token expires.")),
  further:reading("OWASP Password Storage Cheat Sheet","https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
   p("فقط بخش Argon2id را بخوان.","Read only the Argon2id section."),
   p("تفاوت digest ذخیره‌شده و رمز خام را با نمونه توضیح بده.","Explain stored digests versus plaintext using the example."),15),
  lesson:{
   task:p("ماتریس ۴۰۱، ۴۰۳ و ۲۰۰ را قبل از اجرا تکمیل کن.", "Fill a 401, 403 and 200 decision matrix before running."),
   input:p("هویت خالی، کاربر ۲ و مالک ۷ برای پروژهٔ ۷.", "No identity, user 2, and owner 7 for a project owned by 7."),
   expected:p("به ترتیب ۴۰۱، ۴۰۳، ۲۰۰.", "Expect 401, 403 and 200, in that order."),
   hint:p("در این مدل شناسهٔ تأییدشده را از تابع ورودی بگیر و پروژه را ثابت نگه دار.", "Supply verified identity to the decision function with ownership held constant."),
   code:example11,
  },
  exercise:{
   task:p("در تست API یک توکن کوتاه‌عمر با ساعت کنترل‌شده و fixtures مالک و غیرمالک تعریف کن.", "Write API tests with a clock-controlled short-lived token and owner/non-owner fixtures."),
   input:p("credential غایب، توکن منقضی، غیرمالک معتبر و مالک معتبر.", "Missing credential, expired token, verified non-owner and verified owner."),
   expected:p("۴۰۱، ۴۰۱، ۴۰۳ و ۲۰۰؛ در سه شکست شمار نوشتن صفر.", "401, 401, 403 and 200. Failed cases perform zero writes."),
   hint:p("اعتبار token را واقعاً در حداقل یک تست یکپارچه اجرا کن؛ override برای تست مستقل policy کافی است.", "Exercise real token validation in an integration test. An override works for an isolated policy check."),
   code:example11,
  },
  project:{
   goal:p("ورود و کنترل مالکیت Project را برای مسیرهای محافظت‌شدهٔ StudioFlow بساز.", "Add login and Project ownership checks to StudioFlow's protected routes."),
   contract:p("hash گذرواژه و secret از config؛ token زمان‌دار؛ مالک مبتنی بر هویت سرور؛ وضعیت خطا مستند باشد.", "Use hashed passwords, a configured secret, expiring tokens, server-derived ownership and documented failures."),
   failure:p("هر رد دسترسی بدون تغییر رکورد است و هیچ credential یا توکن واقعی در خروجی تشخیص نوشته نمی‌شود.", "Denied operations leave records unchanged. Diagnostic evidence contains no real credentials or tokens."),
   done:p("تست ورود، انقضا، مالک، غیرمالک و عدم تغییر داده سبزین؛ مسیرهای محافظت‌شده در README فهرست شوند.", "Login, expiration, owner, non-owner and no-mutation checks pass. README identifies the protected routes."),
   evidence:p("جدول دسترسی و خروجی آزمون با هویت‌های ساختگی، بدون مواد محرمانه.", "Provide the decision table and test result with synthetic identities and no secrets."),
  },
 },
 {
  week:12,
  topic:p("آزمون واحد، API و PostgreSQL", "Unit, API and PostgreSQL testing"),
  prerequisite:p("ورود و policy هفتهٔ ۱۱ و migration هفتهٔ ۹.", "Week 11 login and policy plus Week 9 migrations."),
  concept:p("آزمون واحد قواعد را جدا می‌کند. آزمون API قرارداد HTTP را می‌سنجد. آزمون PostgreSQL باید واقعاً DB و schema را لمس کند.", "Unit tests isolate rules. API tests check HTTP contracts. PostgreSQL tests must reach an actual database schema."),
  choice:p("در تست مسیر dependency را محدود override کن و در finally تمیز کن. دست‌کم یک مسیر از DB واقعی با fixture تازه عبور کند.", "Override a narrow dependency in route tests and remove it in finally. Run at least one path through a real refreshed database fixture."),
  failure:p("override ماندگار باعث وابستگی به ترتیب تست‌ها می‌شود. اجرای دو ترتیب و شمار تراکنش‌های باقی‌مانده را بررسی کن.", "A leaked override makes tests order-dependent. Run in two orders and check leftover transactions."),
  explain:p("نمونه FastAPI ابتدا override می‌گذارد، بعد پاک می‌کند. انتظار خروجی مسیر دوم را پیش از اجرای finally بگو.", "The FastAPI sample installs an override and then clears it. Predict the second response before running the finally block."),
  read:reading("FastAPI Testing Dependencies", "https://fastapi.tiangolo.com/advanced/testing-dependencies/",
   p("Use the app.dependency_overrides attribute و بخش مثال reset کردن overrideها.", "Read “Use the app.dependency_overrides attribute” through the example's reset."),
   p("برای هر مورد تست مشخص کن override چه چیزی را از scope بیرون می‌برد.", "For every case, name what the override takes out of scope.")),
  lesson:{
   task:p("با fastapi و httpx نمونه را اجرا کن؛ اگر clear حذف شود چه تستی شکست خواهد خورد؟", "Run with fastapi and httpx. Predict which test fails if clear is removed."),
   input:p("دو درخواست از یک app، قبل و بعد از پاک‌سازی.", "Two requests to the same app, before and after cleanup."),
   expected:p("شناسهٔ ساختگی در اول و مقدار عادی در دوم.", "The first uses the fixture identity and the second restores normal behavior."),
   hint:p("تست افشای credential از fixture استفاده می‌کند و باید هیچ دادهٔ واقعی وارد نکند.", "Use synthetic fixtures for credential redaction checks."),
   code:example12,
  },
  exercise:{
   task:p("یک ماتریس آزمون واحد، API و PostgreSQL بساز؛ اعتبارسنجی و کنترل مالکیت را تست و یک بار ترتیب را عوض کن.", "Build a unit/API/PostgreSQL matrix, check validation and ownership, and run its cases in reverse order once."),
   input:p("ورودی معتبر، غلط، غیرمالک و DB تازه با migration.", "Valid input, invalid input, non-owner and a freshly migrated database."),
   expected:p("در هر اجرا وضعیت‌ها یکسان و بعد از تست دادهٔ اضافی صفر باشد.", "Both runs yield the same statuses and leave no leftover fixture rows."),
   hint:p("override پایگاه داده به DB آزمایشی اشاره کند. موقتی‌بودن باید در اختیار fixture باشد.", "Point the database dependency to a test DB and let the fixture own cleanup."),
   code:example12,
  },
  project:{
   goal:p("دروازهٔ کنترل کیفیت StudioFlow را به‌صورت محلی آماده کن.", "Add StudioFlow's local quality gate."),
   contract:p("یک فرمان محلی تست‌ها و بررسی migration را اجرا کند. workflow آنلاین بعد از آماده‌شدن ابزار انتشار اضافه می‌شود.", "One local command runs tests and verifies migrations. Hosted workflows are added later after deployment tooling is ready."),
   failure:p("یک انتظار عمدی اشتباه در نسخهٔ آزمایشی باید exit code غیرصفر تولید کند. آن تغییر را پیش از ارائه برگردان.", "A deliberately wrong expectation in a scratch copy must exit nonzero. Revert the scratch change before submitting."),
   done:p("فرمان روی محیط تازه سبز و روی تست عمداً خراب قرمز؛ در بازیابی بلوک یک نقص هفتهٔ ۹ تا ۱۲ را حل کن.", "The command passes on a clean environment and fails on a deliberate test regression. Fix a Week 9–12 gap during recovery."),
   evidence:p("ماتریس تست، فرمان، دو exit code و یادداشت جبران.", "Provide the matrix, command, both exit codes and the recovery note."),
  },
  optional:{
   task:p("اختیاری: نمونه‌های OpenAPI را به یک harness قرارداد محلی تبدیل کن.", "Optional: turn OpenAPI examples into a local contract harness."),
   input:p("نمونهٔ درخواست موفق، فیلد جاافتاده و پاسخ ۴۰۴ از قرارداد هفتهٔ ۶.", "A successful example, missing field and 404 from the Week 6 contract."),
   expected:p("خروجی برای هر نمونه، وضعیت مورد انتظار و واقعی را گزارش کند و در اختلاف exit غیرصفر بدهد.", "Report expected and actual status for each case and exit nonzero on mismatch."),
   hint:p("ابتدا نمونهٔ override همین هفته را برای جداسازی fixture بخوان.", "Start with this week's override sample to isolate the fixture."),
   code:example12,
  },
 },
];
