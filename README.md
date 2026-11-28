# DevPath

DevPath is a Persian/English learning planner. Its six-month course prepares for **Junior Python Backend** roles through Python, FastAPI, PostgreSQL, SQLAlchemy 2, testing, security, and one evolving portfolio product: StudioFlow.

## Roadmap

- 24 sequential weeks at about 15 hours each (360 required hours).
- Each week has lessons, focused exercises, and exactly one Weekly Main Project. Every main project extends StudioFlow.
- Optional lesson mini-projects are kept outside the required weekly time budget.
- StudioFlow starts with a Project/Task CLI. Weeks 6–7 cover the GET and POST API contract. Week 8 adds a Project/Task PostgreSQL schema. User identity and ownership come with authentication, followed by project-scoped read, edit and invite permissions, activity history, report jobs and the deployment exercise.
- FastAPI is the primary framework. Django and Django REST Framework appear as a short secondary comparison. Redis, Celery/RabbitMQ, Docker, CI/CD, Linux/Nginx, cloud basics, OpenTelemetry, and one bounded optional AI feature arrive after their prerequisites.
- In the fourth week of each month, 120 minutes of the 300-minute main-project block are reserved for reviewing/catching up on earlier outcomes, leaving 180 minutes for that week's product slice. This stays inside the 900-minute weekly total; skipped weeks remain accessible.

The course contains a short week-one diagnostic because the repository did not include inspectable personal progress records. The stated non-CS/IT degree is reflected in the career guidance; no six-month job guarantee is made.

## Run locally

```sh
npm ci
npm run dev
```

Run checks with `npm test`, `npm run lint`, `npm run build`, and `npm run test:e2e`. To check the Week 4 Python storage example, run `node scripts/test-foundations-storage.mjs` with Python 3 available.

## Personal data

The app keeps its existing `rahgo.personal.v1` schema and backup/restore support. Python-course activity, skill, and project IDs use separate identities so old C# completion records do not count as Python evidence. Older notes and activity records remain in personal data and JSON backups; records tied to retired IDs may not link into the active roadmap. Numeric weekly-review keys are preserved and may still display under the matching week number. No account, Firebase, or local state was reset.

## Research and implementation notes

- [Python roadmap audit](PYTHON-ROADMAP-AUDIT.md)
- [Python job-market snapshot](PYTHON-MARKET-RESEARCH.md)
- [Account sync specification](SPEC-account-sync.md)
- [Verification report](VERIFICATION.md)
