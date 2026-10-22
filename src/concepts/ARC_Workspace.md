---
id: arc-workspace
status: draft
language: en
aliases: []
sources: []
---


# ARC Workspace

## Definition

The ARC Workspace is the user-facing working representation of an ARC, organized according to a configurable workspace profile.
The metadata standards used in the ARC Workspace are customizable, as long as the workspace can be converted into the [ARC Publication Space](ARC_Publication_Space.md).

## Purpose

The ARC Workspace supports the management, organization, and use of an ARC's resources and components.

## Example

DataPLANT uses ISA-XLSX formatted metadata sheets and workflows described with CWL in their workspace profile, and versions this workspace as a git repository on the ARC DataHUB.
DataPLANT tools work on this workspace profile.

## Relationships

- `arc-publication-space`: the workspace must be convertible into this standardized, machine-actionable representation.

## Boundaries and open questions

Workspace refers to the working representation. Tools and platforms operate on that representation.
The DataPLANT workspace profile above is an implementation example.

## References

<!-- Record authoritative sources in the YAML header. Use this section for
additional background or notes about those sources.
Candidate ontology terms can be listed here with a URL and an explanation of
why they may fit; label them as candidates until the mapping has been reviewed.
-->
