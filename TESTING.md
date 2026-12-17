# Study Sphere v1 — verification

## Passed
- JavaScript syntax and dependency-free Node VM regression tests (`npm test`).
- Original 52-date plan and five-year custom phase test, date gaps, leap years, IST countdown, phase non-overlap, schedule validation and protected saved records.
- Daily targets, actual hours, manual sessions, capped credit, pending hours, timer pause/resume/finish and midnight splitting, subject-specific and phase-specific catch-up.
- Custom personal workspace with arbitrary subjects and dates, adding and renaming subjects without changing existing logs, subject-specific targets, bulk syllabus paste/deduplication and completed topic persistence.
- Backup validation/migration across the earlier StudySphere versions; new generic workspace backups include subject definitions and phases.
- Dynamic award sets for one, two and three custom phases, stable original designs, final award independently checks each phase (surplus hours do not cover missed targets in another phase), exact achievement eligibility, rounded-percent guard, future date and zero-target rejection, personalized name and certificate rendering.
- All four original certificate themes and three additional phase themes generated at 2400×1600 with the new calligraphic Yamuna signature, visually inspected in a contact sheet. Locked previews and long recipient names rendered using @napi-rs/canvas.

- New regression coverage invokes the actual delegated Start Focus, Pause, Resume, Finish & Log, and checklist-change handlers in a simulated DOM; verifies editable two-hour duration, automatic timer expiration without duplicate records, saved/reloaded timer, pre-phase date recording, dynamic reports/CSV, daily award unlocking and visible download controls.
- Practice-day data persists through backup validation and is not credited to the original phase/final certificates.

- Independent-day and phase-wide target form submission regression checks; goal summary uses the same cumulative target calculation as phase certificates.
- Starter routine is displayed without clock times or private commitments; personal untimed lists can be copied, switched and stored per date without copying completion marks.
- Source breakdown caps timer-recorded minutes at the corrected actual total, counts remaining minutes as self-reported, accepts independent manual study, and renders provenance on certificates.
- Signature is now the exact selected third combined design (C), preserved as a transparent ink mask with slightly increased stroke coverage. All original certificate designs rendered and contact sheet visually inspected.

- Independent named plans: custom Phase 1 dates and subjects, creation of Phase 2 and 3 without completing earlier phases, phase editing, exact final eligibility, separate original and personal records, archive reload, saved certificate recipient, blocked switching during a running timer, and recovery from a simulated storage write failure.

## Not verified
- Interactive browser click-through and the native print/PDF dialog: the included Playwright smoke test was attempted, but the Chromium wrapper points to a missing browser binary in the build environment. Optional Playwright test is included. Native browser smoke tests should be run before broad public distribution.
- Actual GitHub Pages deployment: no remote repository was specified; the static files are prepared for deployment and the README contains step-by-step instructions.

No runtime packages, accounts, paid APIs or external network calls are required by the app. Browser localStorage is not shared across devices or profiles; users should export backups.
