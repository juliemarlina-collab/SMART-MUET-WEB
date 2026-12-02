# SMART MUET — Interactive Notebook 01
Getting Ready for MUET: Orientation 101 | Madam Julie Marlina Binti Hasan

## Publish on GitHub Pages
1. Create a public repository named `SMART-MUET-Notebook` (or another name).
2. Extract the ZIP. Upload its CONTENTS, including the assets directory, to the root of your repository. Do not upload just the ZIP.
3. Commit to `main`. In Settings → Pages choose Deploy from a branch → main → /(root) → Save.
4. Open the Pages URL once GitHub has deployed. Example (not yet published): https://juliemarlina-collab.github.io/SMART-MUET-Notebook/

## MyPolyCC / Moodle
Open your course, enable editing, add a Page resource, switch the content editor to HTML/source mode and paste the snippet in `moodle-embed.txt`. Replace the example URL with your actual published URL. Save and test as a student. If your Moodle strips the iframe or blocks external content, add a URL resource instead. The fallback link opens the notebook separately. Fullscreen can depend on browser/iframe permissions.

## Features
32 original PDF pages rendered as compressed WebP; page-turn animation; touch swipe, arrow keys, chapter and page navigation, page zoom, bookmarks, reading notes on every page, short responses on every page, 20 multiple-choice questions with feedback, mood check, score simulator, target band selector, test-day checklist, local progress and text export. No external libraries, server or accounts required.

## Data and limits
Notes, quiz answers and progress are stored locally in the browser when allowed. Embedded third-party storage can be restricted; opening separately may use a different storage context. No automatic Moodle gradebook, SCORM tracking, lecturer dashboard or cross-device synchronisation is implemented in this GitHub edition. Page-open progress is not proof of reading. Use Moodle assignments/quizzes for assessed work. The original PDF visuals are retained unmodified in content; supplementary notes and activities are authored from them. Current MPM fees, regulations, administrative details and official band thresholds have not been independently verified. The score simulator uses the PDF's grouped ranges, not official exact individual bands. Verify with MPM before student release. Check that the source material is suitable for public hosting; GitHub Pages is not restricted to enrolled students.

## Maintain
Edit content.js to change page notes, questions and chapter mappings; app.js for interaction; style.css for visual theme. Page images are numbered 01–32. Test locally using `python -m http.server 8000` and open `http://localhost:8000`.

## Version 1.1 - MC@PolyCC theme
Purple, coral, mint and pink accents matched to the supplied course screenshot. Original page artwork and learning functionality unchanged.

## v1.2 Moodle Match
Exact screenshot palette; light header, pink active chapter, coral progress panel, responsive tabs. Original pages and JavaScript unchanged.
