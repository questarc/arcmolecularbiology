# ARC Molecular Biology

Interactive molecular biology for high schoolers: visualizations (central dogma, codon table, CRISPR target finder, AI-style mutation predictor), core concepts, a grade-by-grade career roadmap, AI tips and free resources.

Static site: plain HTML/CSS/JS, no build step, no dependencies, strict Content-Security-Policy.

## Run locally
```
python3 -m http.server 8000
```
Open http://localhost:8000.

## Deploy
GitHub Actions (`.github/workflows/pages.yml`) deploys to GitHub Pages on every push to `main`.

## Disclaimer
Educational only. The mutation predictor is a simplified teaching model, not a clinical tool.
