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
- Each entry requires every Bloom target listed, e.g. `[bloom-understand, bloom-apply]` requires both. Omit a role when the objective does not apply. Column headings link to the [user types](../user-stories/overview.md).

## Importance overview

The site opens with median cognitive demand. Each objective with assigned targets contributes its highest required rank to the median for that role. Choose **Importance** to see the estimates maintained below.

To group concepts in both overview views, edit `groups` in this file’s frontmatter. Give each group a stable ID, a display `label`, and an integer `order`. Under `concepts`, map each member’s concept ID to its position in that group. For example, `arc-workspace: 10` places ARC Workspace before `workspace-profile: 20`. Assign each concept to at most one group.

Lower indices appear first. Tied groups follow their declaration order and tied concepts follow the table’s row order. Unassigned concepts appear last under **Ungrouped**. With no assignments, the site displays the table in source order without group headings.

Select a concept for its definition or an audience cell for its matrix. Importance is scored from 0 to 10 independently of Bloom or objective applicability. A dash (—) means the score is pending.

| Concept | [WU](../user-stories/overview.md#role-wu) | [FM](../user-stories/overview.md#role-fm) | [PI](../user-stories/overview.md#role-pi) | [IDM](../user-stories/overview.md#role-idm) | [IP](../user-stories/overview.md#role-ip) | [DS](../user-stories/overview.md#role-ds) | [DEV](../user-stories/overview.md#role-dev) | [AR](../user-stories/overview.md#role-ar) | [DC](../user-stories/overview.md#role-dc) | [AS](../user-stories/overview.md#role-as) |
|---|---|---|---|---|---|---|---|---|---|---|
| [ARC RDM](../concepts/ARC_RDM.md) | [—](ARC_RDM.md) | [—](ARC_RDM.md) | [—](ARC_RDM.md) | [—](ARC_RDM.md) | [—](ARC_RDM.md) | [—](ARC_RDM.md) | [—](ARC_RDM.md) | [—](ARC_RDM.md) | [—](ARC_RDM.md) | [—](ARC_RDM.md) |
| [Annotation principles](../concepts/Annotation_Principles.md) | [—](Annotation_Principles.md) | [—](Annotation_Principles.md) | [—](Annotation_Principles.md) | [—](Annotation_Principles.md) | [—](Annotation_Principles.md) | [—](Annotation_Principles.md) | [—](Annotation_Principles.md) | [—](Annotation_Principles.md) | [—](Annotation_Principles.md) | [—](Annotation_Principles.md) |
| [Identity by Governance](../concepts/Identity_by_Governance.md) | [—](Identity_by_Governance.md) | [—](Identity_by_Governance.md) | [—](Identity_by_Governance.md) | [—](Identity_by_Governance.md) | [—](Identity_by_Governance.md) | [—](Identity_by_Governance.md) | [—](Identity_by_Governance.md) | [—](Identity_by_Governance.md) | [—](Identity_by_Governance.md) | [—](Identity_by_Governance.md) |
| [Identity by Assignment](../concepts/Identity_by_Assignment.md) | [—](Identity_by_Assignment.md) | [—](Identity_by_Assignment.md) | [—](Identity_by_Assignment.md) | [—](Identity_by_Assignment.md) | [—](Identity_by_Assignment.md) | [—](Identity_by_Assignment.md) | [—](Identity_by_Assignment.md) | [—](Identity_by_Assignment.md) | [—](Identity_by_Assignment.md) | [—](Identity_by_Assignment.md) |
| [Identity by Provenance](../concepts/Identity_by_Provenance.md) | [—](Identity_by_Provenance.md) | [—](Identity_by_Provenance.md) | [—](Identity_by_Provenance.md) | [—](Identity_by_Provenance.md) | [—](Identity_by_Provenance.md) | [—](Identity_by_Provenance.md) | [—](Identity_by_Provenance.md) | [—](Identity_by_Provenance.md) | [—](Identity_by_Provenance.md) | [—](Identity_by_Provenance.md) |
| [ARC Abstract Model](../concepts/ARC_Abstract_Model.md) | [—](ARC_Abstract_Model.md) | [—](ARC_Abstract_Model.md) | [—](ARC_Abstract_Model.md) | [—](ARC_Abstract_Model.md) | [—](ARC_Abstract_Model.md) | [—](ARC_Abstract_Model.md) | [—](ARC_Abstract_Model.md) | [—](ARC_Abstract_Model.md) | [—](ARC_Abstract_Model.md) | [—](ARC_Abstract_Model.md) |
| [Administrative Core](../concepts/Administrative_Core.md) | [—](Administrative_Core.md) | [—](Administrative_Core.md) | [—](Administrative_Core.md) | [—](Administrative_Core.md) | [—](Administrative_Core.md) | [—](Administrative_Core.md) | [—](Administrative_Core.md) | [—](Administrative_Core.md) | [—](Administrative_Core.md) | [—](Administrative_Core.md) |
| [Semantic Core](../concepts/Semantic_Core.md) | [—](Semantic_Core.md) | [—](Semantic_Core.md) | [—](Semantic_Core.md) | [—](Semantic_Core.md) | [—](Semantic_Core.md) | [—](Semantic_Core.md) | [—](Semantic_Core.md) | [—](Semantic_Core.md) | [—](Semantic_Core.md) | [—](Semantic_Core.md) |
| [Provenance Core](../concepts/Provenance_Core.md) | [—](Provenance_Core.md) | [—](Provenance_Core.md) | [—](Provenance_Core.md) | [—](Provenance_Core.md) | [—](Provenance_Core.md) | [—](Provenance_Core.md) | [—](Provenance_Core.md) | [—](Provenance_Core.md) | [—](Provenance_Core.md) | [—](Provenance_Core.md) |
| [ARC Workspace](../concepts/ARC_Workspace.md) | [10](ARC_Workspace.md) | [9](ARC_Workspace.md) | [7](ARC_Workspace.md) | [4](ARC_Workspace.md) | [8](ARC_Workspace.md) | [9](ARC_Workspace.md) | [9](ARC_Workspace.md) | [3](ARC_Workspace.md) | [6](ARC_Workspace.md) | [7](ARC_Workspace.md) |
| [Workspace Profile](../concepts/Workspace_Profile.md) | [—](Workspace_Profile.md) | [—](Workspace_Profile.md) | [—](Workspace_Profile.md) | [—](Workspace_Profile.md) | [—](Workspace_Profile.md) | [—](Workspace_Profile.md) | [—](Workspace_Profile.md) | [—](Workspace_Profile.md) | [—](Workspace_Profile.md) | [—](Workspace_Profile.md) |
| [Versioning](../concepts/Versioning.md) | [—](Versioning.md) | [—](Versioning.md) | [—](Versioning.md) | [—](Versioning.md) | [—](Versioning.md) | [—](Versioning.md) | [—](Versioning.md) | [—](Versioning.md) | [—](Versioning.md) | [—](Versioning.md) |
| [Compilation](../concepts/Compilation.md) | [—](Compilation.md) | [—](Compilation.md) | [—](Compilation.md) | [—](Compilation.md) | [—](Compilation.md) | [—](Compilation.md) | [—](Compilation.md) | [—](Compilation.md) | [—](Compilation.md) | [—](Compilation.md) |
| [ARC Publication Space](../concepts/ARC_Publication_Space.md) | [6](ARC_Publication_Space.md) | [6](ARC_Publication_Space.md) | [7](ARC_Publication_Space.md) | [6](ARC_Publication_Space.md) | [9](ARC_Publication_Space.md) | [9](ARC_Publication_Space.md) | [10](ARC_Publication_Space.md) | [10](ARC_Publication_Space.md) | [9](ARC_Publication_Space.md) | [10](ARC_Publication_Space.md) |
| [ARC RO-Crate](../concepts/ARC_RO-Crate.md) | [4](ARC_RO-Crate.md) | [4](ARC_RO-Crate.md) | [4](ARC_RO-Crate.md) | [2](ARC_RO-Crate.md) | [8](ARC_RO-Crate.md) | [8](ARC_RO-Crate.md) | [10](ARC_RO-Crate.md) | [8](ARC_RO-Crate.md) | [8](ARC_RO-Crate.md) | [10](ARC_RO-Crate.md) |
| [Validation](../concepts/Validation.md) | [—](Validation.md) | [—](Validation.md) | [—](Validation.md) | [—](Validation.md) | [—](Validation.md) | [—](Validation.md) | [—](Validation.md) | [—](Validation.md) | [—](Validation.md) | [—](Validation.md) |
| [Publication](../concepts/Publication.md) | [—](Publication.md) | [—](Publication.md) | [—](Publication.md) | [—](Publication.md) | [—](Publication.md) | [—](Publication.md) | [—](Publication.md) | [—](Publication.md) | [—](Publication.md) | [—](Publication.md) |
| [FAIR Digital Object](../concepts/FAIR_Digital_Object.md) | [—](FAIR_Digital_Object.md) | [—](FAIR_Digital_Object.md) | [—](FAIR_Digital_Object.md) | [—](FAIR_Digital_Object.md) | [—](FAIR_Digital_Object.md) | [—](FAIR_Digital_Object.md) | [—](FAIR_Digital_Object.md) | [—](FAIR_Digital_Object.md) | [—](FAIR_Digital_Object.md) | [—](FAIR_Digital_Object.md) |
| [Domain ARC](../concepts/Domain_ARC.md) | [—](Domain_ARC.md) | [—](Domain_ARC.md) | [—](Domain_ARC.md) | [—](Domain_ARC.md) | [—](Domain_ARC.md) | [—](Domain_ARC.md) | [—](Domain_ARC.md) | [—](Domain_ARC.md) | [—](Domain_ARC.md) | [—](Domain_ARC.md) |
| [ISA ARC](../concepts/ISA_ARC.md) | [—](ISA_ARC.md) | [—](ISA_ARC.md) | [—](ISA_ARC.md) | [—](ISA_ARC.md) | [—](ISA_ARC.md) | [—](ISA_ARC.md) | [—](ISA_ARC.md) | [—](ISA_ARC.md) | [—](ISA_ARC.md) | [—](ISA_ARC.md) |
| [ISA extension](../concepts/ISA_Extension.md) | [—](ISA_Extension.md) | [—](ISA_Extension.md) | [—](ISA_Extension.md) | [—](ISA_Extension.md) | [—](ISA_Extension.md) | [—](ISA_Extension.md) | [—](ISA_Extension.md) | [—](ISA_Extension.md) | [—](ISA_Extension.md) | [—](ISA_Extension.md) |
| [Workflow Run extension](../concepts/Workflow_Run_Extension.md) | [—](Workflow_Run_Extension.md) | [—](Workflow_Run_Extension.md) | [—](Workflow_Run_Extension.md) | [—](Workflow_Run_Extension.md) | [—](Workflow_Run_Extension.md) | [—](Workflow_Run_Extension.md) | [—](Workflow_Run_Extension.md) | [—](Workflow_Run_Extension.md) | [—](Workflow_Run_Extension.md) | [—](Workflow_Run_Extension.md) |
| [Datamap extension](../concepts/Datamap_Extension.md) | [—](Datamap_Extension.md) | [—](Datamap_Extension.md) | [—](Datamap_Extension.md) | [—](Datamap_Extension.md) | [—](Datamap_Extension.md) | [—](Datamap_Extension.md) | [—](Datamap_Extension.md) | [—](Datamap_Extension.md) | [—](Datamap_Extension.md) | [—](Datamap_Extension.md) |

