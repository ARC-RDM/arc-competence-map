# Learning Objectives Matrix for RDM: evidence for the ARC system design

Recorded: 2026-10-22.

This note records the passages in the English V3 README that are relevant to designing our ARC concepts, user groups, learning objectives, and relevance matrix. It distinguishes the publication's guidance from our interpretation and from decisions made in the discussion. It supplements [the preliminary research](2026-10-21.md); it does not finalize the system or a scoring rubric.

## Source and archived copy

Petersen, B., Altemeier, F., Boße, S., et al. (2025). *Learning Objectives Matrix on the Topic of Research Data Management (RDM)*, Version 3, English edition. DOI: [10.5281/zenodo.15846806](https://doi.org/10.5281/zenodo.15846806).

- **Document read:** [README_LOM-RDM_V3_eng.pdf](README_LOM-RDM_V3_eng.pdf), 33 pages. Printed page numbers match PDF page numbers.
- **Release:** [Zenodo record 15846806](https://zenodo.org/records/15846806). The matrix is V3; Zenodo labels this English release record `v1`.
- **Download:** [Original PDF](https://zenodo.org/records/15846806/files/README_LOM-RDM_V3_eng.pdf?download=1).
- **Retrieved:** 2026-10-22. The local PDF is an unchanged copy, 635,022 bytes.
- **Published MD5, verified:** `d92f5eb674da3b64f2be25340584ba2a`.
- **Local SHA-256:** `7e087164fb1e5aaf0d9f8c4fbdb82e747b45e0bec76d783c1daf60b37cd226ec`.
- **License:** CC BY 4.0 unless otherwise stated; see [p. 3](README_LOM-RDM_V3_eng.pdf#page=3). Figures 1 and 2 are separately labelled CC0. Attribution is retained here; summaries and ARC design interpretations below are our additions.

Page links below refer to this archived PDF. If a Markdown viewer does not honor PDF page fragments, use the printed page number. Statements about the source's technical maturity describe this release, not an independently verified status of later work.

## Project intent established in the discussion

These are project choices, not claims from the publication:

- The website answers **what an ARC is for a particular user group**. The matrix is its editorial backend: it grounds which concepts matter, the perspective used to explain them, and the appropriate amount and kind of detail for each audience.
- Learning and training resources will be linked from the website. Designing workshops, exercises, assessments, proficiency progression, or complete learning paths is outside this site's purpose.
- Alignment with emerging NFDI models remains important. Reuse their concepts, identifiers, and useful distinctions in proportion to this explanatory purpose; do not import a training-material architecture merely because the website supports understanding.
- Relevance primarily means how useful a concept is for helping a user group understand what ARC offers for its goals.
- Reuse established ontology vocabulary. Local records for ARC concepts, stories, mappings, and a documented application profile are acceptable; this does not authorize inventing new ontology classes or properties.
- Agents should be able to maintain and consume the records, and agentic systems also remain an intended audience.
- The live arc-rdm.org content is not a source for current ARC concept recommendations.
- No relevance scale, mandatory Bloom annotation, or final semantic model has been selected. O*NET has not been adopted as a foundation.

## Relevant passages and their implications

The middle column paraphrases the cited passage unless explicitly marked as a quotation. The final column contains our design interpretation, not a requirement imposed by the authors.

| Passage | What the publication establishes | Implication for our design |
|---|---|---|
| **§1, pp. 6–7; §6.1, p. 25:** [purpose](README_LOM-RDM_V3_eng.pdf#page=6), [adaptation scenarios](README_LOM-RDM_V3_eng.pdf#page=25) | The matrix supplies generic RDM topics and learning objectives that can be extended for particular subjects and needs. An NFDI consortium creating its own adaptation is an explicit application scenario. | Treat the publication as the methodological starting point for an ARC adaptation. Its scope supports reuse and contextualization rather than replacing our audience analysis. |
| **§2, p. 7; §5.3, p. 23:** [users of the matrix](README_LOM-RDM_V3_eng.pdf#page=7), [learner groups](README_LOM-RDM_V3_eng.pdf#page=23) | The matrix is intended for people designing or supporting learning. Its learner categories are Bachelor's students, Master's students, early-career researchers, and data stewards. | Distinguish maintainers from the audiences represented in our matrix. The four source groups need not replace our responsibility-based ARC groups. |
| **§4, p. 12:** [selection and adaptation](README_LOM-RDM_V3_eng.pdf#page=12) | Reusers must select, refine, prioritize, and sequence objectives for their actual audience and use case. The generic matrix does not replace a locally designed curriculum or event plan. | Begin with user needs and the intended takeaway. Select suitable generic RDM objectives and adapt them where necessary. |
| **§§4.1–4.2, pp. 12–14; Table 1, p. 14:** [observable objectives](README_LOM-RDM_V3_eng.pdf#page=14) | Objectives should describe observable behavior that makes achievement checkable. Merely saying that someone knows or is familiar with a topic is insufficiently precise. | Record what a visitor should be able to explain, distinguish, assess, or do. A concept name alone cannot express this. For a website, this need not imply a formal examination. |
| **§4.3, p. 15; Table 5, p. 22:** [objective components](README_LOM-RDM_V3_eng.pdf#page=15), [column definitions](README_LOM-RDM_V3_eng.pdf#page=22) | An objective has an ability statement, an action component, and a content component. These are stored separately, alongside a complete sentence. | Keep concepts and objectives separate. Structured action/content fields can support consistent human authoring and automated checks while preserving readable prose. |
| **§4.4, pp. 15–16; Figure 2:** [Bloom categorization](README_LOM-RDM_V3_eng.pdf#page=15) | Bloom categories help structure cognitive demand and sequencing. The matrix uses a restricted verb set. The authors allow disciplinary variation and verbs associated with more than one category, and distinguish cognitive category from learner audience. | If used, attach Bloom to an objective, not to a concept or user group as a universal level. Do not derive relevance from it. |
| **§4.5, pp. 17–18; Table 3:** [knowledge dimensions](README_LOM-RDM_V3_eng.pdf#page=17) | Objectives can address factual, conceptual, procedural, and metacognitive knowledge, with multiple dimensions applicable. Changes to the objective can change those annotations. | These categories can distinguish conceptual explanation from procedural capability without inventing a single depth ladder. Whether to include them in the first version remains open. |
| **§§4.6–4.7, pp. 18–21; Table 4:** [customization](README_LOM-RDM_V3_eng.pdf#page=18) | Reusers can change actions and add conditions such as disciplinary context, collaboration, independence, or a concrete output. Such adaptations may change the cognitive or knowledge/competence classification. | Preserve the source objective and the adapted wording separately. An agent should propose a reclassification for review when the action or conditions change. |
| **§5.3, pp. 22–23:** [audience suitability](README_LOM-RDM_V3_eng.pdf#page=23) | An `x` indicates suitability for a learner group. The authors identify this as an editorial assessment and ask reusers to check and adapt it. | Audience suitability is a contextual judgment, not a calculated consequence of Bloom. Imported marks are evidence to review, not automatically accepted ARC judgments. |
| **§4, p. 12; §5.2, p. 21; §5.3, p. 23:** [sequencing](README_LOM-RDM_V3_eng.pdf#page=12), [formatting](README_LOM-RDM_V3_eng.pdf#page=21) | Display order should not be treated as a course sequence. Topic order, grouping, and colors do not express weighting; objectives are randomly ordered within subjects. | Keep topic organization, website priority, and learning sequence distinct. A numerical ID or position in a table is not a rank. |
| **§7, pp. 27–29:** [Linked Data roadmap](README_LOM-RDM_V3_eng.pdf#page=27) | The authors identify missing persistent element identifiers, semantic relationships, machine-readable column descriptions, and agreed versioning/multilingual workflows. They propose semantic enrichment with established vocabularies and individual URIs. | Our interoperability concerns are explicitly recognized upstream. Use this as design guidance, while acknowledging that the release does not supply a finished semantic model for the entire matrix. |
| **§3.2, pp. 9–10; §8, pp. 29–30:** [review process](README_LOM-RDM_V3_eng.pdf#page=9) | Development combined community workshops, editorial iteration, checks for completeness and redundancy, and EduTrain review. ChatGPT assistance is mentioned within that process. | Agent-assisted proposals fit a reviewable workflow, but this is not evidence that autonomous scoring or classification is validated. Preserve the reason and reviewer behind each accepted judgment. |

## Objective structure we can reuse

Section 4.3 gives this sentence structure directly:

> [learners are able to] [action component/verb] [content component]

Source: [p. 15](README_LOM-RDM_V3_eng.pdf#page=15).

The accompanying text allows contextual conditions to refine an objective. For our adaptation, a record could therefore retain an action, content, relevant conditions, and the complete wording. This proposed record structure is an application-profile choice; the publication does not prescribe our file format or schema.

An illustrative, generic RDM distinction is:

- Explain why metadata affects reuse.
- Apply a supplied metadata schema to a dataset.
- Assess whether a dataset description supports a particular reuse task.

These are our examples, not quotations or proposed ARC specification terms. They show why a shared topic can lead to different objectives without assigning one universal depth to the topic.

For the website's entry-point purpose, an intended reader takeaway might concern explaining relevance to one's own work or making an informed next-step decision. Objective formulations can help clarify that takeaway when useful; a separate objective catalogue is not a prerequisite for the site. Tutorials and other learning resources will be linked destinations. This distinction follows the user's scope clarification; it is not a separate website-design framework supplied by the README.

## How Bloom and knowledge dimensions should be interpreted

Figure 2 uses the following categories and restricted verb associations. This is the publication's classification convention, not a rule that every occurrence of a verb universally determines cognitive demand.

| Bloom category | Verbs shown in the matrix's figure |
|---|---|
| 1. Remember | name |
| 2. Understand | explain |
| 3. Apply | apply, carry out |
| 4. Analyse | analyse, differentiate, discuss |
| 5. Evaluate | assess, evaluate |
| 6. Create | develop, design |

Source: [§4.4 and Figure 2, pp. 15–16](README_LOM-RDM_V3_eng.pdf#page=16). The diagram is a pyramid. The surrounding text explicitly allows variation in verb assignment and says that cognitive categories do not identify target audiences. The README does not provide a broader critique of hierarchical interpretations of Bloom; such an argument would require a separate source.

The four knowledge dimensions are a separate annotation: factual knowledge concerns facts and terminology; conceptual knowledge concerns relationships and structures; procedural knowledge concerns methods and how to act; metacognitive knowledge concerns awareness of one's own cognition. An objective can address several. They are not relevance grades. See [§4.5, p. 17](README_LOM-RDM_V3_eng.pdf#page=17).

**Language-edition caution:** footnote 10 on p. 17 says the English edition deliberately replaced the German professional/methodological/personal/social competence categories with revised-Bloom knowledge dimensions and revised the assignments. The editions are not semantically interchangeable translations. Some examples on [pp. 20–21](README_LOM-RDM_V3_eng.pdf#page=20) still discuss the earlier competence categories. Future imports must retain the edition and inspect the actual column meanings rather than equating them by position.

## What this supports in the ARC system

The following is a working proposal for discussion, revised after the user's scope clarification. It is not an adopted schema:

1. **Concept records** describe current ARC concepts and link to existing vocabulary where the meanings fit.
2. **Audience and story records** describe who needs an entry point, their goal, and the context that makes a concept useful.
3. **Audience–concept entries** are the central editorial records: they ground relevance, explanatory detail, audience-specific framing, and the intended reader takeaway, with a rationale and supporting context. The scale and exact fields remain to be agreed.
4. **NFDI alignments** connect these records to existing terms and, where useful, relevant learning objectives. Bloom and knowledge-dimension annotations are optional design aids under consideration, not required training levels for the website.
5. **The matrix and audience-specific website views** draw on the same structured records. Links lead to suitable learning resources for visitors who want to go further.

This selectively applies the publication's distinctions to an explanatory entry point. It does not make the site a course or assume that the README defines our audience–concept relationship, editorial priority, or explanatory detail scale.

For agentic maintenance, structured components enable checks for missing context, unresolved references, duplicate objectives, or changed source wording. Semantic suggestions and audience judgments still require evidence and review. For the agentic-system audience, observable capabilities and interface needs should be recorded explicitly; the publication does not establish that human cognitive classifications apply to software agents.

## Boundaries and decisions still open

- **Relevance scoring:** the README provides binary audience suitability, not a graded entry-point usefulness scale, scoring formula, or calibration procedure. It does not justify converting Bloom categories or knowledge dimensions into relevance scores. Our scoring decision remains open.
- **Missing assessments:** do not silently turn an unassessed local cell into a negative judgment. The source does not define the missing-data and review-state conventions needed for our application.
- **Reuse versus adaptation:** contextualizing an objective can change its meaning and classification. Retain the original reference and identify the local adaptation rather than presenting it as an unchanged source assertion.
- **Semantic infrastructure:** distinguish the already published SKOS glossary from the full matrix's proposed SKOS model. At [p. 29](README_LOM-RDM_V3_eng.pdf#page=29), the latter still needs identifier, namespace, publication, and maintenance arrangements. The README is not a completed ontology to import wholesale.
- **Local modeling:** record fields, relationships, provenance conventions, and validation rules still need an application profile. Reusing vocabulary does not remove those design decisions or establish a lossless RDF export automatically.
- **Next substantive step:** test the method on a current ARC concept supplied by the project, with contrasting audiences. Identify the explanation and level of detail each audience needs, then assess how relevance scoring and optional NFDI annotations support those editorial choices. No such concept or example has been adopted yet.
