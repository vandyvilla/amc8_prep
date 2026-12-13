# AMC 8 Quest — Interactive Math Prep Website

A zero-build, pure static frontend web app designed to help middle school students prepare for the **AMC 8** math competition using free online resources (OmegaLearn, Art of Problem Solving, and Khan Academy).

## Features
- **Complete 28-Topic AMC 8 Roadmap** across 5 core pillars (Geometry, Probability, Arithmetic & Algebra, Number Theory, Counting & Logic).
- **Live Interactive Modules**:
  - **Geometry (G1–G7)**: Key formulas, Flashcard Quiz Mode, free video playlists, and authentic past AMC 8 problems with custom SVG diagrams.
  - **Probability (P1–P5)**: Sample spaces, compound events, complementary probability, geometric probability, and casework with interactive past AMC 8 problems.
- **Mixed Practice Arena**: Randomized quiz across all live Geometry & Probability past AMC 8 problems.
- **Automatic Local Progress**: XP, solved problems, and completed topics are saved in `localStorage`.

## Run Locally
```bash
python3 -m http.server 8123
```
Then open `http://localhost:8123` in your browser.

## Deploy for Free
- **GitHub Pages**: Push this folder to a GitHub repository → Settings → Pages → Deploy from `main` branch (`/` root).
- **Vercel / Netlify**: Drag-and-drop this folder or connect the repository (no build command needed; output directory is `.`).
