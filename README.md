# Pradeep Aluvala — Engineering Portfolio

Personal portfolio website for **Pradeep Aluvala** (`IT Infrastructure & Automation Engineer`), M.Sc. Applied Computer Science student at Hochschule Schmalkalden, Germany, seeking *Werkstudent* opportunities starting January or February 2027.

## Architecture & Files

- `index.html` — Semantic page structure, navigation, and native `<dialog>` terminal container.
- `css/styles.css` — Standard CSS3 styling with custom properties, responsive layout, and keyboard focus styles.
- `js/data.js` — Single source of truth for profile, education, experience, projects, skills, and certifications.
- `js/portfolio.js` — Renders the conventional recruiter-friendly portfolio view and checks `resume.pdf` availability.
- `js/terminal.js` — Safe browser-based simulated terminal using the shared data and a virtual filesystem.
- `CONTENT_REVIEW.md` — Internal checklist of claims, dates, certifications, and technical details to verify before final release.

## Local Preview

Serve the folder over HTTP from your project directory (for example):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## CV File (`resume.pdf`)

Place your PDF at the repository root (`resume.pdf`) so both the **Download CV (PDF)** action and real terminal downloads (`curl -fLO https://pradeepaluvala.github.io/resume.pdf`) work once deployed on GitHub Pages.
