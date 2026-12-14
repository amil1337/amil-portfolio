# Portfolio content

Write the public interface in English and use Amil’s first-person voice. Keep the hero, project introductions, biography, and photo captions personal and specific. Use familiar verbs for controls, short accessible names, and concise, professional language in the CV. The current story leads with the internship search and Whence, then shows what Amil has worked on and what he is learning.

## Navigation and section copy

The page starts at Home, followed by Projects, About, Photography, Books, and Contact. The **CV** action opens a dialog containing the PDF. Display names and dock subtitles live in [site.ts](./src/data/site.ts). Keep the fragment IDs `#top`, `#work`, `#story`, `#frames`, `#books`, and `#contact` stable. The Projects heading uses “Latest projects” below 400 px.

Edit the hero’s internship status and introduction in [profile.ts](./src/data/profile.ts), the contact availability line in [site.ts](./src/data/site.ts), and replace [cv.pdf](./public/cv.pdf) when the formal CV changes. Update them together when the search changes. Course links share the Bilkent catalogue URLs in `COURSES`. The biography links a course code wherever it appears in the text.

## Projects

| Project | What the entry describes |
| --- | --- |
| Whence | Career-page monitoring and internship alerts |
| Davamly | Habit check-ins and weekly progress |
| Bank Management App | A Java command-line banking simulation |
| ExamCore | A Bilkent CS102 team project for classroom quizzes and timed exams |
| Mirvana Furniture | A room-based furniture catalogue front end |
| Mirvana Group | A custom furniture studio portfolio |

Edit the list in [projects.ts](./src/data/projects.ts). The first two projects get featured cards and the full list supplies the index, filter totals, and detail navigation. Keep `tagline` short for the index, use `summary` for the card and detail introduction, and describe implemented behavior in `engineeringNotes`. Check the project source for search and purchase workflows, deployment details, and individual contributions before describing them. Add `website` for a verified live version and keep the project repository in `github`. Update the PDF when you add a project to the CV.

## About and CV

Use [profile.ts](./src/data/profile.ts) for the website biography, education entries, scholarships, and skills. Keep the formal CV in [public/cv.pdf](./public/cv.pdf). Preview the PDF from the CV action after replacing the file.

Review year of study, internship status, scholarship wording, and first-person recollections with Amil when the site is ready to publish.

## Photography and accessibility

Use the [photo guide](./public/media/photography/README.md) to add or reorder images. Write a short caption in Amil’s voice and describe the visible image separately in `alt`. Use an empty alt attribute for decorative logos, duplicated portraits, and cursor previews. Keep descriptive text for meaningful project screenshots.

Use accessible names on icon-only controls, announce filter results and photo changes, and test dialog focus with Tab and Escape. Keep the photo keyboard hint in the lightbox. Try the WebGL gallery and the still gallery with reduced motion.

## Books

Follow [BOOKS.md](./BOOKS.md) for covers and the personal collection. Write optional reflections yourself and keep them with their books. Confirm the Books introduction in `site.ts` before publishing.

The original portfolio article draft is saved in [the content archive](./content-archive/how-i-built-my-portfolio.md).

## Search and sharing

Edit the document title and search, Open Graph, and Twitter descriptions in [index.html](./index.html). Keep social titles and image descriptions aligned across platforms. Set the public HTTPS origin as `VITE_SITE_URL` at build time and check the published portrait URL when the site is deployed.
