# ARC concepts and competence matrices

This repository holds the working ARC concept definitions, user types, and competence matrices. The local Astro site renders the Markdown in `src/` for review.

## Run locally

Use the Node.js version in [.node-version](.node-version) and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Text and link changes appear as you edit the Markdown. To check types and build the static site in `dist/`, run `npm run build`. Use `npm run preview` to inspect that build.

## Edit the catalog

- [Concepts](src/concepts/overview.md) supplies the grouping and order on the start page. A definition’s `id` is its URL slug and matches the `concept` field in its matrix.
- [User types](src/user-stories/overview.md) supplies audience descriptions and stable role anchors. Use the same anchors in matrix column headers.
- [Competence matrices and importance estimates](src/competence-matrices/overview.md) remain ordinary Markdown tables. Relative Markdown links work in the repository and resolve to the corresponding pages and sections in the site.
- [Glossary terms](src/glossary/terms.yml) supply keywords, tooltip definitions, and sources. The site follows the dictionary-link convention and documentation styles of [arc-rdm.org](https://arc-rdm.org/).
