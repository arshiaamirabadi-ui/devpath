export type Pair = readonly [fa:string,en:string];
const p=(fa:string,en:string):Pair=>[fa,en];
type Step=[Pair,Pair];
const step=(fa:string,en:string,bodyFa:string,bodyEn:string):Step=>[p(fa,en),p(bodyFa,bodyEn)];
export type Reading={id:string;title:string;url:string;minutes:number;focus:Pair;read:Pair;action:Pair};
const reading=(id:string,title:string,url:string,minutes:number,focus:Pair,read:Pair,action:Pair):Reading=>({id,title,url,minutes,focus,read,action});
export type FoundationGuide={
 intro:Pair[];objective:Pair;topics:Pair[];backend:Pair;studio:Pair;alternative:Pair;prerequisite:Pair;
 steps:Step[];task:Pair;input:Pair;expected:Pair;hint:Pair;checks:Pair[];pitfalls:Pair[];
 code:string;explanation:Pair;readings:Reading[];
};

const python='https://docs.python.org/3/';
const pytest='https://docs.pytest.org/en/stable/';
const git='https://git-scm.com/book/en/v2/';
const readingList={
 install:reading('python','Download Python','https://www.python.org/downloads/',10,p('نصب Python برای سیستم‌عامل خودت','Install Python for your operating system'),p('نسخهٔ پایدار Python 3 سازگار با سیستم‌عامل را انتخاب کن. صفحهٔ نسخه‌های آزمایشی را رد کن.','Choose a stable Python 3 release for your operating system. Skip prereleases.'),p('یک ترمینال تازه باز کن و نسخه را بررسی کن.','Open a fresh terminal and check the version.')),
 intro:reading('python','An Informal Introduction to Python',python+'tutorial/introduction.html',18,p('عدد و رشته','Numbers and text'),p('Numbers و Text را تا مثال‌های برش رشته بخوان.','Read Numbers and Text through the slicing examples.'),p('اثر + روی دو عدد و دو رشته را مقایسه کن.','Compare + on two numbers and two strings.')),
 harvard:reading('python','CS50P Lecture 0 — Functions, Variables','https://cs50.harvard.edu/python/notes/0/',12,p('نمونهٔ مبتدی برای ورودی و چاپ','Beginner demonstration of input and output'),p('فقط مثال اول Hello, World تا پرسیدن نام را دنبال کن. تعریف تابع و ابزار آنلاین خارج از تمرین است.','Follow the opening Hello, World example through asking for a name. Custom function definitions and the online editor are outside this assignment.'),p('همان برنامه را از ترمینال خودت اجرا کن.','Run the same idea from your own terminal.')),
 env:reading('venv','Virtual Environments and Packages',python+'tutorial/venv.html',10,p('ساخت محیط مجازی','Creating a virtual environment'),p('بخش 12.2 را بخوان. نصب بسته تا هفتهٔ ۳ لازم نیست.','Read section 12.2. Package installation is unnecessary until Week 3.'),p('نسخهٔ Python محیط را از ترمینال بررسی کن.','Check the environment’s Python version from the terminal.')),
 git:reading('git','Pro Git — Recording Changes to the Repository',git+'Git-Basics-Recording-Changes-to-the-Repository',18,p('تغییرات محلی Git','Local Git changes'),p('Checking the Status، Tracking New Files، Ignoring Files و Committing Your Changes را بخوان.','Read Checking the Status, Tracking New Files, Ignoring Files, and Committing Your Changes.'),p('قبل و بعد از commit، git status را مقایسه کن.','Compare git status before and after the commit.')),
 gitInit:reading('git','Pro Git — Getting a Git Repository',git+'Git-Basics-Getting-a-Git-Repository',7,p('ساخت مخزن محلی','Creating a local repository'),p('فقط Initializing a Repository in an Existing Directory را بخوان.','Read only Initializing a Repository in an Existing Directory.'),p('git init را در پوشهٔ تمرینی StudioFlow اجرا کن.','Run git init in your StudioFlow practice directory.')),
 loops:reading('python','More Control Flow Tools',python+'tutorial/controlflow.html',18,p('تصمیم و تکرار','Decisions and iteration'),p('if، for و range() را بخوان. بخش تعریف تابع برای هفتهٔ ۳ است.','Read if, for, and range(). Save the function section for Week 3.'),p('برای range(3) خروجی را قبل از اجرا بنویس.','Predict the output of range(3) before running it.')),
 collections:reading('python','Data Structures',python+'tutorial/datastructures.html',20,p('انتخاب ظرف داده','Choosing a collection'),p('More on Lists، Tuples and Sequences، Sets و Dictionaries. پیچیدگی comprehension فعلاً لازم نیست.','Read More on Lists, Tuples and Sequences, Sets, and Dictionaries. Complex comprehensions are unnecessary here.'),p('با یک مجموعهٔ خالی و یک عضو تکراری آزمایش کن.','Try an empty collection and a repeated item.')),
 sort:reading('python','Sorting Techniques',python+'howto/sorting.html',8,p('مرتب‌سازی بدون تغییر مبدأ','Sorting without changing the source'),p('فقط Sorting Basics. key و callable برای این هفته لازم نیستند.','Read Sorting Basics only. You do not need key or callables this week.'),p('فهرست اصلی و خروجی sorted را کنار هم چاپ کن.','Print the source list and sorted result side by side.')),
 functions:reading('python','More Control Flow Tools — Defining Functions',python+'tutorial/controlflow.html#defining-functions',18,p('تابع و قرارداد آن','Functions and their contracts'),p('Defining Functions و بخش‌های Default Argument Values و Keyword Arguments را بخوان.','Read Defining Functions and the Default Argument Values and Keyword Arguments sections.'),p('تابع تمرینی‌ات را یک بار با positional و یک بار با keyword فراخوانی کن.','Call your practice function once positionally and once with a keyword.')),
 errors:reading('python','Errors and Exceptions',python+'tutorial/errors.html',15,p('خطاهای قابل انتظار','Expected errors'),p('Syntax Errors، Handling Exceptions و Raising Exceptions را بخوان.','Read Syntax Errors, Handling Exceptions, and Raising Exceptions.'),p('یک ValueError بساز و فقط در مرز ورودی آن را بگیر.','Raise a ValueError and catch it only at the input boundary.')),
 test:reading('pytest','pytest — Get Started',pytest+'getting-started.html',15,p('اجرای تست و خواندن شکست','Running tests and reading failures'),p('Create your first test و Assert that a certain exception is raised را بخوان.','Read Create your first test and Assert that a certain exception is raised.'),p('python -m pytest -q را از ریشه اجرا کن و یک شکست عمدی را بررسی کن.','Run python -m pytest -q from the root and inspect one deliberate failure.')),
 classes:reading('python','Classes',python+'tutorial/classes.html',15,p('نمونه‌ها و متدها','Instances and methods'),p('Class Definition Syntax، Class Objects، Instance Objects و Method Objects؛ ارث‌بری لازم نیست.','Read Class Definition Syntax, Class Objects, Instance Objects, and Method Objects. Skip inheritance.'),p('دو نمونه بساز و اثر تغییر یکی را روی دیگری بررسی کن.','Create two instances and check that changing one leaves the other alone.')),
 modules:reading('python','Modules',python+'tutorial/modules.html',12,p('مرز بین فایل‌ها','Boundaries between files'),p('بخش آغازین Modules و اجرای ماژول به‌عنوان script را بخوان.','Read the opening Modules section and Executing modules as scripts.'),p('از فایل دوم یک تابع وارد کن و آن را اجرا کن.','Import one function from a second file and run it.')),
 data:reading('python-dataclasses','dataclasses — Data Classes',python+'library/dataclasses.html',12,p('ساخت مدل داده','Creating a data model'),p('مقدمه و Default factory functions را بخوان.','Read the introduction and Default factory functions.'),p('با دو نمونه استقلال فهرست‌ها را نشان بده.','Demonstrate list independence with two instances.')),
 path:reading('python-pathlib','pathlib — Object-oriented filesystem paths',python+'library/pathlib.html',10,p('خواندن و نوشتن متن UTF-8','Reading and writing UTF-8 text'),p('در Basic use به Path، عملگر /، read_text و write_text توجه کن.','In Basic use, focus on Path, the / operator, read_text, and write_text.'),p('فقط در یک پوشهٔ موقت بنویس و محتوا را دوباره بخوان.','Write only in a temporary directory and read the contents back.')),
 json:reading('python-json','json — JSON encoder and decoder',python+'library/json.html',12,p('تبدیل JSON و جداسازی خطاها','JSON conversion and distinct failure modes'),p('مثال Decoding JSON و JSONDecodeError را بخوان.','Read the Decoding JSON example and the JSONDecodeError entry.'),p('یک رشتهٔ معتبر و یک رشتهٔ ناقص را مقایسه کن.','Compare a valid string and an incomplete string.')),
 tmp:reading('pytest','pytest — How to use temporary directories and files in tests',pytest+'how-to/tmp_path.html',10,p('تست با فایل جداگانه','Tests with isolated files'),p('فقط بخش The tmp_path fixture.','Read only The tmp_path fixture.'),p('مسیر زیر tmp_path را بین دو تست به اشتراک نگذار.','Use a separate path under tmp_path for each test.')),
};

export const foundations:Record<string,FoundationGuide>={
 'python-w01-lesson':{
  intro:[
   p('ترمینال برنامه‌ها را اجرا می‌کند. مفسر Python دستورها را می‌خواند و اجرا می‌کند. در حالت تعاملی (REPL)، بعد از >>> یک دستور بنویس و همان‌جا نتیجه را ببین. علامت >>> بخشی از کد نیست. در فایل .py دستورها ذخیره می‌شوند و با python hello.py از بالا به پایین اجرا می‌شوند.','The terminal launches programs. The Python interpreter reads and executes instructions. In interactive mode (REPL), enter one instruction after >>> and see the result immediately. The >>> prompt is not part of the code. A .py file stores instructions that run top to bottom with python hello.py.'),
   p('متغیر نامی برای یک مقدار است. نام user_name از n روشن‌تر است. str برای متن، int برای عدد صحیح، float برای عدد اعشاری و bool برای True/False است. 2 + 3 عدد 5 می‌شود، اما "2" + "3" رشتهٔ "23". input همیشه رشته می‌دهد. فقط بعد از تشخیص نوع یا بررسی ورودی، تبدیل را انجام بده.','A variable is a name for a value. The name user_name is clearer than n. Use str for text, int for whole numbers, float for decimal numbers, and bool for True/False. 2 + 3 yields 5, but "2" + "3" yields the string "23". input always returns a string. Understand or check the input before converting it.'),
   p('نگارش f"Hello, {name}" مقدار name را در متن قرار می‌دهد. .strip() فاصله‌های ابتدا و انتها را حذف می‌کند و رشتهٔ تازه می‌دهد. در اولین نمونهٔ شرط، == دو مقدار را مقایسه می‌کند. بدنهٔ if با چهار فاصله داخل می‌رود و else مسیر دیگر است. شاخه‌های کامل و ترکیب شرط‌ها در هفتهٔ ۲ بررسی می‌شوند.','The f"Hello, {name}" syntax inserts the value of name into the text. .strip() removes leading and trailing whitespace and returns a new string. In the first branching example, == compares two values. Indent the if body by four spaces and use else for the other branch. Week 2 covers richer branching and combined conditions.'),
   p('در خطای نگارشی، Python نمی‌تواند فایل را بخواند. در خطای اجرا، کد شروع شده ولی یک دستور شکست خورده است. ابتدا سطر آخر پیام و شمارهٔ خط را بخوان. یک تغییر کوچک اعمال کن و دوباره اجرا کن. محیط مجازی نسخه و بسته‌های پروژه را جدا نگه می‌دارد.','A syntax error prevents Python from reading the file. A runtime error means execution started but an instruction failed. Read the last line of the message and the line number first. Make one small change and rerun. A virtual environment keeps project packages isolated.'),
  ],
  objective:p('یک فایل Python را از ترمینال اجرا کن، نوع چهار مقدار را توضیح بده و ورودی رشته‌ای را پاک‌سازی کن.','Run a Python file from the terminal, explain four value types, and clean a text input.'),
  topics:[p('مفسر، REPL و script','Interpreter, REPL, and scripts'),p('متغیر، نوع، تبدیل و رشته','Variables, types, conversion, and strings'),p('input، print و خواندن خطا','input, print, and reading errors')],
  prerequisite:p('کار عادی با فایل و پوشه. Python و یک ویرایشگر برای تمرین نصب می‌شوند.','Basic file and folder use. Install Python and a text editor for practice.'),
  backend:p('رشتهٔ خام بعداً در مرز HTTP هم باید پیش از پردازش تبدیل و بررسی شود.','Raw text will also need conversion and checking at the HTTP boundary later.'),
  studio:p('خواندن فرمان، پاک‌سازی و نمایش پاسخ همین هفته در CLI کوچک StudioFlow استفاده می‌شود.','Reading and cleaning a command and displaying a response transfers to the small StudioFlow CLI.'),
  alternative:p('در ویندوز py و در لینوکس یا macOS معمولاً python3 را بررسی کن. اگر محیط فعال نمی‌شود، Python داخل .venv را مستقیم اجرا کن.','Check py on Windows or python3 on Linux/macOS. If activation fails, invoke the Python executable inside .venv directly.'),
  steps:[
   step('آماده‌سازی و تشخیص، ۴۵ دقیقه','Setup and diagnostic, 45 minutes','نسخهٔ نصب را با python --version یا py --version بررسی کن. 2 + 3 را هم در REPL و هم در hello.py اجرا کن.','Check the installation with python --version or py --version. Evaluate 2 + 3 in both the REPL and hello.py.'),
   step('انواع و تبدیل، ۱۰۵ دقیقه','Types and conversion, 105 minutes','مقدارهای 3، "3"، 3.5 و True را با type بررسی کن. خروجی str(3) و int("3") را پیش‌بینی کن.','Inspect 3, "3", 3.5, and True with type. Predict str(3) and int("3").'),
   step('ورودی و خطایابی، ۱۲۰ دقیقه','Input and debugging, 120 minutes','مثال را دنبال کن، بعد "Name" را تغییر بده. یک پرانتز را بردار، خطا را توضیح بده و اصلاح کن.','Follow the example, then change the Name prompt. Remove a parenthesis, explain the error, and fix it.'),
   step('محیط، تمرین و مرور، ۹۰ دقیقه','Environment, practice, and review, 90 minutes','python -m venv .venv را اجرا کن. در PowerShell مسیر .venv/Scripts/python.exe و در macOS/Linux مسیر .venv/bin/python را بررسی کن. تمرین مستقل را بدون نگاه تکرار کن و علت تفاوت "2" + "3" و 2 + 3 را بنویس.','Run python -m venv .venv. On Windows check .venv/Scripts/python.exe, and on macOS/Linux check .venv/bin/python. Repeat the independent exercise from memory and explain the difference between "2" + "3" and 2 + 3.'),
  ],
  task:p('هدایت‌شده: سلام را با نام تمیزشده اجرا کن. مستقل: متن معرفی بساز که نام و شهر را بخواند و یک جمله نمایش دهد.','Guided: run the greeting with a cleaned name. Independent: build an introduction that reads a name and a city and prints one sentence.'),
  input:p('نام " Mina " و شهر " Tehran "؛ نام خالی یا فقط فاصله.','Name " Mina " and city " Tehran "; also an empty or whitespace-only name.'),
  expected:p('برای ورودی عادی، Mina from Tehran. برای نام خالی، Please enter a name.','For ordinary inputs, Mina from Tehran. For a blank name, Please enter a name.'),
  hint:p('نام و شهر را جداگانه با input بگیر. نتیجهٔ strip را دوباره در متغیر بگذار.','Read the name and city separately. Store the result of strip back in a variable.'),
  checks:[p('اجرای مستقل اسکریپت، دو حالت ورودی و علت تفاوت نوع‌ها ثبت شده است.','Record an independent script run, both input cases, and the reason the types behave differently.')],
  pitfalls:[p('کد را با >>> در فایل ذخیره نکن. نام یک متغیر را مثل print انتخاب نکن.','Do not save the >>> prompt in your source file. Avoid naming a variable print.')],
  code:`name = input("Name: ").strip()
if name == "":
    print("Please enter a name.")
else:
    print(f"Hello, {name}!")`,
  explanation:p('سطر اول متن را می‌گیرد و فاصله‌ها را حذف می‌کند. سپس رشتهٔ خالی را بررسی می‌کنیم و فقط یکی از دو پیام چاپ می‌شود. " Mina " باید Hello, Mina! بدهد.','The first line reads and trims the text. The next line checks for an empty string, so only one message is printed. " Mina " should produce Hello, Mina!'),
  readings:[readingList.install,readingList.intro,readingList.harvard,readingList.env],
 },
 'python-w01-exercises':{
  intro:[p('در تشخیص آغازین سه کار مستقل انجام بده: نسخه و مسیر اجرا را پیدا کن، نوع و نتیجهٔ یک عبارت را پیش‌بینی کن، سپس یک خطای نگارشی را اصلاح کن. خروجی هر کار را بنویس تا مشخص شود کدام مهارت نیاز به مرور دارد.','Start with three diagnostic tasks: identify the version and execution path, predict an expression’s type and result, and fix a syntax error. Record each result to identify what needs more practice.'),p('تمرین بعدی ظرفیت مطالعه است. برای محدود کردن ورودی، فقط یک یا دو رقم ده‌دهی پس از حذف فاصله مجاز است. این قاعده قبل از int ورودی را کنترل می‌کند و نیازی به مدیریت exception ندارد.','The next exercise computes study capacity. The input contract allows only one or two decimal digits after trimming whitespace. Checking this before int controls invalid input without exception handling.')],
  objective:p('نوع و خروجی را قبل از اجرا پیش‌بینی کن و یک خطای نگارشی و یک ورودی نامعتبر را توضیح بده.','Predict types and outputs before running code and explain a syntax error and an invalid input.'),
  topics:[p('پیش‌بینی و اشکال‌زدایی','Prediction and debugging'),p('تبدیل رقم به عدد','Converting digits to a number')],
  prerequisite:p('اجرای فایل، input، print، strip، مقایسه و if ساده.','Running a file, input, print, strip, comparison, and basic if.'),
  backend:p('یک قرارداد ورودی محدود باعث می‌شود مسیر درست و پیام خطا از ابتدا مشخص باشند.','A narrow input contract makes both the happy path and error behavior predictable.'),
  studio:p('این تمرین مهارت دریافت ورودی StudioFlow را آماده می‌کند؛ محاسبهٔ ظرفیت جزو پروژه نیست.','This practices the input handling StudioFlow needs. The capacity calculator is a separate exercise.'),
  alternative:p('اگر تبدیل نامفهوم است، ابتدا با مقدار ثابت "2" و سپس با input تمرین کن.','If conversion is unclear, practice with the constant "2" before using input.'),
  steps:[
   step('تشخیص، ۴۵ دقیقه','Diagnostic, 45 minutes','برای سه کار بالا شاهد ثبت کن. برای print("Hi" سطر خطا را پیدا کن و نسخهٔ اصلاحی را اجرا کن.','Record evidence for the three diagnostic tasks above. Find the error in print("Hi" and run the corrected version.'),
   step('تمرین هدایت‌شده، ۶۰ دقیقه','Guided practice, 60 minutes','برنامهٔ نمونه را بخوان و برای مقدارهای 2، 0 و hi نتیجه را قبل از اجرا بنویس.','Read the example and predict its results for 2, 0, and hi before running it.'),
   step('تمرین مستقل و بازبینی، ۱۳۵ دقیقه','Independent practice and review, 135 minutes','نسخهٔ خودت را در capacity.py بنویس. جدول ورودی و خروجی را کامل کن، سپس دلیل استفاده نکردن از int مستقیم را توضیح بده.','Write your own capacity.py. Complete the input/output table and explain why you did not call int directly on unchecked input.'),
  ],
  task:p('ظرفیت مطالعه را از ساعت کامل به دقیقه تبدیل کن. فقط صفر تا ۹۹ ساعت بر اساس قرارداد رقم پذیرفته شود.','Convert whole study hours into minutes. Accept only 0 through 99 hours under the digit contract.'),
  input:p('"2"، " 15 "، "0"، "09"، "100"، "-1"، "1.5"، "text"، "".','"2", " 15 ", "0", "09", "100", "-1", "1.5", "text", "".'),
  expected:p('چهار حالت اول به‌ترتیب 120، 900، 0 و 540 دقیقه. بقیه پیام Enter 0 to 99 whole hours. بدون traceback.','The first four yield 120, 900, 0, and 540 minutes. All others show Enter 0 to 99 whole hours. without a traceback.'),
  hint:p('.isdecimal() رقم‌های ده‌دهی را می‌پذیرد. len تعداد کاراکترها را می‌دهد. and یعنی هر دو شرط برقرار باشند.','Use .isdecimal() for decimal digits. len counts characters. and means both conditions must be true.'),
  checks:[p('همهٔ حالت‌ها را اجرا کن و جدول رفتار واقعی و دلیل رد ورودی نامعتبر را ثبت کن.','Run all cases and record the actual behavior and the reason invalid inputs are rejected.')],
  pitfalls:[p('int("1.5") یک عدد اعشاری نمی‌خواند. قرارداد این تمرین فقط ساعت کامل است.','int("1.5") does not parse a decimal number. This exercise accepts whole hours only.')],
  code:`raw = input("Study hours: ").strip()
if raw.isdecimal() and len(raw) <= 2:
    print(f"{int(raw) * 60} minutes")
else:
    print("Enter 0 to 99 whole hours.")`,
  explanation:p('نمونه حد طول و رقم بودن را قبل از تبدیل می‌سنجد. صفر و 09 معتبرند؛ فاصلهٔ میانی، علامت منفی و نقطه بخشی از قرارداد نیستند.','The example checks the length and digits before conversion. Zero and 09 are valid. Internal whitespace, a minus sign, and a decimal point are outside the contract.'),
  readings:[readingList.intro],
 },
 'python-w01-main-project':{
  intro:[p('اولین نسخهٔ StudioFlow یک میز کار برای تعریف واژه‌های محصول است. کاربر فقط یک فرمان وارد می‌کند و برنامه پنج سطر واژه‌نامه را نشان می‌دهد. این نسخه هیچ رکورد یا فایل داده‌ای ذخیره نمی‌کند.','The first StudioFlow release is a small terminal workspace for defining product terms. The user enters one command and the program shows five glossary lines. This release stores no records or data files.'),p('فایل‌ها: main.py برای برنامه، README.md برای روش اجرا، و .gitignore با .venv/ و __pycache__/. در README تفاوت Project و Task را با دو نمونه توضیح بده. محیط مجازی روی دستگاه ساخته می‌شود و به مخزن اضافه نمی‌شود.','Files: main.py for the program, README.md for run instructions, and .gitignore with .venv/ and __pycache__/. In the README, distinguish Project from Task with two examples. Build the virtual environment locally and exclude it from Git.')],
  objective:p('یک CLI مستقل و یک commit محلی شامل کد و راهنمای اجرا تحویل بده.','Deliver a standalone CLI and a local commit containing its source and run instructions.'),
  topics:[p('واژه‌نامه، قرارداد فرمان و Git محلی','Glossary, command contract, and local Git')],
  prerequisite:p('درس هفتهٔ ۱، تمرین ورودی/خروجی و توانایی اجرای script. Git در همین پروژه تمرین می‌شود.','Week 1 lesson, input/output practice, and script execution. Git is practiced in this project.'),
  backend:p('تعریف واژه‌های مشترک قبل از ساخت مدل داده از تغییر معنی فیلدها در ادامه جلوگیری می‌کند.','Shared vocabulary before data modeling keeps field meanings stable as the project grows.'),
  studio:p('این مخزن پایهٔ پروژه‌های چهار هفته است؛ main.py در هفته‌های بعد رشد می‌کند.','This repository is the foundation for all four projects. main.py evolves in later weeks.'),
  alternative:p('اگر git commit نام و ایمیل خواست، تنظیمات را فقط برای همین مخزن ثبت کن. مخزن راه‌دور لازم نیست.','If git commit asks for a name and email, configure them for this repository only. A remote is unnecessary.'),
  steps:[
   step('طراحی و راه‌اندازی، ۶۰ دقیقه','Design and setup, 60 minutes','فایل‌ها را بساز. برای هر اصطلاح یک تعریف و مثال ساختگی بنویس. با git init مخزن را آماده کن.','Create the files. Write a definition and synthetic example for each term. Set up the repository with git init.'),
   step('پیاده‌سازی، ۱۲۰ دقیقه','Implementation, 120 minutes','نام برنامه را چاپ کن، فرمان را بخوان و تمیز کن. خروجی‌ها را طبق قرارداد مرتب کن.','Print the application name, read and clean the command, and order outputs according to the contract.'),
   step('تست، مستند و commit، ۱۲۰ دقیقه','Test, document, and commit, 120 minutes','glossary، " GLOSSARY " و help و ورودی خالی را اجرا کن. نتیجه را در README بنویس. git status، git add main.py README.md .gitignore، git commit -m "Add StudioFlow glossary CLI" و git log -1 را اجرا کن.','Try glossary, " GLOSSARY ", help, and blank input. Record results in README. Run git status, git add main.py README.md .gitignore, git commit -m "Add StudioFlow glossary CLI", and git log -1.'),
  ],
  task:p('برنامه نام StudioFlow و راهنمای فرمان را نمایش دهد. واژه‌نامه پنج سطر داشته باشد و هر سطر اصطلاح، تعریف و مثال داشته باشد.','Display the StudioFlow name and a command prompt. Provide five glossary lines, each with a term, definition, and example.'),
  input:p('glossary، " GLOSSARY "، help و ورودی خالی.','glossary, " GLOSSARY ", help, and blank input.'),
  expected:p('دو ورودی اول پنج سطر Project، Task، Status، Owner و Due date به‌ترتیب چاپ می‌کنند. دو ورودی دیگر Usage: enter glossary. می‌دهند و برنامه پایان می‌یابد.','The first two print Project, Task, Status, Owner, and Due date in that order. The other inputs show Usage: enter glossary. and exit.'),
  hint:p('از strip و lower برای یکنواخت کردن فرمان استفاده کن. printهای واژه‌نامه درون شاخهٔ glossary قرار می‌گیرند.','Use strip and lower to normalize the command. Put the glossary print statements inside the glossary branch.'),
  checks:[p('README دستور اجرا، نمونهٔ خروجی و شناسهٔ commit را در گزارش تحویل نشان می‌دهد. فایل‌های کد و راهنما در Git هستند و .venv در Git نیست.','Provide run instructions and sample output in README and reference the commit in your handoff. Git tracks source and README, with .venv excluded.')],
  pitfalls:[p('قبل از git add وضعیت فایل‌ها را بررسی کن. یک اجرای موفق جای حالت ورودی خالی را نمی‌گیرد.','Check the file list before git add. A successful run does not cover the blank-input case.')],
  code:`print("StudioFlow")
command = input("Command (glossary): ").strip().lower()
if command == "glossary":
    print("Project — workspace for production — Short Film")
    print("Task — piece of work — Create storyboard")
    print("Status — current state — todo")
    print("Owner — responsible person — Mina")
    print("Due date — target date — 2026-12-01")
else:
    print("Usage: enter glossary.")`,
  explanation:p('trim و lowercase فقط برای فرمان‌اند. متن واژه‌نامه در README و ترمینال قابل مقایسه است. تاریخ اینجا فقط یک رشتهٔ نمونه است.','Trimming and lowercasing apply only to the command. Compare the glossary in README and in the terminal. The date is just an example string.'),
  readings:[readingList.gitInit,readingList.git],
 },

};

const statusesCode='("todo", "in_progress", "done")';
const validateTitle=`def normalize_title(title: str) -> str:
    if not isinstance(title, str) or not title.strip():
        raise ValueError("title is required")
    return title.strip()`;

export const storageExample=`# storage.py — move the two dataclasses to models.py in your project.
from dataclasses import asdict, dataclass, field
import json
from pathlib import Path
from tempfile import NamedTemporaryFile

STATUSES = ("todo", "in_progress", "done")

@dataclass
class Task:
    id: int
    title: str
    status: str = "todo"

@dataclass
class Project:
    id: int
    name: str
    tasks: list[Task] = field(default_factory=list)

def check_id(value, seen, label):
    # bool is a subclass of int, so check the exact type.
    if type(value) is not int or value < 1 or value in seen:
        raise ValueError(f"Invalid or duplicate {label} ID.")
    seen.add(value)

def unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"Duplicate JSON key: {key!r}.")
        result[key] = value
    return result

def require_fields(record, fields, label):
    # Reject unknown fields so a round-trip cannot silently discard data.
    if not isinstance(record, dict) or set(record) != set(fields):
        raise ValueError(f"Unexpected or missing fields in {label}.")

def require_text(value, label):
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{label} must be nonblank text.")
    try:
        value.encode("utf-8")
    except UnicodeEncodeError as error:
        raise ValueError(f"{label} contains invalid Unicode.") from error

def read_projects(data):
    require_fields(data, ("projects",), "the root object")
    if not isinstance(data["projects"], list):
        raise ValueError("Expected a projects list.")
    projects = []
    project_ids, task_ids = set(), set()
    for row in data["projects"]:
        require_fields(row, ("id", "name", "tasks"), "project")
        if not isinstance(row["tasks"], list):
            raise ValueError("Expected a tasks list.")
        check_id(row["id"], project_ids, "project")
        name = row["name"]
        require_text(name, "Project name")
        project = Project(row["id"], name)
        for item in row["tasks"]:
            require_fields(item, ("id", "title", "status"), "task")
            check_id(item["id"], task_ids, "task")
            title, status = item["title"], item["status"]
            require_text(title, "Task title")
            if status not in STATUSES:
                raise ValueError("Invalid task status.")
            project.tasks.append(Task(item["id"], title, status))
        projects.append(project)
    return projects

def load_projects(path: Path) -> list[Project]:
    try:
        raw = path.read_text(encoding="utf-8")
    except FileNotFoundError:
        return []
    except UnicodeDecodeError as error:
        raise ValueError("Data file is not UTF-8.") from error
    if not raw.strip():
        raise ValueError("Data file is empty.")
    try:
        data = json.loads(raw, object_pairs_hook=unique_object)
    except json.JSONDecodeError as error:
        raise ValueError("Data file contains malformed JSON.") from error
    return read_projects(data)

def save_projects(path: Path, projects: list[Project]) -> None:
    data = {"projects": [asdict(project) for project in projects]}
    read_projects(data)
    payload = json.dumps(data, ensure_ascii=False, indent=2).encode("utf-8")
    pending = None
    try:
        with NamedTemporaryFile(dir=path.parent, suffix=".tmp", delete=False) as file:
            pending = Path(file.name)
            file.write(payload)
        # Close the temporary file first, including on Windows.
        pending.replace(path)
    finally:
        if pending is not None:
            pending.unlink(missing_ok=True)

def edit_projects(path, edit):
    """The CLI uses this entry point for every command that changes data."""
    projects = load_projects(path)
    edit(projects)
    save_projects(path, projects)
    return projects

def report_tasks(projects, requested_status):
    """Keep the Week 3 report contract, now using Project.tasks as its input."""
    if requested_status not in STATUSES:
        raise ValueError("Invalid report status.")
    groups = {status: [] for status in STATUSES}
    for project in projects:
        for task in project.tasks:
            groups[task.status].append(task.title)
    counts = {status: len(titles) for status, titles in groups.items()}
    return sorted(groups[requested_status]), counts, groups
`;

export const foundationRevisions:Record<string,Partial<FoundationGuide>>={
 'python-w02-lesson':{
  intro:[
   p('شرط یک پرسش با جواب True یا False است. 3 < 5 درست است؛ = مقدار می‌دهد و == مقایسه می‌کند. and به هر دو شرط نیاز دارد، or به دست‌کم یکی و not نتیجه را برعکس می‌کند. اگر چند شاخه داری، if/elif/else فقط اولین شاخهٔ درست را اجرا می‌کند. رشته و فهرست خالی در شرط False به حساب می‌آیند.','A condition answers True or False. 3 < 5 is true. Assignment uses = and comparison uses ==. and requires both conditions, or requires at least one, and not inverts a result. In if/elif/else, Python runs only the first matching branch. Empty strings and lists are false in a condition.'),
   p('for روی عضوهای یک مجموعه حرکت می‌کند؛ range(3) اعداد 0، 1 و 2 می‌دهد. while تا زمانی تکرار می‌کند که شرطش درست باشد. متغیر شرط را تغییر بده تا حلقه پایان یابد. break از حلقه خارج می‌شود و continue سراغ عضو بعدی می‌رود. برای هر حلقه بهتر است شمارنده را روی ورودی کوچک دستی دنبال کنی.','for walks through items. range(3) yields 0, 1, and 2. while repeats while its condition is true, so update the condition’s variable to end the loop. break exits the loop and continue moves to the next item. Trace the counter by hand on a short input before running.'),
   p('list برای ترتیب و چند عضو است، dict مقدار را با کلید پیدا می‌کند، tuple برای چند مقدار ثابت مناسب است و set عضویت و یکتایی را نگه می‌دارد. in روی dict به دنبال کلید می‌گردد. یک رشته هم دنباله است: "Edit"[0:2] برابر "Ed" است و حد پایانی در برش نمی‌آید.','A list holds multiple ordered items, a dict looks up values by key, a tuple suits a fixed sequence, and a set represents membership and uniqueness. in checks keys on a dict. A string is also a sequence: "Edit"[0:2] is "Ed" because the end index is excluded.'),
   p('فیلتر فقط عضوهای مطابق شرط را نگه می‌دارد. شمارش مقدار هر گروه را زیاد می‌کند و گروه‌بندی خود عضوها را جمع می‌کند. sorted فهرست تازه می‌سازد. برای مرتب‌سازی فهرست رکوردها تا هفتهٔ ۳ صبر کن؛ این هفته فقط فهرست رشته‌ها را مرتب کن. comprehension صرفاً پیش‌نمایش است؛ حلقهٔ واضح کافی است.','Filtering keeps only matching items. Counting increments a total per group, and grouping collects the actual items. sorted returns a new list. This week sort lists of strings. Record sorting can wait until Week 3. Comprehensions are an optional preview; explicit loops suffice.'),
  ],
  steps:[
   step('شرط، ۷۵ دقیقه','Conditions, 75 minutes','جدول تصمیم سه وضعیت را بنویس. برای چند شرط and/or و یک فهرست خالی خروجی را پیش‌بینی کن.','Write a three-status decision table. Predict results for several and/or conditions and an empty list.'),
   step('حلقه، ۹۰ دقیقه','Loops, 90 minutes','با for فهرست و range(3) را پیمایش کن. با while از 0 تا 2 بشمار و تغییر شمارنده را یادداشت کن.','Walk a list and range(3) with for. Count from 0 through 2 with while and record how the counter changes.'),
   step('ساختارهای داده، ۱۰۵ دقیقه','Collections, 105 minutes','رشته را برش بزن، یک رکورد dict بساز، با tuple وضعیت‌ها را تعریف کن و برای تکرار set بساز.','Slice a string, build a dict record, define statuses in a tuple, and use a set for duplicates.'),
   step('ردگیری و مرور، ۹۰ دقیقه','Tracing and review, 90 minutes','نمونه را با مقدار تکراری، نامعتبر و فهرست خالی اجرا کن. برای هر شرط و شمارنده یک جمله دلیل بنویس.','Run the example with a repeated, invalid, and empty input. Write one sentence explaining each check and counter.'),
  ],
  task:p('هدایت‌شده: قبل از اجرا، فهرست عنوان‌ها و شمارش را دستی پر کن. مستقل: گروه‌های وضعیت را با list بساز و برای وضعیت نامعتبر یک پیام ثبت کن.','Guided: trace the titles and counts before running. Independent: build status groups with lists and record one message for an invalid status.'),
  input:p('Storyboard/todo، Render/in_progress، Review/todo و یک رکورد blocked؛ سپس [].','Storyboard/todo, Render/in_progress, Review/todo, and one blocked record. Then try [].'),
  expected:p('شمارش مجاز 2/1/0، عنوان‌های مرتب Render، Review، Storyboard و پیام رد برای blocked. ورودی خالی فهرست خالی و سه شمارندهٔ صفر دارد.','Allowed counts are 2/1/0, sorted titles are Render, Review, Storyboard, and blocked produces one rejection message. Empty input gives an empty title list and three zero counts.'),
  explanation:p('شمارنده‌ها از صفر شروع می‌شوند. continue اجازه نمی‌دهد وضعیت ردشده به خروجی راه پیدا کند. sorted فقط نسخهٔ مرتب‌شدهٔ عنوان‌ها را می‌سازد.','The counters start at zero. continue keeps a rejected status out of the output. sorted only makes a sorted copy of the titles.'),
  code:`tasks = [
    {"title": "Storyboard", "status": "todo"},
    {"title": "Render", "status": "in_progress"},
    {"title": "Review", "status": "todo"},
    {"title": "Invalid", "status": "blocked"},
]
counts = {"todo": 0, "in_progress": 0, "done": 0}
titles = []
for task in tasks:
    status = task["status"]
    if status not in counts:
        print("Rejected:", status)
        continue
    counts[status] += 1
    titles.append(task["title"])
print(counts)
print(sorted(titles))`,
  readings:[readingList.loops,readingList.collections],
 },
 'python-w02-exercises':{
  intro:[p('از دادهٔ ساختگی برای صف بسته‌ها استفاده کن. مسئله را به سه قسمت تقسیم کن: پیش‌بینی مسیر تصمیم، اصلاح یک حلقه، و تولید گزارش برای یک فهرست کوچک. مجموعهٔ داده و قوانین این تمرین مستقل از پروژه‌اند.','Use synthetic package-queue data. Break the exercise into predicting a decision, fixing a loop, and reporting on a small list. The data and rules are separate from the project.'),p('خروجی گزارش باید تکرارپذیر باشد. set فقط یکتایی می‌دهد و ترتیب نمایش را تضمین نمی‌کند. برای نمایش مرتب از sorted استفاده کن.','The report should be reproducible. A set guarantees uniqueness, not display order. Use sorted for display.')],
  topics:[p('ردگیری، while و فیلتر گروهی','Tracing, while, and group filtering')],
  steps:[
   step('ردگیری، ۴۵ دقیقه','Trace, 45 minutes','برای range(0, 3) مقدارهای چاپ‌شده را بنویس و اجرا کن. برای status = "pending" شاخهٔ برنامه را پیش‌بینی کن.','Predict and run the values printed by range(0, 3). Predict which branch handles status = "pending".'),
   step('اشکال‌زدایی، ۶۰ دقیقه','Debug, 60 minutes','حلقه‌ای که از 0 آغاز می‌شود و شرط i < 3 دارد را روی کاغذ دنبال کن. اگر i تغییر نکند چه می‌شود؟ i += 1 را در جای درست قرار بده.','Trace a loop starting at 0 with condition i < 3 on paper. What happens if i never changes? Place i += 1 correctly.'),
   step('تمرین مستقل و ارزیابی، ۱۳۵ دقیقه','Independent practice and assessment, 135 minutes','از فهرست بسته‌ها فقط pending را جدا کن، شمارش هر شهر را بساز و نام شهرها را یکتا و مرتب چاپ کن. حالت خالی و status ناشناخته را بررسی کن.','Filter pending packages, count them by city, and print sorted unique city names. Check an empty list and an unknown status.'),
  ],
  task:p('گزارش بسته‌ها را با for و dict بساز. ورودی را تغییر نده. pending و sent معتبرند و فقط pending در گزارش می‌آید.','Create a package report using for and dict. Do not mutate input. pending and sent are valid, and the report counts pending only.'),
  input:p('Tehran/pending، Shiraz/sent، Tehran/pending، Tabriz/pending، Riga/unknown و سپس [].','Tehran/pending, Shiraz/sent, Tehran/pending, Tabriz/pending, Riga/unknown, then [].'),
  expected:p('شمارش Tehran=2 و Tabriz=1؛ شهرها [Tabriz, Tehran]؛ یک رکورد ردشده. برای []، شمارش خالی، شهرهای خالی و هیچ ردشدنی.','Counts Tehran=2 and Tabriz=1; cities [Tabriz, Tehran]; one rejected record. For [] all outputs are empty with no rejections.'),
  hint:p('اگر کلید شهر هنوز وجود ندارد، مقدار 0 قرار بده. سپس شمارنده را زیاد کن. قبل از شمارش status را بررسی کن.','If a city key is absent, initialize it to 0, then increment it. Check status before counting.'),
  checks:[p('پیش‌بینی حلقه و خروجی نمونه و خالی ثبت شده‌اند. فهرست ورودی دست‌نخورده می‌ماند.','Record the loop prediction and sample and empty outputs. The input list stays unchanged.')],
  explanation:p('sorted داده را دوباره مرتب نمی‌کند؛ یک فهرست تازه می‌سازد. برای گزارش بسته‌ها همین رفتار را برای نام شهرها استفاده کن.','sorted builds a new list rather than reordering the input. Use that behavior to report city names.'),
  readings:[readingList.sort,readingList.collections],
 },
 'python-w02-main-project':{
  intro:[
   p('در main.py همان مخزن، دو Project و چهار Task ساختگی بساز. Project فیلدهای id و name دارد؛ Task فیلدهای id، title، status و project_id. شناسه‌ها عدد صحیح مثبت و در مجموعهٔ مربوط یکتا باشند. نام و عنوان متن غیرخالی باشند. اتصال Task به Project با شناسه انجام می‌شود.','In main.py of the existing repository, seed two synthetic Projects and four Tasks. Project fields are id and name. Task fields are id, title, status, and project_id. IDs are positive integers and unique within their respective collections. Names and titles are nonblank text. Link each Task to a Project by ID.'),
   p('فرمان‌های list، report و quit را با یک while مدیریت کن. list پروژه‌ها و وظایف معتبر را نشان می‌دهد. report وضعیت درخواستی را می‌گیرد، عنوان‌های مطابق را مرتب می‌کند و سه شمارنده و گروه‌بندی وضعیت را نشان می‌دهد. داده‌ها پس از خروج از بین می‌روند.','Use a while loop for list, report, and quit. list shows Projects and accepted Tasks. report reads a requested status, shows matching titles in sorted order, and prints all three counters and status groups. Data disappears on exit.'),
  ],
  steps:[
   step('قرارداد و داده، ۶۰ دقیقه','Contract and fixtures, 60 minutes','دو فهرست dict و یک tuple برای سه وضعیت بساز. جدول Project ID و Task ID معتبر را به کمک set کنترل کن.','Create two lists of dictionaries and a tuple of the three statuses. Track accepted Project and Task IDs with sets.'),
   step('اعتبارسنجی و گزارش، ۱۵۰ دقیقه','Validation and reports, 150 minutes','برای هر نامزد اول وضعیت و والد را بسنج، سپس تکراری بودن شناسه. فقط رکورد کامل معتبر را اضافه کن. list و report را جدا امتحان کن.','For each candidate check status and parent first, then look for a duplicate ID. Append a record only after all checks pass. Try list and report separately.'),
   step('شاهد و بازبینی، ۹۰ دقیقه','Evidence and review, 90 minutes','برای دادهٔ معمول، تکراری، والد ناموجود، وضعیت نامعتبر و فهرست خالی transcript در README ثبت کن. یک دلیل برای انتخاب هر ساختار بنویس.','Record a transcript in README for normal data, duplicate IDs, a missing parent, an invalid status, and an empty list. Explain the reason for each collection choice.'),
  ],
  input:p('Projectهای 1 و 2؛ Taskهای 10/Edit/todo/1، 11/Render/in_progress/1، 12/Review/done/2 و 13/Audio/todo/2. نامزد ID=10، والد=99 و status=blocked را جدا امتحان کن.','Projects 1 and 2; Tasks 10/Edit/todo/1, 11/Render/in_progress/1, 12/Review/done/2, and 13/Audio/todo/2. Try a duplicate ID=10, parent=99, and status=blocked separately.'),
  expected:p('report با todo عنوان‌های Audio و Edit و شمارش 2/1/1 می‌دهد. هر نامزد نامعتبر دلیل رد جدا دارد و داده را تغییر نمی‌دهد. فهرست خالی، نتیجهٔ خالی و سه صفر می‌دهد.','report for todo shows Audio and Edit with counts 2/1/1. Each invalid candidate has a distinct rejection reason and leaves the data unchanged. An empty list gives no results and three zeros.'),
  checks:[p('دو Project و چهار Task معتبر دیده می‌شوند. تکرار Project و Task، والد ناموجود، وضعیت نامعتبر و فرمان ناشناخته جدا آزمایش و خروجی‌ها در README ثبت شده‌اند.','Two Projects and four valid Tasks are visible. Duplicate Project and Task IDs, missing parents, invalid status, and unknown commands are tested separately and documented in README.')],
  readings:[readingList.collections,readingList.sort],
 },
 'python-w03-lesson':{
  intro:[
   p('تابع یک کار نام‌دار است. def نام و پارامترها را معرفی می‌کند؛ آرگومان مقداری است که هنگام فراخوانی می‌دهیم. return مقدار را به فراخواننده می‌دهد، اما print فقط آن را نشان می‌دهد. نام ساخته‌شده درون تابع محلی است. در greet(name, greeting="Hello") مقدار پیش‌فرض فقط وقتی استفاده می‌شود که آرگومان دوم داده نشود.','A function is a named operation. def declares its name and parameters. Arguments are values supplied when calling it. return gives a result back to the caller, while print only displays it. A name defined inside a function is local. In greet(name, greeting="Hello"), the default applies only when the second argument is omitted.'),
   p('دو نام می‌توانند به یک فهرست یا dict اشاره کنند. تغییر درجا از مسیر یکی، برای دیگری هم دیده می‌شود. تابع خالص با ورودی یکسان همان نتیجه را می‌دهد و بیرون را تغییر نمی‌دهد. محاسبه را از نمایش جدا کن تا بتوانی مقدار بازگشتی را با assert بسنجی.','Two names may refer to the same list or dict. An in-place change through one name appears through the other. A pure function gives the same result for the same input and changes nothing outside it. Separate calculation from display so you can assert on the returned value.'),
   p('نشانهٔ str در امضای تابع نوع مورد انتظار را توضیح می‌دهد. Python آن را خودکار اجرا نمی‌کند. با isinstance و بررسی خالی بودن، قرارداد را اجرا کن. raise ValueError یعنی مقدار نامعتبر است. فقط در پوستهٔ CLI، try/except ValueError را بگذار تا پیام خوانا چاپ شود. except کلی، علت باگ‌های دیگر را پنهان می‌کند.','A str annotation documents the expected type. Python does not enforce it automatically. Use isinstance and a blank check to enforce the contract. Raise ValueError for rejected values. Use try/except ValueError at the CLI boundary for a readable message. Broad exception handling hides unrelated bugs.'),
   p('تست ابتدا ورودی و نتیجهٔ دقیق را مشخص می‌کند. برای مسیر موفق assert بنویس و برای خطای عمدی pytest.raises استفاده کن. حداقل یک حالت عادی، یک حالت مرزی و یک حالت نامعتبر داشته باش. شکست را عمداً ببین تا مطمئن شوی تست واقعاً اجرا می‌شود.','A test starts with a specific input and exact expectation. Use assert for success and pytest.raises for an expected exception. Cover at least one ordinary, boundary, and invalid case. Observe one deliberate failure to confirm the test actually runs.'),
  ],
  topics:[p('def، return، پارامتر و scope محلی','def, return, parameters, and local scope'),p('نوع، ValueError و آزمون مرزی','Types, ValueError, and boundary tests'),p('تابع خالص و جداسازی ورودی و خروجی','Pure functions and separation from I/O')],
  steps:[
   step('تابع و قرارداد، ۹۰ دقیقه','Functions and contracts, 90 minutes','یک تابع دارای return، یک آرگومان پیش‌فرض، یک فراخوانی positional و یک keyword بساز. نام محلی را از بیرون تابع امتحان کن.','Write a returning function with a default argument and call it once positionally and once by keyword. Try accessing a local name from outside.'),
   step('خلوص و تغییر داده، ۷۵ دقیقه','Purity and mutation, 75 minutes','یک dict را به دو نام بده و تغییر درجا را مشاهده کن. بعد با copy نسخهٔ جدید بساز و خروجی را مقایسه کن.','Give two names to one dict and observe an in-place change. Then make a copy and compare the results.'),
   step('خطا و نوع، ۹۰ دقیقه','Errors and types, 90 minutes','برای عنوان خالی و عدد ValueError ایجاد کن. نمایش خطا را به CLI بسپار.','Raise ValueError for a blank title and a number. Let the CLI display it.'),
   step('تست و مرور، ۱۰۵ دقیقه','Tests and review, 105 minutes','python -m pip install pytest را در .venv اجرا کن. نمونه را در test_title.py بگذار. python -m pytest -q را اجرا کن و یک assert را عمدی خراب و سپس اصلاح کن.','Install pytest with python -m pip install pytest in .venv. Put the example in test_title.py. Run python -m pytest -q, deliberately break one assertion, then fix it.'),
  ],
  task:p('هدایت‌شده: نمونهٔ نرمال‌سازی را اجرا کن. مستقل: تابعی بنویس که از یک فهرست وضعیت‌ها شمارش تازه بدهد و ورودی را تغییر ندهد.','Guided: run the normalization example. Independent: write a function that returns fresh counts from a list of statuses and leaves its input unchanged.'),
  input:p('" Edit "، " "، 3، ["todo", "done"] و [].','" Edit ", " ", 3, ["todo", "done"], and [].'),
  expected:p('Edit، ValueError برای دو ورودی بعدی، شمارش 1/0/1، و برای فهرست خالی سه صفر.','Edit, ValueError for the next two inputs, counts 1/0/1, and three zeros for an empty list.'),
  explanation:p('فراخوانی تابع از تست ورودی مستقیم می‌گیرد. assert مقدار بازگشتی را می‌سنجد و pytest.raises بررسی می‌کند که شاخهٔ نامعتبر واقعاً ValueError بدهد.','The test calls the function directly. assert checks its returned value, and pytest.raises confirms the invalid branch raises ValueError.'),
  code:'import pytest\n\n'+validateTitle+'\n\ndef test_normalize_title():\n    assert normalize_title(" Edit ") == "Edit"\n\ndef test_reject_blank_title():\n    with pytest.raises(ValueError, match="title is required"):\n        normalize_title("   ")\n',
  readings:[readingList.functions,readingList.errors,readingList.test],
 },
 'python-w03-exercises':{
  intro:[
   p('برای تمرین مستقل، صف اتاق جلسات را مدل کن. یاد می‌گیری تابعی که رکورد پیدا می‌کند با تابعی که رکورد تازه می‌سازد فرق دارد. شمارهٔ اتاق ممکن است وجود نداشته باشد و ظرفیت ممکن است پر شده باشد؛ هر حالت پیام و تست جدا دارد.','For independent practice, model a meeting-room booking queue. A lookup and a function that creates a new record serve different purposes. A room can be missing or full, and each failure needs its own message and test.'),
   p('قبل از نسخهٔ نهایی، یک تست بنویس که نشان دهد ورودی پس از رزرو عوض نشده است. با dict.copy یک کپی کم‌عمق بساز. در این تمرین فیلدهای اتاق فقط مقادیر ساده‌اند.','Before finalizing, write a test proving the input remains unchanged after booking. Use dict.copy for a shallow copy. Room fields in this exercise contain only simple values.'),
  ],
  steps:[
   step('خواندن نمونه، ۴۵ دقیقه','Read the example, 45 minutes','بدون اجرا نتیجهٔ ظرفیت 1، ظرفیت 0 و فهرست خالی را پیش‌بینی کن.','Predict what happens with capacity 1, capacity 0, and an empty list before running.'),
   step('کدنویسی، ۹۰ دقیقه','Code, 90 minutes','reserve(rooms, room_id) را بساز. جست‌وجو را با for انجام بده و بررسی نبودن اتاق را بعد از حلقه بگذار.','Implement reserve(rooms, room_id). Search with for and check for a missing room after the loop.'),
   step('تست و اشکال‌زدایی، ۱۰۵ دقیقه','Test and debug, 105 minutes','برای رزرو موفق، ظرفیت مرزی 0، شناسهٔ گمشده و عدم تغییر ورودی تست جدا بنویس. اول شکست و بعد نتیجهٔ پاس را ثبت کن.','Test success, boundary capacity 0, a missing ID, and no mutation separately. Record a failing test and then its passing run.'),
  ],
  task:p('reserve(rooms, room_id) یک dict جدید برگرداند و ظرفیت آن را یک واحد کم کند. اتاق ناموجود یا پر باید ValueError بدهد.','reserve(rooms, room_id) returns a new dict with capacity reduced by one. A missing or full room must raise ValueError.'),
  input:p('اتاق ID=1 با capacity=1، اتاق ID=2 با capacity=0، ID=99 و [].','Room ID=1 with capacity=1, room ID=2 with capacity=0, ID=99, and [].'),
  expected:p('رزرو ID=1 ظرفیت 0 می‌دهد و ورودی ظرفیت 1 می‌ماند. ID=2 با room is full و ID=99 یا [] با room not found رد می‌شوند.','Booking ID=1 yields capacity 0 and leaves the input at 1. ID=2 raises room is full, and ID=99 or [] raises room not found.'),
  hint:p('برای پیدا شدن رکورد return درون حلقه لازم است. خطای room not found پس از پایان حلقه قرار می‌گیرد.','Return inside the loop when found. Put room not found after the loop.'),
  checks:[p('چهار تست قابل اجرا هستند و تابع هیچ input، print یا دسترسی فایل ندارد.','All four cases have runnable tests. The function makes no input, print, or file calls.')],
  explanation:p('این نمونه فقط قرارداد کپی را جدا تمرین می‌دهد. تابع reserve باید جست‌وجو و خطاهای پر یا گمشده را هم اضافه کند.','This example isolates the copy contract. Your reserve function must add lookup and handle both full and missing rooms.'),
  code:`original = {"id": 1, "capacity": 1}
booked = original.copy()
booked["capacity"] -= 1
assert booked["capacity"] == 0
assert original["capacity"] == 1`,
  readings:[readingList.test,readingList.errors],
 },
 'python-w03-main-project':{
  intro:[
   p('در همان مخزن، studioflow_domain.py برای منطق، main.py برای CLI و test_domain.py برای pytest بساز. import تابع از فایل هم‌پوشه یعنی نام روی دیسک را بدون .py در دستور from studioflow_domain import normalize_title می‌آوری. این الگوی محدود import در همین پروژه آموزش داده می‌شود؛ ساخت بسته در هفتهٔ ۴ است.','In the same repository, use studioflow_domain.py for logic, main.py for CLI, and test_domain.py for pytest. A same-directory import names the file without .py: from studioflow_domain import normalize_title. This project introduces that limited import pattern. Package layout comes in Week 4.'),
   p('فیلدهای Task و وضعیت‌های هفتهٔ ۲ ثابت می‌مانند. normalize_title عنوان خالی یا غیررشته را رد می‌کند. create_task وضعیت و رابطهٔ والد معتبر را بررسی می‌کند. find_task رکورد را با ID پیدا می‌کند یا ValueError می‌دهد. change_status برای هر وضعیت مجاز یک نسخهٔ تازه برمی‌گرداند. گذار ممنوع تعریف نشده و تغییر نکردن وضعیت هم مجاز است.','Keep Week 2 fields and status names. normalize_title rejects blank or non-string titles. create_task checks status and a valid parent relationship. find_task looks up by ID or raises ValueError. change_status returns a copy with any allowed status. There are no forbidden transitions, and setting the same status is valid.'),
  ],
  steps:[
   step('جداسازی، ۶۰ دقیقه','Extract the domain, 60 minutes','مسیر list و report را ثابت نگه دار. از جدول دادهٔ قبلی برای بررسی رفتار قبل و بعد استفاده کن.','Keep list and report behavior. Reuse the previous input table to compare before and after.'),
   step('پیاده‌سازی، ۱۰۵ دقیقه','Implement, 105 minutes','normalize_title، validate_status، create_task، find_task، filter_tasks، count_statuses و change_status را کوچک نگه دار. در CLI فقط فرمان بگیر و ValueError را به پیام تبدیل کن.','Keep normalize_title, validate_status, create_task, find_task, filter_tasks, count_statuses, and change_status small. In the CLI, read commands and translate ValueError into a message.'),
   step('تست و تحویل، ۱۳۵ دقیقه','Test and deliver, 135 minutes','برای مسیر عادی، عنوان خالی، وضعیت نامعتبر، والد ناموجود، شناسه ناموجود، مجموعه خالی و عدم تغییر ورودی تست مستقل بنویس. python -m pytest -q را ثبت کن و تغییرات را commit کن.','Test the happy path, blank title, bad status, missing parent, missing ID, empty collection, and absence of mutation separately. Record python -m pytest -q and commit the changes.'),
  ],
  hint:p('یک تابع را در هر بار تغییر بده. با dict.copy تغییر status را روی نسخهٔ تازه اجرا کن. خطای ValueError را فقط در main.py مدیریت کن.','Change one function at a time. Use dict.copy so status changes affect a new record. Handle ValueError in main.py.'),
  checks:[p('CLI همچنان خروجی هفتهٔ ۲ را می‌دهد. حداقل هفت سناریوی مشخص در pytest پاس می‌شوند. منطق دامنه ورودی/خروجی ترمینال یا فایل ندارد.','The CLI still produces Week 2 results. At least seven named scenarios pass in pytest. Domain functions have no terminal or file I/O.')],
  explanation:p('این بخش از دامنه نحوهٔ اعتبارسنجی و تغییر غیرجهشی را نشان می‌دهد. CLI تابع را با رکورد یافته‌شده صدا می‌زند؛ پیدا نشدن شناسه باید در find_task خطای جداگانه بدهد.','This domain excerpt demonstrates validation and non-mutating updates. The CLI calls it with a found record, and find_task reports a missing ID separately.'),
  code:'VALID_STATUSES = '+statusesCode+'\n\n'+validateTitle+'\n\ndef validate_status(status: str) -> None:\n    if status not in VALID_STATUSES:\n        raise ValueError("invalid status")\n\ndef change_status(task: dict, status: str) -> dict:\n    validate_status(status)\n    changed = task.copy()\n    changed["status"] = status\n    return changed\n',
  readings:[readingList.functions,readingList.test],
 },
 'python-w04-lesson':{
  intro:[
   p('کلاس الگوی ساخت نمونه است. در class Task متد __init__ مقادیر اولیه را روی self، یعنی همان نمونه، می‌گذارد. task.title ویژگی نمونه است و task.rename("Edit") یک متد را صدا می‌زند. اگر متد را روی نمونه صدا بزنی، Python خود نمونه را به‌عنوان self می‌دهد.','A class is a template for creating instances. In class Task, __init__ puts initial values on self, the current instance. task.title is an attribute, and task.rename("Edit") calls a method. Calling through an instance passes that instance as self.'),
   p('وقتی کلاس بیشتر داده نگه می‌دارد، @dataclass از روی فیلدها __init__ و نمایش را می‌سازد. Project از چند Task مستقل تشکیل می‌شود؛ این رابطه composition است. field(default_factory=list) برای هر Project یک فهرست تازه می‌سازد. اگر هر دو پروژه به یک فهرست اشاره کنند، افزودن وظیفه به یکی در دیگری هم دیده می‌شود.','For classes that mainly hold data, @dataclass generates __init__ and a representation from fields. A Project contains independent Tasks, an example of composition. field(default_factory=list) creates a new list for each Project. If both projects share a list, adding a task through one also changes the other.'),
   p('ماژول یک فایل Python است. کد مدل را در models.py، دسترسی به فایل را در storage.py و ورودی/چاپ را در cli.py بگذار. فایل __init__.py پوشه را به‌عنوان بستهٔ معمولی مشخص می‌کند. از ریشه، python -m studioflow.cli را اجرا کن. با if __name__ == "__main__": فقط هنگام اجرا رابط را شروع کن تا import باعث دریافت ورودی نشود.','A module is a Python file. Put model code in models.py, file access in storage.py, and input/display in cli.py. An __init__.py file marks the directory as a regular package. Run python -m studioflow.cli from the root. Use if __name__ == "__main__": to start the interface only when run, so importing it never prompts for input.'),
   p('JSON رشته است؛ یک نمونهٔ کلاس مستقیماً JSON نمی‌شود. ابتدا asdict دادهٔ تو‌در‌تو می‌سازد، بعد dumps متن می‌دهد. loads برعکس عمل می‌کند و دادهٔ عادی می‌دهد. شکل و مقدار داده را بررسی کن، سپس نمونه‌ها را دوباره بساز. فایل غایب یعنی شروع، اما خالی، نحو خراب یا دادهٔ نامعتبر یعنی توقف بارگذاری و حفظ فایل.','JSON is text. A class instance is not directly JSON. Use asdict for nested plain data and dumps for text. loads reads plain data back. Validate its shape and values before rebuilding instances. A missing file means first use. Blank, malformed, or invalid data means stop loading and preserve the file.'),
  ],
  steps:[
   step('کلاس و شیء، ۹۰ دقیقه','Classes and objects, 90 minutes','ابتدا یک کلاس ساده با __init__ و rename بنویس و دو نمونه بساز. بعد همان فیلدها را با dataclass تعریف کن.','Write a simple class with __init__ and rename and create two instances. Then declare the same fields with a dataclass.'),
   step('ترکیب مدل و ماژول، ۹۰ دقیقه','Composition and modules, 90 minutes','نمونه را اجرا کن، Project دیگری بساز و استقلال tasks را امتحان کن. مدل‌ها را جدا و با import منتقل کن.','Run the example, create a second Project, and check tasks are independent. Move models to another file and import them.'),
   step('مسیر، متن و JSON، ۱۰۵ دقیقه','Paths, text, and JSON, 105 minutes','در مسیر تمرینی فقط فایل ساختگی UTF-8 بنویس و بخوان. asdict، dumps و loads را جدا اجرا کن. بعد ساخت مدل را دستی امتحان کن.','Write and read only synthetic UTF-8 text in a practice directory. Try asdict, dumps, and loads separately. Then rebuild the model explicitly.'),
   step('خطا و مرور، ۷۵ دقیقه','Failures and review, 75 minutes','جدول حالت فایل بساز: غایب، معتبر، خالی، JSON خراب و دادهٔ نامعتبر. پیش از پیاده‌سازی رفتار هر حالت را توضیح بده.','Write a file-state table: missing, valid, empty, malformed JSON, and invalid records. Explain the expected behavior of each before coding.'),
  ],
  explanation:p('دو Project پیش‌فرض از یک فهرست استفاده نمی‌کنند. asdict وظیفهٔ تو‌در‌تو را هم تبدیل می‌کند. نمونهٔ چاپ‌شده دقیقاً یک وظیفه را بازیابی می‌کند و Storyboard چاپ می‌شود. در تمرین مستقل، وظیفهٔ دوم را اضافه کن، همهٔ اعضای raw["tasks"] را بازسازی کن و انتظار دو وظیفه داشته باش.','The two default Projects do not share a list. asdict also converts the nested Task. The example restores exactly one task and prints Storyboard. In independent practice add the second task, rebuild every member of raw["tasks"], and expect two tasks.'),
  code:`from dataclasses import asdict, dataclass, field
import json

class Label:
    def __init__(self, title):
        self.title = title

    def rename(self, title):
        self.title = title

left = Label("Draft")
right = Label("Review")
left.rename("Edit")
assert left.title == "Edit" and right.title == "Review"

@dataclass
class Task:
    id: int
    title: str
    status: str = "todo"

@dataclass
class Project:
    id: int
    name: str
    tasks: list[Task] = field(default_factory=list)

first = Project(1, "Short Film")
second = Project(2, "Campaign")
first.tasks.append(Task(10, "Storyboard"))
assert second.tasks == []
raw = json.loads(json.dumps(asdict(first)))
task = raw["tasks"][0]
restored = Project(raw["id"], raw["name"])
restored.tasks.append(Task(task["id"], task["title"], task["status"]))
assert restored == first
print(restored.tasks[0].title)`,
  readings:[readingList.classes,readingList.modules,readingList.data,readingList.path,readingList.json],
 },
 'python-w04-exercises':{
  intro:[
   p('تمرین مستقل یک دفترچهٔ نام است، نه مدل کامل StudioFlow. از pathlib برای خواندن UTF-8 استفاده کن. json.loads می‌تواند با موفقیت هر نوع JSON را بخواند؛ پس معتبر بودن نحو به معنی معتبر بودن فهرست نام‌ها نیست.','This independent exercise is a small name list, separate from the full StudioFlow model. Read UTF-8 with pathlib. json.loads can successfully parse any JSON type, so valid syntax does not imply a valid list of names.'),
   p('tmp_path یک مسیر موقت و جدا برای هر تست است که pytest آن را با دیدن نام پارامتر آماده می‌کند. فایل خراب را در این پوشه بساز و قبل و بعد، bytes را مقایسه کن. فایل یادگیرنده یا StudioFlow را در تست استفاده نکن.','tmp_path is a separate temporary path for each test that pytest supplies when it sees the parameter name. Create a malformed file there and compare bytes before and after. Do not use real learner or StudioFlow files in tests.'),
  ],
  topics:[p('tmp_path، شکل داده و حفظ فایل','tmp_path, data shape, and file preservation')],
  steps:[
   step('نمونهٔ فایل، ۴۵ دقیقه','File example, 45 minutes','نمونه را با pytest اجرا کن. مسیر فایل را چاپ نکن؛ فقط نتیجه و محتوای خوانده‌شده را بررسی کن.','Run the example with pytest. Assert the result and content rather than displaying the path.'),
   step('پیاده‌سازی مستقل، ۹۰ دقیقه','Independent implementation, 90 minutes','read_names(path) را بساز. فقط FileNotFoundError را به [] تبدیل کن. JSON خالی، نحو خراب و ساختار نامعتبر باید پیام جدا بدهند.','Implement read_names(path). Only FileNotFoundError produces []. Blank data, bad syntax, and a bad structure need distinct messages.'),
   step('تست و تحلیل، ۱۰۵ دقیقه','Test and analyze, 105 minutes','برای هر حالت فایل تست جدا بنویس و در حالت خطا bytes فایل را مقایسه کن. یک تفاوت JSON معتبر با دادهٔ معتبر را توضیح بده.','Write an isolated test for each file state and compare bytes on failures. Explain one difference between valid JSON and valid application data.'),
  ],
  task:p('read_names(path) فقط فهرست رشته‌های غیرخالی برگرداند. خواندن هیچ فایلی را تغییر ندهد.','read_names(path) returns only a list of nonblank strings. Reading never modifies a file.'),
  input:p('غایب، ["Mina", "Sara"]، []، فایل فقط فاصله، "[" و [1] یا {"name":"Mina"}.','Missing, ["Mina", "Sara"], [], whitespace-only, "[", and [1] or {"name":"Mina"}.'),
  expected:p('غایب و [] نتیجهٔ []; دو نام بدون تغییر؛ سه دستهٔ خطا با پیام قابل تشخیص. فایل در خطا باید بدون تغییر بماند.','Missing and [] return []; valid names are unchanged; the three failure categories have distinguishable messages. Error cases preserve the file.'),
  hint:p('قبل از json.loads، متن خالی را جدا بررسی کن. بعد از تبدیل با isinstance نوع list و نوع هر عضو را بسنج.','Check for blank text before json.loads. Then use isinstance on the list and every entry.'),
  checks:[p('حالت‌های معتبر، غایب، خالی، خراب و شکل نامعتبر هرکدام تست جدا دارند؛ هیچ فایل واقعی درگیر نیست.','Valid, missing, empty, malformed, and invalid-shape cases each have isolated tests. No real files are used.')],
  explanation:p('tmp_path اجازه می‌دهد بدون دست زدن به فایل‌های برنامه، رفتار JSON معتبر و محتوای فایل را بررسی کنی.','tmp_path lets you test valid JSON and file contents without touching application files.'),
  code:`import json

def test_valid_names(tmp_path):
    path = tmp_path / "names.json"
    path.write_text('["Mina", "Sara"]', encoding="utf-8")
    assert json.loads(path.read_text(encoding="utf-8")) == ["Mina", "Sara"]`,
  readings:[readingList.tmp,readingList.json],
 },
 'python-w04-main-project':{
  intro:[
   p('نسخهٔ هفتهٔ ۳ را به studioflow/__init__.py، models.py، storage.py و cli.py تقسیم کن. tests/test_models.py و tests/test_storage.py و README.md را اضافه کن. Task مستقل است و والد آن در فهرست Project.tasks مشخص می‌شود. هنگام تبدیل رکوردهای هفتهٔ ۳، project_id را برای پیدا کردن والد استفاده کن و در فایل جدید دوباره ذخیره نکن.','Split Week 3 into studioflow/__init__.py, models.py, storage.py, and cli.py. Add tests/test_models.py, tests/test_storage.py, and README.md. Task is independent, and its parent is represented by membership in Project.tasks. When converting Week 3 records, use project_id to find the parent and omit it from the new file.'),
   p('قرارداد فایل: {"projects":[{"id":1,"name":"Film","tasks":[{"id":10,"title":"Edit","status":"todo"}]}]}. هر Project و Task شناسهٔ صحیح مثبت دارند. شناسهٔ Project بین Projectها و شناسهٔ Task بین همهٔ Taskها یکتا است. نام و عنوان غیرخالی‌اند و فقط سه وضعیت هفتهٔ ۲ مجازند.','The file contract is {"projects":[{"id":1,"name":"Film","tasks":[{"id":10,"title":"Edit","status":"todo"}]}]}. Project and Task IDs are positive integers. Project IDs are unique among Projects and Task IDs across all Tasks. Names and titles are nonblank, and only the three Week 2 statuses are valid.'),
   p('CLI پنج فرمان دارد: list، report، add-project، add-task و quit. report همان قرارداد هفتهٔ ۳ را با پیمایش Project.tasks حفظ می‌کند: عنوان‌های مرتبِ وضعیت درخواستی، شمارش و گروه‌های هر سه وضعیت. add-project شناسه و نام و add-task شناسهٔ والد، شناسه و عنوان را می‌گیرد و وضعیت todo می‌گذارد. هر افزودن را از edit_projects عبور بده تا بارگذاری، تغییر و ذخیره به‌ترتیب انجام شوند.','The CLI has five commands: list, report, add-project, add-task, and quit. report keeps Week 3’s contract by traversing Project.tasks: sorted titles for the requested status, plus counts and groups for all three statuses. add-project reads an ID and name. add-task reads a parent ID, task ID and title, then defaults to todo. Route every addition through edit_projects to load, edit, and save in that order.'),
   p('فایل غایب به معنی [] و شروع بدون فایل است. JSON معتبر مطابق قرارداد به‌طور کامل بازیابی می‌شود. فایل خالی، نحو خراب، کلید تکراری، متن غیرقابل کدگذاری UTF-8، فیلد اضافه یا غایب و دادهٔ نامعتبر باید بدون تغییر بایت‌ها رد شوند. قرارداد بسته است: ریشه فقط projects، هر Project فقط id/name/tasks و هر Task فقط id/title/status دارد؛ فیلد ناشناخته را حذف نکن.','A missing file is empty state without creating a file. Valid JSON matching the contract restores all records. Reject blanks, malformed syntax, duplicate keys, text that cannot encode as UTF-8, unexpected or missing fields, and invalid data without changing the bytes. The schema is closed: the root has projects, each Project has id/name/tasks, and each Task has id/title/status. Never discard unknown data.'),
  ],
  objective:p('دو پروژه و وظایفشان را پس از دو اجرای جدا بازیابی کن و نشان بده ورودی خراب باعث بازنویسی فایل نمی‌شود.','Recover two projects and their tasks after separate CLI launches, and demonstrate invalid input never triggers a file overwrite.'),
  topics:[p('مدل مستقل و composition','Independent models and composition'),p('حالت‌های فایل و ذخیرهٔ محافظت‌شده','File states and guarded writes')],
  steps:[
   step('مدل و قرارداد، ۴۵ دقیقه','Models and contract, 45 minutes','dataclassها را از نمونه بردار، در models.py قرار بده و استقلال فهرست‌ها را تست کن.','Move the example dataclasses into models.py and test that the lists are independent.'),
   step('ذخیره و CLI، ۷۵ دقیقه','Storage and CLI, 75 minutes','نمونهٔ storage را با import مدل‌ها جدا کن. برای list و report بارگذاری کن؛ برای افزودن یک تابع تغییر به edit_projects بده. در CLI پس از ValueError یا OSError پیام بده و متوقف شو. توضیح بده چرا payload پیش از نوشتن کدگذاری می‌شود و فایل موقت باید هم‌مسیر مقصد باشد.','Move storage into its own module and import the models. Load for list and report, and pass an edit function to edit_projects for an addition. At the CLI boundary, display ValueError or OSError and stop. Explain why the payload is encoded before writing and why the temporary file is in the destination directory.'),
   step('تست و تحویل، ۶۰ دقیقه','Test and deliver, 60 minutes','پیش از اجرا نتیجهٔ هر خطا را پیش‌بینی کن. با دادهٔ ساختگی مسیر edit_projects یا فرمان افزودن را برای هر فایل نامعتبر و یک خطای replace آزمون کن. بایت‌ها را قبل و بعد مقایسه کن. سپس report را پس از دو اجرای CLI مقایسه کن.','Predict each failure before running. With synthetic data, test edit_projects or the add command against each invalid file and a simulated replace failure. Compare bytes before and after. Then compare the report across two CLI launches.'),
   step('مرور و جبران، ۱۲۰ دقیقه','Review and catch-up, 120 minutes','۲۰ دقیقه خودارزیابی، ۸۰ دقیقه روی یک یا دو خروجی ناقص ماه، ۲۰ دقیقه بازآزمایی و ثبت شواهد. قابلیت تازه اضافه نکن.','Spend 20 minutes self-assessing, 80 minutes closing one or two gaps from this month, and 20 minutes rerunning and recording evidence. Add no new feature.'),
  ],
  task:p('نسخهٔ چندپروژه‌ای را با فرمان‌های مشخص‌شده بساز. تحویل شامل ساختار پوشه‌ها، اجرا از ریشه، تست‌ها و شاهد حفظ فایل نامعتبر است.','Build the multi-project release with the specified commands. Deliver the module layout, run instructions, tests, and evidence of preserving invalid files.'),
  input:p('دو Project و چند Task؛ فایل غایب، معتبر، صفر بایت، {، {"projects":[]}، {"projects":[{"id":true,"name":"Film","tasks":[]}]}، وضعیت نامعتبر، ID تکراری و والد ناموجود.','Two Projects and multiple Tasks; missing, valid, zero-byte, {, {"projects":[]}, {"projects":[{"id":true,"name":"Film","tasks":[]}]}, invalid status, duplicate ID, and missing parent.'),
  expected:p('دو اجرای CLI دادهٔ یکسان می‌بینند. غایب و فهرست معتبر خالی‌اند. ورودی خراب با پیام جدا پایان می‌یابد و bytes دست‌نخورده‌اند. افزودن نامعتبر وضعیت موجود را تغییر نمی‌دهد.','Two CLI launches see the same data. Missing and an explicitly empty list yield empty state. Invalid files halt with distinct messages and unchanged bytes. Rejected additions leave existing state unchanged.'),
  hint:p('load فقط می‌خواند؛ edit_projects هرگز پس از شکست load به تابع تغییر یا save نمی‌رسد. با tmp_path آزمایش کن و برای شبیه‌سازی خطای جایگزینی از monkeypatch روی Path.replace استفاده کن. برای تغییر نیازمندی، یک گروه report تازه برای پروژهٔ انتخاب‌شده طراحی کن و ابتدا تست آن را بنویس.','load only reads. After a failed load, edit_projects never reaches the edit function or save. Use tmp_path and monkeypatch Path.replace to simulate replacement failure. For a requirement change, design a report restricted to one selected Project and write its test first.'),
  checks:[
   p('شاهد تحویل: پیش‌بینی نتیجه، دلیل انتخاب مدل تو‌در‌تو، مقایسهٔ report، round-trip چندپروژه‌ای و تست حفظ بایت در خطاهای بارگذاری و ذخیره. یک تغییر نیازمندی را با تست جدا ثبت کن.','Evidence includes failure predictions, the rationale for nested models, report comparison, a multiple-project round-trip, and tests proving byte preservation on load and save failure. Record one requirement change with a separate test.'),
   p('README شامل python -m studioflow.cli و python -m pytest -q، نمونهٔ JSON و شاهد دو اجرای متوالی است.','README includes python -m studioflow.cli and python -m pytest -q, a JSON sample, and evidence from two separate CLI launches.'),
  ],
  pitfalls:[p('هرگز پس از خطای load، مقدار [] را جایگزین نکن و save نزن. فایل معتبر خالی {"projects":[]} با فایل صفر بایت فرق دارد.','Never replace a load error with [] and continue saving. Valid empty data {"projects":[]} differs from a zero-byte file.'),p('این نمونه برای CLI تک‌کاربره است. جایگزینی پس از نوشتن کامل، خطای عادی ذخیره را از فایل موجود جدا می‌کند؛ هم‌زمانی چند نویسنده و دوام در قطع برق بخشی از قرارداد نیست.','This example is for a single-user CLI. Replacing only after a complete write protects the original file on ordinary save failures. Concurrent writers and power-loss durability are outside the contract.')],
  explanation:p('نمونهٔ ذخیره‌سازی آماده است تا زمان پروژه صرف ترکیب ماژول‌ها و تست شود. read_projects پیش از ساخت مدل شکل و مقدار را می‌سنجد. unique_object تکرار کلید را پیش از تبدیل جفت‌ها به dict می‌گیرد. payload کامل پیش از نوشتن کدگذاری می‌شود. فایل موقت هم‌مسیر بعد از بسته‌شدن جایگزین مقصد می‌شود؛ در خطا فایل موقت پاک می‌شود و فایل اصلی دست‌نخورده می‌ماند.','The storage scaffold leaves project time for connecting modules and testing. read_projects checks shape and values before constructing each model. unique_object checks raw key pairs before a dict can discard duplicates. Encode the full payload before writing. Close the temporary file in the same directory before replacing the destination. On failure, remove the temporary file and leave the original intact.'),
  code:storageExample,
  readings:[readingList.modules,readingList.data,readingList.json,readingList.tmp],
 },
 'python-w04-mini-project':{
  steps:[
   step('ساخت نمونه، ۱۵ دقیقه','Create a fixture, 15 minutes','یک sample.log ساختگی بساز: سه INFO، دو ERROR، یک خط خالی، یک INFO بدون پیام و یک DEBUG.','Create a synthetic sample.log: three INFO lines, two ERROR lines, one blank, one INFO without a message, and one DEBUG.'),
   step('شمارش، ۳۰ دقیقه','Count, 30 minutes','با split(maxsplit=1) سطح و پیام را جدا کن. فقط INFO و ERROR دارای پیام معتبرند. برای شمارش از dict ساده استفاده کن.','Use split(maxsplit=1) to separate level and message. Only INFO and ERROR with a message are accepted. Count with a plain dict.'),
   step('شاهد، ۱۵ دقیقه','Evidence, 15 minutes','خروجی را با INFO=3 ERROR=2 malformed=3 مقایسه کن. اجرای برنامه نباید bytes فایل ورودی را تغییر دهد.','Compare output with INFO=3 ERROR=2 malformed=3. Running the program must not change input bytes.'),
  ],
  code:`from pathlib import Path

counts = {"INFO": 0, "ERROR": 0}
malformed = 0
for line in Path("sample.log").read_text(encoding="utf-8").splitlines():
    parts = line.split(maxsplit=1)
    if len(parts) != 2 or parts[0] not in counts:
        malformed += 1
    else:
        counts[parts[0]] += 1
print(f"INFO={counts['INFO']} ERROR={counts['ERROR']} malformed={malformed}")`,
  readings:[readingList.path],
 },
};

type SharedGuideFields=Pick<FoundationGuide,'prerequisite'|'backend'|'studio'|'alternative'|'pitfalls'>;
const week2:SharedGuideFields={
 prerequisite:p('اجرای اسکریپت، کار با رشته و شرط ساده از هفتهٔ ۱.','Running a script, working with strings, and a basic condition from Week 1.'),
 backend:p('پیمایش و انتخاب رکورد پایهٔ گزارش‌گیری روی داده‌هاست.','Traversing and selecting records is the basis of reporting on data.'),
 studio:p('StudioFlow از همین الگوها برای انتخاب وظیفه و گزارش وضعیت استفاده می‌کند.','StudioFlow uses these patterns to select tasks and report statuses.'),
 alternative:p('اول حلقه و شرط را جدا اجرا کن، سپس روی دادهٔ چندرکوردی آزمایش کن.','Run the loop and the condition separately before combining them on several records.'),
 pitfalls:[p('خروجی خالی را قبل از دسترسی به عنصر اول بررسی کن. هنگام پیمایش رکوردها، فهرست اولیه را تغییر نده.','Check for an empty result before accessing its first item. Do not modify the source list while traversing it.')],
};
const week3:SharedGuideFields={
 prerequisite:p('فهرست، دیکشنری، شرط و حلقه از هفتهٔ ۲.','Lists, dictionaries, conditions, and loops from Week 2.'),
 backend:p('جداکردن قواعد، تست رفتار را بدون ترمینال یا محیط اجرا ممکن می‌کند.','Separating domain rules allows behavior to be tested without a terminal.'),
 studio:p('وظایف StudioFlow با توابع کوچک تغییر می‌کنند و اعتبارسنجی قابل آزمون می‌شود.','Small functions update StudioFlow tasks and make validation testable.'),
 alternative:p('ابتدا نمونهٔ تک‌تابعی را با assert اجرا کن و سپس تست خطا را اضافه کن.','Start with one function and assert on its result, then add the error case.'),
 pitfalls:[p('روی dict ورودی تغییر درجا نده؛ type hint جای بررسی نوع نیست.','Avoid mutating the input dict in place. A type hint does not replace a runtime check.')],
};
const week4:SharedGuideFields={
 prerequisite:p('ساختارهای داده، توابع، ValueError و pytest از هفته‌های ۲ و ۳.','Collections, functions, ValueError, and pytest from Weeks 2 and 3.'),
 backend:p('خواندن و بررسی دادهٔ محلی همان تفکیک مرز ورودی و مدل را تمرین می‌دهد که در سرویس‌ها هم لازم است.','Reading and validating local data practices the same separation of input boundaries and models used in services.'),
 studio:p('StudioFlow برای نخستین بار داده را بین اجراهای جدا نگه می‌دارد.','StudioFlow keeps data across separate runs for the first time.'),
 alternative:p('اول یک round-trip کوچک در مسیر موقت اجرا کن و بعد CLI را وصل کن.','Run a small round-trip in a temporary directory before wiring up the CLI.'),
 pitfalls:[p('فایل خالی، فایل غایب و JSON معتبر خالی سه حالت متفاوت‌اند. برای تست فایل واقعی استفاده نکن.','An empty file, a missing file, and valid JSON with no records are distinct. Avoid using real files in tests.')],
};

const inheritedFields:Record<string,Partial<FoundationGuide>>={
 'python-w02-lesson':{
  ...week2,
  objective:p('شرط‌ها، حلقه‌ها و مجموعه‌ها را در یک گزارش کوچک به‌کار ببر و انتخاب ساختار را توضیح بده.','Use conditions, loops, and collections in a short report and explain the choice of data structure.'),
  topics:[p('مقایسه، if/elif/else و عملگرهای منطقی','Comparisons, if/elif/else, and logical operators'),p('for، while، رشته و مجموعه‌ها','for, while, strings, and collections'),p('فیلتر، شمارش، گروه‌بندی و مرتب‌سازی','Filtering, counting, grouping, and sorting')],
  hint:p('برای گروه‌بندی یک dict بساز که مقدار هر کلید یک list باشد. پس از بررسی وضعیت، عنوان را به فهرست همان کلید اضافه کن.','For grouping, use a dict whose values are lists. After checking the status, append the title to the list for that key.'),
  checks:[p('حلقهٔ while پایان می‌یابد و شمارش، رد وضعیت نامعتبر و ورودی خالی با انتظار برابر است.','The while loop terminates and the counts, rejected status, and empty-input behavior match predictions.')],
 },
 'python-w02-exercises':{
  ...week2,
  objective:p('یک حلقه را اشکال‌زدایی کن و گزارش بسته‌ها را با فیلتر و شمارش بساز.','Debug a loop and build a filtered package count.'),
  code:`cities = ["Tehran", "Tabriz", "Tehran"]
ordered = sorted(set(cities))
print(ordered)
print(cities)`,
 },
 'python-w02-main-project':{
  ...week2,
  objective:p('داده‌های Project و Task را در حافظه مدل کن و یک گزارش قابل تکرار تحویل بده.','Model in-memory Project and Task data and deliver a reproducible report.'),
  topics:[p('رابطهٔ والد، ID یکتا و گزارش','Parent relationships, unique IDs, and reports')],
  task:p('پروژهٔ هفتهٔ ۱ را با list، report و quit گسترش بده و قرارداد چهار Task معتبر را در README ثبت کن.','Extend Week 1 with list, report, and quit and document the four valid Task records in README.'),
  hint:p('اول IDهای Project را در set ثبت کن. برای هر Task شرط‌ها را به‌ترتیب بررسی کن و فقط پس از قبولی، ID را به set اضافه کن.','Record Project IDs in a set first. Check each Task in order and add its ID to the set only after acceptance.'),
  code:`valid_project_ids = {1, 2}
valid_statuses = ("todo", "in_progress", "done")
accepted_ids = set()
accepted_tasks = []
candidates = [
    {"id": 10, "title": "Edit", "status": "todo", "project_id": 1},
    {"id": 10, "title": "Duplicate", "status": "todo", "project_id": 1},
    {"id": 11, "title": "Unknown parent", "status": "todo", "project_id": 99},
]
for task in candidates:
    if task["project_id"] not in valid_project_ids:
        print("Rejected: unknown project")
    elif task["status"] not in valid_statuses:
        print("Rejected: invalid status")
    elif task["id"] in accepted_ids:
        print("Rejected: duplicate ID")
    else:
        accepted_ids.add(task["id"])
        accepted_tasks.append(task)
print(len(accepted_tasks))`,
  explanation:p('این قطعه فقط پذیرش رکوردها را نشان می‌دهد. ID تکراری و والد ناموجود دلیل رد جدا دارند و فقط یک Task پذیرفته می‌شود. گزارش و حلقهٔ فرمان بخش تحویل‌اند.','This excerpt isolates record acceptance. A duplicate ID and missing parent have different rejection reasons, and only one task is accepted. The report and command loop are deliverables.'),
 },
 'python-w03-lesson':{
  ...week3,
  objective:p('یک تابع دارای قرارداد روشن و دو تست مستقل برای مقدار معتبر و نامعتبر بنویس.','Write a function with a clear contract and two independent tests for valid and invalid inputs.'),
  hint:p('با مقدار ثابت و assert شروع کن. بعد pytest.raises را برای خطای مورد انتظار اضافه کن.','Start with a known value and assert. Then add pytest.raises for the expected error.'),
  checks:[p('شرح return و print، تست خطا و موفقیت و یک اجرای مستقل ثبت شده است.','Record an explanation of return versus print, failure and success tests, and one independent run.')],
 },
 'python-w03-exercises':{
  ...week3,
  objective:p('تابع جست‌وجو و رزرو را با تست موفقیت، ظرفیت مرزی و شناسهٔ غایب پیاده کن.','Implement and test room lookup and booking for success, boundary capacity, and missing IDs.'),
  topics:[p('جست‌وجو، عدم تغییر داده و تست مرزی','Lookup, non-mutation, and boundary testing')],
 },
 'python-w03-main-project':{
  ...week3,
  objective:p('منطق StudioFlow را بدون تغییر رفتار گزارش از CLI جدا کن و با pytest بسنج.','Separate StudioFlow logic from the CLI while preserving report behavior, then test it with pytest.'),
  topics:[p('قرارداد تابع، دامنهٔ مستقل و تست‌های پذیرش','Function contracts, independent domain logic, and acceptance tests')],
  task:p('رفتار list و report را حفظ کن و اعتبارسنجی و تغییر status را در توابع خالص قابل آزمون بنویس.','Keep list and report behavior and implement validation and status updates in testable pure functions.'),
  input:p('عنوان " Edit " یا خالی، وضعیت blocked، والد=99، شناسهٔ غایب، todo → done، و فهرست خالی.','Title " Edit " or blank, blocked status, parent=99, missing ID, todo → done, and an empty list.'),
  expected:p('Edit پاک‌سازی می‌شود؛ ورودی نامعتبر، والد و ID ناموجود ValueError می‌دهند. تغییر موفق dict تازه با done می‌دهد و شمارش خالی سه صفر است.','Edit is normalized, and invalid input, missing parent, or missing ID raises ValueError. A valid change returns a new dict with done, and an empty input yields three zero counts.'),
 },
 'python-w04-lesson':{
  ...week4,
  objective:p('دو نمونهٔ مستقل بساز و مدل تو‌در‌تو را به JSON و دوباره به مدل تبدیل کن.','Create two independent instances and round-trip a nested model through JSON.'),
  topics:[p('کلاس، self، متد و composition','Classes, self, methods, and composition'),p('ماژول، pathlib و JSON','Modules, pathlib, and JSON')],
  task:p('هدایت‌شده: نمونه را اجرا و علت استقلال فهرست‌ها را توضیح بده. مستقل: دو وظیفه در یک Project ذخیره و بازسازی کن و جدول حالت فایل را بنویس.','Guided: run the example and explain independent lists. Independent: persist and reconstruct a Project with two tasks and write the file-state table.'),
  input:p('دو پروژهٔ Film و Campaign، دو Task در Film، و JSON تولیدشده از همان داده.','Film and Campaign projects, two Tasks in Film, and JSON produced from that data.'),
  expected:p('Film هر دو Task را بازیابی می‌کند و Campaign خالی می‌ماند. در جدول، فایل غایب و فایل خراب رفتار متفاوت دارند.','Film restores both Tasks and Campaign stays empty. The state table distinguishes missing from corrupt files.'),
  hint:p('بعد از loads، برای هر dict در tasks یک Task جدا بساز.','After loads, rebuild one Task per dict in tasks.'),
  checks:[p('علت self و default_factory توضیح داده شده و round-trip دو وظیفه و جدول پنج حالت ثبت شده‌اند.','Explain self and default_factory and record a two-task round-trip and a five-state file table.')],
 },
 'python-w04-exercises':{
  ...week4,
  objective:p('برای رفتارهای متفاوت فایل UTF-8 و شکل JSON با pytest تست ایزوله بساز.','Use pytest to isolate tests for different UTF-8 file states and JSON shapes.'),
  studio:p('همین الگوی تست ایزوله در storage پروژهٔ StudioFlow به کار می‌رود.','The same isolated testing pattern transfers to StudioFlow storage.'),
 },
 'python-w04-main-project':week4,
 'python-w04-mini-project':{
  ...week4,
  intro:[p('مینی‌پروژهٔ اختیاری ۶۰ دقیقه است و در ۹۰۰ دقیقهٔ هفته حساب نمی‌شود. یک فایل متنی ساختگی را فقط بخوان و تعداد خط‌های INFO و ERROR و نامعتبر را گزارش کن.','This optional 60-minute mini-project is outside the 900-minute core. Read a synthetic text file and report counts of INFO, ERROR, and malformed lines.'),p('اولین کلمه سطح است. بقیهٔ خط پیام است و می‌تواند فاصله داشته باشد. خط خالی، سطح نامعتبر یا پیام غایب همگی در شمارندهٔ نامعتبر قرار می‌گیرند.','The first word is the level. The rest is the message, which may contain spaces. Blank lines, unknown levels, and absent messages count as malformed.')],
  objective:p('از یک فایل ساختگی، گزارشی ثابت و قابل آزمون بساز.','Produce a deterministic, testable report from a synthetic file.'),
  topics:[p('pathlib، split و شمارش','pathlib, split, and counting')],
  studio:p('فعالیت از مدل‌ها و فایل StudioFlow مستقل است و تیک یا پیشرفت پروژه را تغییر نمی‌دهد.','This activity is independent of StudioFlow models and files and does not affect project completion.'),
  task:p('sample.log ساختگی را بخوان و تعداد INFO، ERROR و سطر خراب را چاپ کن.','Read synthetic sample.log and print counts for INFO, ERROR, and malformed lines.'),
  input:p('سه سطر INFO، دو ERROR، یک خط خالی، یک INFO بدون پیام و یک DEBUG.','Three INFO lines, two ERROR lines, one blank line, one INFO without a message, and one DEBUG.'),
  expected:p('INFO=3 ERROR=2 malformed=3 و فایل ورودی بدون تغییر می‌ماند.','INFO=3 ERROR=2 malformed=3 and the input file is unchanged.'),
  hint:p('پیش از parts[0] طول parts را بسنج. split با maxsplit=1 پیام را یک‌تکه نگه می‌دارد.','Check the length of parts before using parts[0]. split with maxsplit=1 keeps the full message together.'),
  checks:[p('اسکریپت، فایل ساختگی و خروجی ثبت‌شده تحویل داده شده‌اند؛ انجام ندادن این فعالیت مانع تکمیل هفته نیست.','Deliver the script, synthetic file, and recorded output. Skipping this activity does not block weekly completion.')],
  explanation:p('برای هر خط تنها یکی از دو شاخه اجرا می‌شود: نامعتبر یا شمارش سطح. اسکریپت فقط مسیر ورودی را می‌خواند.','Each line enters exactly one branch: malformed or level count. The script only reads the input path.'),
 },
};

for(const [id,revision] of Object.entries(foundationRevisions)){
 foundations[id]={...inheritedFields[id],...revision} as FoundationGuide;
}
