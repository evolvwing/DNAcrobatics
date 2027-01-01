# DNAcrobatics

The Martin Lab at George Washington University. The website is plain HTML, CSS, and JavaScript. All files needed for GitHub Pages are in [docs](docs). There is no build step.

## Editing the website

- Serve the docs folder locally using `python3 -m http.server 8000 --directory docs` and open [the local homepage](http://localhost:8000).
- Each page has its original public filename. Edit [the homepage](docs/index.html), [team](docs/bionautes-988938.html), or [publications](docs/publications.html) directly. Follow the existing markup for additional publications, and add a year option for each new year.
- Shared styles, navigation behavior, video player, photo viewer, and publication search live in [assets](docs/assets). The navigation and footer markup are repeated in the HTML files. Apply shared markup changes across pages.
- Keep the paths under `docs/uploads` stable for visitors who follow a saved link to a paper, image, or video.
- GitHub Pages serves the docs folder on the main branch. Changes on main deploy automatically. Use a separate branch to propose updates for review.

## Domain and hosting

[www.dnacrobatics.com](https://www.dnacrobatics.com/) is the canonical address. GitHub Pages also handles the address without www. The domain registration and DNS are managed separately through Weebly. Keep the domain registration active, retain the GitHub and Google verification records, and preserve the CNAME file if updating the repository contents.

The 14 original pages and 163 uploads from the public snapshot retain their existing addresses. The Weebly export supplied 42 more image files, including five lab photographs in their original and slideshow versions, 14 higher-resolution portraits, figures, and micrographs. Keep the small copies at their original paths for older links. Three larger PDFs (68549.pdf, frizzled.pdf and qpad174__2_.pdf) have web-optimized copies in this repository. The original files are preserved in the separate January 2027 snapshot.

## Credits

Original lab content is [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). This edition adapts the layout, text, and navigation of DNAcrobatics.com. Credited photographs, PDFs, films, journal covers, logos and other third-party material retain their respective rights. Pantry moth photograph by [Caramosca](https://flic.kr/p/2bLPu4q), [CC BY-NC 2.0](https://creativecommons.org/licenses/by-nc/2.0/), cropped for the layout. Gephebase illustration created with BioRender. Moth illustration by [Joe Echeverri](https://www.instagram.com/iam_mrjoe). Newsreader and DM Sans fonts are included with their SIL Open Font Licenses.
