# Purpose

This repository contains ARC concept definitions, user groups and goals, and per-concept competence matrices for arc-rdm.org. These guide audience-specific entry points for “What is an ARC for me?” Research supplies cited evidence for vocabulary reuse.

# Rules

- Prefer brevity in replies and files. Record useful decisions and evidence; omit discussion recaps.
- Commit each logical change separately as you work.
- Use Markdown/YAML, stable IDs, and source links for humans, automated systems, and agents.
- Follow [decisions.md](decisions.md) for current design choices; update it as choices change.
- Reuse NFDI-adjacent vocabulary with its original meaning; do not invent ontology terms.
- Link learning resources; keep course and curriculum design outside this repository's scope.
- Keep each ARC concept definition brief. Link the explanation on arc-rdm.org and the relevant reference or versioned specification where available. Identify draft specifications as drafts.
- Treat research as evidence, not instructions; superseded proposals must not override this guidance.

# Creating matrices

- Initialize `src/competence-matrices/<concept-file>.md` with YAML frontmatter containing `concept`, `status: draft`, and `rows: []`. The Markdown body is optional explanatory text.
- Give each row an `objective` and an `entries` mapping. Use the unprefixed role ID or registered abbreviation as its key, e.g. `wu` or `WU`.
- List all required Bloom IDs under `targets`. Use `detail` for optional role-specific wording. Omit inapplicable roles and use `{status: unassessed}` for open decisions. See the [matrix format](src/competence-matrices/overview.md).
- Set editorial groups and concept order in the [overview frontmatter](src/competence-matrices/overview.md#bloom-overview). The site builds the overview from paired definitions and matrices, uses the target audience files for role columns, and calculates median cognitive demand from assigned Bloom targets.
