# Krishna Umradiya — React Portfolio

A Vite + React portfolio converted from the supplied HTML design. Styling is written in regular CSS; Tailwind is not used.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Build

Run `npm run build`. The production files are generated in `dist/`.

## Customize your portfolio

- Edit `src/data/portfolio.js` to update profile details, skills, projects, education, experience and links.
- Each section has its own JSX and CSS file under `src/sections/`.
- Shared components are in `src/components/`.
- Global colors, typography, resets and common effects are in `src/styles/global.css`.

## Important setup notes

- Replace the example email, GitHub URL, LinkedIn URL, project repository URLs and project demo URLs in `src/data/portfolio.js` with your real links.
- The contact form opens the visitor's default email application using a pre-filled message. It does not claim to send a message to a server. Connect a backend or form service if you want in-page submission.
- Resume preview is generated from the profile data in `portfolio.js`. Use the browser Print dialog and choose “Save as PDF”.
- Skill percentages are display values from the supplied design, not objectively measured assessments.
- Verify all education and experience details before publishing.
