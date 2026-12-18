# Intent

## Goal
Learn the tactical signs (Taktische Zeichen) of the THW (Technisches Hilfswerk).

## Source Material
- Training script: `FüUF26-Taktische Zeichen_ Grundlagen (Handbuch).pdf`

## Objective
Extract the tactical signs from the PDF and build an interactive quiz app to practice them.

## Deliverable
A static quiz application hosted as GitHub Pages.

## Requirements
- **Output folder:** `page/` — all generated app files go here (served by GitHub Pages).
- **Temp folder:** `gen/` — used for intermediate work during generation; must be ignored by git (add to `.gitignore`).
- The app should let the user practice identifying tactical signs (e.g., flashcards or multiple-choice quiz).

## Constraints
- No backend required — the app must be fully static (HTML/CSS/JS) so it can run on GitHub Pages.
- Content must be derived from the provided PDF.

## Non-negotiable Rules
- **Always extract sign images directly from the PDF** (render the relevant table region at high DPI and crop the sign's bounding box). Never hand-draw, recreate, or approximate signs as SVG/CSS — generated signs introduce errors (wrong shapes, wrong colors, wrong orientation).
- **No composited/fabricated signs**: if the PDF does not show a sign as a single image, do not stitch one together — omit that question instead.
- Every image-based quiz question must reference a PNG that was cropped from a specific PDF page. Record the source page for each extracted sign.
- Text/abbreviation-based signs (e.g., THW unit codes like "B", "W", vehicle codes like "GKW") may be rendered as styled HTML **only** when the PDF itself presents them as text inside a sign — never invent a graphical representation for them.
- Answer/option texts must not leak the correct answer (e.g., do not include the color name when the sign already shows the color, do not include the abbreviation shown in the sign).

## Feedback Workflow
The file `feedback.md` is the active backlog. It is worked through continuously.

- **TODO** — items listed here must be done (implemented in the quiz app).
- **DONE** — items are moved here only when the user explicitly says so.
- **IGNORED** — items can be ignored until the user moves them back to TODO.
