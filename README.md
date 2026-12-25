# Resume and bio-data website

Static portfolio website built with HTML, CSS, JavaScript, and jQuery.

## Project structure

```text
Portfolio/
├── index.html          # Home page (hero, skills, featured projects, education)
├── resume.html         # Full resume with PDF download link
├── biodata.html        # Printable formal bio-data page
├── projects.html       # Project details with expandable summaries
├── contact.html        # Contact info and email-draft form
├── 404.html            # Custom GitHub Pages 404 page
├── css/
│   └── style.css       # Styles, light/dark theme tokens, responsive & print rules
├── js/
│   ├── theme.js        # Early-loaded light/dark theme toggle (persisted in localStorage)
│   └── main.js         # Mobile menu, footer year, back-to-top, scroll reveal, form validation
├── assets/
│   ├── documents/
│   │   └── Siddalingesh_Karadi_Resume.pdf
│   └── icons/
│       └── favicon.svg
├── .gitignore
└── README.md
```

## Run locally

- **Direct preview:** Open `index.html` in your browser.
- **Local server (optional):**
  - VS Code: right-click `index.html` and choose **Open with Live Server**.
  - Python: `python -m http.server 8000` and open http://localhost:8000.
  - Node.js: `npx serve .` and open the printed URL.

> Note: Google Fonts, Font Awesome, and jQuery (`3.7.1`) load from CDNs, so an internet connection is needed for full styling and interactive features. `404.html` uses `<base href="/resume-website/">` for GitHub Pages subpath hosting.

## Deploy on GitHub Pages

1. Create a public repository named `resume-website`.
2. **Add file > Upload files**. Drag in the *contents* of this folder and commit (or push via Git).
3. **Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save**.
4. After a few minutes open https://siddalingesh-karadi.github.io/resume-website/
5. Check every page, the resume download, the theme button, and the phone layout.

If you rename the repository, change `<base href>` in `404.html`.

## Edit

- **Bio-data placeholders:** Edit the bracketed text (`[Date of birth]`, `[Nationality]`, `[Address]`, `[Languages]`, `[Date]`, `[Place]`) in `biodata.html` — typing in the browser is not saved.
- **Photo:** Replace the `.photo` div in `index.html` with an `<img>` element.

## Contact form

The form validates inputs and opens an email draft (`mailto:`). To send directly from the page, create a form at formspree.io and replace the `mailto:` step in `js/main.js` with a `$.ajax` POST to your form URL.
