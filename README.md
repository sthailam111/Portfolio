# Sahitya Shrestha — Academic Profile

Static, multi-page academic profile built with HTML, CSS and vanilla JavaScript. No build step or package install is required.

## Run locally

From this folder in PowerShell, start a local server:

```powershell
py -m http.server 8000
```

Open `http://localhost:8000` in a browser. Stop the server with `Ctrl+C`.

## Pages

- `index.html` — profile overview
- `about.html` — background, approach and professional milestones
- `academics.html` — teaching and student activities
- `research.html` — interests and selected projects
- `gallery.html` — filterable, paginated gallery and keyboard-accessible lightbox
- `news.html` — news and event information
- `contact.html` — direct contact details and a clearly non-sending demo form
- `privacy.html` — current static-site privacy note

## Updating content and images

- Replace the profile text and contact details in the relevant HTML pages; shared navigation and footer are repeated in each page.
- Add verified gallery image URLs, titles, categories and dates in `js/gallery.js`. Images are currently illustrative stock photography, not records of actual events.
- Replace image URLs in the homepage card styles in `index.html` and the hero/about/activity background declarations in `css/style.css`.
- Images currently load from Unsplash and require an internet connection. For a fully local site, save authorized images in an `images` folder and update those URLs to relative file paths.
- Research publications, institutional details, and upcoming events were not supplied; add confirmed information rather than treating the content notes as final announcements.
- The contact form performs browser validation only. It does not send or store messages; configure a backend or email service before presenting it as a working form.
