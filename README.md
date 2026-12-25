# Bhargav KN: Portfolio

My personal portfolio, built with React and Vite. It presents my education, experience, projects, skills, awards and publication in a paper-and-ink style, with interactive graphs.

## Screens

The site has six screens, switched from the menu at the top. Each one fits the window without scrolling, except Projects & Skills on phones.

| Screen | What it shows |
| --- | --- |
| Home | Introduction, links and a draggable graph of my skills |
| Education | Degrees and CGPA |
| Experience | Timeline of my roles |
| Projects & Skills | A graph of my projects by category, with a skills list |
| Recognition | Awards and publication |
| Contact | Email, GitHub, LinkedIn and the role I am looking for |

The address changes with the screen (for example `#projects`), so the back button and shared links work.

## On desktops and laptops

- **Menu:** all six links sit in one row beside my name.
- **Skills graph:** hovering nudges a node towards the cursor. Hold the mouse button to drag it anywhere on the screen. It returns to its place 4 seconds after you pick it up.
- **Projects graph:** "My projects" connects to four categories and their projects. Point at a project to open its full details beside it, and move onto the card to open the code. Dashed lines join projects that share a skill.
- **Categories:** click one to highlight its projects and list its skills. Click "My projects" to show everything again.
- **Skills band:** a moving strip of skills runs across the bottom of the home screen.

## On phones

- **Menu:** the links sit in two rows under my name. There is no dropdown button.
- **Skills graph:** hold a node and drag it with your finger. It returns after 4 seconds.
- **Projects:** instead of the graph, swipe sideways through one card per project, each showing all its details. The skills list sits below.
- **Layout:** spacing and text are smaller, and the moving skills band is hidden. On small phones a screen is scaled down to fit, so text looks smaller. Projects & Skills is the exception: its cards stay full size, so it scrolls.

"Phone" means a window up to 860 pixels wide.

## Run it

You need [Node.js](https://nodejs.org/) 20.19 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the build
npm run lint
```

To try it on a phone, connect the phone to the same Wi-Fi, run `npm run dev -- --host` and open the "Network" address it prints.

## Edit the content

All the text (profile, education, experience, projects, skills, awards) is in `src/data.js`.

A new project also needs a position in the desktop graph: add one to `LAYOUT` in `src/ProjectGraph.jsx`.

## Project layout

| File | Purpose |
| --- | --- |
| `src/App.jsx` | Header and screens |
| `src/SkillGraph.jsx` | Home screen skills graph |
| `src/ProjectGraph.jsx` | Projects graph (desktop) and swipe cards (phone) |
| `src/Cover.jsx` | Drawings for each project |
| `src/Fit.jsx` | Scales a screen to fit the window |
| `src/Skeleton.jsx`, `src/useReady.js` | Loading placeholder |
| `src/App.css`, `src/index.css` | Styles |

The like button (`src/LikeButton.jsx`) is switched off for now.

## Deploy

The site builds with `npm run build` and can be hosted on Vercel. Pushing to `main` triggers a new deployment if the repository is connected to Vercel.
