// Auto-generated Palantir OSDK (@osdk/maker) ontology for cloud-itonami/app-itonami-egov
// Source: EDN-to-Palantir-OSDK (.mts) converter (Kanji Item #655)
// Dual-maintenance mode: .mts is canonical; original .edn retained until repo cutover
import {
  defineCreateObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
} from "@osdk/maker";

const string = { type: "string" } as const;
const integer = { type: "integer" } as const;
const double = { type: "double" } as const;
const boolean = { type: "boolean" } as const;

export const ednArtifactIndex = defineObject({
  apiName: "EdnArtifactIndex",
  displayName: "EDN Artifact Index",
  pluralDisplayName: "EDN Artifact Indices",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "relativePath",
  properties: {
    artifactId: string,
    repoId: string,
    relativePath: string,
    sourceSha256: string,
    schemaKind: string,
    dualMaintenanceMode: string,
  },
});

// Source: docs/evidence/jp-address-change-fixture-run.edn (namespace: run)
export const objEvidenceJpAddressChangeFixtureRunRecord = defineObject({
  apiName: "EvidenceJpAddressChangeFixtureRunRecord",
  displayName: "EvidenceJpAddressChangeFixtureRun Record",
  pluralDisplayName: "EvidenceJpAddressChangeFixtureRun Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runToday: string, // :run/today
    runFixtures: string, // :run/fixtures
    stepShakaiPlan: string, // :step/shakai-plan
    stepSharePacket: string, // :step/share-packet
    stepMatsuriIntake: string, // :step/matsuri-intake
    stepAfterSubmission: string, // :step/after-submission
  },
});

// Source: hermes/profiles/kaisha/itonami.edn (namespace: org)
export const objKaishaItonamiRecord = defineObject({
  apiName: "KaishaItonamiRecord",
  displayName: "KaishaItonami Record",
  pluralDisplayName: "KaishaItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capabilities: string, // :capabilities
    orgUnit: string, // :org/unit
    authority: string, // :authority
    profileDescription: string, // :profile/description
    profileId: string, // :profile/id
    ids: string, // :ids
    state: string, // :state
    invocation: string, // :invocation
    profileHermesCompatible: boolean, // :profile/hermes-compatible
    agentKind: string, // :agent/kind
    inference: string, // :inference
    runtime: string, // :runtime
    orgWorld: string, // :org/world
    itonamiSchema: string, // :itonami/schema
    placement: string, // :placement
    egov: string, // :egov
    cron: boolean, // :cron?
    orgGithub: string, // :org/github
    awaiBusiness: string, // :awai/business
  },
});

// Source: hermes/profiles/kaisha/itonami.edn (namespace: :capabilities)
export const objKaishaItonamiCapabilitiesItem = defineObject({
  apiName: "KaishaItonamiCapabilitiesItem",
  displayName: "KaishaItonami :capabilities Item",
  pluralDisplayName: "KaishaItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/kaisha/yakuwari.edn (namespace: yakuwari)
export const objKaishaYakuwariRecord = defineObject({
  apiName: "KaishaYakuwariRecord",
  displayName: "KaishaYakuwari Record",
  pluralDisplayName: "KaishaYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: hermes/profiles/kaisha/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objKaishaYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "KaishaYakuwariYakuwariCapabilitiesItem",
  displayName: "KaishaYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "KaishaYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/kaisha/yakuwari.edn (namespace: :yakuwari/runners)
export const objKaishaYakuwariYakuwariRunnersItem = defineObject({
  apiName: "KaishaYakuwariYakuwariRunnersItem",
  displayName: "KaishaYakuwari :yakuwari/runners Item",
  pluralDisplayName: "KaishaYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: hermes/profiles/matsuri/itonami.edn (namespace: org)
export const objMatsuriItonamiRecord = defineObject({
  apiName: "MatsuriItonamiRecord",
  displayName: "MatsuriItonami Record",
  pluralDisplayName: "MatsuriItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capabilities: string, // :capabilities
    orgUnit: string, // :org/unit
    authority: string, // :authority
    profileDescription: string, // :profile/description
    profileId: string, // :profile/id
    ids: string, // :ids
    state: string, // :state
    invocation: string, // :invocation
    profileHermesCompatible: boolean, // :profile/hermes-compatible
    agentKind: string, // :agent/kind
    inference: string, // :inference
    runtime: string, // :runtime
    orgWorld: string, // :org/world
    itonamiSchema: string, // :itonami/schema
    placement: string, // :placement
    egov: string, // :egov
    cron: boolean, // :cron?
    orgGithub: string, // :org/github
    awaiBusiness: string, // :awai/business
  },
});

// Source: hermes/profiles/matsuri/itonami.edn (namespace: :capabilities)
export const objMatsuriItonamiCapabilitiesItem = defineObject({
  apiName: "MatsuriItonamiCapabilitiesItem",
  displayName: "MatsuriItonami :capabilities Item",
  pluralDisplayName: "MatsuriItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/matsuri/yakuwari.edn (namespace: yakuwari)
export const objMatsuriYakuwariRecord = defineObject({
  apiName: "MatsuriYakuwariRecord",
  displayName: "MatsuriYakuwari Record",
  pluralDisplayName: "MatsuriYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: hermes/profiles/matsuri/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objMatsuriYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "MatsuriYakuwariYakuwariCapabilitiesItem",
  displayName: "MatsuriYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "MatsuriYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/matsuri/yakuwari.edn (namespace: :yakuwari/runners)
export const objMatsuriYakuwariYakuwariRunnersItem = defineObject({
  apiName: "MatsuriYakuwariYakuwariRunnersItem",
  displayName: "MatsuriYakuwari :yakuwari/runners Item",
  pluralDisplayName: "MatsuriYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: hermes/profiles/shakai/itonami.edn (namespace: org)
export const objShakaiItonamiRecord = defineObject({
  apiName: "ShakaiItonamiRecord",
  displayName: "ShakaiItonami Record",
  pluralDisplayName: "ShakaiItonami Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capabilities: string, // :capabilities
    orgUnit: string, // :org/unit
    authority: string, // :authority
    profileDescription: string, // :profile/description
    profileId: string, // :profile/id
    ids: string, // :ids
    state: string, // :state
    invocation: string, // :invocation
    profileHermesCompatible: boolean, // :profile/hermes-compatible
    agentKind: string, // :agent/kind
    inference: string, // :inference
    runtime: string, // :runtime
    orgWorld: string, // :org/world
    itonamiSchema: string, // :itonami/schema
    placement: string, // :placement
    egov: string, // :egov
    cron: boolean, // :cron?
    orgGithub: string, // :org/github
    awaiBusiness: string, // :awai/business
  },
});

// Source: hermes/profiles/shakai/itonami.edn (namespace: :capabilities)
export const objShakaiItonamiCapabilitiesItem = defineObject({
  apiName: "ShakaiItonamiCapabilitiesItem",
  displayName: "ShakaiItonami :capabilities Item",
  pluralDisplayName: "ShakaiItonami :capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/shakai/yakuwari.edn (namespace: yakuwari)
export const objShakaiYakuwariRecord = defineObject({
  apiName: "ShakaiYakuwariRecord",
  displayName: "ShakaiYakuwari Record",
  pluralDisplayName: "ShakaiYakuwari Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    yakuwariCapabilities: string, // :yakuwari/capabilities
    yakuwariRunners: string, // :yakuwari/runners
  },
});

// Source: hermes/profiles/shakai/yakuwari.edn (namespace: :yakuwari/capabilities)
export const objShakaiYakuwariYakuwariCapabilitiesItem = defineObject({
  apiName: "ShakaiYakuwariYakuwariCapabilitiesItem",
  displayName: "ShakaiYakuwari :yakuwari/capabilities Item",
  pluralDisplayName: "ShakaiYakuwari :yakuwari/capabilities Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    capability: string, // :capability
    decision: string, // :decision
    note: string, // :note
  },
});

// Source: hermes/profiles/shakai/yakuwari.edn (namespace: :yakuwari/runners)
export const objShakaiYakuwariYakuwariRunnersItem = defineObject({
  apiName: "ShakaiYakuwariYakuwariRunnersItem",
  displayName: "ShakaiYakuwari :yakuwari/runners Item",
  pluralDisplayName: "ShakaiYakuwari :yakuwari/runners Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    runner: string, // :runner
    weight: integer, // :weight
  },
});

// Source: seido/at.edn (namespace: pack)
export const objSeidoAtRecord = defineObject({
  apiName: "SeidoAtRecord",
  displayName: "SeidoAt Record",
  pluralDisplayName: "SeidoAt Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    packId: string, // :pack/id
    packVersion: string, // :pack/version
    packJurisdiction: string, // :pack/jurisdiction
    packLanguage: string, // :pack/language
    packRequiresSubdivision: boolean, // :pack/requires-subdivision
    packSubdivisions: string, // :pack/subdivisions
    packCheckedOn: string, // :pack/checked-on
    packReviewBy: string, // :pack/review-by
    reviewStatus: string, // :review/status
    reviewReviewer: string, // :review/reviewer
    reviewReviewedOn: string, // :review/reviewed-on
    packSources: string, // :pack/sources
    packProcedures: string, // :pack/procedures
  },
});

// Source: seido/at.edn (namespace: :pack/procedures)
export const objSeidoAtPackProceduresItem = defineObject({
  apiName: "SeidoAtPackProceduresItem",
  displayName: "SeidoAt :pack/procedures Item",
  pluralDisplayName: "SeidoAt :pack/procedures Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    procedureId: string, // :procedure/id
    procedureTitle: string, // :procedure/title
    subject: string, // :subject
    appliesWhen: string, // :applies-when
    deadline: string, // :deadline
    submitTo: string, // :submit-to
    unknowns: string, // :unknowns
    sources: string, // :sources
  },
});

// Source: seido/de.edn (namespace: pack)
export const objSeidoDeRecord = defineObject({
  apiName: "SeidoDeRecord",
  displayName: "SeidoDe Record",
  pluralDisplayName: "SeidoDe Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    packId: string, // :pack/id
    packVersion: string, // :pack/version
    packJurisdiction: string, // :pack/jurisdiction
    packLanguage: string, // :pack/language
    packRequiresSubdivision: boolean, // :pack/requires-subdivision
    packSubdivisions: string, // :pack/subdivisions
    packCheckedOn: string, // :pack/checked-on
    packReviewBy: string, // :pack/review-by
    reviewStatus: string, // :review/status
    reviewReviewer: string, // :review/reviewer
    reviewReviewedOn: string, // :review/reviewed-on
    packSources: string, // :pack/sources
    packProcedures: string, // :pack/procedures
  },
});

// Source: seido/de.edn (namespace: :pack/procedures)
export const objSeidoDePackProceduresItem = defineObject({
  apiName: "SeidoDePackProceduresItem",
  displayName: "SeidoDe :pack/procedures Item",
  pluralDisplayName: "SeidoDe :pack/procedures Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    procedureId: string, // :procedure/id
    procedureTitle: string, // :procedure/title
    subject: string, // :subject
    appliesWhen: string, // :applies-when
    deadline: string, // :deadline
    submitTo: string, // :submit-to
    unknowns: string, // :unknowns
    sources: string, // :sources
  },
});

// Source: seido/jp.edn (namespace: pack)
export const objSeidoJpRecord = defineObject({
  apiName: "SeidoJpRecord",
  displayName: "SeidoJp Record",
  pluralDisplayName: "SeidoJp Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    packId: string, // :pack/id
    packVersion: string, // :pack/version
    packJurisdiction: string, // :pack/jurisdiction
    packLanguage: string, // :pack/language
    packRequiresSubdivision: boolean, // :pack/requires-subdivision
    packSubdivisions: string, // :pack/subdivisions
    packCheckedOn: string, // :pack/checked-on
    packReviewBy: string, // :pack/review-by
    reviewStatus: string, // :review/status
    reviewReviewer: string, // :review/reviewer
    reviewReviewedOn: string, // :review/reviewed-on
    packTaxHolidays: string, // :pack/tax-holidays
    packRegulatedProfessions: string, // :pack/regulated-professions
    packElectronicPreservationRequirements: string, // :pack/electronic-preservation-requirements
    packSources: string, // :pack/sources
    packProcedures: string, // :pack/procedures
  },
});

// Source: seido/jp.edn (namespace: :pack/procedures)
export const objSeidoJpPackProceduresItem = defineObject({
  apiName: "SeidoJpPackProceduresItem",
  displayName: "SeidoJp :pack/procedures Item",
  pluralDisplayName: "SeidoJp :pack/procedures Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    procedureId: string, // :procedure/id
    procedureTitle: string, // :procedure/title
    subject: string, // :subject
    appliesWhen: string, // :applies-when
    deadline: string, // :deadline
    submitTo: string, // :submit-to
    sources: string, // :sources
    unknowns: string, // :unknowns
    taxCategory: string, // :tax/category
    taxAccountingType: string, // :tax/accounting-type
    forms: string, // :forms
    taxYearSources: string, // :tax/year-sources
  },
});

// Source: seido/se.edn (namespace: pack)
export const objSeidoSeRecord = defineObject({
  apiName: "SeidoSeRecord",
  displayName: "SeidoSe Record",
  pluralDisplayName: "SeidoSe Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    packId: string, // :pack/id
    packVersion: string, // :pack/version
    packJurisdiction: string, // :pack/jurisdiction
    packLanguage: string, // :pack/language
    packRequiresSubdivision: boolean, // :pack/requires-subdivision
    packSubdivisions: string, // :pack/subdivisions
    packCheckedOn: string, // :pack/checked-on
    packReviewBy: string, // :pack/review-by
    reviewStatus: string, // :review/status
    reviewReviewer: string, // :review/reviewer
    reviewReviewedOn: string, // :review/reviewed-on
    packSources: string, // :pack/sources
    packProcedures: string, // :pack/procedures
  },
});

// Source: seido/se.edn (namespace: :pack/procedures)
export const objSeidoSePackProceduresItem = defineObject({
  apiName: "SeidoSePackProceduresItem",
  displayName: "SeidoSe :pack/procedures Item",
  pluralDisplayName: "SeidoSe :pack/procedures Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    procedureId: string, // :procedure/id
    procedureTitle: string, // :procedure/title
    subject: string, // :subject
    appliesWhen: string, // :applies-when
    deadline: string, // :deadline
    submitTo: string, // :submit-to
    unknowns: string, // :unknowns
    sources: string, // :sources
  },
});

// Source: seido/us.edn (namespace: pack)
export const objSeidoUsRecord = defineObject({
  apiName: "SeidoUsRecord",
  displayName: "SeidoUs Record",
  pluralDisplayName: "SeidoUs Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    packId: string, // :pack/id
    packVersion: string, // :pack/version
    packJurisdiction: string, // :pack/jurisdiction
    packLanguage: string, // :pack/language
    packRequiresSubdivision: boolean, // :pack/requires-subdivision
    packSubdivisions: string, // :pack/subdivisions
    packCheckedOn: string, // :pack/checked-on
    packReviewBy: string, // :pack/review-by
    reviewStatus: string, // :review/status
    reviewReviewer: string, // :review/reviewer
    reviewReviewedOn: string, // :review/reviewed-on
    packSources: string, // :pack/sources
    packProcedures: string, // :pack/procedures
  },
});

// ── Directed Links (25) ─────────────────────────────────
export const link1 = defineLink({
  apiName: "artifact-to-evidence-jp-address-change-fixture-run-record-1",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsEvidenceJpAddressChangeFixtureRunRecord" } },
  toMany: { object: objEvidenceJpAddressChangeFixtureRunRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link2 = defineLink({
  apiName: "artifact-to-kaisha-itonami-record-2",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsKaishaItonamiRecord" } },
  toMany: { object: objKaishaItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link3 = defineLink({
  apiName: "artifact-to-kaisha-itonami-capabilities-item-3",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsKaishaItonamiCapabilitiesItem" } },
  toMany: { object: objKaishaItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link4 = defineLink({
  apiName: "artifact-to-kaisha-yakuwari-record-4",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsKaishaYakuwariRecord" } },
  toMany: { object: objKaishaYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link5 = defineLink({
  apiName: "artifact-to-kaisha-yakuwari-yakuwari-capabilities-item-5",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsKaishaYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objKaishaYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link6 = defineLink({
  apiName: "artifact-to-kaisha-yakuwari-yakuwari-runners-item-6",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsKaishaYakuwariYakuwariRunnersItem" } },
  toMany: { object: objKaishaYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link7 = defineLink({
  apiName: "artifact-to-matsuri-itonami-record-7",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMatsuriItonamiRecord" } },
  toMany: { object: objMatsuriItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link8 = defineLink({
  apiName: "artifact-to-matsuri-itonami-capabilities-item-8",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMatsuriItonamiCapabilitiesItem" } },
  toMany: { object: objMatsuriItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link9 = defineLink({
  apiName: "artifact-to-matsuri-yakuwari-record-9",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMatsuriYakuwariRecord" } },
  toMany: { object: objMatsuriYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link10 = defineLink({
  apiName: "artifact-to-matsuri-yakuwari-yakuwari-capabilities-item-10",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMatsuriYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objMatsuriYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link11 = defineLink({
  apiName: "artifact-to-matsuri-yakuwari-yakuwari-runners-item-11",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMatsuriYakuwariYakuwariRunnersItem" } },
  toMany: { object: objMatsuriYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link12 = defineLink({
  apiName: "artifact-to-shakai-itonami-record-12",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsShakaiItonamiRecord" } },
  toMany: { object: objShakaiItonamiRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link13 = defineLink({
  apiName: "artifact-to-shakai-itonami-capabilities-item-13",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsShakaiItonamiCapabilitiesItem" } },
  toMany: { object: objShakaiItonamiCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link14 = defineLink({
  apiName: "artifact-to-shakai-yakuwari-record-14",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsShakaiYakuwariRecord" } },
  toMany: { object: objShakaiYakuwariRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link15 = defineLink({
  apiName: "artifact-to-shakai-yakuwari-yakuwari-capabilities-item-15",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsShakaiYakuwariYakuwariCapabilitiesItem" } },
  toMany: { object: objShakaiYakuwariYakuwariCapabilitiesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link16 = defineLink({
  apiName: "artifact-to-shakai-yakuwari-yakuwari-runners-item-16",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsShakaiYakuwariYakuwariRunnersItem" } },
  toMany: { object: objShakaiYakuwariYakuwariRunnersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link17 = defineLink({
  apiName: "artifact-to-seido-at-record-17",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeidoAtRecord" } },
  toMany: { object: objSeidoAtRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link18 = defineLink({
  apiName: "artifact-to-seido-at-pack-procedures-item-18",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeidoAtPackProceduresItem" } },
  toMany: { object: objSeidoAtPackProceduresItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link19 = defineLink({
  apiName: "artifact-to-seido-de-record-19",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeidoDeRecord" } },
  toMany: { object: objSeidoDeRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link20 = defineLink({
  apiName: "artifact-to-seido-de-pack-procedures-item-20",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeidoDePackProceduresItem" } },
  toMany: { object: objSeidoDePackProceduresItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link21 = defineLink({
  apiName: "artifact-to-seido-jp-record-21",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeidoJpRecord" } },
  toMany: { object: objSeidoJpRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link22 = defineLink({
  apiName: "artifact-to-seido-jp-pack-procedures-item-22",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeidoJpPackProceduresItem" } },
  toMany: { object: objSeidoJpPackProceduresItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link23 = defineLink({
  apiName: "artifact-to-seido-se-record-23",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeidoSeRecord" } },
  toMany: { object: objSeidoSeRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link24 = defineLink({
  apiName: "artifact-to-seido-se-pack-procedures-item-24",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeidoSePackProceduresItem" } },
  toMany: { object: objSeidoSePackProceduresItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link25 = defineLink({
  apiName: "artifact-to-seido-us-record-25",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeidoUsRecord" } },
  toMany: { object: objSeidoUsRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});

// ── Typed OSDK Actions ─────────────────────────────────────────────
export const registerEdnArtifactIndex = defineCreateObjectAction({
  objectType: ednArtifactIndex,
  apiName: "register-edn-artifact-index",
  displayName: "Register EDN Artifact Index",
  primaryKeyOption: "userInput",
});
export const createEvidenceJpAddressChangeFixtureRunRecord = defineCreateObjectAction({
  objectType: objEvidenceJpAddressChangeFixtureRunRecord,
  apiName: "create-evidence-jp-address-change-fixture-run-record",
  displayName: "Create EvidenceJpAddressChangeFixtureRun Record",
  primaryKeyOption: "userInput",
});
export const modifyEvidenceJpAddressChangeFixtureRunRecord = defineModifyObjectAction({
  objectType: objEvidenceJpAddressChangeFixtureRunRecord,
  apiName: "modify-evidence-jp-address-change-fixture-run-record",
  displayName: "Modify EvidenceJpAddressChangeFixtureRun Record",
});
export const createKaishaItonamiRecord = defineCreateObjectAction({
  objectType: objKaishaItonamiRecord,
  apiName: "create-kaisha-itonami-record",
  displayName: "Create KaishaItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyKaishaItonamiRecord = defineModifyObjectAction({
  objectType: objKaishaItonamiRecord,
  apiName: "modify-kaisha-itonami-record",
  displayName: "Modify KaishaItonami Record",
});
export const createKaishaItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objKaishaItonamiCapabilitiesItem,
  apiName: "create-kaisha-itonami-capabilities-item",
  displayName: "Create KaishaItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyKaishaItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objKaishaItonamiCapabilitiesItem,
  apiName: "modify-kaisha-itonami-capabilities-item",
  displayName: "Modify KaishaItonami :capabilities Item",
});
export const createKaishaYakuwariRecord = defineCreateObjectAction({
  objectType: objKaishaYakuwariRecord,
  apiName: "create-kaisha-yakuwari-record",
  displayName: "Create KaishaYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyKaishaYakuwariRecord = defineModifyObjectAction({
  objectType: objKaishaYakuwariRecord,
  apiName: "modify-kaisha-yakuwari-record",
  displayName: "Modify KaishaYakuwari Record",
});
export const createKaishaYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objKaishaYakuwariYakuwariCapabilitiesItem,
  apiName: "create-kaisha-yakuwari-yakuwari-capabilities-item",
  displayName: "Create KaishaYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyKaishaYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objKaishaYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-kaisha-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify KaishaYakuwari :yakuwari/capabilities Item",
});
export const createKaishaYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objKaishaYakuwariYakuwariRunnersItem,
  apiName: "create-kaisha-yakuwari-yakuwari-runners-item",
  displayName: "Create KaishaYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyKaishaYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objKaishaYakuwariYakuwariRunnersItem,
  apiName: "modify-kaisha-yakuwari-yakuwari-runners-item",
  displayName: "Modify KaishaYakuwari :yakuwari/runners Item",
});
export const createMatsuriItonamiRecord = defineCreateObjectAction({
  objectType: objMatsuriItonamiRecord,
  apiName: "create-matsuri-itonami-record",
  displayName: "Create MatsuriItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyMatsuriItonamiRecord = defineModifyObjectAction({
  objectType: objMatsuriItonamiRecord,
  apiName: "modify-matsuri-itonami-record",
  displayName: "Modify MatsuriItonami Record",
});
export const createMatsuriItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objMatsuriItonamiCapabilitiesItem,
  apiName: "create-matsuri-itonami-capabilities-item",
  displayName: "Create MatsuriItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyMatsuriItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objMatsuriItonamiCapabilitiesItem,
  apiName: "modify-matsuri-itonami-capabilities-item",
  displayName: "Modify MatsuriItonami :capabilities Item",
});
export const createMatsuriYakuwariRecord = defineCreateObjectAction({
  objectType: objMatsuriYakuwariRecord,
  apiName: "create-matsuri-yakuwari-record",
  displayName: "Create MatsuriYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyMatsuriYakuwariRecord = defineModifyObjectAction({
  objectType: objMatsuriYakuwariRecord,
  apiName: "modify-matsuri-yakuwari-record",
  displayName: "Modify MatsuriYakuwari Record",
});
export const createMatsuriYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objMatsuriYakuwariYakuwariCapabilitiesItem,
  apiName: "create-matsuri-yakuwari-yakuwari-capabilities-item",
  displayName: "Create MatsuriYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyMatsuriYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objMatsuriYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-matsuri-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify MatsuriYakuwari :yakuwari/capabilities Item",
});
export const createMatsuriYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objMatsuriYakuwariYakuwariRunnersItem,
  apiName: "create-matsuri-yakuwari-yakuwari-runners-item",
  displayName: "Create MatsuriYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyMatsuriYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objMatsuriYakuwariYakuwariRunnersItem,
  apiName: "modify-matsuri-yakuwari-yakuwari-runners-item",
  displayName: "Modify MatsuriYakuwari :yakuwari/runners Item",
});
export const createShakaiItonamiRecord = defineCreateObjectAction({
  objectType: objShakaiItonamiRecord,
  apiName: "create-shakai-itonami-record",
  displayName: "Create ShakaiItonami Record",
  primaryKeyOption: "userInput",
});
export const modifyShakaiItonamiRecord = defineModifyObjectAction({
  objectType: objShakaiItonamiRecord,
  apiName: "modify-shakai-itonami-record",
  displayName: "Modify ShakaiItonami Record",
});
export const createShakaiItonamiCapabilitiesItem = defineCreateObjectAction({
  objectType: objShakaiItonamiCapabilitiesItem,
  apiName: "create-shakai-itonami-capabilities-item",
  displayName: "Create ShakaiItonami :capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyShakaiItonamiCapabilitiesItem = defineModifyObjectAction({
  objectType: objShakaiItonamiCapabilitiesItem,
  apiName: "modify-shakai-itonami-capabilities-item",
  displayName: "Modify ShakaiItonami :capabilities Item",
});
export const createShakaiYakuwariRecord = defineCreateObjectAction({
  objectType: objShakaiYakuwariRecord,
  apiName: "create-shakai-yakuwari-record",
  displayName: "Create ShakaiYakuwari Record",
  primaryKeyOption: "userInput",
});
export const modifyShakaiYakuwariRecord = defineModifyObjectAction({
  objectType: objShakaiYakuwariRecord,
  apiName: "modify-shakai-yakuwari-record",
  displayName: "Modify ShakaiYakuwari Record",
});
export const createShakaiYakuwariYakuwariCapabilitiesItem = defineCreateObjectAction({
  objectType: objShakaiYakuwariYakuwariCapabilitiesItem,
  apiName: "create-shakai-yakuwari-yakuwari-capabilities-item",
  displayName: "Create ShakaiYakuwari :yakuwari/capabilities Item",
  primaryKeyOption: "userInput",
});
export const modifyShakaiYakuwariYakuwariCapabilitiesItem = defineModifyObjectAction({
  objectType: objShakaiYakuwariYakuwariCapabilitiesItem,
  apiName: "modify-shakai-yakuwari-yakuwari-capabilities-item",
  displayName: "Modify ShakaiYakuwari :yakuwari/capabilities Item",
});
export const createShakaiYakuwariYakuwariRunnersItem = defineCreateObjectAction({
  objectType: objShakaiYakuwariYakuwariRunnersItem,
  apiName: "create-shakai-yakuwari-yakuwari-runners-item",
  displayName: "Create ShakaiYakuwari :yakuwari/runners Item",
  primaryKeyOption: "userInput",
});
export const modifyShakaiYakuwariYakuwariRunnersItem = defineModifyObjectAction({
  objectType: objShakaiYakuwariYakuwariRunnersItem,
  apiName: "modify-shakai-yakuwari-yakuwari-runners-item",
  displayName: "Modify ShakaiYakuwari :yakuwari/runners Item",
});
export const createSeidoAtRecord = defineCreateObjectAction({
  objectType: objSeidoAtRecord,
  apiName: "create-seido-at-record",
  displayName: "Create SeidoAt Record",
  primaryKeyOption: "userInput",
});
export const modifySeidoAtRecord = defineModifyObjectAction({
  objectType: objSeidoAtRecord,
  apiName: "modify-seido-at-record",
  displayName: "Modify SeidoAt Record",
});
export const createSeidoAtPackProceduresItem = defineCreateObjectAction({
  objectType: objSeidoAtPackProceduresItem,
  apiName: "create-seido-at-pack-procedures-item",
  displayName: "Create SeidoAt :pack/procedures Item",
  primaryKeyOption: "userInput",
});
export const modifySeidoAtPackProceduresItem = defineModifyObjectAction({
  objectType: objSeidoAtPackProceduresItem,
  apiName: "modify-seido-at-pack-procedures-item",
  displayName: "Modify SeidoAt :pack/procedures Item",
});
export const createSeidoDeRecord = defineCreateObjectAction({
  objectType: objSeidoDeRecord,
  apiName: "create-seido-de-record",
  displayName: "Create SeidoDe Record",
  primaryKeyOption: "userInput",
});
export const modifySeidoDeRecord = defineModifyObjectAction({
  objectType: objSeidoDeRecord,
  apiName: "modify-seido-de-record",
  displayName: "Modify SeidoDe Record",
});
export const createSeidoDePackProceduresItem = defineCreateObjectAction({
  objectType: objSeidoDePackProceduresItem,
  apiName: "create-seido-de-pack-procedures-item",
  displayName: "Create SeidoDe :pack/procedures Item",
  primaryKeyOption: "userInput",
});
export const modifySeidoDePackProceduresItem = defineModifyObjectAction({
  objectType: objSeidoDePackProceduresItem,
  apiName: "modify-seido-de-pack-procedures-item",
  displayName: "Modify SeidoDe :pack/procedures Item",
});
export const createSeidoJpRecord = defineCreateObjectAction({
  objectType: objSeidoJpRecord,
  apiName: "create-seido-jp-record",
  displayName: "Create SeidoJp Record",
  primaryKeyOption: "userInput",
});
export const modifySeidoJpRecord = defineModifyObjectAction({
  objectType: objSeidoJpRecord,
  apiName: "modify-seido-jp-record",
  displayName: "Modify SeidoJp Record",
});
export const createSeidoJpPackProceduresItem = defineCreateObjectAction({
  objectType: objSeidoJpPackProceduresItem,
  apiName: "create-seido-jp-pack-procedures-item",
  displayName: "Create SeidoJp :pack/procedures Item",
  primaryKeyOption: "userInput",
});
export const modifySeidoJpPackProceduresItem = defineModifyObjectAction({
  objectType: objSeidoJpPackProceduresItem,
  apiName: "modify-seido-jp-pack-procedures-item",
  displayName: "Modify SeidoJp :pack/procedures Item",
});
export const createSeidoSeRecord = defineCreateObjectAction({
  objectType: objSeidoSeRecord,
  apiName: "create-seido-se-record",
  displayName: "Create SeidoSe Record",
  primaryKeyOption: "userInput",
});
export const modifySeidoSeRecord = defineModifyObjectAction({
  objectType: objSeidoSeRecord,
  apiName: "modify-seido-se-record",
  displayName: "Modify SeidoSe Record",
});
export const createSeidoSePackProceduresItem = defineCreateObjectAction({
  objectType: objSeidoSePackProceduresItem,
  apiName: "create-seido-se-pack-procedures-item",
  displayName: "Create SeidoSe :pack/procedures Item",
  primaryKeyOption: "userInput",
});
export const modifySeidoSePackProceduresItem = defineModifyObjectAction({
  objectType: objSeidoSePackProceduresItem,
  apiName: "modify-seido-se-pack-procedures-item",
  displayName: "Modify SeidoSe :pack/procedures Item",
});
export const createSeidoUsRecord = defineCreateObjectAction({
  objectType: objSeidoUsRecord,
  apiName: "create-seido-us-record",
  displayName: "Create SeidoUs Record",
  primaryKeyOption: "userInput",
});
export const modifySeidoUsRecord = defineModifyObjectAction({
  objectType: objSeidoUsRecord,
  apiName: "modify-seido-us-record",
  displayName: "Modify SeidoUs Record",
});
