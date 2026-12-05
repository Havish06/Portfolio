# HAVISH.EXE — The Pixel Dimension

An interactive pixel-art portfolio. Plain HTML, CSS and JavaScript with no build step and nothing to install.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site: layout, styles, animations, boot cutscene, OS windows, terminal, mini game and easter eggs. |
| `config.js` | **All your personal content.** Edit this file and leave the visuals alone. |

## Run it

Double-click `index.html` to open it in a browser. Keep `config.js` in the same folder as `index.html`.

For a live-reloading local server:

```bash
npx serve .        # or: python3 -m http.server
```

## Edit your content (`config.js`)

| Key | Controls |
|---|---|
| `name` | Giant title, browser tab, search cutscene |
| `photo` | Photo slots. Use a path like `"me.jpg"` (put the image next to `index.html`) or a full image URL |
| `tagline`, `oneLiner`, `intro` | Opening-screen text and the profile introduction |
| `playerStats` | `[label, value]` pairs on the character-select screen |
| `education` | Timeline entries `{ when, what, where }` |
| `codeLanguages`, `spokenLanguages`, `interests` | Chip lists |
| `projects` | Levels. Fields: `name`, `art` (`route` · `crop` · `park` · `tuple` · `leaf`), `difficulty` 1–5, `status` (`"ACTIVE"` shows an animated progress bar), `blurb`, `overview`, `problem`, `contribution`, `tech`, `details`, `github`, `demo` |
| `skills` | Power-up categories. `icon`: `code` · `brain` · `chip` · `gear` |
| `quests` | Quest log `{ type: "MAIN"/"SIDE", title, text, done }` |
| `achievements` | Four lists: `projects`, `certifications`, `milestones`, `hackathons`. Each item is `{ title, note }`. An empty list shows locked slots |
| `contact` | `email`, `github`, `linkedin`, and `other: [{ label, url }]` |
| `ticker`, `randomMessages`, `hiddenMessage` | Scrolling ticker, pop-up jokes, secret message |

Anything still written as `[ADD ...]` shows as a grey placeholder. Any link left as `""` shows as "NOT SET".

## Deploy

The folder is a static site, so any static host works: GitHub Pages, Netlify, Vercel or Cloudflare Pages. Upload the folder and you're done.

## Where things live in `index.html`

The file is split into labelled sections: `SCENE 1: THE GREEN DIMENSION`, `SCENE 2: ENTER THE COMPUTER`, `SCENE 3: THE PORTFOLIO OPERATING SYSTEM` and `OVERLAYS`. After those come three scripts:

1. Rendering from config
2. Windows, terminal and level pop-ups
3. Boot cutscene, BugJump game and the chaos layer (random messages, fake crash screen, developer mode, easter eggs)

The colours are CSS variables at the top: `--lime`, `--ink`, `--paper`, `--grey`.

## Easter eggs

- Konami code (↑↑↓↓←→←→BA): developer mode
- Click the pixel avatar 5 times: secret message
- Type `help` in the contact terminal. Some commands aren't listed.
- DO_NOT_PRESS.BAT, the Recycle Bin, the 🎲 taskbar button
- Click the floating objects; type your name anywhere on the page
