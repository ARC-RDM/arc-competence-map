# Contributing to the ARC Competence Map

Start with a question someone in an ARC user role needs to answer. For example, a Workspace user might ask, “Which conventions would my project adopt if we used this Workspace Profile?” The concept definition explains the term. The matrix records what that user needs to understand or do. The importance overview records how much the concept matters to that audience.

## Edit a definition or add a concept

1. Find the concept in the [concept index](src/concepts/overview.md). For a clarification, edit its existing file and preserve its `id`. That ID supplies the public URL and connects the definition to its matrix.
2. For a new concept, copy the [definition template](src/concepts/_template.md) into the same directory. Give the file a descriptive name such as `ARC_Workspace.md`. Choose a unique lowercase, hyphen-separated ID such as `arc-workspace`. Keep the template’s status and language for an English draft. Use its main heading for the reader-facing name.
3. Define the concept in one or two sentences. Link related definitions by relative filename. Add the arc-rdm.org explanation and the relevant reference or versioned specification where available. Put each URL under `sources` as a `- url:` entry and give it a descriptive link in the body. Label draft specifications as drafts. See the [ARC RO-Crate definition](src/concepts/ARC_RO-Crate.md).
4. Link a new definition from the relevant section of the concept index. Create a file with the same filename in [competence-matrices](src/competence-matrices/). Start with this frontmatter, substituting the new definition’s ID for `arc-workspace`.

   ```yaml
   ---
   concept: arc-workspace
   status: draft
   rows: []
   ---
   ```

5. Add the concept to the [matrix overview](src/competence-matrices/overview.md). Copy a neighboring table row, link the concept name to the new definition, and point **every role cell** to the new matrix. Start each role cell with a linked em dash, e.g. `[—](ARC_Workspace.md)` for that filename. Place the new ID under the appropriate frontmatter group’s `concepts` mapping. Lower integer positions appear first. A concept can belong to one group or appear under **Ungrouped**.

## Add or revise an objective

Open the concept’s matrix and identify one question its intended readers should be able to answer. Use one `objective` for the shared focus and `entries` to describe what each role needs. Replace `rows: []` with an ordered list for the first objective, or append an item to the existing list. For example, this is one possible row for [ARC Workspace](src/competence-matrices/ARC_Workspace.md).

```yaml
rows:
  - objective: Fit of an optional Workspace Profile to project requirements
    entries:
      WU:
        targets: [bloom-understand]
        detail: Explain which conventions the project would adopt.
      DS:
        targets: [bloom-analyse, bloom-evaluate]
        detail: Compare the profile with local requirements and judge its fit.
      PI: {status: unassessed}
```

The Data Steward needs **both** targets in this example. Use an unprefixed role ID (`ds`) or its registered abbreviation (`DS`) once per row. List Workspace user first, then Data Steward, followed by applicable roles in directory order. Use `detail` when a role needs more specific wording. Omit a role when the objective does not apply. If the assignment is still open, give the role only `status: unassessed`. Use the Markdown body for notes that apply to the matrix as a whole.

Choose each target for an activity the role needs to perform. For example, include Analyse alongside Evaluate when the role must compare parts of a profile as well as judge its fit. The six target IDs in rank order are `bloom-remember`, `bloom-understand`, `bloom-apply`, `bloom-analyse`, `bloom-evaluate`, and `bloom-create`. The [glossary](src/glossary/terms.yml) gives definitions, sources, and the published ontology identifiers.

## Review importance and cognitive demand

To propose a change in **Importance**, edit the link text at the intersection of the concept row and role column in the [overview table](src/competence-matrices/overview.md). Use a human estimate from 0 to 10 or an em dash (—) for a pending estimate. Explain the role’s need when proposing a score and preserve the other human-edited values.

**Median cognitive demand** is calculated from the objectives. In the example above, the Workspace user contributes rank 2 for that row and the Data Steward contributes rank 5, the higher of their two targets. Each assigned row counts once for its role. Blank and unassessed entries are skipped. When the two middle ranks differ, the overview displays both. A concept can have a high importance estimate even while its objectives are being drafted.

## Add a role and its goals

Each file in [target-audience](src/target-audience/) describes one role. Use `<id>.md` as its filename and preserve that ID when changing its display name. Choose a unique abbreviation and an integer `order` for the role’s position in the directory. Use the Markdown body to describe who acts in this role. Under `goals`, list specific outcomes they need from an ARC. For example, a Workspace user record could read as follows.

```markdown
---
id: wu
name: Workspace user
abbreviation: WU
order: 10
goals:
  - Record enough context for a collaborator to interpret the project’s data.
---

A researcher working with colleagues on data and metadata for one project.
```

In the [overview table](src/competence-matrices/overview.md), add a column headed by a link to the role file, following the pattern `[WU](../target-audience/wu.md)`. Add one linked em dash in that column for each concept, pointing to its matrix. For each existing objective, ask which of the role’s goals it supports and what the role would need to do. Add targets under the role’s ID or abbreviation where applicable, mark open decisions as unassessed, and omit inapplicable entries. If a goal needs an objective the matrix does not cover, add a row and consider which other roles share that need.

## Contribute evidence

Use NFDI-adjacent terms with their published meanings and identifiers. The glossary covers Bloom terminology. Cite the source and page or section for vocabulary evidence in [research](research/), and use [decisions.md](decisions.md) for the current design choices. Update the latter when a choice changes. Link to learning resources when useful and keep course design outside the map.

## Check and submit the change

You can propose wording directly in GitHub by opening the relevant Markdown file, selecting the pencil icon, and submitting the edit on a branch as a pull request. Open changed source links to check that they support the wording.

For a local preview, follow the [README instructions](README.md#run-locally). Run `npm test` and `npm run build` from the repository root.

- Open the concept from the overview, follow a role cell to its matrix, and check the affected role’s targets and importance in their respective views.
- Follow the role’s column heading from the overview and from a concept matrix. Both links should land on the role’s description and goals on the **Target audience** page. The stable path for Workspace user is `/target-audience/#role-wu` relative to the site base.

Commit each logical change separately. In a pull request, name the affected concept and audience, cite the source for a changed definition, and explain any proposed target or score in terms of the role’s work.
