---
id: arc-publication-space
status: draft
language: en
aliases: []
sources: []
---

# ARC Publication Space

## Definition

The ARC Publication Space is a static artifact representing an ARC as a machine-actionable FAIR Digital Object (FDO).
It implements the ARC RO-Crate Profiles, meaning it is always an RO-Crate.

## Purpose

The ARC Publication Space ensures that the ARC is represented in a standardized, machine-actionable format, facilitating interoperability, reproducibility, and long-term preservation of the ARC's resources and metadata as a FAIR Digital Object.

## Example

DataPLANT uses the ARC Publication Space as a unified machine entry point, e.g. for API access to ARC metadata, or as Data Publications on the ARChive.
In current practice, a static Publication Space artifact is attached to each commit of the workspace.

## Relationships

- `arc-workspace`: a Publication Space artifact can be produced by converting the working representation of an ARC.

## Boundaries and open questions

Publication Space artifacts can accompany ongoing work, as illustrated by the per-commit practice above.
Per-commit attachment describes current implementation practice.

## References

<!-- Record authoritative sources in the YAML header. Use this section for
additional background or notes about those sources.
Candidate ontology terms can be listed here with a URL and an explanation of
why they may fit; label them as candidates until the mapping has been reviewed.
-->
