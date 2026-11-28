# DevPath for Windows x64

Extract the ZIP to a folder, keep its files together, and open `DevPath.exe`. This portable build bundles Electron and the DevPath curriculum. It needs no separate browser, Node.js installation, or local server. This local build has no DevPath code-signing certificate.

Progress lives in `%APPDATA%\DevPath\Desktop`. Keep this profile when replacing the application files with a later build. The desktop app uses its own workspace and does not read browser storage or sync Firebase accounts. In your browser or Android app, export a backup from **Settings and backup → Export JSON**. In Windows, open the same page, choose the JSON backup, review the preview, and confirm only if you want to replace the current Windows progress.

## فارسی

ZIP را کامل استخراج کن و `DevPath.exe` را از همان پوشه باز کن. فایل‌های همراه برنامه باید کنار آن بمانند. برنامه و درس‌ها محلی‌اند و به Node.js یا سرور محلی نیاز ندارند. این خروجی محلی گواهی امضای DevPath ندارد.

با جابه‌جایی یا جایگزینی فایل‌های برنامه، پوشهٔ پیشرفت `%APPDATA%\DevPath\Desktop` را نگه دار. دادهٔ مرورگر و حساب Firebase خودکار وارد نسخهٔ ویندوز نمی‌شود. در نسخهٔ قبلی از «تنظیمات و پشتیبان → خروجی JSON» پشتیبان بگیر. در نسخهٔ ویندوز، همان صفحه را باز کن، فایل را انتخاب کن و پس از دیدن پیش‌نمایش، جایگزینی دادهٔ فعلی را فقط در صورت تمایل تأیید کن.

## Build from source

From the repository root, run `npm ci`, `npm ci --prefix desktop`, then `npm run build --prefix desktop` on Windows with Node.js 22.12 or later. The folder, ZIP and SHA-256 are created under `releases/windows-v<version>`. To run the packaged smoke test use `npm test --prefix desktop`. For a predownloaded Electron runtime, point `DEVPATH_ELECTRON_ZIP_DIR` at the official ZIP and accompanying `SHASUMS256.txt`.

Electron reuses the bundled Vite renderer and its existing JSON schema. Its stable local origin and separate profile keep storage independent of the executable folder. Renderer assets load from the bundle and are available offline. Web and Android retain their existing build modes.
