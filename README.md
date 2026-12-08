# Richard Wong — RPG portfolio

Five static pages with a shared stylesheet and JavaScript. No dependencies or build step required.

## Preview

Run `npm start`, then open http://127.0.0.1:3000. Use the HTTP server rather than opening HTML files directly so YouTube receives the origin it requires.

## Edit content

- `app.js`: page content, project media paths, project stats and contact links. Search for `[Replace`, `[Describe`, `[Add`, and `[Tell` to find the highlighted draft text. The professional bio is an editable summary based on the supplied project list.
- `styles.css`: colours, typography, layout and diagonal page transitions.
- `developer.png`: the supplied owl avatar shown on About Me.
- `ShowcaseProjects/`: original videos and images. The Home slideshow displays paused frames of the four videos and the first image of each image-based project, cycling every five seconds.

Pages: `index.html`, `home.html`, `projects.html`, `about.html`, `contact.html`.

The Home page embeds YouTube video `MnOcFnLkzV8`, requests muted autoplay, does not loop, and provides replay and sound controls. Browser autoplay preferences, network restrictions and the video's embedding permissions may affect playback. The YouTube link provides a direct viewing option. Google Fonts falls back to system fonts if unavailable.

Project tabs support up/down, Home and End keys. Reduced-motion preferences disable slice animations and pause the slideshow by default. Select scrolls to the matching project details.

## Validation

`npm run check` checks JavaScript syntax. The local server supports byte ranges for video seeking. This project is ready for static hosting; include the five HTML files, `styles.css`, `app.js`, `developer.png`, and the `ShowcaseProjects` folder when deploying.
