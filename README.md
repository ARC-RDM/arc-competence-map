# ARC Competence Map

The ARC Competence Map describes what each user type needs to know or do with an ARC. The site brings together concept definitions, role-specific objectives, and importance estimates from the Markdown in `src/`.

To add a concept, describe a user role, or propose an objective or importance score, follow the [content contribution guide](CONTRIBUTING.md).

## Run locally

Use the Node.js version in [.node-version](.node-version) and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Text and link changes appear as you edit the Markdown. Run `npm test` to check matrix parsing and `npm run build` to check types and build the static site in `dist/`. Use `npm run preview` to inspect that build.

## GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) runs the tests, builds the catalog and deploys `dist/` on pushes to `main`. It can also be run manually from the Actions tab. Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** to enable it. The build uses the URL and base path supplied by Pages.

## Edit the catalog

- Edit concept groups and their display order in the [overview matrix](src/competence-matrices/overview.md) frontmatter. Its Markdown table supplies the user-type columns and importance estimates.
- A [concept definition](src/concepts/overview.md) uses its `id` as its URL slug and matches the `concept` field in its competence matrix.
- Per-concept matrices store their objectives and role entries in YAML frontmatter. Put any additional explanation in the Markdown body. See the [matrix format and example](src/competence-matrices/overview.md).
- Each [target audience file](src/target-audience/) describes one role and its goals. Matrix column headings link to its stable anchor on the **Target audience** page.
- [Glossary terms](src/glossary/terms.yml) supply keywords, tooltip definitions, and sources. The site follows the dictionary-link convention and documentation styles of [arc-rdm.org](https://arc-rdm.org/).
