# Portfolio prototype

Clickable prototype of Robert Sahlqvist's design portfolio, made for the Graphical Interfaces course (MSc Interaction Design and Technology, Chalmers). The portfolio is presented as a single-window file explorer.

Built with AI assistance from Robert's wireframes and direction.

## Structure

- `index.html`: the page shell (top bar, sidebar, content pane)
- `css/style.css`: all styling, including the mobile layout
- `js/content.js`: all content and the links between skills, projects and education
- `js/app.js`: builds each view from the content and handles navigation
- `js/nuthatch.js`: the scrollbar in the content pane, a nuthatch that climbs a pole
- `js/turntable.js`: turn a 3D model by dragging (36 pictures per model in `images/turn/`)
- `js/splitter.js`: resize the preview pane on Projects
- `js/skill-map.js`: the animated skill map on the landing page
- `js/photo-gestures.js`: zoom and swipe in the photo viewer
- `images/`, `demos/`: pictures and the Notice TuVe prototype (group Milky Way)

Static site, no build step. Hosted with GitHub Pages.

## Credits

Briefcase, wrench, graduation cap and smiley symbols: Phosphor Icons, copyright (c) 2023 Phosphor Icons, MIT licence.
