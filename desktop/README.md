# DevPath for Windows x64

Open the setup EXE to install DevPath for your Windows account. Launch it from the Start menu. The portable ZIP is also available. Both include Electron and work offline after setup.

In **Settings and backup**, choose **Sign in with email** and use the same DevPath account as on the website or Android. Account changes saved offline upload when you reconnect. To add existing Windows guest progress to your account, sign in, wait for sync, and review **Import guest data** before confirming. The preview explains how matching records are merged.

The installer and portable app use the same profile at %APPDATA%\DevPath\Desktop. The uninstaller removes the app files and shortcut. Progress and JSON backups stay in the profile or their chosen export location. This local installer has no Authenticode signature.

## فارسی

فایل نصب را اجرا کن و DevPath را از منوی Start باز کن. نسخهٔ پرتابل هم قابل استفاده است. درس‌ها و حالت مهمان آفلاین در دسترس‌اند.

در «تنظیمات و پشتیبان»، با همان ایمیل و رمز عبور DevPath که در سایت یا Android استفاده می‌کنی وارد شو. تغییرات حساب پس از اتصال دوباره ارسال می‌شوند. برای افزودن پیشرفت مهمان ویندوز به حساب، بعد از آماده‌شدن سینک «انتقال داده‌های مهمان» را باز کن و پیش‌نمایش را بررسی کن.

نسخهٔ نصبی و پرتابل از پوشهٔ مشترک %APPDATA%\DevPath\Desktop استفاده می‌کنند. حذف برنامه، پوشهٔ پیشرفت را پاک نمی‌کند. این نصب‌کنندهٔ محلی امضای Authenticode ندارد.

## Build and test

From the repository root, run `npm ci`, `npm ci --prefix desktop`, then `npm run build --prefix desktop` on Windows with Node.js 22.12 or later and the NSIS compiler. Add makensis.exe to PATH or set DEVPATH_MAKENSIS to its path. The setup EXE, portable ZIP and SHA-256 files are created under releases/windows-v<version>. The Windows version comes from desktop/package.json.

Run `npm test --prefix desktop` for the packaged smoke test. Set DEVPATH_TEST_INSTALLER=1 on a machine with no existing DevPath installation registration to test installing and uninstalling an isolated copy. DEVPATH_PREVIOUS_WINDOWS_ZIP and DEVPATH_PREVIOUS_WINDOWS_VERSION enable the previous-package profile check. For a predownloaded Electron runtime, set DEVPATH_ELECTRON_ZIP_DIR to the official ZIP and its SHASUMS256.txt.
