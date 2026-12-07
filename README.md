# ARC Competence Map

The ARC Competence Map describes what each user type needs to know or do with an ARC. Each concept has a definition and a matrix of role-specific objectives. The overview shows the median cognitive demand of those objectives for each role.

To add or edit map content, follow the [content contribution guide](CONTRIBUTING.md).

## Run locally

Use the Node.js version in [.node-version](.node-version) and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. Text and link changes appear as you edit the Markdown. Run `npm test` to check matrix parsing and `npm run build` to check types and build the static site in `dist/`. Use `npm run preview` to inspect that build.

## GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) runs the tests, builds the catalog and deploys `dist/` on pushes to `main`. It can also be run manually from the Actions tab. Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** to enable it. The build uses the URL and base path supplied by Pages.
