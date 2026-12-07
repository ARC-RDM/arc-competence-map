---
groups:
  annotation-principles:
    label: ARC RDM and annotation principles
    order: 10
    concepts:
      arc-rdm: 10
      annotation-principles: 20
      identity-by-governance: 30
      identity-by-assignment: 40
      identity-by-provenance: 50
  abstract-model:
    label: ARC Abstract Model
    order: 20
    concepts:
      arc-abstract-model: 10
      administrative-core: 20
      semantic-core: 30
      provenance-core: 40
  working-with-data:
    label: Working with data
    order: 30
    concepts:
      arc-workspace: 10
      workspace-profile: 20
      versioning: 30
  data-exchange:
    label: Preparing data for exchange
    order: 40
    concepts:
      compilation: 10
      arc-publication-space: 20
      arc-ro-crate: 30
  data-release:
    label: Assessing and releasing data
    order: 50
    concepts:
      validation: 10
      publication: 20
      fair-digital-object: 30
  domain-implementations:
    label: Domain implementations and extensions
    order: 60
    concepts:
      domain-arc: 10
      isa-arc: 20
      isa-extension: 30
      workflow-run-extension: 40
      datamap-extension: 50
---

# Competence matrices

Each [concept](../concepts/overview.md) has a separate matrix. Write one `objective` per row in YAML frontmatter and key its entries by role ID or abbreviation (e.g. `wu` or `WU`). A new matrix starts with `rows: []`. The Markdown body can hold additional explanation.

```yaml
---
concept: arc-workspace
status: draft
rows:
  - objective: Fit of an optional Workspace Profile to local RDM requirements
    entries:
      WU:
        targets: [bloom-understand]
        detail: Explain which conventions the project would follow.
      PI: {status: unassessed}
---
```

- **Bloom categories** are Remember, Understand, Apply, Analyse, Evaluate, and Create, following the [DINI/nestor learning objective matrix](../../research/README_LOM-RDM_V3_eng.pdf#page=16).
- Each entry requires every Bloom target listed, e.g. `[bloom-understand, bloom-apply]` requires both. Omit a role when the objective does not apply. Column headings link to the [target audience files](../target-audience/).

## Bloom overview

Each concept appears with one column per [role](../target-audience/). For each role, each assigned objective contributes its highest required Bloom rank to the median. A dash (—) means there are no assigned targets. Select a concept for its definition or a role cell for its competence matrix.

To group concepts, edit `groups` in this file’s frontmatter. Give each group a stable ID, a display `label`, and an integer `order`. Under `concepts`, map each member’s concept ID to its position in that group. For example, `arc-workspace: 10` places ARC Workspace before `workspace-profile: 20`. Assign each concept to at most one group.

Lower numbers appear first. Tied groups follow their declaration order. Concepts with the same position appear alphabetically by title. Unassigned concepts appear last under **Ungrouped**. With no assignments, the site lists concepts alphabetically without group headings.

