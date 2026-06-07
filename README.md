# Floral Studio — Landing Page

Final project for **EPAM Fundamentals of Web Development**.

## Project structure

```
flower-project-master/
├── src/
│   ├── index.html              — main page
│   ├── script.js               — interactive behaviours
│   ├── assets/
│   │   └── fonts/              — local font files
│   ├── styles/
│   │   ├── kit/
│   │   │   ├── _variables.scss — SCSS variables (colours, spacing, breakpoints)
│   │   │   └── _mixins.scss    — reusable mixins
│   │   ├── _header.scss        — navbar (desktop)
│   │   ├── _header.mobile.scss — navbar (mobile)
│   │   ├── _menu.scss          — nav links (desktop)
│   │   ├── _menu.mobile.scss   — nav links (mobile)
│   │   ├── _text-section.scss  — hero, products, about, contact (desktop)
│   │   ├── _text-section.mobile.scss
│   │   ├── _video-section.scss — video preview & modal (desktop)
│   │   ├── _video-section.mobile.scss
│   │   ├── _footer.scss        — footer (desktop)
│   │   ├── _footer.mobile.scss — footer (mobile)
│   │   ├── style.scss          — main entry point (imports all blocks)
│   │   └── mobile.scss         — mobile entry point (imported by style.scss)
│   └── dist/
│       ├── style.css           — compiled CSS bundle
│       └── style.min.css       — minified production bundle
├── .gitignore
├── .prettierrc
├── .stylelintrc.json
├── package.json
├── package-lock.json
├── postcss.config.js
└── README.md
```

## Available scripts

| Script | Description |
|--------|-------------|
| `npm run compile` | Compile SCSS → `src/dist/style.css` |
| `npm run build` | Same as compile (no source map) |
| `npm run prod` | Compile + PostCSS (autoprefixer + cssnano) → `src/dist/style.min.css` |
| `npm run lint` | Stylelint + Prettier on all SCSS files |
| `npm test` | Run Jest test suite |
| `npm start` | Serve `src/` on port 3000 |

## Technology stack

- **HTML5** — semantic markup (`header`, `footer`, `article`, `nav`)
- **SCSS** — variables, mixins, block partials
- **PostCSS** — autoprefixer, purgecss, cssnano
- **Stylelint** + **Prettier** — code quality
- **Jest** + **jest-junit** — testing
