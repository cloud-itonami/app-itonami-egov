export const REPO_FULL_NAME = "cloud-itonami/app-itonami-egov" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-egov-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiegov" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEgov" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami E-Gov Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the Itonami e-Gov bot system that connects citizens and government officials through shared institutional procedure packs across seven jurisdictions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiEgovToRepositoryAnchor",
    "fromObject": "AdministrativeJurisdiction",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiEgovToCanonicalParent",
    "fromObject": "AdministrativeJurisdiction",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-egov-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AdministrativeJurisdiction": "jurisdictionId",
  "AdministrativeProcedure": "procedureId",
  "ProcedureFilingCandidate": "candidateId",
  "MatsuriHandoffPacket": "packetId",
  "RegulatedProfessionBoundary": "boundaryId",
  "MurakumoPackGenerationRun": "runId"
} as const;
export const ACTION_BINDINGS = {
  "create-matsuri-handoff-packet": {
    "objectType": "MatsuriHandoffPacket",
    "primaryKey": "packetId"
  },
  "evaluate-procedure-candidates": {
    "objectType": "ProcedureFilingCandidate",
    "primaryKey": "candidateId"
  },
  "generate-jurisdiction-pack-via-murakumo": {
    "objectType": "MurakumoPackGenerationRun",
    "primaryKey": "runId"
  },
  "record-primary-source-verification": {
    "objectType": "AdministrativeProcedure",
    "primaryKey": "procedureId"
  },
  "activate-jurisdiction-pack": {
    "objectType": "AdministrativeJurisdiction",
    "primaryKey": "jurisdictionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
