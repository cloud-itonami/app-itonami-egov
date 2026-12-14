// Canonical Multi-Jurisdiction Palantir OSDK (@osdk/maker) Domain Ontology for cloud-itonami/app-itonami-egov (AWAI-4437).
// Primary executable otehon SSOT (P0); paired 1-to-1 with osdk/egov-7jurisdictions.oac.kotoba (kotoba/oac/v1).
import {
  defineCreateObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
} from "@osdk/maker";

const string = { type: "string" } as const;
const integer = { type: "integer" } as const;
const boolean = { type: "boolean" } as const;

export const administrativeJurisdiction = defineObject({
  apiName: "AdministrativeJurisdiction",
  displayName: "Administrative Jurisdiction",
  pluralDisplayName: "Administrative Jurisdictions",
  primaryKeyPropertyApiName: "jurisdictionId",
  titlePropertyApiName: "displayName",
  properties: {
    jurisdictionId: string,
    countryCode: string,
    displayName: string,
    language: string,
    requiresSubdivision: boolean,
    scrutinyLevel: string,
    subdivisionCount: integer,
    reviewStatus: string,
    autoSubmitAllowed: boolean,
  },
});

export const administrativeProcedurePack = defineObject({
  apiName: "AdministrativeProcedurePack",
  displayName: "Administrative Procedure Pack",
  pluralDisplayName: "Administrative Procedure Packs",
  primaryKeyPropertyApiName: "packId",
  titlePropertyApiName: "packId",
  properties: {
    packId: string,
    jurisdictionId: string,
    version: string,
    language: string,
    requiresSubdivision: boolean,
    checkedOn: string,
    reviewBy: string,
    reviewStatus: string,
    reviewer: string,
    reviewedOn: string,
    retrievalStatus: string,
    autoSubmitAllowed: boolean,
    scrutinyLevel: string,
    generationEngine: string,
    generationPromptSha256: string,
    generationResponseSha256: string,
    sourceSha256: string,
    knownGapsJson: string,
    relatedAppsJson: string,
  },
});

export const administrativeProcedure = defineObject({
  apiName: "AdministrativeProcedure",
  displayName: "Administrative Procedure",
  pluralDisplayName: "Administrative Procedures",
  primaryKeyPropertyApiName: "procedureId",
  titlePropertyApiName: "procedureTitle",
  properties: {
    procedureId: string,
    packId: string,
    jurisdictionId: string,
    procedureTitle: string,
    subject: string,
    appliesWhenJson: string,
    deadlineKind: string,
    deadlineDays: integer,
    deadlineAnchor: string,
    submitToJson: string,
    formsJson: string,
    unknownsJson: string,
    sourcesJson: string,
    retrievalStatus: string,
  },
});

export const procedureFilingCandidate = defineObject({
  apiName: "ProcedureFilingCandidate",
  displayName: "Procedure Filing Candidate",
  pluralDisplayName: "Procedure Filing Candidates",
  primaryKeyPropertyApiName: "candidateId",
  titlePropertyApiName: "procedureTitle",
  properties: {
    candidateId: string,
    procedureId: string,
    packId: string,
    jurisdictionId: string,
    principalRef: string,
    eventKind: string,
    procedureTitle: string,
    standing: string,
    deadlineDue: string,
    submitToSummary: string,
    submissionProposal: string,
    autoSubmitAllowed: boolean,
    reviewStatus: string,
    handoffRecipient: string,
    handoffConsentExpires: string,
    unknownsJson: string,
    sourcesJson: string,
  },
});

export const murakumoPackGenerationRun = defineObject({
  apiName: "MurakumoPackGenerationRun",
  displayName: "Murakumo Pack Generation Run",
  pluralDisplayName: "Murakumo Pack Generation Runs",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  properties: {
    runId: string,
    packId: string,
    jurisdictionId: string,
    mode: string,
    endpointUrl: string,
    modelId: string,
    generatedAt: string,
    latencyMs: integer,
    promptTokens: integer,
    completionTokens: integer,
    totalTokens: integer,
    promptSha256: string,
    responseSha256: string,
    ednSha256: string,
    reviewStatus: string,
    retrievalStatus: string,
    autoSubmitAllowed: boolean,
  },
});

export const regulatedProfessionBoundary = defineObject({
  apiName: "RegulatedProfessionBoundary",
  displayName: "Regulated Profession Boundary",
  pluralDisplayName: "Regulated Profession Boundaries",
  primaryKeyPropertyApiName: "boundaryId",
  titlePropertyApiName: "title",
  properties: {
    boundaryId: string,
    jurisdictionId: string,
    packId: string,
    title: string,
    statuteCitation: string,
    monopolyScopeJson: string,
    policyText: string,
  },
});

// ── Directed LinkTypes ────────────────────────────────────────────────────

export const jurisdictionToPacks = defineLink({
  apiName: "jurisdiction-to-packs",
  one: { object: administrativeJurisdiction, metadata: { apiName: "procedurePacks" } },
  toMany: { object: administrativeProcedurePack, metadata: { apiName: "jurisdiction" } },
  manyForeignKeyProperty: "jurisdictionId",
});

export const packToProcedures = defineLink({
  apiName: "pack-to-procedures",
  one: { object: administrativeProcedurePack, metadata: { apiName: "procedures" } },
  toMany: { object: administrativeProcedure, metadata: { apiName: "procedurePack" } },
  manyForeignKeyProperty: "packId",
});

export const procedureToCandidates = defineLink({
  apiName: "procedure-to-candidates",
  one: { object: administrativeProcedure, metadata: { apiName: "filingCandidates" } },
  toMany: { object: procedureFilingCandidate, metadata: { apiName: "procedure" } },
  manyForeignKeyProperty: "procedureId",
});

export const packToGenerationRuns = defineLink({
  apiName: "pack-to-generation-runs",
  one: { object: administrativeProcedurePack, metadata: { apiName: "generationRuns" } },
  toMany: { object: murakumoPackGenerationRun, metadata: { apiName: "targetPack" } },
  manyForeignKeyProperty: "packId",
});

export const jurisdictionToProfessionBoundaries = defineLink({
  apiName: "jurisdiction-to-profession-boundaries",
  one: { object: administrativeJurisdiction, metadata: { apiName: "regulatedProfessionBoundaries" } },
  toMany: { object: regulatedProfessionBoundary, metadata: { apiName: "jurisdiction" } },
  manyForeignKeyProperty: "jurisdictionId",
});

// ── Fail-Closed VALIDATE_ONLY -> VALIDATE_AND_EXECUTE Actions ─────────────

export const generateJurisdictionPackViaMurakumo = defineCreateObjectAction({
  objectType: murakumoPackGenerationRun,
  apiName: "generate-jurisdiction-pack-via-murakumo",
  displayName: "Generate Jurisdiction Pack via Murakumo",
  description:
    "Fail-closed Murakumo loopback pack generation action. Stamps reviewStatus=unreviewed, retrievalStatus=murakumo-draft-unverified, autoSubmitAllowed=false, and blocks non-loopback endpoints unless reviewed.",
  primaryKeyOption: "userInput",
});

export const evaluateProcedureCandidates = defineCreateObjectAction({
  objectType: procedureFilingCandidate,
  apiName: "evaluate-procedure-candidates",
  displayName: "Evaluate Procedure Candidates",
  description:
    "Produces candidate-only administrative procedure proposals with deadlines, citations, unknowns, and regulated-profession boundary warnings. Never proposes or performs auto-submission.",
  primaryKeyOption: "userInput",
});

export const createMatsuriHandoffPacket = defineModifyObjectAction({
  objectType: procedureFilingCandidate,
  apiName: "create-matsuri-handoff-packet",
  displayName: "Create Matsuri Handoff Packet",
  description:
    "Records consent-scoped minimal disclosure handoff metadata for Matsuri human-reviewer intake preparation; decision remains strictly human.",
});

export const recordPrimarySourceVerification = defineModifyObjectAction({
  objectType: administrativeProcedurePack,
  apiName: "record-primary-source-verification",
  displayName: "Record Primary Source Verification",
  description:
    "Records verified primary statute SHA-256 and human reviewer sign-off. Fails closed if reviewStatus=reviewed is requested without verified primary source SHA-256 and a human reviewer.",
});

export const DOMAIN_OBJECT_API_NAMES = [
  "AdministrativeJurisdiction",
  "AdministrativeProcedurePack",
  "AdministrativeProcedure",
  "ProcedureFilingCandidate",
  "MurakumoPackGenerationRun",
  "RegulatedProfessionBoundary",
] as const;

export const DOMAIN_LINK_API_NAMES = [
  "jurisdiction-to-packs",
  "pack-to-procedures",
  "procedure-to-candidates",
  "pack-to-generation-runs",
  "jurisdiction-to-profession-boundaries",
] as const;

export const DOMAIN_ACTION_API_NAMES = [
  "generate-jurisdiction-pack-via-murakumo",
  "evaluate-procedure-candidates",
  "create-matsuri-handoff-packet",
  "record-primary-source-verification",
] as const;
