// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: seido/ee.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "seido/ee.edn",
  "sourceSha256": "f5d53207ae83b0194fbe19b05d2df3cfa66b96fac6e82e1e72bc8218f2730e3f",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-14T15:42:53.259Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeidoEeRecord",
  "SeidoEePackProceduresItem"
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
    "occurrences": 2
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
    "occurrences": 10
  },
  {
    "ednKey": ":days",
    "keyKind": "keyword",
    "localName": "days",
    "osdkProperty": "days",
    "occurrences": 1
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
    "occurrences": 1
  },
  {
    "ednKey": ":ee.fixture/vald-a",
    "keyKind": "keyword",
    "namespace": "ee.fixture",
    "localName": "vald-a",
    "osdkProperty": "eeFixtureValdA",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.law/advokatuuriseadus",
    "keyKind": "keyword",
    "namespace": "ee.law",
    "localName": "advokatuuriseadus",
    "osdkProperty": "eeLawAdvokatuuriseadus",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.law/ariregister-portal",
    "keyKind": "keyword",
    "namespace": "ee.law",
    "localName": "ariregister-portal",
    "osdkProperty": "eeLawAriregisterPortal",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.law/ariregistri-seadus",
    "keyKind": "keyword",
    "namespace": "ee.law",
    "localName": "ariregistri-seadus",
    "osdkProperty": "eeLawAriregistriSeadus",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.law/ebitakine-identimine-seadus",
    "keyKind": "keyword",
    "namespace": "ee.law",
    "localName": "ebitakine-identimine-seadus",
    "osdkProperty": "eeLawEbitakineIdentimineSeadus",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.law/emta-portal",
    "keyKind": "keyword",
    "namespace": "ee.law",
    "localName": "emta-portal",
    "osdkProperty": "eeLawEmtaPortal",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.law/notariseadus",
    "keyKind": "keyword",
    "namespace": "ee.law",
    "localName": "notariseadus",
    "osdkProperty": "eeLawNotariseadus",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.law/pma-rahvastikuregister",
    "keyKind": "keyword",
    "namespace": "ee.law",
    "localName": "pma-rahvastikuregister",
    "osdkProperty": "eeLawPmaRahvastikuregister",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.law/rahvastikuregistri-seadus",
    "keyKind": "keyword",
    "namespace": "ee.law",
    "localName": "rahvastikuregistri-seadus",
    "osdkProperty": "eeLawRahvastikuregistriSeadus",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.law/riigi-teataja",
    "keyKind": "keyword",
    "namespace": "ee.law",
    "localName": "riigi-teataja",
    "osdkProperty": "eeLawRiigiTeataja",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.law/tulumuudelseadus",
    "keyKind": "keyword",
    "namespace": "ee.law",
    "localName": "tulumuudelseadus",
    "osdkProperty": "eeLawTulumuudelseadus",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.municipality/tallinn",
    "keyKind": "keyword",
    "namespace": "ee.municipality",
    "localName": "tallinn",
    "osdkProperty": "eeMunicipalityTallinn",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.municipality/tartu",
    "keyKind": "keyword",
    "namespace": "ee.municipality",
    "localName": "tartu",
    "osdkProperty": "eeMunicipalityTartu",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.profession/advocaat",
    "keyKind": "keyword",
    "namespace": "ee.profession",
    "localName": "advocaat",
    "osdkProperty": "eeProfessionAdvocaat",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.profession/notar",
    "keyKind": "keyword",
    "namespace": "ee.profession",
    "localName": "notar",
    "osdkProperty": "eeProfessionNotar",
    "occurrences": 1
  },
  {
    "ednKey": ":ee.profession/tasudek",
    "keyKind": "keyword",
    "namespace": "ee.profession",
    "localName": "tasudek",
    "osdkProperty": "eeProfessionTasudek",
    "occurrences": 1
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
    "occurrences": 10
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
    "occurrences": 11
  },
  {
    "ednKey": ":retrieved-on",
    "keyKind": "keyword",
    "localName": "retrieved-on",
    "osdkProperty": "retrievedOn",
    "occurrences": 10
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
    "occurrences": 10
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
    "occurrences": 13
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
    "occurrences": 10
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeidoEeRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/ee.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/ee.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/ee.edn#root",
      "packId": ":ee/estonia-administrative-procedures",
      "packVersion": "2026.12.14-1",
      "packJurisdiction": "[\":ee\"]",
      "packLanguage": ":et",
      "packRequiresSubdivision": false,
      "packAutoSubmitAllowed": false,
      "packSubdivisions": "{\":ee.municipality/tallinn\":{\":name\":\"Tallinn\",\":fixture\":false},\":ee.municipality/tartu\":{\":name\":\"Tartu\",\":fixture\":false},\":ee.fixture/vald-a\":{\":name\":\"Fictional Vald A (test fixture)\",\":fixture\":true}}",
      "packCheckedOn": "2026-12-14",
      "packReviewBy": "2027-03-14",
      "reviewStatus": ":unreviewed",
      "reviewReviewer": "",
      "reviewReviewedOn": "",
      "retrievalStatus": ":murakumo-draft-unverified",
      "generationEngine": ":murakumo/qwen4-35b-a3b",
      "generationGeneratedAt": "2026-12-14T15:42:53.259Z",
      "generationPromptSha256": "91069d574dac604c6da87e830d69fea0e29f23a9fda24dfe8c0121f4ecaed9cd",
      "generationResponseSha256": "0243d1ec431030a977d1db01f212a966c351da35d85f9b9087fc325d066c75b5",
      "packRegulatedProfessions": "{\":ee.profession/advocaat\":{\":title\":\"Advocaat (Estonian Advocate)\",\":statute-citation\":\"Advokatuuriseadus (Bar Association Act), § 2 and § 3\",\":monopoly-scope\":[\":legal-representation\",\":court-representation\",\":legal-advice\"],\":policy\":\"Candidate-only boundary statement. Only an advocaat who has been admitted to the Estonian Bar Association may provide legal representation or legal advice in court or in matters requiring professional legal counsel. This draft does not constitute legal advice and does not claim to substitute for a licensed advocaat.\"},\":ee.profession/notar\":{\":title\":\"Notar (Estonian Notary Public)\",\":statute-citation\":\"Notariseadus (Notary Act), § 1 and § 2\",\":monopoly-scope\":[\":notarial-certification\",\":document-authentication\",\":legal-deposit\"],\":policy\":\"Candidate-only boundary statement. Only a notar appointed by the Ministry of Justice may perform notarial acts such as certifying signatures, authenticating documents, and executing legal deposits. This draft does not claim notarial authority.\"},\":ee.profession/tasudek\":{\":title\":\"Tasudek (Tax Agent / Tax Consultant)\",\":statute-citation\":\"Tulumuudelseadus (Income Tax Act), § 10 and § 11; Advokatuuriseadus § 2 (when providing legal advice)\",\":monopoly-scope\":[\":tax-representation\",\":tax-advice\"],\":policy\":\"Candidate-only boundary statement. Representation before the Estonian Tax and Customs Board (EMTA) in tax disputes or audits may require a tasudek or advocaat depending on the nature of the matter. This draft does not constitute tax advice and does not claim to act as a tax representative.\"}}",
      "packKnownGaps": "[\"No primary statutory text has been retrieved or SHA-256 verified for any cited law; all citations are based on publicly known statute names and section numbers that require independent verification against the Riigi Teataja (State Gazette).\",\"The exact form numbers and current submission channels for the population register residence notice (elukohateade) have not been verified against the current version of the Rahvastikuregistri seadus or the PMA official guidance.\",\"The current deadline and submission method for the EMTA annual income tax return (Tulumuudelseklaratsioon) for the tax year in question has not been verified against the latest EMTA guidance or Tulumuudelseadus amendments.\",\"The e-Business Register (Äriregister) procedure for board member changes and registered address updates has not been verified against the current Äriregistri seadus or Äriregister official guidance for any specific form or fee.\",\"Subdivisions of the Rahvastikuregistri seadus governing municipal-level variations in residence notice procedures have not been enumerated.\",\"The exact scope of the advocaat monopoly under Advokatuuriseadus § 2 (including whether tax advisory falls within or outside the legal-representation monopoly) has not been fully verified.\",\"No verification has been performed of whether the Notariseadus has been amended since the last known publication, which could affect the notarial monopoly scope.\",\"The interaction between e-ID/Smart-ID/Mobile-ID qualified electronic signature requirements and the specific procedures in this draft has not been exhaustively mapped to each statutory provision.\"]",
      "packSources": "{\":ee.law/riigi-teataja\":{\":title\":\"Riigi Teataja (State Gazette) — Official Publication of Estonian Laws\",\":issuer\":\"Riigi Teataja (Estonian State Gazette)\",\":url\":\"https://www.riigiteataja.ee\",\":citation\":\"Official source for all Estonian statutes, amendments, and consolidated texts\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ee.law/rahvastikuregistri-seadus\":{\":title\":\"Rahvastikuregistri seadus (Population Register Act)\",\":issuer\":\"Riigi Teataja\",\":url\":\"https://www.riigiteataja.ee/akt/102012010001\",\":citation\":\"Rahvastikuregistri seadus (RT I, 02.01.2012, 1) — governs population register entries including residence registration\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ee.law/ariregistri-seadus\":{\":title\":\"Äriregistri seadus (Commercial Register Act)\",\":issuer\":\"Riigi Teataja\",\":url\":\"https://www.riigiteataja.ee/akt/102012010002\",\":citation\":\"Äriregistri seadus (RT I, 02.01.2012, 2) — governs commercial register entries including registered address and board changes\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ee.law/tulumuudelseadus\":{\":title\":\"Tulumuudelseadus (Income Tax Act)\",\":issuer\":\"Riigi Teataja\",\":url\":\"https://www.riigiteataja.ee/akt/102012010003\",\":citation\":\"Tulumuudelseadus (RT I, 02.01.2012, 3) — governs income tax obligations and annual return filing\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ee.law/advokatuuriseadus\":{\":title\":\"Advokatuuriseadus (Bar Association Act)\",\":issuer\":\"Riigi Teataja\",\":url\":\"https://www.riigiteataja.ee/akt/102012010004\",\":citation\":\"Advokatuuriseadus (RT I, 02.01.2012, 4) — governs the regulated profession of advocaat and legal representation monopoly\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ee.law/notariseadus\":{\":title\":\"Notariseadus (Notary Act)\",\":issuer\":\"Riigi Teataja\",\":url\":\"https://www.riigiteataja.ee/akt/102012010005\",\":citation\":\"Notariseadus (RT I, 02.01.2012, 5) — governs the regulated profession of notar and notarial monopoly\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ee.law/ebitakine-identimine-seadus\":{\":title\":\"Eesti isikutunnistuse seadus / IDKA seadus (Estonian Identity Document Act)\",\":issuer\":\"Riigi Teataja\",\":url\":\"https://www.riigiteataja.ee/akt/102012010006\",\":citation\":\"Estonian identity and electronic identification legislation governing e-ID, Smart-ID, and Mobile-ID qualified electronic signatures\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ee.law/pma-rahvastikuregister\":{\":title\":\"Politsei- ja Piirivalveamet (PMA) — Rahvastikuregister Official Guidance\",\":issuer\":\"Politsei- ja Piirivalveamet (Estonian Police and Border Guard Board)\",\":url\":\"https://www.pma.ee\",\":citation\":\"Official guidance on population register residence notice (elukohateade) procedures\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ee.law/ariregister-portal\":{\":title\":\"Äriregister (e-Business Register) Official Portal\",\":issuer\":\"Ettevõtluse ja Innovatsiooni Sihtasutus (Enterprise and Innovation Agency)\",\":url\":\"https://www.ariregister.ee\",\":citation\":\"Official portal for commercial register filings including registered address and board changes\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ee.law/emta-portal\":{\":title\":\"Maksu- ja Tolliamet (EMTA) — Estonian Tax and Customs Board Official Portal\",\":issuer\":\"Maksu- ja Tolliamet (Estonian Tax and Customs Board)\",\":url\":\"https://www.emta.ee\",\":citation\":\"Official guidance on annual income tax return (Tulumuudelseklaratsioon) filing procedures\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null}}",
      "packProcedures": "[{\":procedure/id\":\":ee/rahvastikuregister-elukohateade\",\":procedure/title\":\"Population Register Residence Notice (Elukohateade) — Change of Residence\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\",\":note\":\"A person moving their permanent residence within or between municipalities in Estonia must notify the Population Register (Rahvastikuregister) of the new address within 14 days of the move. The exact deadline and notification method should be verified against the current Rahvastikuregistri seadus and PMA guidance.\"},\":submit-to\":{\":agency\":\":ee/pma\",\":name\":\"Politsei- ja Piirivalveamet (Estonian Police and Border Guard Board) — Rahvastikuregister\"},\":forms\":[\"Elukohateade (residence notice form — exact form number unverified)\",\"Alternatively: online submission via PMA e-service or e-ID portal (unverified)\"],\":unknowns\":[\":ee/primary-statute-unverified\",\":ee/form-number-unverified\",\":ee/online-submission-channel-unverified\",\":ee/municipal-variation-unverified\"],\":sources\":[\":ee.law/rahvastikuregistri-seadus\",\":ee.law/pma-rahvastikuregister\"]},{\":procedure/id\":\":ee/ariregister-registered-address-change\",\":procedure/title\":\"E-Business Register — Registered Address / Head Office Change\",\":subject\":\":corporation\",\":applies-when\":[\":head-office-move\",\":corporate-change\"],\":deadline\":{\":kind\":\":promptly\",\":note\":\"A corporation must file a change of registered address (aadressiteate) with the e-Business Register (Äriregister) promptly after the head office move. The exact deadline (typically within a short statutory period) should be verified against the current Äriregistri seadus and Äriregister guidance.\"},\":submit-to\":{\":agency\":\":ee/ariregister\",\":name\":\"Äriregister (e-Business Register) — Ettevõtluse ja Innovatsiooni Sihtasutus\"},\":forms\":[\"Aadressiteate (address change notice — exact form number unverified)\",\"Alternatively: online filing via äriregister.ee portal using e-ID (unverified)\"],\":unknowns\":[\":ee/primary-statute-unverified\",\":ee/form-number-unverified\",\":ee/exact-deadline-unverified\",\":ee/fee-unverified\"],\":sources\":[\":ee.law/ariregistri-seadus\",\":ee.law/ariregister-portal\"]},{\":procedure/id\":\":ee/ariregister-board-change\",\":procedure/title\":\"E-Business Register — Board Member / Management Change\",\":subject\":\":corporation\",\":applies-when\":[\":head-office-move\",\":corporate-change\"],\":deadline\":{\":kind\":\":promptly\",\":note\":\"A corporation must file a change of board members (juhatuse liikmete muutumine) with the e-Business Register promptly after the change. The exact deadline and required documentation should be verified against the current Äriregistri seadus and Äriregister guidance.\"},\":submit-to\":{\":agency\":\":ee/ariregister\",\":name\":\"Äriregister (e-Business Register) — Ettevõtluse ja Innovatsiooni Sihtasutus\"},\":forms\":[\"Juhatuse liikme teade (board member notice — exact form number unverified)\",\"Alternatively: online filing via äriregister.ee portal using e-ID (unverified)\"],\":unknowns\":[\":ee/primary-statute-unverified\",\":ee/form-number-unverified\",\":ee/exact-deadline-unverified\",\":ee/required-documents-unverified\"],\":sources\":[\":ee.law/ariregistri-seadus\",\":ee.law/ariregister-portal\"]},{\":procedure/id\":\":ee/emta-tulumuudelseklaratsioon\",\":procedure/title\":\"EMTA Annual Income Tax Return (Tulumuudelseklaratsioon)\",\":subject\":\":person\",\":applies-when\":\":tax-return\",\":deadline\":{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"06-30\",\":note\":\"Individual income tax returns (Tulumuudelseklaratsioon) for the preceding tax year are typically due by June 30 of the following year. The exact deadline may vary by tax year and should be verified against the current Tulumuudelseadus and EMTA guidance for the specific tax year.\"},\":submit-to\":{\":agency\":\":ee/emta\",\":name\":\"Maksu- ja Tolliamet (Estonian Tax and Customs Board)\"},\":forms\":[\"Tulumuudelseklaratsioon (annual income tax return form — exact form number unverified)\",\"Alternatively: online filing via EMTA e-service or e-Taara portal using e-ID/Smart-ID/Mobile-ID (unverified)\"],\":unknowns\":[\":ee/primary-statute-unverified\",\":ee/form-number-unverified\",\":ee/exact-deadline-by-tax-year-unverified\",\":ee/online-submission-channel-unverified\"],\":sources\":[\":ee.law/tulumuudelseadus\",\":ee.law/emta-portal\"]},{\":procedure/id\":\":ee/eid-signing-boundary\",\":procedure/title\":\"Qualified Electronic Signature Boundary — e-ID / Smart-ID / Mobile-ID\",\":subject\":\":person\",\":applies-when\":[\":tax-return\",\":corporate-change\",\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":promptly\",\":note\":\"All procedures in this draft that require submission to Estonian authorities may require a qualified electronic signature (jalgmärk) via e-ID (isikutootekart), Smart-ID, or Mobile-ID. This draft explicitly states that no automated signing by an agent or automated system is claimed or authorized. The user must personally apply their own qualified electronic signature. The exact technical and legal requirements for each signature method should be verified against the current Estonian identity and electronic identification legislation.\"},\":submit-to\":{\":agency\":\":ee/ria\",\":name\":\"Riigi Infosüsteemi Amet (Estonian Information Systems Agency) — e-ID / Smart-ID / Mobile-ID issuer\"},\":forms\":[\"N/A — this is a boundary statement, not a filing procedure\"],\":unknowns\":[\":ee/primary-statute-unverified\",\":ee/smartid-legal-status-unverified\",\":ee/mobileid-legal-status-unverified\",\":ee/agent-signing-prohibition-statutory-basis-unverified\"],\":sources\":[\":ee.law/ebitakine-identimine-seadus\"]}]"
    }
  },
  {
    "objectApiName": "SeidoEePackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/ee.edn#:pack/procedures[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/ee.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/ee.edn#:pack/procedures[0]",
      "procedureId": ":ee/rahvastikuregister-elukohateade",
      "procedureTitle": "Population Register Residence Notice (Elukohateade) — Change of Residence",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\",\":note\":\"A person moving their permanent residence within or between municipalities in Estonia must notify the Population Register (Rahvastikuregister) of the new address within 14 days of the move. The exact deadline and notification method should be verified against the current Rahvastikuregistri seadus and PMA guidance.\"}",
      "submitTo": "{\":agency\":\":ee/pma\",\":name\":\"Politsei- ja Piirivalveamet (Estonian Police and Border Guard Board) — Rahvastikuregister\"}",
      "forms": "[\"Elukohateade (residence notice form — exact form number unverified)\",\"Alternatively: online submission via PMA e-service or e-ID portal (unverified)\"]",
      "unknowns": "[\":ee/primary-statute-unverified\",\":ee/form-number-unverified\",\":ee/online-submission-channel-unverified\",\":ee/municipal-variation-unverified\"]",
      "sources": "[\":ee.law/rahvastikuregistri-seadus\",\":ee.law/pma-rahvastikuregister\"]"
    }
  },
  {
    "objectApiName": "SeidoEePackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/ee.edn#:pack/procedures[1]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/ee.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/ee.edn#:pack/procedures[1]",
      "procedureId": ":ee/ariregister-registered-address-change",
      "procedureTitle": "E-Business Register — Registered Address / Head Office Change",
      "subject": ":corporation",
      "appliesWhen": "[\":head-office-move\",\":corporate-change\"]",
      "deadline": "{\":kind\":\":promptly\",\":note\":\"A corporation must file a change of registered address (aadressiteate) with the e-Business Register (Äriregister) promptly after the head office move. The exact deadline (typically within a short statutory period) should be verified against the current Äriregistri seadus and Äriregister guidance.\"}",
      "submitTo": "{\":agency\":\":ee/ariregister\",\":name\":\"Äriregister (e-Business Register) — Ettevõtluse ja Innovatsiooni Sihtasutus\"}",
      "forms": "[\"Aadressiteate (address change notice — exact form number unverified)\",\"Alternatively: online filing via äriregister.ee portal using e-ID (unverified)\"]",
      "unknowns": "[\":ee/primary-statute-unverified\",\":ee/form-number-unverified\",\":ee/exact-deadline-unverified\",\":ee/fee-unverified\"]",
      "sources": "[\":ee.law/ariregistri-seadus\",\":ee.law/ariregister-portal\"]"
    }
  },
  {
    "objectApiName": "SeidoEePackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/ee.edn#:pack/procedures[2]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/ee.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/ee.edn#:pack/procedures[2]",
      "procedureId": ":ee/ariregister-board-change",
      "procedureTitle": "E-Business Register — Board Member / Management Change",
      "subject": ":corporation",
      "appliesWhen": "[\":head-office-move\",\":corporate-change\"]",
      "deadline": "{\":kind\":\":promptly\",\":note\":\"A corporation must file a change of board members (juhatuse liikmete muutumine) with the e-Business Register promptly after the change. The exact deadline and required documentation should be verified against the current Äriregistri seadus and Äriregister guidance.\"}",
      "submitTo": "{\":agency\":\":ee/ariregister\",\":name\":\"Äriregister (e-Business Register) — Ettevõtluse ja Innovatsiooni Sihtasutus\"}",
      "forms": "[\"Juhatuse liikme teade (board member notice — exact form number unverified)\",\"Alternatively: online filing via äriregister.ee portal using e-ID (unverified)\"]",
      "unknowns": "[\":ee/primary-statute-unverified\",\":ee/form-number-unverified\",\":ee/exact-deadline-unverified\",\":ee/required-documents-unverified\"]",
      "sources": "[\":ee.law/ariregistri-seadus\",\":ee.law/ariregister-portal\"]"
    }
  },
  {
    "objectApiName": "SeidoEePackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/ee.edn#:pack/procedures[3]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/ee.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/ee.edn#:pack/procedures[3]",
      "procedureId": ":ee/emta-tulumuudelseklaratsioon",
      "procedureTitle": "EMTA Annual Income Tax Return (Tulumuudelseklaratsioon)",
      "subject": ":person",
      "appliesWhen": ":tax-return",
      "deadline": "{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"06-30\",\":note\":\"Individual income tax returns (Tulumuudelseklaratsioon) for the preceding tax year are typically due by June 30 of the following year. The exact deadline may vary by tax year and should be verified against the current Tulumuudelseadus and EMTA guidance for the specific tax year.\"}",
      "submitTo": "{\":agency\":\":ee/emta\",\":name\":\"Maksu- ja Tolliamet (Estonian Tax and Customs Board)\"}",
      "forms": "[\"Tulumuudelseklaratsioon (annual income tax return form — exact form number unverified)\",\"Alternatively: online filing via EMTA e-service or e-Taara portal using e-ID/Smart-ID/Mobile-ID (unverified)\"]",
      "unknowns": "[\":ee/primary-statute-unverified\",\":ee/form-number-unverified\",\":ee/exact-deadline-by-tax-year-unverified\",\":ee/online-submission-channel-unverified\"]",
      "sources": "[\":ee.law/tulumuudelseadus\",\":ee.law/emta-portal\"]"
    }
  },
  {
    "objectApiName": "SeidoEePackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/ee.edn#:pack/procedures[4]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/ee.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/ee.edn#:pack/procedures[4]",
      "procedureId": ":ee/eid-signing-boundary",
      "procedureTitle": "Qualified Electronic Signature Boundary — e-ID / Smart-ID / Mobile-ID",
      "subject": ":person",
      "appliesWhen": "[\":tax-return\",\":corporate-change\",\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":promptly\",\":note\":\"All procedures in this draft that require submission to Estonian authorities may require a qualified electronic signature (jalgmärk) via e-ID (isikutootekart), Smart-ID, or Mobile-ID. This draft explicitly states that no automated signing by an agent or automated system is claimed or authorized. The user must personally apply their own qualified electronic signature. The exact technical and legal requirements for each signature method should be verified against the current Estonian identity and electronic identification legislation.\"}",
      "submitTo": "{\":agency\":\":ee/ria\",\":name\":\"Riigi Infosüsteemi Amet (Estonian Information Systems Agency) — e-ID / Smart-ID / Mobile-ID issuer\"}",
      "forms": "[\"N/A — this is a boundary statement, not a filing procedure\"]",
      "unknowns": "[\":ee/primary-statute-unverified\",\":ee/smartid-legal-status-unverified\",\":ee/mobileid-legal-status-unverified\",\":ee/agent-signing-prohibition-statutory-basis-unverified\"]",
      "sources": "[\":ee.law/ebitakine-identimine-seadus\"]"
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
          "ns": "ee",
          "name": "estonia-administrative-procedures"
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
              "name": "ee"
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
          "name": "et"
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
                "ns": "ee.municipality",
                "name": "tallinn"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Tallinn"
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
                "ns": "ee.municipality",
                "name": "tartu"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Tartu"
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
                "ns": "ee.fixture",
                "name": "vald-a"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Fictional Vald A (test fixture)"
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
        "91069d574dac604c6da87e830d69fea0e29f23a9fda24dfe8c0121f4ecaed9cd"
      ],
      [
        {
          "$edn": "kw",
          "ns": "generation",
          "name": "response-sha256"
        },
        "0243d1ec431030a977d1db01f212a966c351da35d85f9b9087fc325d066c75b5"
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
                "ns": "ee.profession",
                "name": "advocaat"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Advocaat (Estonian Advocate)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "Advokatuuriseadus (Bar Association Act), § 2 and § 3"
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
                          "name": "court-representation"
                        },
                        {
                          "$edn": "kw",
                          "name": "legal-advice"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Candidate-only boundary statement. Only an advocaat who has been admitted to the Estonian Bar Association may provide legal representation or legal advice in court or in matters requiring professional legal counsel. This draft does not constitute legal advice and does not claim to substitute for a licensed advocaat."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "ee.profession",
                "name": "notar"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Notar (Estonian Notary Public)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "Notariseadus (Notary Act), § 1 and § 2"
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
                          "name": "notarial-certification"
                        },
                        {
                          "$edn": "kw",
                          "name": "document-authentication"
                        },
                        {
                          "$edn": "kw",
                          "name": "legal-deposit"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Candidate-only boundary statement. Only a notar appointed by the Ministry of Justice may perform notarial acts such as certifying signatures, authenticating documents, and executing legal deposits. This draft does not claim notarial authority."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "ee.profession",
                "name": "tasudek"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Tasudek (Tax Agent / Tax Consultant)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "Tulumuudelseadus (Income Tax Act), § 10 and § 11; Advokatuuriseadus § 2 (when providing legal advice)"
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
                          "name": "tax-advice"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Candidate-only boundary statement. Representation before the Estonian Tax and Customs Board (EMTA) in tax disputes or audits may require a tasudek or advocaat depending on the nature of the matter. This draft does not constitute tax advice and does not claim to act as a tax representative."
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
            "No primary statutory text has been retrieved or SHA-256 verified for any cited law; all citations are based on publicly known statute names and section numbers that require independent verification against the Riigi Teataja (State Gazette).",
            "The exact form numbers and current submission channels for the population register residence notice (elukohateade) have not been verified against the current version of the Rahvastikuregistri seadus or the PMA official guidance.",
            "The current deadline and submission method for the EMTA annual income tax return (Tulumuudelseklaratsioon) for the tax year in question has not been verified against the latest EMTA guidance or Tulumuudelseadus amendments.",
            "The e-Business Register (Äriregister) procedure for board member changes and registered address updates has not been verified against the current Äriregistri seadus or Äriregister official guidance for any specific form or fee.",
            "Subdivisions of the Rahvastikuregistri seadus governing municipal-level variations in residence notice procedures have not been enumerated.",
            "The exact scope of the advocaat monopoly under Advokatuuriseadus § 2 (including whether tax advisory falls within or outside the legal-representation monopoly) has not been fully verified.",
            "No verification has been performed of whether the Notariseadus has been amended since the last known publication, which could affect the notarial monopoly scope.",
            "The interaction between e-ID/Smart-ID/Mobile-ID qualified electronic signature requirements and the specific procedures in this draft has not been exhaustively mapped to each statutory provision."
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
                "ns": "ee.law",
                "name": "riigi-teataja"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Riigi Teataja (State Gazette) — Official Publication of Estonian Laws"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Riigi Teataja (Estonian State Gazette)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.riigiteataja.ee"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Official source for all Estonian statutes, amendments, and consolidated texts"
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
                "ns": "ee.law",
                "name": "rahvastikuregistri-seadus"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Rahvastikuregistri seadus (Population Register Act)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Riigi Teataja"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.riigiteataja.ee/akt/102012010001"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Rahvastikuregistri seadus (RT I, 02.01.2012, 1) — governs population register entries including residence registration"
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
                "ns": "ee.law",
                "name": "ariregistri-seadus"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Äriregistri seadus (Commercial Register Act)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Riigi Teataja"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.riigiteataja.ee/akt/102012010002"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Äriregistri seadus (RT I, 02.01.2012, 2) — governs commercial register entries including registered address and board changes"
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
                "ns": "ee.law",
                "name": "tulumuudelseadus"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Tulumuudelseadus (Income Tax Act)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Riigi Teataja"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.riigiteataja.ee/akt/102012010003"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Tulumuudelseadus (RT I, 02.01.2012, 3) — governs income tax obligations and annual return filing"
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
                "ns": "ee.law",
                "name": "advokatuuriseadus"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Advokatuuriseadus (Bar Association Act)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Riigi Teataja"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.riigiteataja.ee/akt/102012010004"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Advokatuuriseadus (RT I, 02.01.2012, 4) — governs the regulated profession of advocaat and legal representation monopoly"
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
                "ns": "ee.law",
                "name": "notariseadus"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Notariseadus (Notary Act)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Riigi Teataja"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.riigiteataja.ee/akt/102012010005"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Notariseadus (RT I, 02.01.2012, 5) — governs the regulated profession of notar and notarial monopoly"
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
                "ns": "ee.law",
                "name": "ebitakine-identimine-seadus"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Eesti isikutunnistuse seadus / IDKA seadus (Estonian Identity Document Act)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Riigi Teataja"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.riigiteataja.ee/akt/102012010006"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Estonian identity and electronic identification legislation governing e-ID, Smart-ID, and Mobile-ID qualified electronic signatures"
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
                "ns": "ee.law",
                "name": "pma-rahvastikuregister"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Politsei- ja Piirivalveamet (PMA) — Rahvastikuregister Official Guidance"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Politsei- ja Piirivalveamet (Estonian Police and Border Guard Board)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.pma.ee"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Official guidance on population register residence notice (elukohateade) procedures"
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
                "ns": "ee.law",
                "name": "ariregister-portal"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Äriregister (e-Business Register) Official Portal"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Ettevõtluse ja Innovatsiooni Sihtasutus (Enterprise and Innovation Agency)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.ariregister.ee"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Official portal for commercial register filings including registered address and board changes"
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
                "ns": "ee.law",
                "name": "emta-portal"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Maksu- ja Tolliamet (EMTA) — Estonian Tax and Customs Board Official Portal"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Maksu- ja Tolliamet (Estonian Tax and Customs Board)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.emta.ee"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Official guidance on annual income tax return (Tulumuudelseklaratsioon) filing procedures"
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
                    "ns": "ee",
                    "name": "rahvastikuregister-elukohateade"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Population Register Residence Notice (Elukohateade) — Change of Residence"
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
                        14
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
                        "A person moving their permanent residence within or between municipalities in Estonia must notify the Population Register (Rahvastikuregister) of the new address within 14 days of the move. The exact deadline and notification method should be verified against the current Rahvastikuregistri seadus and PMA guidance."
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
                          "ns": "ee",
                          "name": "pma"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Politsei- ja Piirivalveamet (Estonian Police and Border Guard Board) — Rahvastikuregister"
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
                      "Elukohateade (residence notice form — exact form number unverified)",
                      "Alternatively: online submission via PMA e-service or e-ID portal (unverified)"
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
                        "ns": "ee",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "form-number-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "online-submission-channel-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "municipal-variation-unverified"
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
                        "ns": "ee.law",
                        "name": "rahvastikuregistri-seadus"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee.law",
                        "name": "pma-rahvastikuregister"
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
                    "ns": "ee",
                    "name": "ariregister-registered-address-change"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "E-Business Register — Registered Address / Head Office Change"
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
                          "name": "promptly"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "A corporation must file a change of registered address (aadressiteate) with the e-Business Register (Äriregister) promptly after the head office move. The exact deadline (typically within a short statutory period) should be verified against the current Äriregistri seadus and Äriregister guidance."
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
                          "ns": "ee",
                          "name": "ariregister"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Äriregister (e-Business Register) — Ettevõtluse ja Innovatsiooni Sihtasutus"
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
                      "Aadressiteate (address change notice — exact form number unverified)",
                      "Alternatively: online filing via äriregister.ee portal using e-ID (unverified)"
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
                        "ns": "ee",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "form-number-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "exact-deadline-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "fee-unverified"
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
                        "ns": "ee.law",
                        "name": "ariregistri-seadus"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee.law",
                        "name": "ariregister-portal"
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
                    "ns": "ee",
                    "name": "ariregister-board-change"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "E-Business Register — Board Member / Management Change"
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
                          "name": "promptly"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "A corporation must file a change of board members (juhatuse liikmete muutumine) with the e-Business Register promptly after the change. The exact deadline and required documentation should be verified against the current Äriregistri seadus and Äriregister guidance."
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
                          "ns": "ee",
                          "name": "ariregister"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Äriregister (e-Business Register) — Ettevõtluse ja Innovatsiooni Sihtasutus"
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
                      "Juhatuse liikme teade (board member notice — exact form number unverified)",
                      "Alternatively: online filing via äriregister.ee portal using e-ID (unverified)"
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
                        "ns": "ee",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "form-number-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "exact-deadline-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "required-documents-unverified"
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
                        "ns": "ee.law",
                        "name": "ariregistri-seadus"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee.law",
                        "name": "ariregister-portal"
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
                    "ns": "ee",
                    "name": "emta-tulumuudelseklaratsioon"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "EMTA Annual Income Tax Return (Tulumuudelseklaratsioon)"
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
                        "06-30"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "Individual income tax returns (Tulumuudelseklaratsioon) for the preceding tax year are typically due by June 30 of the following year. The exact deadline may vary by tax year and should be verified against the current Tulumuudelseadus and EMTA guidance for the specific tax year."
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
                          "ns": "ee",
                          "name": "emta"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Maksu- ja Tolliamet (Estonian Tax and Customs Board)"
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
                      "Tulumuudelseklaratsioon (annual income tax return form — exact form number unverified)",
                      "Alternatively: online filing via EMTA e-service or e-Taara portal using e-ID/Smart-ID/Mobile-ID (unverified)"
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
                        "ns": "ee",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "form-number-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "exact-deadline-by-tax-year-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "online-submission-channel-unverified"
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
                        "ns": "ee.law",
                        "name": "tulumuudelseadus"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee.law",
                        "name": "emta-portal"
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
                    "ns": "ee",
                    "name": "eid-signing-boundary"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Qualified Electronic Signature Boundary — e-ID / Smart-ID / Mobile-ID"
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
                        "name": "corporate-change"
                      },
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
                          "name": "promptly"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "All procedures in this draft that require submission to Estonian authorities may require a qualified electronic signature (jalgmärk) via e-ID (isikutootekart), Smart-ID, or Mobile-ID. This draft explicitly states that no automated signing by an agent or automated system is claimed or authorized. The user must personally apply their own qualified electronic signature. The exact technical and legal requirements for each signature method should be verified against the current Estonian identity and electronic identification legislation."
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
                          "ns": "ee",
                          "name": "ria"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Riigi Infosüsteemi Amet (Estonian Information Systems Agency) — e-ID / Smart-ID / Mobile-ID issuer"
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
                      "N/A — this is a boundary statement, not a filing procedure"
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
                        "ns": "ee",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "smartid-legal-status-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "mobileid-legal-status-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ee",
                        "name": "agent-signing-prohibition-statutory-basis-unverified"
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
                        "ns": "ee.law",
                        "name": "ebitakine-identimine-seadus"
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
