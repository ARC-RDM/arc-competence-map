# ARC audience–concept matrix: first working example

Status: **proposal for discussion**, 2026-10-22. The scores below are editorial hypotheses, not accepted assessments or an NFDI scoring standard.

This first comparison uses [ARC Workspace](concepts/ARC_Workspace.md), [ARC Publication Space](concepts/ARC_Publication_Space.md), and the existing [audience descriptions](user-stories/overview.md). The concept drafts are the source for current ARC meaning. The activity descriptions below are proposed contexts for judging relevance.

## What is being scored

Relevance means how useful explaining a concept is for helping an audience understand what ARC offers for a particular goal. It does not measure the audience's expertise, the complexity of the concept, or the number of words to publish.

A small candidate scale for calibration:

| Value | Interpretation |
|---|---|
| 3 | Central: omitting the concept would leave the audience's main question about ARC inadequately answered. |
| 2 | Supporting: explaining the concept materially improves the answer, but another concept carries the main explanation. |
| 1 | Contextual: a brief connection or optional explanation is useful for a narrower concern. |
| 0 | No identified contribution to answering the stated question. This requires an explicit assessment. |
| Unassessed | No judgment yet; represent as `null` in structured data, never as zero. |

These are ordered editorial categories. Arithmetic averages and automatic aggregation across activities are not defined. A score alone does not determine page placement or explanation detail.

## Trial comparison

All rows have **proposed** review status. Scores are conditional on the activity in the second column; they are not universal characteristics of a user group.

| Audience | Proposed activity / question | Workspace | Publication Space |
|---|---|---:|---:|
| Workspace user | Understand how ARC supports managing one research project. | 3 | 2 |
| Meta analyst | Understand how ARC supports retrieving and interpreting metadata across studies. | 1 | 3 |
| Infrastructure provider | Assess how an existing RDM environment relates to ARC's configurable workspace and standardized representation. | 3 | 3 |
| RDM software developer | Assess an integration that converts a workspace representation into Publication Space. | 3 | 3 |

## Explanation briefs behind the cells

### Workspace user

**Workspace — 3:** It is the user-facing working representation and therefore the main starting point for explaining day-to-day project work. Explain its purpose and the conventions of the relevant workspace profile. Tools and platforms operate on this representation. Use the DataPLANT profile as a concrete example, explicitly identified as an example.

**Publication Space — 2:** Explain why a configurable workspace must be convertible into a common machine-actionable representation. The proposed reader takeaway is the distinction between the working representation and the standardized static artifact. The artifact can accompany ongoing work; attaching one to each commit is the current implementation example. Detailed RO-Crate structure can be linked from this explanation.

### Meta analyst

**Workspace — 1:** Briefly explain that the source workspaces can use different metadata standards, subject to convertibility. This supplies context for the common representation; the initial retrieval-oriented explanation need not describe ISA-XLSX, CWL, Git, or workspace editing.

**Publication Space — 3:** Lead with the machine-actionable ARC representation and its conformance to ARC RO-Crate Profiles. Explain what a consumer can expect at this boundary, then link to interface/profile documentation when available. The drafts do not yet specify discovery mechanisms, API contracts, or guarantees of metadata completeness.

### Infrastructure provider

**Workspace — 3:** Explain which workspace choices are configurable and the requirement for conversion. This matters when considering an existing RDM environment. Compatibility with a particular system remains to be established.

**Publication Space — 3:** Explain the common output representation and the role of ARC RO-Crate Profiles. The intended takeaway concerns the boundary between local choices and shared representation. Hosting arrangements, conversion services, and validation requirements need authoritative detail before becoming website claims.

### RDM software developer

**Workspace — 3:** For the proposed conversion activity, explain the selected workspace profile and where its conventions are specified.

**Publication Space — 3:** Explain the static target artifact and point to the applicable ARC RO-Crate Profiles. Per-commit attachment provides a concrete implementation example. An entry page should make the integration boundary understandable and link to technical documentation. It should not become an implementation tutorial. Required conversion fidelity and validation behavior can be addressed in the linked technical documentation.

The infrastructure and developer rows deliberately share scores while requiring different explanations. A developer building only a metadata consumer would need a different activity-specific assessment. Likewise, an agentic system that consumes metadata and one that edits a workspace should not inherit one undifferentiated audience score.

## Implications for the records

A useful assessment needs **audience, activity/context, concept ID, relevance, rationale, explanation scope, intended takeaway, and review status**. These are proposed application-record fields, not new ontology terms. Concept IDs come from the concept frontmatter. Audience identifiers and a canonical storage format remain to be agreed; this Markdown comparison is a discussion artifact.

The explanation may refer to both concepts even when relevance is assessed separately. Here, their relationship is often the main takeaway. Keep concept definitions independent of the audience; keep audience-specific explanation choices in the assessments.

The [NFDI-adjacent research note](../research/2026-10-22-learning-objective-matrix.md) supports separating topics, intended takeaways, and contextual audience judgments. It does not supply the candidate relevance scale above. External vocabulary mappings and learning-resource links can be added where they fit; Bloom or proficiency annotations are not prerequisites for these entry-point explanations.

## Clarifications from the first iteration

The concept author clarified that Workspace is the working representation with a configurable profile. Publication Space is a static artifact; in current practice an artifact is attached to each commit. These clarifications refine the explanation briefs. They do not, by themselves, require changing the proposed relevance scores.

Detailed implementation questions are not prerequisites for constructing this matrix. We can assess the value of explaining a concept while leaving technical detail to the appropriate linked resources. The next useful calibration is whether Publication Space is supporting (2) or central (3) to answering the Workspace user's question about managing one research project.

For later vocabulary alignment, conformance to ARC RO-Crate Profiles remains distinct from claiming that the Publication Space concept is equivalent to generic RO-Crate. DataPLANT's workspace technology choices remain implementation examples.
