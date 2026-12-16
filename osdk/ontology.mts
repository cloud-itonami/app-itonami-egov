import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAdministrativeJurisdiction = defineObject({
  apiName: "AdministrativeJurisdiction",
  displayName: "Administrative Jurisdiction",
  pluralDisplayName: "Administrative Jurisdictions",
  description: "A jurisdiction (country or sub-national region) covered by the Itonami e-Gov system, represented by a seido EDN pack.",
  primaryKeyPropertyApiName: "jurisdictionId",
  titlePropertyApiName: "jurisdictionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jurisdictionId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    packStatus: str(),
    lastSyncedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdministrativeProcedure = defineObject({
  apiName: "AdministrativeProcedure",
  displayName: "Administrative Procedure",
  pluralDisplayName: "Administrative Procedures",
  description: "A single administrative procedure (e.g. address change notification, birth registration, tax filing) encoded in a jurisdiction's seido EDN pack.",
  primaryKeyPropertyApiName: "procedureId",
  titlePropertyApiName: "procedureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procedureId: str(),
    procedureName: str(),
    legalBasis: str(),
    deadlineDays: int(),
    requiresExpertise: bool(),
    sourceSha256: str(),
    sourceRetrievedAt: ts(),
    jurisdictionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcedureFilingCandidate = defineObject({
  apiName: "ProcedureFilingCandidate",
  displayName: "Procedure Filing Candidate",
  pluralDisplayName: "Procedure Filing Candidates",
  description: "A candidate procedure identified for a citizen or entity based on their situation, with source citations and uncertainty flags.",
  primaryKeyPropertyApiName: "candidateId",
  titlePropertyApiName: "candidateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    candidateId: str(),
    candidateStatus: str(),
    sourceCitations: str(),
    deadlineWarning: str(),
    uncertaintyFlags: str(),
    identifiedAt: ts(),
    isDrafted: bool(),
    procedureId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMatsuriHandoffPacket = defineObject({
  apiName: "MatsuriHandoffPacket",
  displayName: "Matsuri Handoff Packet",
  pluralDisplayName: "Matsuri Handoff Packets",
  description: "A handoff packet prepared by the matsuri profile for transfer to a human government reviewer, containing only consented items.",
  primaryKeyPropertyApiName: "packetId",
  titlePropertyApiName: "packetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    packetId: str(),
    consentItems: str(),
    recipientAgency: str(),
    recipientRole: str(),
    intakeChecklistStatus: str(),
    preparedAt: ts(),
    isConsentVerified: bool(),
    candidateId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatedProfessionBoundary = defineObject({
  apiName: "RegulatedProfessionBoundary",
  displayName: "Regulated Profession Boundary",
  pluralDisplayName: "Regulated Profession Boundarys",
  description: "A boundary definition for a regulated profession (e.g. tax accountant under 税理士法第52条) that constrains what the system may and may not do.",
  primaryKeyPropertyApiName: "boundaryId",
  titlePropertyApiName: "boundaryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    boundaryId: str(),
    professionName: str(),
    legalBasis: str(),
    exclusiveScope: str(),
    appliesToJurisdictions: str(),
    enforcementLevel: str(),
    jurisdictionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoPackGenerationRun = defineObject({
  apiName: "MurakumoPackGenerationRun",
  displayName: "Murakumo Pack Generation Run",
  pluralDisplayName: "Murakumo Pack Generation Runs",
  description: "A record of a Murakumo-driven generation run that produces or updates jurisdiction procedure packs.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    targetJurisdiction: str(),
    runStatus: str(),
    proceduresGenerated: int(),
    startedAt: ts(),
    completedAt: ts(),
    isSourceVerified: bool(),
    jurisdictionId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJurisdictionContainsProcedure = defineLink({
  apiName: "jurisdictionContainsProcedure",
  one: {
    object: objAdministrativeJurisdiction,
    metadata: {
      apiName: "procedures",
      displayName: "procedures",
      pluralDisplayName: "procedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdministrativeProcedure,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jurisdictionId",
});

export const linkProcedureYieldsFilingCandidate = defineLink({
  apiName: "procedureYieldsFilingCandidate",
  one: {
    object: objAdministrativeProcedure,
    metadata: {
      apiName: "filingCandidates",
      displayName: "filingCandidates",
      pluralDisplayName: "filingCandidates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcedureFilingCandidate,
    metadata: {
      apiName: "sourceProcedure",
      displayName: "sourceProcedure",
      pluralDisplayName: "sourceProcedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "procedureId",
});

export const linkFilingCandidateBecomesHandoffPacket = defineLink({
  apiName: "filingCandidateBecomesHandoffPacket",
  one: {
    object: objProcedureFilingCandidate,
    metadata: {
      apiName: "handoffPackets",
      displayName: "handoffPackets",
      pluralDisplayName: "handoffPackets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMatsuriHandoffPacket,
    metadata: {
      apiName: "sourceCandidate",
      displayName: "sourceCandidate",
      pluralDisplayName: "sourceCandidate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "candidateId",
});

export const linkJurisdictionAppliesProfessionBoundary = defineLink({
  apiName: "jurisdictionAppliesProfessionBoundary",
  one: {
    object: objAdministrativeJurisdiction,
    metadata: {
      apiName: "professionBoundaries",
      displayName: "professionBoundaries",
      pluralDisplayName: "professionBoundaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatedProfessionBoundary,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jurisdictionId",
});

export const linkJurisdictionHasGenerationRun = defineLink({
  apiName: "jurisdictionHasGenerationRun",
  one: {
    object: objAdministrativeJurisdiction,
    metadata: {
      apiName: "generationRuns",
      displayName: "generationRuns",
      pluralDisplayName: "generationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoPackGenerationRun,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jurisdictionId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiEgovToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiEgovGovernedRecords",
      displayName: "itonamiEgovGovernedRecords",
      pluralDisplayName: "itonamiEgovGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdministrativeJurisdiction,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiEgovToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiEgovDomainItems",
      displayName: "itonamiEgovDomainItems",
      pluralDisplayName: "itonamiEgovDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdministrativeJurisdiction,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateMatsuriHandoffPacket = defineCreateObjectAction({
  objectType: objMatsuriHandoffPacket,
  apiName: "create-matsuri-handoff-packet",
  displayName: "Create Matsuri Handoff Packet",
  description: "Creates a handoff packet from a procedure filing candidate, including only consented items and preparing the intake checklist for government reviewer transfer.",
  status: "active",
  parameterConfiguration: {
    packetId: reqStr(),
    consentItems: reqStr(),
    recipientAgency: reqStr(),
    recipientRole: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateProcedureCandidates = defineCreateObjectAction({
  objectType: objProcedureFilingCandidate,
  apiName: "evaluate-procedure-candidates",
  displayName: "Evaluate Procedure Candidates",
  description: "Evaluates a set of procedure filing candidates against jurisdiction rules, updating their status and flagging any deadline warnings or uncertainty items.",
  status: "active",
  parameterConfiguration: {
    candidateId: reqStr(),
    candidateStatus: reqStr(),
    sourceCitations: reqStr(),
    deadlineWarning: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateJurisdictionPackViaMurakumo = defineCreateObjectAction({
  objectType: objMurakumoPackGenerationRun,
  apiName: "generate-jurisdiction-pack-via-murakumo",
  displayName: "Generate Jurisdiction Pack via Murakumo",
  description: "Initiates a Murakumo-driven generation run for a target jurisdiction, creating or updating administrative procedures from primary sources.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    targetJurisdiction: reqStr(),
    runStatus: reqStr(),
    proceduresGenerated: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPrimarySourceVerification = defineCreateObjectAction({
  objectType: objAdministrativeProcedure,
  apiName: "record-primary-source-verification",
  displayName: "Record Primary Source Verification",
  description: "Records a verification event for an administrative procedure's primary source, updating the source SHA-256 hash and retrieval timestamp.",
  status: "active",
  parameterConfiguration: {
    procedureId: reqStr(),
    procedureName: reqStr(),
    legalBasis: reqStr(),
    deadlineDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateJurisdictionPack = defineCreateObjectAction({
  objectType: objAdministrativeJurisdiction,
  apiName: "activate-jurisdiction-pack",
  displayName: "Activate Jurisdiction Pack",
  description: "Activates a jurisdiction's procedure pack, making it available for citizen-facing and government-facing bot profiles.",
  status: "active",
  parameterConfiguration: {
    jurisdictionId: reqStr(),
    jurisdictionCode: reqStr(),
    jurisdictionName: reqStr(),
    packStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
