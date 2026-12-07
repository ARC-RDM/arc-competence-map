# Current design decisions

- The website explains what ARC offers each audience; further learning resources are linked.
- Each [target audience file](src/target-audience/) describes one role. Its YAML frontmatter gives the stable `id`, display `name`, `abbreviation`, directory `order`, and `goals`. The Markdown body describes who performs the role. Matrix headings link to the dedicated page at `/target-audience/#role-<id>`. Preserve the ID when changing a role’s name.
- Matrix headers stay visible while reading long tables. Browsers with single-axis scrolling show the full table and pin the header during page scrolling. In other browsers, tables taller than 80% of the viewport scroll vertically within that space. Wide tables scroll horizontally in both cases.
- Matrices display the full user-type names from the role files. All role columns are visible initially. Readers can filter each matrix by role.
- Each [competence matrix](src/competence-matrices/overview.md) stores ordered `rows` in YAML frontmatter. Each row has a shared `objective` and `entries` keyed by unprefixed role ID or abbreviation. Entries and role columns start with Workspace user (WU), then Data Steward (DS), followed by the other roles in directory order. A role’s `targets` lists all required Bloom IDs. Its optional `detail` qualifies the objective for that role.
- An omitted role renders as a blank cell. An entry with `status: unassessed` renders as `not assessed in this draft`.
- The [glossary](src/glossary/terms.yml) covers only Bloom terminology. Use **Remember, Understand, Apply, Analyse, Evaluate, Create** as the revised Bloom categories, following the [DINI/nestor RDM matrix, §4.4, pp. 15–16](research/README_LOM-RDM_V3_eng.pdf#page=15). Each label maps to its published term ID in the draft [Curriculum and Learning Ontology](https://allyfri.github.io/cylo/index-en.html#Cognition).
- Competence matrices initially show objectives in file order. Sorting by a role uses that cell’s highest required Bloom rank, with ties in file order.
- Both overview views follow the competence matrices’ role order and share the same editorial groups and concept order. A labeled divider introduces each group. Role headers sort concepts within each group by the displayed score. Split medians sort by the lower rank, then the upper rank. Unscored rows come last in their group.
- For each concept and role, take the highest required rank in each assigned cell, then the median of those ranks. Each objective counts once. Report the median out of six (`2/6`) or show both middle ranks when they differ (`2/6–5/6`). Skip blank and unassessed cells. A dash means there are no assigned targets.
- The site overview opens with median cognitive demand. Its **Importance** view uses the human-maintained **0–10** estimates. Both views link each concept–role cell to its competence matrix.
- Working direction: compose pages from sections supporting those objectives. Sections may address multiple categories and use reader-facing headings.

The record schema, URI mappings, and section-composition model remain open. Objectives and audience assignments are drafts.
