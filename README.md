# Study Sphere v1

**Plan your journey. Track your progress. Celebrate your achievements.**

Study Sphere is a responsive, colorful, browser-based personal study planner, designed by Yamuna. It starts with a choice: create your own preparation plan or use Yamuna's original placement/GATE template. No account, paid API, server, build process, or runtime package installation is required.

![Certificate design examples](Certificate_Collection_Preview.png)

The preview contains placeholder recipients and no earned achievements.

## Quick start
1. Extract the ZIP to a permanent folder and open `index.html` in a current Chrome, Edge or Firefox browser.
2. On first launch, choose **Create my personal plan** or **Use Yamuna’s template**. For a personal plan, enter a study plan name, Phase 1 name, date range and subjects with daily study hours. Example: `Mathematics | 2`.
3. In **Your subjects**, add or rename subjects at any time. New subjects start with zero targets so previous results are unchanged.
4. In **Targets**, assign hours to a subject for the selected day or entire phase. Set the target to zero when a subject is not needed.
5. In **Syllabus**, select a subject and enter topics individually or use **Paste syllabus** to add up to 300 topic lines at once. Duplicate topics in that subject are skipped. Edit, delete, filter and mark topics complete.
6. **Phase manager → Create personal plan** is available anytime, with no required template phases. Saved plans remain separate; use **Open plan** to switch, or **Rename plan** to edit its name. Add phases to the currently selected plan before or after earning earlier awards. The first phase is numbered Phase 1 and every personal phase can be edited. The Phase manager lets you add independent phases for different weeks, months, semesters or years, with their own date ranges, targets and routines. In a personal workspace you may start at a date of your choosing. In the original template, new ranges begin after February 7, 2027. Phases cannot overlap. Saved records are protected if you edit dates; only empty custom phases may be deleted.
7. Log study on the Dashboard or Study journal. Use **Log study** to append a session (hours, questions, studied topics and pending topics), or **Edit total** to correct a daily entry. Start/pause/resume/finish the focus timer to log elapsed time automatically. Don't manually count the same time again.
8. Check **Study calendar**, **Reports** and the catch-up planner. These preserve date-wise history, pending hours and progress. Reports support phase, month, year and seven-day summaries.
9. Earn **Achievement certificates** by meeting your targets. Save your preferred recipient name, then download the high-resolution 2400×1600 PNG or print/save as PDF. The daily award uses Amethyst, the first two phases use Jade and Sapphire, additional phases use rotating Gold, Coral and Teal themes, and the final award uses Rose Gold. Each includes the fixed, selected Signature C calligraphic Yamuna creator mark, while the recipient is personalized. Certificates recognize self-recorded study, not official academic qualifications.
10. **Settings & backup**: export JSON regularly and import it on another browser or device to recover records. CSV is for reporting, not restoring backups.

## Daily checklist and corrected record flow
- On Dashboard or Daily schedule, choose **Yamuna’s checklist** (a ready-made, untimed routine with study durations) or **My checklist**. Personal plans default to **My checklist**. Mark each task as on time, late, skipped or pending. Add your own tasks without clock times, copy the starter routine into your editable personal list, or copy the previous personal checklist. All marks are date-specific; copying does not copy completion. Personal tasks are available on independent practice days too. The checklist report and CSV include completion counts.
- The checklist is a self-reported routine record, not fabricated study time. Timer completion, Log study, and Edit total update the actual study hours feeding the dashboard, analytics, calendar and awards.
- The Reports chart displays recent dates through today (or the selected future date), rather than hiding earlier activity behind future planned dates.
- Once an award unlocks, Download PNG and Print / Save PDF are available directly on its card and design preview. Save your certificate recipient name if asked.
- **Upgrading from a previous ZIP:** first export the JSON backup in the previous copy (Settings → Export JSON backup), then open this version and import the backup. Browser storage for a new local file path may be separate. Existing version-2 data is supported.

## Understanding progress
- **Subject progress**: actual study minutes divided by planned minutes for the selected day, capped at 100%. No target means no completion percentage can be earned.
- **Independent day goal**: applies outside phases; saving a day target updates it immediately. A phase goal is instead the cumulative base target for every subject, aligned with the phase certificate. The selected day's target is shown separately.
- **Syllabus progress**: number of completed topics divided by the number you entered. A new subject has no topics until you add or paste its syllabus; optional due dates can be outside the current phase.
- **Study evidence:** manual study outside the timer is legitimate and qualifies toward personal achievements. Actual totals are divided into timer-recorded and self-reported minutes; this breakdown appears in progress, reports, CSV and certificates. The static app has no backend, identity verification or tamper-proof validation. A timer measures elapsed time, not attention, and users can edit offline records. These awards are personal milestones, not independently verified credentials.

## Original placement and GATE template (optional)
| Subject | Phase 1: Dec 18–Jan 10 | Phase 2: Jan 11–Feb 7 |
|---|---:|---:|
| DSA with Java | 4h | 1h |
| Aptitude | 2h | 30m |
| GATE | 2h 30m | 4h |
| Web Development | 1h | 30m |
| Total | 9h 30m | 6h |

24 + 28 days, 396 base planned hours. The two original study allocations and dates are retained; the public ready-made checklist omits private commitments and fixed clock times. Target overrides are editable. Personal workspaces use their own phases and subjects instead.

## How the planner works
- Up to 40 custom subjects and up to 50,000 planned dates per workspace, subject to device/browser storage and performance. The number of phases is not fixed. Dates use IST (UTC+05:30).
- In custom phases, routine blocks accept one per line: `05:30-07:30 | Mathematics`. Overnight blocks work; overlaps are rejected. Routine blocks and targets are separate settings.
- Actual time is kept by date and subject. Completion equals capped credit per subject divided by its planned target; extra hours cannot conceal a different subject's shortfall.
- The catch-up planner tracks earlier missed base hours and deducts actual study above the current base target. New phases start a fresh backlog; the original two template phases share their existing backlog. Scheduling optional catch-up time does not count as completed work.
- Choose the subject and enter your focus hours and minutes (1 minute to 24 hours), or use a quick duration preset. Start Focus counts down, Pause/Resume keeps the elapsed time, and Finish & Log saves the actual elapsed minutes. Reaching zero saves automatically, including after a page reload. The running session also appears above every page. The timer uses the device clock, rounds to the nearest minute and splits across IST midnight. Independent practice days before, between or after phases are recorded on their real dates and included in reports, history and CSV; they do not change fixed phase dates or phase certificate totals.
- Daily awards require every positive daily subject target (including planned catch-up) to be met. Phase awards use each subject's cumulative base target across that phase. The final award uses the personal journey name, actual date range and subjects of the active plan, covers every phase in that plan, and requires all positive phase targets to be met independently. A one-phase plan therefore has three award types (daily, phase, final), a two-phase plan has four, and so on. Adding phases extends the final goal. An all-zero phase does not unlock a certificate or prevent completion of positive targets elsewhere. Future dates and zero-total plans are not eligible. Certificates are recalculated if targets/records change.
- Full period totals include future planned dates. Charts display the last 31 dates of a selected report period.

## Publish to GitHub Pages

This is a plain static website. The repository root must contain `index.html`, `app.js`, `styles.css`, `assets/` and `.nojekyll`. The archive already contains the required files.

1. Create an empty GitHub repository, for example `study-sphere-v1`. Do not initialize it with a README if pushing this folder directly.
2. From the **extracted folder** in PowerShell or a terminal, run:

```powershell
git init -b main
git add .
git commit -m "Release Study Sphere v1"
git remote add origin https://github.com/YOUR_USERNAME/study-sphere-v1.git
git push -u origin main
```

Replace YOUR_USERNAME and repository name with your own. Use GitHub's normal authentication prompts if required. Do not enter a password or access token into a source file.

3. On GitHub, go to the repository's **Settings → Pages**. For the publishing source choose **Deploy from a branch**, branch **main**, folder **/(root)**, and save. When your Pages deployment completes, GitHub displays its URL. No other hosting or paid service is required for a public Pages site.
4. Verify the published URL opens on a fresh browser, create a test workspace, log a session, reload, preview an achievement, and export a backup before sharing it widely.

Official instructions:
- https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Privacy and data boundaries
Everyone can open a published website, and each browser profile keeps its own data in localStorage. Users on different browsers/devices do not share records. There is no account/login, central database, multi-device sync, server-side security boundary, or background reminder service. People sharing the same browser profile share that workspace; they should use separate browser profiles or export/import their own backups. The app sends no study records to GitHub. Do not commit personal backups or files with credentials; .gitignore excludes standard export filenames. Browser storage is not encrypted by this app. Anyone with access to that browser profile may access its data. Keep JSON backups, especially when switching from file:// to a hosted URL (different browser origins have separate storage). Starting a new personal plan preserves the previous one in the saved-plan list. Each plan has its own subjects, phases, logs, checklists, certificate recipient name and progress. The template remains available as a separate plan. JSON export backs up only the active plan; switch to each saved plan and export separately to preserve all plans. Importing replaces the active plan after confirmation. Reset clears only the active plan’s study records, syllabus and checklist entries, not its phase definitions or other plans. Plans in one browser profile are not password-protected accounts.

## Development and verification
- `npm test` or `node tests/logic.cjs`: no dependencies; syntax and logic.
- Optional artwork test: `npm install --no-save @napi-rs/canvas`, then `npm run test:art`.
- Optional browser test: `npm install --no-save playwright`, `npx playwright install chromium`, then `npm run test:browser`. Set CHROMIUM_PATH if using an existing browser.
- No npm installation is needed for normal users or GitHub Pages hosting.
- All earlier StudySphere v1–v5 backup data formats are accepted; internal storage schema compatibility is retained despite the new public release name. For a different file path or origin, import the saved JSON.
- Font attribution: see THIRD_PARTY_NOTICES.md. No application source-code distribution license has been selected on your behalf; choose one if you intend to permit redistribution.
