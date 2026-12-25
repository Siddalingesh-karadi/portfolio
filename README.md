# Resume and bio-data website
HTML, CSS, JavaScript and jQuery. Open index.html to preview.

## Deploy on GitHub Pages
1. Create a public repository named `resume-website`.
2. Add file > Upload files. Drag in the *contents* of this folder and commit.
3. Settings > Pages > Deploy from a branch > main, / (root) > Save.
4. After a few minutes open https://siddalingesh-karadi.github.io/resume-website/
5. Check every page, the download, the theme button and the phone layout.

If you rename the repository, change `<base href>` in 404.html.

## Edit
Bio-data placeholders: edit the bracketed text in biodata.html (typing in the browser is not saved).
Photo: replace the `.photo` div in index.html with an img.

## Contact form
It opens an email draft. To send from the page, create a form at formspree.io and replace the mailto step in js/main.js with a $.ajax POST to your form URL.
