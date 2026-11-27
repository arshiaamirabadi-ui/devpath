# Python Backend Roadmap Audit

Audit date: 2026-11-25 (Asia/Tehran)

## Scope and baseline

This audit concerns only the local working copy `D:\Devpath\python`. It is not an instruction to edit or publish the GitHub repository. The copy starts from the earlier local C# roadmap redesign. That version has a React 19/TypeScript/Vite/Capacitor learning tracker, Persian and English UI, Firebase account sync, a 26-week C#/.NET 10 course, 156 required activity records, 30 skills, 19 resources and one StudioFlow product thread. Planned time is 900 minutes per week (390 hours total). Long-form lessons are stored in `src/lessons-backend.ts`, `src/lessons-ai.ts`, `src/lessons-systems.ts` and `src/lessons-projects.ts`; curriculum data is in `src/content.ts`.

## Learner evidence and uncertainty

The repository contains the personal-state schema and platform capability, but no user-specific exported progress, lesson completion, notes, time history or settings. The code can preserve such records if present at runtime; none can be treated as inspected evidence from the repository. Consequently, do not assert a current Python, programming, OOP, SQL, Git, Linux, web, backend or testing skill level. Include a short week-one practical diagnostic and provide small remedial options without delaying the six-month plan. The learner says their academic degree is not in CS/IT; this is the only career-profile fact to carry forward.

## Keep / replace / update / remove

| Area | Decision | Reason |
| --- | --- | --- |
| DevPath tracker, bilingual UI, calendar, notes, reviews, skill evidence, resource library, project tracking, backup and account sync | KEEP | These are useful platform capabilities independent of course language. |
| StudioFlow as a creative production workflow product | KEEP / REBUILD | It matches the learner's background and gives the roadmap one coherent demonstrable outcome. Start with a modular monolith and metadata-only file records. |
| Existing learner state and schema version 1 | KEEP | Do not reset local or account records. Use new Python-specific activity, skill and project IDs to prevent legacy completion from implying Python proficiency. Preserve export/restore. |
| C#/.NET, ASP.NET Core, EF Core, xUnit and C#-specific examples | REPLACE | They conflict with the explicitly requested Python/FastAPI career target. |
| 26-week/390-hour calendar and six activity rows per week | UPDATE | Use 24 sequential weeks, about 15 hours per week, and exactly the three requested levels: Exercises, optional Lesson Mini Projects and one Weekly Main Project. |
| Go, GPU/CUDA, React/frontend, model training and unrelated systems breadth | REMOVE FROM REQUIRED COURSE | They dilute junior Python backend readiness in the available time. Keep AI API integration bounded and late. |
| Six-month scope | UPDATE | Fit priorities into 24 weeks. Mark gRPC, microservices, Kubernetes, deep RAG, multiprocessing internals and advanced distributed patterns as conceptual/optional extensions rather than required mastery. |

## Curriculum target

1. Weeks 1–4: diagnostic, Python foundations, functions/data structures, modules/errors/files, OOP/composition, type hints, venv/pip, Git and pytest. Deliver small tested programs and StudioFlow domain foundations.
2. Weeks 5–8: web/HTTP/REST/JSON, SQL and PostgreSQL, data modeling, FastAPI/Pydantic/dependencies, SQLAlchemy 2 and Alembic. Deliver a persistent API.
3. Weeks 9–12: modular monolith, validation/errors, authentication/password handling, authorization/RBAC, pytest unit/integration coverage and security. Deliver StudioFlow's MVP user/project/task/assignment/comment/activity history slices.
4. Weeks 13–16: async foundations, transaction/concurrency limits, idempotency and retries, Redis, Celery with RabbitMQ, reliable notifications. Introduce Django/DRF as a bounded comparative secondary-framework mini-project, not a second main product.
5. Weeks 17–20: Linux/CLI/networking, Docker/Compose, secrets/configuration, Nginx, GitHub Actions, basic cloud deployment, logs/metrics/traces and OpenTelemetry. Deploy and document StudioFlow.
6. Weeks 21–24: query/performance checks, load/reliability/security review, AI API integration as a bounded feature, system design/interview practice, portfolio and final StudioFlow release.

Each week needs one mission, measurable objectives, sequenced lesson material with examples and backend/StudioFlow application, short exercises, at most useful optional mini-project(s), exactly one weekly main-project record, one visible deliverable and a review/reflection. Base planned time should total about 900 minutes; optional extensions are excluded from the base denominator. Include one lighter recovery/review week or recovery window each month.

## Existing state compatibility risks

The personal state in `src/logic.ts` is `rahgo.personal.v1` and stores activities, sessions, notes, reviews, resources, skills, projects, planned items and settings. Do not change this schema or delete data. New IDs must be disjoint from the C# copy's `roadmap-v2-` IDs. Existing week reviews use numeric week keys and cannot be reliably distinguished by curriculum; preserve them and document that old review entries may appear at the same week number. Existing notes and records remain in data/export, although old IDs can become unlinked from the active Python lessons. Avoid claiming a state migration unless one is implemented and proven safe.

## Resource review and research requirements

Replace .NET-specific required resources with verified primary documentation: Python Tutorial; FastAPI tutorial; Django and Django REST Framework guides; PostgreSQL tutorial; SQLAlchemy 2.x unified tutorial; Alembic tutorial; pytest getting started; Redis docs; Celery docs and RabbitMQ tutorials; Git book; Linux/Ubuntu CLI references; Docker/Compose; GitHub Actions; Nginx; OpenTelemetry; OWASP API Security; and one cloud fundamentals source. Each active resource needs exact title, direct URL, provider, language, price/free status, difficulty, relevant sections and why it is assigned. Verify direct URLs before publication; distinguish official documentation from supplementary material.

Job-market research must prioritize Iran, then Germany and Italy; use current dated listings and primary job boards/employer pages where available. Separate essential, competitive and specialized skills. Explicitly identify degree requirements only where a sampled posting states them. Treat a small listing sample as illustrative, not a statistical market claim, and state that six months cannot guarantee a job.

## Risks and acceptance checks

- The audit precedes content edits; no learner state is available to inspect beyond the app schema.
- The content model currently distributes learning items across six activity types, so map the three levels into the existing platform thoughtfully; optional mini-projects must not inflate mandatory workload.
- Keep numeric week review semantics and the personal-state schema intact.
- Ensure every week has exactly one main-project item and project progression is a single StudioFlow thread.
- Review both Persian and English curriculum strings, lesson rendering, graph/skill mapping, README and resource records.
- Verify 24 weeks, 900-minute weekly base budget, lesson sequencing, unique IDs, all main-project counts, resources, state preservation and build/tests. Report failures honestly.

## Market snapshot (2026-11-25): directly observed listing facts

The sampled results are small and non-statistical. The Iran university employment-office feed carries a Python Backend Developer (Junior/Mid-Level) post that explicitly identifies Python, FastAPI, PostgreSQL, Docker, Git, and Ollama. Its responsibilities include REST APIs, authentication/authorization, data import, deployment, and documentation. Redis, Celery/background tasks, Nginx, CI/CD, and Kubernetes are listed as advantages. The captured text does not confirm SQLAlchemy, Docker Compose, or Linux for this specific backend listing. The adjacent AI/LLM listing is separate and must not be conflated with it. The channel is an aggregator, not the employer ATS. Germany's Federal Employment Agency Python/FastAPI posting asks for substantial experience, making it a skills signal rather than a junior example. Italy's CØDESTORM listing describes a training-oriented paid internship and explicitly asks for a scientific/technical background; the Prometeia junior posting welcomes candidates close to graduation through a few years' experience. See `PYTHON-MARKET-RESEARCH.md` for dated source details and degree caveats.

## Curriculum design recommendations (not ad requirements)

SQLAlchemy, Docker Compose, and Linux remain technically justified curriculum choices for the broader backend learning goals and other documented sources; they are not attributed to the Iran backend listing. The priority map in `PYTHON-MARKET-RESEARCH.md` is the curriculum interpretation of a small sample, not a verbatim list of any one employer's requirements.

## References from the current app's C# audit

The prior `CSHARP-ROADMAP-AUDIT.md` records the old C# redesign and its dated resource checks. It is historical context only; its C# choices and market conclusions must not be copied into the Python curriculum. This report replaces it only as the audit for the Python copy.

## Implemented course and verification

The Python copy now contains 24 sequential weeks across six months. Required work is exactly 900 minutes per week (360 hours total), with one lesson, one exercise block, and exactly one StudioFlow Weekly Main Project per week. Four optional mini-projects are marked as optional exercise-level work and do not enter the required time denominator. In each month's fourth week, 120 minutes are explicitly reserved inside the 300-minute main-project block for review/catch-up, leaving 180 minutes for the current product slice. This reduces new project work while preserving the 900-minute total. Representative guides now teach specific concepts with tailored examples, exercises, prerequisites and StudioFlow applications; other weekly guides retain the same course structure. Resource records include title, provider, language, price, difficulty, sections, reason and week mappings.

The project ID is `python-studioflow-v1`; new activity/skill IDs begin `python-` and are distinct from the prior C# redesign. `PersonalState` and `rahgo.personal.v1` remain unchanged. Project checklist identity is new; historic checklist data remains untouched in backups and state.

Verification on 2026-11-25:

- `npm test`: 15 files and 72 tests passed after the final curriculum changes.
- `npm run build`: passed after the final curriculum changes. Rollup reported two dependency annotation notices from Zod and the existing Firebase client chunk exceeds 500 kB.
- `npm run test:e2e`: 31 tests were discovered; 3 account tests skipped and 28 browser tests failed before test execution. Playwright launched installed Microsoft Edge 158.0.4370.33, which exited immediately with `Target page, context or browser has been closed` and a Crashpad `TransactNamedPipe` error. A focused retry with a temporary `LOCALAPPDATA` also failed. The iPad WebKit test separately could not launch because Playwright's WebKit executable is absent; `playwright install --list` could not inspect the sandbox-managed browser cache (`.links` path returned ENOENT). E2E behavior remains unverified; tests and configuration were not weakened.
- A final mapping check aligned the Docker/Linux skill graph with the actual first Docker lesson in week 17; queues start in week 16 and the optional AI skill starts in week 23.
- Direct URLs were opened for the main official learning resources (Python, FastAPI, Django/DRF, SQLAlchemy 2, Alembic, pytest, PostgreSQL, Celery, RabbitMQ, Redis, Docker, GitHub Actions, OpenTelemetry, Nginx, Ubuntu and AWS); pages resolved or redirected to their current official documentation. Tech Interview Handbook returned HTTP 403 to the inspection tool and remains supplementary. Pydantic, Git, and OWASP URLs are official direct URLs but were not individually opened in the browser check.
- Job listing snapshot was checked 2026-11-25 and documented separately in `PYTHON-MARKET-RESEARCH.md`. It is an illustrative sample, not a market estimate.

All work remained in `D:\Devpath\python`. No GitHub change, push, deploy, Firebase migration or personal-data reset was performed.
