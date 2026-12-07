# Contribute to the ARC Competence Map

To suggest a change in plain language, name the role, the concept, and the task. For example, “Our Workspace users have to judge whether a profile meets project requirements. Could we add **Evaluate** for that task?” [Open a content issue](https://github.com/kMutagene/arc-competence-map/issues/new).

## Add a role

1. Make a copy of the [Workspace user file](src/target-audience/wu.md) in the same folder. Give the role a name and an unused ID and abbreviation. For example, a proposed *Workflow author* could use `wa.md`, ID `wa`, and abbreviation `WA`. Set `order` to place it on the **Target audience** page.
2. Replace the description with one sentence about who does the work. Under `goals`, say what they need from an ARC. A Workflow author might need to “record which inputs and parameters produced a workflow result.”
3. Add a column to the [importance table](src/competence-matrices/overview.md). Copy a neighbouring column, including its separator. For this example, change the heading to `[WA](../target-audience/wa.md)`. Give each concept a pending score such as `[—](ARC_Workspace.md)`. Keep WU and DS first, then follow the audience directory order.
4. Review the objectives that support the role’s goals. [Assess the role](#change-a-bloom-assessment) where a row already covers the work. [Add an objective](#add-an-objective) where a task is missing.

To update an existing role’s description or goals, edit its [role file](src/target-audience/) and keep its ID.

## Add an objective

An objective says what someone should be able to do. For example, an ARC reuser (`AR`) may need to trace a result back to its inputs. To propose this as the first objective in the [Workflow Run extension matrix](src/competence-matrices/Workflow_Run_Extension.md), replace `rows: []` with this example.

```yaml
rows:
  - objective: Trace a workflow output to the inputs that produced it.
    entries:
      AR: { targets: [bloom-analyse] }
```

If the matrix already contains objectives, copy an existing row and edit the copy. Give each role that shares the objective its own entry. Use `detail` when you need to say what the task looks like for a particular role.

## Change a Bloom assessment

1. Find the objective and role in the concept’s matrix. In [ARC Workspace](src/competence-matrices/ARC_Workspace.md), the Workspace user (`WU`) currently has **Understand** for the objective about the fit of a Workspace Profile.
2. Choose the actions the role needs. If users must both **explain** the conventions and **judge** their fit, change that one entry to `WU: { targets: [bloom-understand, bloom-evaluate] }`. The cell will show **Understand + Evaluate**.
3. For an open decision, use `WU: { status: unassessed }`. If the objective does not apply to the role, omit its entry. The site updates **Median cognitive demand** automatically.

| What the role needs to do | Bloom target to enter |
| --- | --- |
| Recall a term or fact | `bloom-remember` |
| Explain what something means | `bloom-understand` |
| Carry out a procedure | `bloom-apply` |
| Trace how parts relate to one another | `bloom-analyse` |
| Judge something against criteria | `bloom-evaluate` |
| Design something new | `bloom-create` |

The [Bloom glossary](src/glossary/terms.yml) gives the definition and source for each category.

## Change an importance score

Find the concept’s row and the role’s column in the [importance table](src/competence-matrices/overview.md#importance-overview). For example, to propose 7 for a Workspace user learning about Workspace Profiles, change `[—](Workspace_Profile.md)` to `[7](Workspace_Profile.md)` in the WU column. Use 0–10, or an em dash for a pending decision. Explain how much the concept matters to that role’s work. Bloom is assessed separately.

## Correct a concept definition

Open the definition from the [concept index](src/concepts/overview.md). Keep its ID so existing links to the concept page keep working. Define the term in one or two sentences. Link the arc-rdm.org explanation and a relevant specification or version where available. Include those URLs under `sources` and identify drafts. [Example definition](src/concepts/ARC_RO-Crate.md).

## Add a concept

1. Copy the [definition template](src/concepts/_template.md), choose a unique lowercase ID, and link the definition from the concept index.
2. In [competence-matrices](src/competence-matrices/), copy a matrix and give it the same filename as the definition. Set `concept` to the new ID and start with `status: draft` and `rows: []`. Remove any objectives from the copy.
3. In the [matrix overview](src/competence-matrices/overview.md#importance-overview), put the ID in the appropriate group. Its number sets the display order, with lower numbers first. Copy a table row, link the concept name to its definition, and link each role’s pending score to the new matrix.

## Submit your edit

On GitHub, use the pencil icon to edit a file and propose the change in a pull request. Keep related edits together. Tell reviewers which role and task motivated the change, and link the source for a revised definition. If you edit locally, the [README](README.md#run-locally) explains how to preview and check your work.
