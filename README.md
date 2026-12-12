# MIXAL ARTLAND — starter website

A responsive static-site starter built from the three visual references supplied by the artist.

## Included
- Home page with only two main entry choices: OLD MAP and STAR MAP.
- The Quotes area and Guestbook are outside the maps, on the home page.
- Both maps list destinations in this order: Academic Portfolio & CV, Graduation Project, then the art disciplines, then About the Artist.
- Bilingual English/Arabic UI with RTL/LTR switching.
- Pages CMS configuration at `.pages.yml`.
- Artwork and project collections are editable in `content/site.json`.
- Responsive styling and map/category navigation.

## Run locally
Because the site loads JSON with `fetch`, run it through a local server rather than opening `index.html` directly.

Python:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Publish
1. Create a GitHub repository and upload the contents of this folder.
2. In GitHub, open Settings → Pages and choose Deploy from a branch, then select `main` and `/ (root)`.
3. Wait for the Pages build, then open the published URL.
4. For a project site under `username.github.io/repository-name`, all asset paths in this starter are relative, so they work from a subpath.

## Pages CMS
1. Sign in to https://app.pagescms.org with GitHub.
2. Install/authorize the Pages CMS GitHub App for the repository.
3. Open the repository. The `.pages.yml` file defines editable content and upload folders.
4. Upload artwork images into `assets/uploads` and add entries to the artworks list in `content/site.json`.

Pages CMS edits files in GitHub and commits the changes. It does not itself host the site.

## Important limitations in this starter
- The Guestbook form currently stores submissions as pending in the visitor's browser only. It is a front-end prototype, not a secure shared moderation service. Before public launch, connect a server-side form/database (for example a small Cloudflare Worker + D1 database) and an authenticated moderation screen.
- The artist biography, CV file, actual graduation project content, and artwork entries are intentionally blank placeholders. Add the artist-approved facts and work before publishing.
- The supplied logo lockup was cropped from the approved homepage reference because the standalone logo asset was not included among the three files attached with this request. Replace `assets/mixal-artist-logo-from-approved-reference.png` with the original logo file when available, keeping the same filename.
- No unlimited free image/video storage is promised. Keep image files optimized and host large videos on a video platform, embedding them in the site.

## Design notes
The three supplied reference images are retained in `assets/` and used by the site. The STAR MAP contains no flowers. Lily of the Valley is not used in the cosmic map.
