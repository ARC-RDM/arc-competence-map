# Current design decisions

- The website explains what ARC offers each audience; further learning resources are linked.
- Each user type has a stable anchor (`role-wu`, for example) in [the user-type overview](src/user-stories/overview.md). Preserve its ID when changing its display name.
- Site matrices display the full user-type names from those headings. All role columns are visible initially. Readers can filter each matrix by role.
- Each [competence matrix](src/competence-matrices/overview.md) has one shared objective focus per row. Each user-type cell gives its target Bloom category, optionally followed by ` — ` and a short observable outcome. Each focus contributes at most one target per role.
- A blank means the focus does not apply. The text `not assessed in this draft` marks an open decision.
- Use **Remember, Understand, Apply, Analyse, Evaluate, Create** as the revised Bloom categories, following the [DINI/nestor RDM matrix, §4.4, pp. 15–16](research/README_LOM-RDM_V3_eng.pdf#page=15). The [glossary](src/glossary/terms.yml) maps each label to its published term ID in the draft [Curriculum and Learning Ontology](https://allyfri.github.io/cylo/index-en.html#Cognition).
- Competence matrix rows start in order of their lowest assigned Bloom rank across roles, with ties in Markdown order. Role headers can sort rows by the displayed importance score or Bloom rank in either direction. Split medians sort by the lower rank, then the upper rank. Unscored rows come last.
- Typical cognitive demand for a concept and user type is the median of the assigned ranks in that role’s column, expressed out of six (`2/6`). Report both middle ranks when they differ (`2/6–5/6`). A dash means there are no assigned targets.
- The site overview opens with median cognitive demand. Its **Importance** view uses the human-maintained **0–10** estimates. Both views link each concept–role cell to its competence matrix.
- Working direction: compose pages from sections supporting those objectives. Sections may address multiple categories and use reader-facing headings.

The record schema, URI mappings, and section-composition model remain open. Objectives and audience assignments are drafts.
