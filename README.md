# DNAcrobatics

The Martin Lab at George Washington University. The website is plain HTML, CSS, and JavaScript. All files needed for GitHub Pages are in [docs](docs). There is no build step.

## Preview and editing

- Serve the docs folder locally using `python3 -m http.server 8000 --directory docs` and open [the local homepage](http://localhost:8000).
- Each page has its original public filename. Edit [the homepage](docs/index.html), [team](docs/bionautes-988938.html), or [publications](docs/publications.html) directly. Follow the existing markup for additional publications, and add a year option for each new year.
- Shared styles, navigation behavior, video player, photo viewer, and publication search live in [assets](docs/assets). The navigation and footer markup are repeated in the HTML files. Apply shared markup changes across pages.
- Keep the paths under `docs/uploads` stable for visitors who follow a saved link to a paper, image, or video.
- The GitHub Pages review site uses the main branch and the docs folder. Changes to this branch will deploy when Pages is enabled. Use a separate branch to propose updates for review.

## Launch checklist

The Weebly site is the production site during review. The preview uses noindex and retains the production domain in canonical tags.

1. Review current affiliations, recruitment, publications, and third-party media. Check the navigation, film links and PDFs.
2. Verify domain ownership in GitHub, configure the custom domain in Pages, then change only the web DNS records. Preserve email and verification records.
3. Verify both hostnames, the HTTPS certificate, and the existing page and PDF URLs. Remove the noindex meta tags when launching and check the sitemap.
4. Keep domain registration active. Review the website plan separately once the cutover has been confirmed.

## Credits

Original lab content is [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). This edition adapts the layout, text, and navigation of DNAcrobatics.com. Credited photographs, PDFs, films, journal covers, logos and other third-party material retain their respective rights. Pantry moth photograph by [Caramosca](https://flic.kr/p/2bLPu4q), [CC BY-NC 2.0](https://creativecommons.org/licenses/by-nc/2.0/), cropped for the layout. Moth illustration by [Joe Echeverri](https://www.instagram.com/iam_mrjoe). Newsreader and DM Sans fonts are included with their SIL Open Font Licenses.
