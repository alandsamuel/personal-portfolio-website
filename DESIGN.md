# Design

## Brief

- **Subject:** Aland Samuel Tiwa, senior fullstack developer in Jakarta.
- **Audience:** hiring managers and clients who skim first and read second.
- **Job of the site:** show what Aland solves, then get an email.

## Idea

Each project is a problem and what was done about it. No metaphor and no decoration: the owner rejected an earlier version built around hanging cables.

- The closed row answers "what was wrong, what did you do". The open row shows the proof: UI where it exists, a short summary, and links.
- Three numbers from real work come first, then what changed for each company. Every claim carries its proof, and says so when it cannot be checked from outside.

## System

| Role | Value | Use |
|---|---|---|
| ground | `#13171F` | The page. Navy from the previous site |
| line | `#2A3140` | Dividers |
| ink | `#F8FAFC` | Text |
| soft | `#94A3B8` | Labels and secondary text (AA) |
| accent | `#00C8FF` | Numbers, chevrons, buttons, hover and focus |

- **Type:** Archivo only, one variable file. Bold for titles, regular for reading.
- **Grid:** three columns everywhere. An open row keeps the columns of the closed one.
- **Motion:** the row expands, the chevron turns. The page is still at rest on purpose.

## Technical decisions

- React components render to HTML at build time (`scripts/prerender.mjs`). The browser gets no JavaScript.
- Rows are native `<details>`. Browsers without `::details-content` open them without the animation.
- CSS is inlined in each page, so first paint needs one request.
