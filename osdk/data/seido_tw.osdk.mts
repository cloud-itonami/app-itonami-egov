// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: seido/tw.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "seido/tw.edn",
  "sourceSha256": "8267e4dcb8eeea1648aebcad886173fb7d0cb560f6870c541f62e08ab9188304",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-14T15:42:53.259Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeidoTwRecord",
  "SeidoTwPackProceduresItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":agency",
    "keyKind": "keyword",
    "localName": "agency",
    "osdkProperty": "agency",
    "occurrences": 5
  },
  {
    "ednKey": ":anchor",
    "keyKind": "keyword",
    "localName": "anchor",
    "osdkProperty": "anchor",
    "occurrences": 4
  },
  {
    "ednKey": ":applies-when",
    "keyKind": "keyword",
    "localName": "applies-when",
    "osdkProperty": "appliesWhen",
    "occurrences": 5
  },
  {
    "ednKey": ":citation",
    "keyKind": "keyword",
    "localName": "citation",
    "osdkProperty": "citation",
    "occurrences": 11
  },
  {
    "ednKey": ":days",
    "keyKind": "keyword",
    "localName": "days",
    "osdkProperty": "days",
    "occurrences": 2
  },
  {
    "ednKey": ":deadline",
    "keyKind": "keyword",
    "localName": "deadline",
    "osdkProperty": "deadline",
    "occurrences": 5
  },
  {
    "ednKey": ":due-month-day",
    "keyKind": "keyword",
    "localName": "due-month-day",
    "osdkProperty": "dueMonthDay",
    "occurrences": 2
  },
  {
    "ednKey": ":fixture",
    "keyKind": "keyword",
    "localName": "fixture",
    "osdkProperty": "fixture",
    "occurrences": 3
  },
  {
    "ednKey": ":forms",
    "keyKind": "keyword",
    "localName": "forms",
    "osdkProperty": "forms",
    "occurrences": 5
  },
  {
    "ednKey": ":generation/engine",
    "keyKind": "keyword",
    "namespace": "generation",
    "localName": "engine",
    "osdkProperty": "generationEngine",
    "occurrences": 1
  },
  {
    "ednKey": ":generation/generated-at",
    "keyKind": "keyword",
    "namespace": "generation",
    "localName": "generated-at",
    "osdkProperty": "generationGeneratedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":generation/prompt-sha256",
    "keyKind": "keyword",
    "namespace": "generation",
    "localName": "prompt-sha256",
    "osdkProperty": "generationPromptSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":generation/response-sha256",
    "keyKind": "keyword",
    "namespace": "generation",
    "localName": "response-sha256",
    "osdkProperty": "generationResponseSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":issuer",
    "keyKind": "keyword",
    "localName": "issuer",
    "osdkProperty": "issuer",
    "occurrences": 11
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 5
  },
  {
    "ednKey": ":monopoly-scope",
    "keyKind": "keyword",
    "localName": "monopoly-scope",
    "osdkProperty": "monopolyScope",
    "occurrences": 3
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 8
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 5
  },
  {
    "ednKey": ":pack/auto-submit-allowed",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "auto-submit-allowed",
    "osdkProperty": "packAutoSubmitAllowed",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/checked-on",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "checked-on",
    "osdkProperty": "packCheckedOn",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/id",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "id",
    "osdkProperty": "packId",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/jurisdiction",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "jurisdiction",
    "osdkProperty": "packJurisdiction",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/known-gaps",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "known-gaps",
    "osdkProperty": "packKnownGaps",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/language",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "language",
    "osdkProperty": "packLanguage",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/procedures",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "procedures",
    "osdkProperty": "packProcedures",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/regulated-professions",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "regulated-professions",
    "osdkProperty": "packRegulatedProfessions",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/requires-subdivision",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "requires-subdivision",
    "osdkProperty": "packRequiresSubdivision",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/review-by",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "review-by",
    "osdkProperty": "packReviewBy",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/sources",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "sources",
    "osdkProperty": "packSources",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/subdivisions",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "subdivisions",
    "osdkProperty": "packSubdivisions",
    "occurrences": 1
  },
  {
    "ednKey": ":pack/version",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "version",
    "osdkProperty": "packVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":policy",
    "keyKind": "keyword",
    "localName": "policy",
    "osdkProperty": "policy",
    "occurrences": 3
  },
  {
    "ednKey": ":procedure/id",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "id",
    "osdkProperty": "procedureId",
    "occurrences": 5
  },
  {
    "ednKey": ":procedure/title",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "title",
    "osdkProperty": "procedureTitle",
    "occurrences": 5
  },
  {
    "ednKey": ":retrieval/status",
    "keyKind": "keyword",
    "namespace": "retrieval",
    "localName": "status",
    "osdkProperty": "retrievalStatus",
    "occurrences": 12
  },
  {
    "ednKey": ":retrieved-on",
    "keyKind": "keyword",
    "localName": "retrieved-on",
    "osdkProperty": "retrievedOn",
    "occurrences": 11
  },
  {
    "ednKey": ":review/reviewed-on",
    "keyKind": "keyword",
    "namespace": "review",
    "localName": "reviewed-on",
    "osdkProperty": "reviewReviewedOn",
    "occurrences": 1
  },
  {
    "ednKey": ":review/reviewer",
    "keyKind": "keyword",
    "namespace": "review",
    "localName": "reviewer",
    "osdkProperty": "reviewReviewer",
    "occurrences": 1
  },
  {
    "ednKey": ":review/status",
    "keyKind": "keyword",
    "namespace": "review",
    "localName": "status",
    "osdkProperty": "reviewStatus",
    "occurrences": 1
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 11
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 5
  },
  {
    "ednKey": ":statute-citation",
    "keyKind": "keyword",
    "localName": "statute-citation",
    "osdkProperty": "statuteCitation",
    "occurrences": 3
  },
  {
    "ednKey": ":subject",
    "keyKind": "keyword",
    "localName": "subject",
    "osdkProperty": "subject",
    "occurrences": 5
  },
  {
    "ednKey": ":submit-to",
    "keyKind": "keyword",
    "localName": "submit-to",
    "osdkProperty": "submitTo",
    "occurrences": 5
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 14
  },
  {
    "ednKey": ":tw.fixture/district-a",
    "keyKind": "keyword",
    "namespace": "tw.fixture",
    "localName": "district-a",
    "osdkProperty": "twFixtureDistrictA",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.law/attorney-act",
    "keyKind": "keyword",
    "namespace": "tw.law",
    "localName": "attorney-act",
    "osdkProperty": "twLawAttorneyAct",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.law/company-act",
    "keyKind": "keyword",
    "namespace": "tw.law",
    "localName": "company-act",
    "osdkProperty": "twLawCompanyAct",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.law/cpa-act",
    "keyKind": "keyword",
    "namespace": "tw.law",
    "localName": "cpa-act",
    "osdkProperty": "twLawCpaAct",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.law/household-registration-act",
    "keyKind": "keyword",
    "namespace": "tw.law",
    "localName": "household-registration-act",
    "osdkProperty": "twLawHouseholdRegistrationAct",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.law/income-tax-act",
    "keyKind": "keyword",
    "namespace": "tw.law",
    "localName": "income-tax-act",
    "osdkProperty": "twLawIncomeTaxAct",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.law/notary-act",
    "keyKind": "keyword",
    "namespace": "tw.law",
    "localName": "notary-act",
    "osdkProperty": "twLawNotaryAct",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.municipality/tw-ntpc",
    "keyKind": "keyword",
    "namespace": "tw.municipality",
    "localName": "tw-ntpc",
    "osdkProperty": "twMunicipalityTwNtpc",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.municipality/tw-tpe",
    "keyKind": "keyword",
    "namespace": "tw.municipality",
    "localName": "tw-tpe",
    "osdkProperty": "twMunicipalityTwTpe",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.portal/moea-corporate-registration",
    "keyKind": "keyword",
    "namespace": "tw.portal",
    "localName": "moea-corporate-registration",
    "osdkProperty": "twPortalMoeaCorporateRegistration",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.portal/moeaca-digital",
    "keyKind": "keyword",
    "namespace": "tw.portal",
    "localName": "moeaca-digital",
    "osdkProperty": "twPortalMoeacaDigital",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.portal/mof-etax",
    "keyKind": "keyword",
    "namespace": "tw.portal",
    "localName": "mof-etax",
    "osdkProperty": "twPortalMofEtax",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.portal/moi-household-registration",
    "keyKind": "keyword",
    "namespace": "tw.portal",
    "localName": "moi-household-registration",
    "osdkProperty": "twPortalMoiHouseholdRegistration",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.portal/moica-digital-cert",
    "keyKind": "keyword",
    "namespace": "tw.portal",
    "localName": "moica-digital-cert",
    "osdkProperty": "twPortalMoicaDigitalCert",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.profession/attorney",
    "keyKind": "keyword",
    "namespace": "tw.profession",
    "localName": "attorney",
    "osdkProperty": "twProfessionAttorney",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.profession/cpa",
    "keyKind": "keyword",
    "namespace": "tw.profession",
    "localName": "cpa",
    "osdkProperty": "twProfessionCpa",
    "occurrences": 1
  },
  {
    "ednKey": ":tw.profession/notary-public",
    "keyKind": "keyword",
    "namespace": "tw.profession",
    "localName": "notary-public",
    "osdkProperty": "twProfessionNotaryPublic",
    "occurrences": 1
  },
  {
    "ednKey": ":unknowns",
    "keyKind": "keyword",
    "localName": "unknowns",
    "osdkProperty": "unknowns",
    "occurrences": 5
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 11
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeidoTwRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/tw.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/tw.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/tw.edn#root",
      "packId": ":tw/taiwan-administrative-procedures",
      "packVersion": "2026.12.14-1",
      "packJurisdiction": "[\":tw\"]",
      "packLanguage": ":zh-Hant",
      "packRequiresSubdivision": false,
      "packAutoSubmitAllowed": false,
      "packSubdivisions": "{\":tw.municipality/tw-tpe\":{\":name\":\"Taipei City (臺北市 / tw-tpe)\",\":fixture\":false},\":tw.municipality/tw-ntpc\":{\":name\":\"New Taipei City (新北市 / tw-ntpc)\",\":fixture\":false},\":tw.fixture/district-a\":{\":name\":\"Fictional District A (測試用)\",\":fixture\":true}}",
      "packCheckedOn": "2026-12-14",
      "packReviewBy": "2027-03-14",
      "reviewStatus": ":unreviewed",
      "reviewReviewer": "",
      "reviewReviewedOn": "",
      "retrievalStatus": ":murakumo-draft-unverified",
      "generationEngine": ":murakumo/qwen4-35b-a3b",
      "generationGeneratedAt": "2026-12-14T15:42:53.259Z",
      "generationPromptSha256": "e6910f1b5c94af51d17a9ade8d4f223b69cecb11d7dbbc8e64476dadcb6f4d1c",
      "generationResponseSha256": "6f6195839a7e97e4634c23fab89c800d1df22c16e3a2e1894c54e0258e77e41d",
      "packRegulatedProfessions": "{\":tw.profession/attorney\":{\":title\":\"律師 (Attorney / 執業律師)\",\":statute-citation\":\"律師法 (Attorney Act), Article 1 & Article 2 — candidate-only, unverified\",\":monopoly-scope\":[\":legal-representation\",\":court-appearance\",\":legal-document-drafting\"],\":policy\":\"Only licensed attorneys may provide legal representation, appear in court, or draft legal instruments on behalf of clients. This pack does not constitute legal advice and does not authorise any automated legal filing or signing by an agent.\"},\":tw.profession/cpa\":{\":title\":\"會計師 (Certified Public Accountant / 執業會計師)\",\":statute-citation\":\"會計師法 (CPA Act), Article 1 & Article 2 — candidate-only, unverified\",\":monopoly-scope\":[\":tax-representation\",\":audit-certification\",\":financial-statement-signing\"],\":policy\":\"Only licensed CPAs may perform audit, tax agent, and certified financial-statement signing functions. This pack does not constitute tax advice and does not authorise any automated tax filing or signing by an agent.\"},\":tw.profession/notary-public\":{\":title\":\"公證人 (Notary Public / 公證人)\",\":statute-citation\":\"公證法 (Notary Act), Article 1 — candidate-only, unverified\",\":monopoly-scope\":[\":notarisation\",\":document-certification\"],\":policy\":\"Only licensed notaries public may perform notarisation and document certification under the Notary Act. This pack does not authorise any automated notarisation or certification by an agent.\"}}",
      "packKnownGaps": "[\"No primary statutory text has been retrieved or SHA-256 verified for any cited law or regulation.\",\"Household Registration Act Article 30 exact wording and current amendment status are unverified.\",\"Company Act (公司法) Article 90 and related provisions on registered address change deadlines are unverified.\",\"Income Tax Act (所得稅法) filing deadline provisions (Articles 71, 75, etc.) are unverified.\",\"MOICA Citizen Digital Certificate (自然人憑證) technical specifications and MOEACA (數位發展部) signing policy boundaries are not fully documented.\",\"Sub-provincial (直轄市 vs 非直轄市) household registration procedural differences are not covered.\",\"Corporate registration change via 經濟部商業發展署 (formerly 經濟部商業司) online system requirements are unverified.\",\"Electronic filing (電子申報) technical requirements and MOF e-Tax portal API boundaries are unverified.\",\"No verification of whether the 戶籍遷徙登記 form (遷徙登記申請書) has been updated since last known version.\",\"Attorney Act and CPA Act current amendment status and effective dates are unverified.\"]",
      "packSources": "{\":tw.law/household-registration-act\":{\":title\":\"戶籍法 (Household Registration Act)\",\":issuer\":\"內政部 (Ministry of the Interior)\",\":url\":\"https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020001\",\":citation\":\"戶籍法, Article 30 (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":tw.law/company-act\":{\":title\":\"公司法 (Company Act)\",\":issuer\":\"經濟部 (Ministry of Economic Affairs)\",\":url\":\"https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0020001\",\":citation\":\"公司法, Article 90 (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":tw.law/income-tax-act\":{\":title\":\"所得稅法 (Income Tax Act)\",\":issuer\":\"財政部 (Ministry of Finance)\",\":url\":\"https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0060001\",\":citation\":\"所得稅法, Articles 71 & 75 (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":tw.law/attorney-act\":{\":title\":\"律師法 (Attorney Act)\",\":issuer\":\"法務部 (Ministry of Justice)\",\":url\":\"https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0030001\",\":citation\":\"律師法 (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":tw.law/cpa-act\":{\":title\":\"會計師法 (Certified Public Accountants Act)\",\":issuer\":\"金融監督管理委員會 (Financial Supervisory Commission)\",\":url\":\"https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0050001\",\":citation\":\"會計師法 (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":tw.law/notary-act\":{\":title\":\"公證法 (Notary Act)\",\":issuer\":\"司法院 (Judicial Yuan)\",\":url\":\"https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0030002\",\":citation\":\"公證法 (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":tw.portal/moi-household-registration\":{\":title\":\"內政部戶政司全球資訊網 (MOI Household Registration Bureau)\",\":issuer\":\"內政部 (Ministry of the Interior)\",\":url\":\"https://www.rirs.gov.tw/\",\":citation\":\"Official household registration portal (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":tw.portal/moea-corporate-registration\":{\":title\":\"經濟部商業發展署 (MOEA Commercial Development Administration)\",\":issuer\":\"經濟部 (Ministry of Economic Affairs)\",\":url\":\"https://www.dgbas.gov.tw/\",\":citation\":\"Corporate registration portal (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":tw.portal/mof-etax\":{\":title\":\"財政部電子申報繳稅服務網 (MOF e-Tax Filing & Payment Service)\",\":issuer\":\"財政部 (Ministry of Finance)\",\":url\":\"https://www.etax.nat.gov.tw/\",\":citation\":\"Electronic tax filing portal (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":tw.portal/moica-digital-cert\":{\":title\":\"內政部自然人憑證服務入口網 (MOICA Citizen Digital Certificate Portal)\",\":issuer\":\"內政部 (Ministry of the Interior)\",\":url\":\"https://www.moca.gov.tw/\",\":citation\":\"Citizen Digital Certificate portal (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":tw.portal/moeaca-digital\":{\":title\":\"數位發展部 (Ministry of Digital Development and Communication)\",\":issuer\":\"數位發展部 (Ministry of Digital Development and Communication)\",\":url\":\"https://moda.gov.tw/\",\":citation\":\"Digital signing and e-government policy portal (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null}}",
      "packProcedures": "[{\":procedure/id\":\":tw/household-registration-move-in\",\":procedure/title\":\"戶籍遷徙登記 — Household Registration Move-In / Address Change\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":within-days\",\":days\":30,\":anchor\":\":moved-on\",\":note\":\"Household Registration Act Article 30 (candidate-only, unverified): address change registration must be filed within 30 days of the actual move.\"},\":submit-to\":{\":agency\":\":tw/moi-household-registration\",\":name\":\"戶籍地戶政事務所 (Local Household Registration Office of the jurisdiction of the new address)\"},\":forms\":[\"遷徙登記申請書 (Household Registration Move Registration Application Form)\",\"戶籍謄本 (Household Registration Certificate) — may be required as supporting document\"],\":unknowns\":[\":tw/primary-statute-unverified\",\":tw/household-registration-form-version-unverified\",\":tw/sub-provincial-differences-unverified\"],\":sources\":[\":tw.law/household-registration-act\",\":tw.portal/moi-household-registration\"]},{\":procedure/id\":\":tw/corporate-domicile-change\",\":procedure/title\":\"公司登記地址變更 — Corporate Domicile / Registered Address Change\",\":subject\":\":corporation\",\":applies-when\":[\":head-office-move\",\":corporate-change\"],\":deadline\":{\":kind\":\":within-days\",\":days\":15,\":anchor\":\":event-date\",\":note\":\"Company Act Article 90 (candidate-only, unverified): registered address change must be filed with the competent authority within 15 days of the change.\"},\":submit-to\":{\":agency\":\":tw/moea-corporate-registration\",\":name\":\"經濟部商業發展署 (Commercial Development Administration, MOEA) — or competent local business registration office\"},\":forms\":[\"公司變更登記申請書 (Company Change Registration Application Form)\",\"股東同意書 / 董事會決議錄 (Shareholder Consent / Board Resolution) — if required by company type\"],\":unknowns\":[\":tw/primary-statute-unverified\",\":tw/company-act-article-90-wording-unverified\",\":tw/corporate-registration-online-system-requirements-unverified\"],\":sources\":[\":tw.law/company-act\",\":tw.portal/moea-corporate-registration\"]},{\":procedure/id\":\":tw/individual-income-tax-filing\",\":procedure/title\":\"綜合所得稅結算申報 — Individual Income Tax Annual Return Filing\",\":subject\":\":person\",\":applies-when\":\":tax-return\",\":deadline\":{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"05-31\",\":note\":\"Income Tax Act Article 75 (candidate-only, unverified): individual income tax annual return is generally due by May 31 of the following tax year. Exact deadline may be extended by MOF announcement.\"},\":submit-to\":{\":agency\":\":tw/mof-etax\",\":name\":\"財政部國稅局 / 國稅局 (National Tax Administration, MOF) — via e-Tax portal or local tax office\"},\":forms\":[\"綜合所得稅結算申報書 (Individual Income Tax Annual Return Form)\",\"綜合所得稅結算申報書 (Electronic Filing Version)\"],\":unknowns\":[\":tw/primary-statute-unverified\",\":tw/income-tax-act-article-75-wording-unverified\",\":tw/mof-annual-deadline-extension-unverified\"],\":sources\":[\":tw.law/income-tax-act\",\":tw.portal/mof-etax\"]},{\":procedure/id\":\":tw/corporate-income-tax-filing\",\":procedure/title\":\"營利事業所得稅結算申報 — Profit-Seeking Enterprise Income Tax Annual Return Filing\",\":subject\":\":corporation\",\":applies-when\":\":tax-return\",\":deadline\":{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"05-31\",\":note\":\"Income Tax Act Article 75 (candidate-only, unverified): profit-seeking enterprise income tax annual return is generally due by May 31 of the following tax year. Exact deadline may be extended by MOF announcement.\"},\":submit-to\":{\":agency\":\":tw/mof-etax\",\":name\":\"財政部國稅局 / 國稅局 (National Tax Administration, MOF) — via e-Tax portal or local tax office\"},\":forms\":[\"營利事業所得稅結算申報書 (Profit-Seeking Enterprise Income Tax Annual Return Form)\",\"營利事業所得稅結算申報書 (Electronic Filing Version)\"],\":unknowns\":[\":tw/primary-statute-unverified\",\":tw/income-tax-act-article-75-wording-unverified\",\":tw/mof-annual-deadline-extension-unverified\"],\":sources\":[\":tw.law/income-tax-act\",\":tw.portal/mof-etax\"]},{\":procedure/id\":\":tw/digital-certificate-signing-boundary\",\":procedure/title\":\"自然人憑證 / 電子簽章 — Citizen Digital Certificate & Electronic Signing Boundary\",\":subject\":\":person\",\":applies-when\":[\":tax-return\",\":document-signing\"],\":deadline\":{\":kind\":\":promptly\",\":note\":\"No fixed deadline; signing must occur at the time of document execution. Agent/proxy automated signing is prohibited without proper authorization.\"},\":submit-to\":{\":agency\":\":tw/moica-digital-cert\",\":name\":\"內政部自然人憑證服務中心 (MOICA Citizen Digital Certificate Service Center)\"},\":forms\":[\"自然人憑證申請書 (Citizen Digital Certificate Application Form)\"],\":unknowns\":[\":tw/primary-statute-unverified\",\":tw/moeaca-signing-policy-boundaries-unverified\",\":tw/electronic-signature-act-current-status-unverified\"],\":sources\":[\":tw.portal/moica-digital-cert\",\":tw.portal/moeaca-digital\"]}]"
    }
  },
  {
    "objectApiName": "SeidoTwPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/tw.edn#:pack/procedures[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/tw.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/tw.edn#:pack/procedures[0]",
      "procedureId": ":tw/household-registration-move-in",
      "procedureTitle": "戶籍遷徙登記 — Household Registration Move-In / Address Change",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":30,\":anchor\":\":moved-on\",\":note\":\"Household Registration Act Article 30 (candidate-only, unverified): address change registration must be filed within 30 days of the actual move.\"}",
      "submitTo": "{\":agency\":\":tw/moi-household-registration\",\":name\":\"戶籍地戶政事務所 (Local Household Registration Office of the jurisdiction of the new address)\"}",
      "forms": "[\"遷徙登記申請書 (Household Registration Move Registration Application Form)\",\"戶籍謄本 (Household Registration Certificate) — may be required as supporting document\"]",
      "unknowns": "[\":tw/primary-statute-unverified\",\":tw/household-registration-form-version-unverified\",\":tw/sub-provincial-differences-unverified\"]",
      "sources": "[\":tw.law/household-registration-act\",\":tw.portal/moi-household-registration\"]"
    }
  },
  {
    "objectApiName": "SeidoTwPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/tw.edn#:pack/procedures[1]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/tw.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/tw.edn#:pack/procedures[1]",
      "procedureId": ":tw/corporate-domicile-change",
      "procedureTitle": "公司登記地址變更 — Corporate Domicile / Registered Address Change",
      "subject": ":corporation",
      "appliesWhen": "[\":head-office-move\",\":corporate-change\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":15,\":anchor\":\":event-date\",\":note\":\"Company Act Article 90 (candidate-only, unverified): registered address change must be filed with the competent authority within 15 days of the change.\"}",
      "submitTo": "{\":agency\":\":tw/moea-corporate-registration\",\":name\":\"經濟部商業發展署 (Commercial Development Administration, MOEA) — or competent local business registration office\"}",
      "forms": "[\"公司變更登記申請書 (Company Change Registration Application Form)\",\"股東同意書 / 董事會決議錄 (Shareholder Consent / Board Resolution) — if required by company type\"]",
      "unknowns": "[\":tw/primary-statute-unverified\",\":tw/company-act-article-90-wording-unverified\",\":tw/corporate-registration-online-system-requirements-unverified\"]",
      "sources": "[\":tw.law/company-act\",\":tw.portal/moea-corporate-registration\"]"
    }
  },
  {
    "objectApiName": "SeidoTwPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/tw.edn#:pack/procedures[2]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/tw.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/tw.edn#:pack/procedures[2]",
      "procedureId": ":tw/individual-income-tax-filing",
      "procedureTitle": "綜合所得稅結算申報 — Individual Income Tax Annual Return Filing",
      "subject": ":person",
      "appliesWhen": ":tax-return",
      "deadline": "{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"05-31\",\":note\":\"Income Tax Act Article 75 (candidate-only, unverified): individual income tax annual return is generally due by May 31 of the following tax year. Exact deadline may be extended by MOF announcement.\"}",
      "submitTo": "{\":agency\":\":tw/mof-etax\",\":name\":\"財政部國稅局 / 國稅局 (National Tax Administration, MOF) — via e-Tax portal or local tax office\"}",
      "forms": "[\"綜合所得稅結算申報書 (Individual Income Tax Annual Return Form)\",\"綜合所得稅結算申報書 (Electronic Filing Version)\"]",
      "unknowns": "[\":tw/primary-statute-unverified\",\":tw/income-tax-act-article-75-wording-unverified\",\":tw/mof-annual-deadline-extension-unverified\"]",
      "sources": "[\":tw.law/income-tax-act\",\":tw.portal/mof-etax\"]"
    }
  },
  {
    "objectApiName": "SeidoTwPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/tw.edn#:pack/procedures[3]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/tw.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/tw.edn#:pack/procedures[3]",
      "procedureId": ":tw/corporate-income-tax-filing",
      "procedureTitle": "營利事業所得稅結算申報 — Profit-Seeking Enterprise Income Tax Annual Return Filing",
      "subject": ":corporation",
      "appliesWhen": ":tax-return",
      "deadline": "{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"05-31\",\":note\":\"Income Tax Act Article 75 (candidate-only, unverified): profit-seeking enterprise income tax annual return is generally due by May 31 of the following tax year. Exact deadline may be extended by MOF announcement.\"}",
      "submitTo": "{\":agency\":\":tw/mof-etax\",\":name\":\"財政部國稅局 / 國稅局 (National Tax Administration, MOF) — via e-Tax portal or local tax office\"}",
      "forms": "[\"營利事業所得稅結算申報書 (Profit-Seeking Enterprise Income Tax Annual Return Form)\",\"營利事業所得稅結算申報書 (Electronic Filing Version)\"]",
      "unknowns": "[\":tw/primary-statute-unverified\",\":tw/income-tax-act-article-75-wording-unverified\",\":tw/mof-annual-deadline-extension-unverified\"]",
      "sources": "[\":tw.law/income-tax-act\",\":tw.portal/mof-etax\"]"
    }
  },
  {
    "objectApiName": "SeidoTwPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/tw.edn#:pack/procedures[4]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/tw.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/tw.edn#:pack/procedures[4]",
      "procedureId": ":tw/digital-certificate-signing-boundary",
      "procedureTitle": "自然人憑證 / 電子簽章 — Citizen Digital Certificate & Electronic Signing Boundary",
      "subject": ":person",
      "appliesWhen": "[\":tax-return\",\":document-signing\"]",
      "deadline": "{\":kind\":\":promptly\",\":note\":\"No fixed deadline; signing must occur at the time of document execution. Agent/proxy automated signing is prohibited without proper authorization.\"}",
      "submitTo": "{\":agency\":\":tw/moica-digital-cert\",\":name\":\"內政部自然人憑證服務中心 (MOICA Citizen Digital Certificate Service Center)\"}",
      "forms": "[\"自然人憑證申請書 (Citizen Digital Certificate Application Form)\"]",
      "unknowns": "[\":tw/primary-statute-unverified\",\":tw/moeaca-signing-policy-boundaries-unverified\",\":tw/electronic-signature-act-current-status-unverified\"]",
      "sources": "[\":tw.portal/moica-digital-cert\",\":tw.portal/moeaca-digital\"]"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "id"
        },
        {
          "$edn": "kw",
          "ns": "tw",
          "name": "taiwan-administrative-procedures"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "version"
        },
        "2026.12.14-1"
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "jurisdiction"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "kw",
              "name": "tw"
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "language"
        },
        {
          "$edn": "kw",
          "name": "zh-Hant"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "requires-subdivision"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "auto-submit-allowed"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "subdivisions"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "tw.municipality",
                "name": "tw-tpe"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Taipei City (臺北市 / tw-tpe)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "fixture"
                    },
                    false
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.municipality",
                "name": "tw-ntpc"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "New Taipei City (新北市 / tw-ntpc)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "fixture"
                    },
                    false
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.fixture",
                "name": "district-a"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Fictional District A (測試用)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "fixture"
                    },
                    true
                  ]
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "checked-on"
        },
        "2026-12-14"
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "review-by"
        },
        "2027-03-14"
      ],
      [
        {
          "$edn": "kw",
          "ns": "review",
          "name": "status"
        },
        {
          "$edn": "kw",
          "name": "unreviewed"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "review",
          "name": "reviewer"
        },
        null
      ],
      [
        {
          "$edn": "kw",
          "ns": "review",
          "name": "reviewed-on"
        },
        null
      ],
      [
        {
          "$edn": "kw",
          "ns": "retrieval",
          "name": "status"
        },
        {
          "$edn": "kw",
          "name": "murakumo-draft-unverified"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "generation",
          "name": "engine"
        },
        {
          "$edn": "kw",
          "ns": "murakumo",
          "name": "qwen4-35b-a3b"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "generation",
          "name": "generated-at"
        },
        "2026-12-14T15:42:53.259Z"
      ],
      [
        {
          "$edn": "kw",
          "ns": "generation",
          "name": "prompt-sha256"
        },
        "e6910f1b5c94af51d17a9ade8d4f223b69cecb11d7dbbc8e64476dadcb6f4d1c"
      ],
      [
        {
          "$edn": "kw",
          "ns": "generation",
          "name": "response-sha256"
        },
        "6f6195839a7e97e4634c23fab89c800d1df22c16e3a2e1894c54e0258e77e41d"
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "regulated-professions"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "tw.profession",
                "name": "attorney"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "律師 (Attorney / 執業律師)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "律師法 (Attorney Act), Article 1 & Article 2 — candidate-only, unverified"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "monopoly-scope"
                    },
                    {
                      "$edn": "set",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "legal-representation"
                        },
                        {
                          "$edn": "kw",
                          "name": "court-appearance"
                        },
                        {
                          "$edn": "kw",
                          "name": "legal-document-drafting"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Only licensed attorneys may provide legal representation, appear in court, or draft legal instruments on behalf of clients. This pack does not constitute legal advice and does not authorise any automated legal filing or signing by an agent."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.profession",
                "name": "cpa"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "會計師 (Certified Public Accountant / 執業會計師)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "會計師法 (CPA Act), Article 1 & Article 2 — candidate-only, unverified"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "monopoly-scope"
                    },
                    {
                      "$edn": "set",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "tax-representation"
                        },
                        {
                          "$edn": "kw",
                          "name": "audit-certification"
                        },
                        {
                          "$edn": "kw",
                          "name": "financial-statement-signing"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Only licensed CPAs may perform audit, tax agent, and certified financial-statement signing functions. This pack does not constitute tax advice and does not authorise any automated tax filing or signing by an agent."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.profession",
                "name": "notary-public"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "公證人 (Notary Public / 公證人)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "公證法 (Notary Act), Article 1 — candidate-only, unverified"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "monopoly-scope"
                    },
                    {
                      "$edn": "set",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "notarisation"
                        },
                        {
                          "$edn": "kw",
                          "name": "document-certification"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Only licensed notaries public may perform notarisation and document certification under the Notary Act. This pack does not authorise any automated notarisation or certification by an agent."
                  ]
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "known-gaps"
        },
        {
          "$edn": "vec",
          "items": [
            "No primary statutory text has been retrieved or SHA-256 verified for any cited law or regulation.",
            "Household Registration Act Article 30 exact wording and current amendment status are unverified.",
            "Company Act (公司法) Article 90 and related provisions on registered address change deadlines are unverified.",
            "Income Tax Act (所得稅法) filing deadline provisions (Articles 71, 75, etc.) are unverified.",
            "MOICA Citizen Digital Certificate (自然人憑證) technical specifications and MOEACA (數位發展部) signing policy boundaries are not fully documented.",
            "Sub-provincial (直轄市 vs 非直轄市) household registration procedural differences are not covered.",
            "Corporate registration change via 經濟部商業發展署 (formerly 經濟部商業司) online system requirements are unverified.",
            "Electronic filing (電子申報) technical requirements and MOF e-Tax portal API boundaries are unverified.",
            "No verification of whether the 戶籍遷徙登記 form (遷徙登記申請書) has been updated since last known version.",
            "Attorney Act and CPA Act current amendment status and effective dates are unverified."
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "sources"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "tw.law",
                "name": "household-registration-act"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "戶籍法 (Household Registration Act)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "內政部 (Ministry of the Interior)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0020001"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "戶籍法, Article 30 (candidate-only, unverified)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "ns": "retrieval",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "murakumo-draft-unverified"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    null
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    null
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.law",
                "name": "company-act"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "公司法 (Company Act)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "經濟部 (Ministry of Economic Affairs)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0020001"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "公司法, Article 90 (candidate-only, unverified)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "ns": "retrieval",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "murakumo-draft-unverified"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    null
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    null
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.law",
                "name": "income-tax-act"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "所得稅法 (Income Tax Act)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "財政部 (Ministry of Finance)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0060001"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "所得稅法, Articles 71 & 75 (candidate-only, unverified)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "ns": "retrieval",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "murakumo-draft-unverified"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    null
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    null
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.law",
                "name": "attorney-act"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "律師法 (Attorney Act)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "法務部 (Ministry of Justice)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0030001"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "律師法 (candidate-only, unverified)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "ns": "retrieval",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "murakumo-draft-unverified"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    null
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    null
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.law",
                "name": "cpa-act"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "會計師法 (Certified Public Accountants Act)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "金融監督管理委員會 (Financial Supervisory Commission)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0050001"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "會計師法 (candidate-only, unverified)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "ns": "retrieval",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "murakumo-draft-unverified"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    null
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    null
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.law",
                "name": "notary-act"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "公證法 (Notary Act)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "司法院 (Judicial Yuan)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0030002"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "公證法 (candidate-only, unverified)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "ns": "retrieval",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "murakumo-draft-unverified"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    null
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    null
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.portal",
                "name": "moi-household-registration"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "內政部戶政司全球資訊網 (MOI Household Registration Bureau)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "內政部 (Ministry of the Interior)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.rirs.gov.tw/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Official household registration portal (candidate-only, unverified)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "ns": "retrieval",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "murakumo-draft-unverified"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    null
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    null
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.portal",
                "name": "moea-corporate-registration"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "經濟部商業發展署 (MOEA Commercial Development Administration)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "經濟部 (Ministry of Economic Affairs)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.dgbas.gov.tw/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Corporate registration portal (candidate-only, unverified)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "ns": "retrieval",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "murakumo-draft-unverified"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    null
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    null
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.portal",
                "name": "mof-etax"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "財政部電子申報繳稅服務網 (MOF e-Tax Filing & Payment Service)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "財政部 (Ministry of Finance)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.etax.nat.gov.tw/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Electronic tax filing portal (candidate-only, unverified)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "ns": "retrieval",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "murakumo-draft-unverified"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    null
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    null
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.portal",
                "name": "moica-digital-cert"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "內政部自然人憑證服務入口網 (MOICA Citizen Digital Certificate Portal)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "內政部 (Ministry of the Interior)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.moca.gov.tw/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Citizen Digital Certificate portal (candidate-only, unverified)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "ns": "retrieval",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "murakumo-draft-unverified"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    null
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    null
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "tw.portal",
                "name": "moeaca-digital"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "數位發展部 (Ministry of Digital Development and Communication)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "數位發展部 (Ministry of Digital Development and Communication)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://moda.gov.tw/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Digital signing and e-government policy portal (candidate-only, unverified)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "ns": "retrieval",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "murakumo-draft-unverified"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    null
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    null
                  ]
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "procedures"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "tw",
                    "name": "household-registration-move-in"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "戶籍遷徙登記 — Household Registration Move-In / Address Change"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "subject"
                  },
                  {
                    "$edn": "kw",
                    "name": "person"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "applies-when"
                  },
                  {
                    "$edn": "set",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "move-within-municipality"
                      },
                      {
                        "$edn": "kw",
                        "name": "move-between-municipalities"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "deadline"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "kind"
                        },
                        {
                          "$edn": "kw",
                          "name": "within-days"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "days"
                        },
                        30
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "anchor"
                        },
                        {
                          "$edn": "kw",
                          "name": "moved-on"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "Household Registration Act Article 30 (candidate-only, unverified): address change registration must be filed within 30 days of the actual move."
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "submit-to"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "agency"
                        },
                        {
                          "$edn": "kw",
                          "ns": "tw",
                          "name": "moi-household-registration"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "戶籍地戶政事務所 (Local Household Registration Office of the jurisdiction of the new address)"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "forms"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "遷徙登記申請書 (Household Registration Move Registration Application Form)",
                      "戶籍謄本 (Household Registration Certificate) — may be required as supporting document"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unknowns"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "household-registration-form-version-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "sub-provincial-differences-unverified"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sources"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "tw.law",
                        "name": "household-registration-act"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw.portal",
                        "name": "moi-household-registration"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "tw",
                    "name": "corporate-domicile-change"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "公司登記地址變更 — Corporate Domicile / Registered Address Change"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "subject"
                  },
                  {
                    "$edn": "kw",
                    "name": "corporation"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "applies-when"
                  },
                  {
                    "$edn": "set",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "head-office-move"
                      },
                      {
                        "$edn": "kw",
                        "name": "corporate-change"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "deadline"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "kind"
                        },
                        {
                          "$edn": "kw",
                          "name": "within-days"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "days"
                        },
                        15
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "anchor"
                        },
                        {
                          "$edn": "kw",
                          "name": "event-date"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "Company Act Article 90 (candidate-only, unverified): registered address change must be filed with the competent authority within 15 days of the change."
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "submit-to"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "agency"
                        },
                        {
                          "$edn": "kw",
                          "ns": "tw",
                          "name": "moea-corporate-registration"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "經濟部商業發展署 (Commercial Development Administration, MOEA) — or competent local business registration office"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "forms"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "公司變更登記申請書 (Company Change Registration Application Form)",
                      "股東同意書 / 董事會決議錄 (Shareholder Consent / Board Resolution) — if required by company type"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unknowns"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "company-act-article-90-wording-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "corporate-registration-online-system-requirements-unverified"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sources"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "tw.law",
                        "name": "company-act"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw.portal",
                        "name": "moea-corporate-registration"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "tw",
                    "name": "individual-income-tax-filing"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "綜合所得稅結算申報 — Individual Income Tax Annual Return Filing"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "subject"
                  },
                  {
                    "$edn": "kw",
                    "name": "person"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "applies-when"
                  },
                  {
                    "$edn": "kw",
                    "name": "tax-return"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "deadline"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "kind"
                        },
                        {
                          "$edn": "kw",
                          "name": "statutory-deadline"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "anchor"
                        },
                        {
                          "$edn": "kw",
                          "name": "tax-year"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "due-month-day"
                        },
                        "05-31"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "Income Tax Act Article 75 (candidate-only, unverified): individual income tax annual return is generally due by May 31 of the following tax year. Exact deadline may be extended by MOF announcement."
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "submit-to"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "agency"
                        },
                        {
                          "$edn": "kw",
                          "ns": "tw",
                          "name": "mof-etax"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "財政部國稅局 / 國稅局 (National Tax Administration, MOF) — via e-Tax portal or local tax office"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "forms"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "綜合所得稅結算申報書 (Individual Income Tax Annual Return Form)",
                      "綜合所得稅結算申報書 (Electronic Filing Version)"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unknowns"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "income-tax-act-article-75-wording-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "mof-annual-deadline-extension-unverified"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sources"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "tw.law",
                        "name": "income-tax-act"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw.portal",
                        "name": "mof-etax"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "tw",
                    "name": "corporate-income-tax-filing"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "營利事業所得稅結算申報 — Profit-Seeking Enterprise Income Tax Annual Return Filing"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "subject"
                  },
                  {
                    "$edn": "kw",
                    "name": "corporation"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "applies-when"
                  },
                  {
                    "$edn": "kw",
                    "name": "tax-return"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "deadline"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "kind"
                        },
                        {
                          "$edn": "kw",
                          "name": "statutory-deadline"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "anchor"
                        },
                        {
                          "$edn": "kw",
                          "name": "tax-year"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "due-month-day"
                        },
                        "05-31"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "Income Tax Act Article 75 (candidate-only, unverified): profit-seeking enterprise income tax annual return is generally due by May 31 of the following tax year. Exact deadline may be extended by MOF announcement."
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "submit-to"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "agency"
                        },
                        {
                          "$edn": "kw",
                          "ns": "tw",
                          "name": "mof-etax"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "財政部國稅局 / 國稅局 (National Tax Administration, MOF) — via e-Tax portal or local tax office"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "forms"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "營利事業所得稅結算申報書 (Profit-Seeking Enterprise Income Tax Annual Return Form)",
                      "營利事業所得稅結算申報書 (Electronic Filing Version)"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unknowns"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "income-tax-act-article-75-wording-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "mof-annual-deadline-extension-unverified"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sources"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "tw.law",
                        "name": "income-tax-act"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw.portal",
                        "name": "mof-etax"
                      }
                    ]
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "tw",
                    "name": "digital-certificate-signing-boundary"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "自然人憑證 / 電子簽章 — Citizen Digital Certificate & Electronic Signing Boundary"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "subject"
                  },
                  {
                    "$edn": "kw",
                    "name": "person"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "applies-when"
                  },
                  {
                    "$edn": "set",
                    "items": [
                      {
                        "$edn": "kw",
                        "name": "tax-return"
                      },
                      {
                        "$edn": "kw",
                        "name": "document-signing"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "deadline"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "kind"
                        },
                        {
                          "$edn": "kw",
                          "name": "promptly"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "No fixed deadline; signing must occur at the time of document execution. Agent/proxy automated signing is prohibited without proper authorization."
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "submit-to"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "agency"
                        },
                        {
                          "$edn": "kw",
                          "ns": "tw",
                          "name": "moica-digital-cert"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "內政部自然人憑證服務中心 (MOICA Citizen Digital Certificate Service Center)"
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "forms"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "自然人憑證申請書 (Citizen Digital Certificate Application Form)"
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "unknowns"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "moeaca-signing-policy-boundaries-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw",
                        "name": "electronic-signature-act-current-status-unverified"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sources"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "tw.portal",
                        "name": "moica-digital-cert"
                      },
                      {
                        "$edn": "kw",
                        "ns": "tw.portal",
                        "name": "moeaca-digital"
                      }
                    ]
                  }
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
