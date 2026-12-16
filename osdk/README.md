<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-egov — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-egov-v1`
- **Display Name**: Itonami E-Gov Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiEgovToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiEgovToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AdministrativeJurisdiction` (PK: `jurisdictionId`) — A jurisdiction (country or sub-national region) covered by the Itonami e-Gov system, represented by a seido EDN pack.
- `AdministrativeProcedure` (PK: `procedureId`) — A single administrative procedure (e.g. address change notification, birth registration, tax filing) encoded in a jurisdiction's seido EDN pack.
- `ProcedureFilingCandidate` (PK: `candidateId`) — A candidate procedure identified for a citizen or entity based on their situation, with source citations and uncertainty flags.
- `MatsuriHandoffPacket` (PK: `packetId`) — A handoff packet prepared by the matsuri profile for transfer to a human government reviewer, containing only consented items.
- `RegulatedProfessionBoundary` (PK: `boundaryId`) — A boundary definition for a regulated profession (e.g. tax accountant under 税理士法第52条) that constrains what the system may and may not do.
- `MurakumoPackGenerationRun` (PK: `runId`) — A record of a Murakumo-driven generation run that produces or updates jurisdiction procedure packs.
