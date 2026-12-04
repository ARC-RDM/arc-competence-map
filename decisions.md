# Current design decisions

- The website explains what ARC offers each audience; further learning resources are linked.
- Each user type has a stable anchor (`role-wu`, for example) in [the user-type overview](src/user-stories/overview.md). Preserve its ID when changing its display name.
- Each concept has a [competence matrix](src/competence-matrices/overview.md): rows are **conceptual understanding objectives**, columns are user groups, and each objective has a Bloom category. The objective label adapts the publication's *learning objective*.
- Multiple objectives can apply to the same audience. Applicability is binary: `x` means applies; blank means does not apply. Unresolved cells explicitly say `not assessed in this draft` as a temporary draft annotation.
- Use **Remember, Understand, Apply, Analyse, Evaluate, Create** as the revised Bloom categories, following the [DINI/nestor RDM matrix, §4.4, pp. 15–16](research/README_LOM-RDM_V3_eng.pdf#page=15). The [glossary](src/glossary/terms.yml) maps each label to its published term ID in the draft [Curriculum and Learning Ontology](https://allyfri.github.io/cylo/index-en.html#Cognition).
- Bloom categories describe cognitive demand and do not prescribe a compulsory visitor sequence.
- Typical cognitive demand for a concept and user type is the median Bloom rank of objectives marked `x` for that role. Express the rank out of six (`2/6`). When the middle ranks differ, report both (`2/6–5/6`). With no assigned objectives the result is `null`.
- The separate **concept × user-group importance overview** links to each concept's matrix. An em dash marks a pending score. Humans maintain the **0–10** importance scores independently of Bloom and objective applicability.
- Working direction: compose pages from sections supporting those objectives. Sections may address multiple categories and use reader-facing headings.

The record schema, URI mappings, and section-composition model remain open. Objectives and audience assignments are drafts.
