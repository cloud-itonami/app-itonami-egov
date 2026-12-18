// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: seido/us.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "seido/us.edn",
  "sourceSha256": "66a3c0f9840c2b2e2499f9e57ee097c75a3eb31d2845e606ecac848bc744ad80",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-14T15:42:53.259Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeidoUsRecord",
  "SeidoUsPackProceduresItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":agency",
    "keyKind": "keyword",
    "localName": "agency",
    "osdkProperty": "agency",
    "occurrences": 8
  },
  {
    "ednKey": ":anchor",
    "keyKind": "keyword",
    "localName": "anchor",
    "osdkProperty": "anchor",
    "occurrences": 6
  },
  {
    "ednKey": ":applies-when",
    "keyKind": "keyword",
    "localName": "applies-when",
    "osdkProperty": "appliesWhen",
    "occurrences": 8
  },
  {
    "ednKey": ":citation",
    "keyKind": "keyword",
    "localName": "citation",
    "osdkProperty": "citation",
    "occurrences": 12
  },
  {
    "ednKey": ":days",
    "keyKind": "keyword",
    "localName": "days",
    "osdkProperty": "days",
    "occurrences": 4
  },
  {
    "ednKey": ":deadline",
    "keyKind": "keyword",
    "localName": "deadline",
    "osdkProperty": "deadline",
    "occurrences": 8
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
    "occurrences": 8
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
    "occurrences": 12
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 8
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
    "occurrences": 11
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 8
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
    "occurrences": 8
  },
  {
    "ednKey": ":procedure/title",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "title",
    "osdkProperty": "procedureTitle",
    "occurrences": 8
  },
  {
    "ednKey": ":retrieval/status",
    "keyKind": "keyword",
    "namespace": "retrieval",
    "localName": "status",
    "osdkProperty": "retrievalStatus",
    "occurrences": 13
  },
  {
    "ednKey": ":retrieved-on",
    "keyKind": "keyword",
    "localName": "retrieved-on",
    "osdkProperty": "retrievedOn",
    "occurrences": 12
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
    "occurrences": 12
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 8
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
    "occurrences": 8
  },
  {
    "ednKey": ":submit-to",
    "keyKind": "keyword",
    "localName": "submit-to",
    "osdkProperty": "submitTo",
    "occurrences": 8
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 15
  },
  {
    "ednKey": ":unknowns",
    "keyKind": "keyword",
    "localName": "unknowns",
    "osdkProperty": "unknowns",
    "occurrences": 8
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 12
  },
  {
    "ednKey": ":us.law/ca-bpc-6125",
    "keyKind": "keyword",
    "namespace": "us.law",
    "localName": "ca-bpc-6125",
    "osdkProperty": "usLawCaBpc6125",
    "occurrences": 1
  },
  {
    "ednKey": ":us.law/ca-dmv-address-change",
    "keyKind": "keyword",
    "namespace": "us.law",
    "localName": "ca-dmv-address-change",
    "osdkProperty": "usLawCaDmvAddressChange",
    "occurrences": 1
  },
  {
    "ednKey": ":us.law/ca-sos-registered-agent",
    "keyKind": "keyword",
    "namespace": "us.law",
    "localName": "ca-sos-registered-agent",
    "osdkProperty": "usLawCaSosRegisteredAgent",
    "occurrences": 1
  },
  {
    "ednKey": ":us.law/de-dmv-address-change",
    "keyKind": "keyword",
    "namespace": "us.law",
    "localName": "de-dmv-address-change",
    "osdkProperty": "usLawDeDmvAddressChange",
    "occurrences": 1
  },
  {
    "ednKey": ":us.law/de-dos-annual-report",
    "keyKind": "keyword",
    "namespace": "us.law",
    "localName": "de-dos-annual-report",
    "osdkProperty": "usLawDeDosAnnualReport",
    "occurrences": 1
  },
  {
    "ednKey": ":us.law/irs-circular-230",
    "keyKind": "keyword",
    "namespace": "us.law",
    "localName": "irs-circular-230",
    "osdkProperty": "usLawIrsCircular230",
    "occurrences": 1
  },
  {
    "ednKey": ":us.law/irs-form-1040",
    "keyKind": "keyword",
    "namespace": "us.law",
    "localName": "irs-form-1040",
    "osdkProperty": "usLawIrsForm1040",
    "occurrences": 1
  },
  {
    "ednKey": ":us.law/irs-form-8822",
    "keyKind": "keyword",
    "namespace": "us.law",
    "localName": "irs-form-8822",
    "osdkProperty": "usLawIrsForm8822",
    "occurrences": 1
  },
  {
    "ednKey": ":us.law/ny-dmv-address-change",
    "keyKind": "keyword",
    "namespace": "us.law",
    "localName": "ny-dmv-address-change",
    "osdkProperty": "usLawNyDmvAddressChange",
    "occurrences": 1
  },
  {
    "ednKey": ":us.law/ny-dos-annual-report",
    "keyKind": "keyword",
    "namespace": "us.law",
    "localName": "ny-dos-annual-report",
    "osdkProperty": "usLawNyDosAnnualReport",
    "occurrences": 1
  },
  {
    "ednKey": ":us.law/ny-judiciary-law-475",
    "keyKind": "keyword",
    "namespace": "us.law",
    "localName": "ny-judiciary-law-475",
    "osdkProperty": "usLawNyJudiciaryLaw475",
    "occurrences": 1
  },
  {
    "ednKey": ":us.law/usps-form-3746",
    "keyKind": "keyword",
    "namespace": "us.law",
    "localName": "usps-form-3746",
    "osdkProperty": "usLawUspsForm3746",
    "occurrences": 1
  },
  {
    "ednKey": ":us.profession/irs-circular-230-tax-representation",
    "keyKind": "keyword",
    "namespace": "us.profession",
    "localName": "irs-circular-230-tax-representation",
    "osdkProperty": "usProfessionIrsCircular230TaxRepresentation",
    "occurrences": 1
  },
  {
    "ednKey": ":us.profession/state-cpa-monopoly",
    "keyKind": "keyword",
    "namespace": "us.profession",
    "localName": "state-cpa-monopoly",
    "osdkProperty": "usProfessionStateCpaMonopoly",
    "occurrences": 1
  },
  {
    "ednKey": ":us.profession/unauthorized-practice-of-law",
    "keyKind": "keyword",
    "namespace": "us.profession",
    "localName": "unauthorized-practice-of-law",
    "osdkProperty": "usProfessionUnauthorizedPracticeOfLaw",
    "occurrences": 1
  },
  {
    "ednKey": ":us.state/us-ca",
    "keyKind": "keyword",
    "namespace": "us.state",
    "localName": "us-ca",
    "osdkProperty": "usStateUsCa",
    "occurrences": 1
  },
  {
    "ednKey": ":us.state/us-de",
    "keyKind": "keyword",
    "namespace": "us.state",
    "localName": "us-de",
    "osdkProperty": "usStateUsDe",
    "occurrences": 1
  },
  {
    "ednKey": ":us.state/us-ny",
    "keyKind": "keyword",
    "namespace": "us.state",
    "localName": "us-ny",
    "osdkProperty": "usStateUsNy",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeidoUsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/us.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/us.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/us.edn#root",
      "packId": ":us/federal-and-initial-states",
      "packVersion": "2026.12.14-1",
      "packJurisdiction": "[\":us\"]",
      "packLanguage": ":en",
      "packRequiresSubdivision": true,
      "packAutoSubmitAllowed": false,
      "packSubdivisions": "{\":us.state/us-ca\":{\":name\":\"California (us-ca)\",\":fixture\":false},\":us.state/us-ny\":{\":name\":\"New York (us-ny)\",\":fixture\":false},\":us.state/us-de\":{\":name\":\"Delaware (us-de)\",\":fixture\":false}}",
      "packCheckedOn": "2026-12-14",
      "packReviewBy": "2027-03-14",
      "reviewStatus": ":unreviewed",
      "reviewReviewer": "",
      "reviewReviewedOn": "",
      "retrievalStatus": ":murakumo-draft-unverified",
      "generationEngine": ":murakumo/qwen4-35b-a3b",
      "generationGeneratedAt": "2026-12-14T15:42:53.259Z",
      "generationPromptSha256": "8106659ee6ca02af6e6a85ebaf2793adb1a567943779b94347d4eb4e3e5f66bf",
      "generationResponseSha256": "64e231ef4d77ce3df903d772c0fa8a15553140280f42a854a6d9a7975b73b0cf",
      "packRegulatedProfessions": "{\":us.profession/unauthorized-practice-of-law\":{\":title\":\"Unauthorized Practice of Law (UPL) — State Bar Monopoly\",\":statute-citation\":\"California Business and Professions Code §6125 et seq.; New York Judiciary Law §475; Delaware Chancery Court Rules — all candidate-only, unverified\",\":monopoly-scope\":[\":legal-representation\"],\":policy\":\"Only licensed attorneys admitted to the bar of the relevant state may provide legal representation, render legal advice, or appear in court. Non-attorney software or administrative tools must not simulate, substitute for, or facilitate unauthorized legal practice. This pack does not provide legal advice.\"},\":us.profession/irs-circular-230-tax-representation\":{\":title\":\"IRS Circular 230 — Authorized Tax Practice Monopoly\",\":statute-citation\":\"31 U.S.C. §330; Treasury Circular 230 (10 CFR Part 10) — candidate-only, unverified\",\":monopoly-scope\":[\":tax-representation\"],\":policy\":\"Only CPAs, Enrolled Agents (EA), enrolled attorneys, and other practitioners authorized under Circular 230 may represent taxpayers before the IRS in examinations, audits, or proceedings. This pack does not provide tax advice, prepare returns, or act as a tax representative.\"},\":us.profession/state-cpa-monopoly\":{\":title\":\"State CPA Practice Act — Certified Public Accountant Monopoly\",\":statute-citation\":\"California Business and Professions Code §5000 et seq.; New York Education Law Article 15; Delaware Title 24, Chapter 1 — all candidate-only, unverified\",\":monopoly-scope\":[\":tax-representation\",\":legal-representation\"],\":policy\":\"Only state-licensed CPAs may perform attest engagements, prepare certain financial statements under state law, or represent clients before state tax authorities in some jurisdictions. This pack does not provide accounting or tax preparation services.\"}}",
      "packKnownGaps": "[\"No SHA-256 hash verification has been performed on any cited statute, form, or official portal page.\",\"All statutory citations are candidate-only and marked unverified; primary statute retrieval has not been executed.\",\"State-level subdivision coverage is limited to CA, NY, and DE; all other US states are uncovered and require explicit enumeration.\",\"requiresSubdivision=true is enforced: if a state is omitted from the request, the pack must fail-closed and not generate procedures for that state.\",\"No verification of current form versions (e.g., IRS Form 1040 revision year) has been performed.\",\"Corporate filing deadlines vary by state of incorporation and entity type; no comprehensive state-by-state deadline matrix is included.\",\"DMV address update procedures differ significantly by state; only CA, NY, and DE are provisionally covered.\",\"No verification of whether any cited state statute has been amended, repealed, or superseded since draft creation.\"]",
      "packSources": "{\":us.law/usps-form-3746\":{\":title\":\"USPS Form 3746 — Change of Address\",\":issuer\":\"United States Postal Service\",\":url\":\"https://about.usps.com/forms/ps3746.pdf\",\":citation\":\"USPS Form 3746 (Change of Address)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":us.law/irs-form-8822\":{\":title\":\"IRS Form 8822 — Change of Address\",\":issuer\":\"Internal Revenue Service\",\":url\":\"https://www.irs.gov/forms-pubs/about-form-8822\",\":citation\":\"IRS Form 8822 (Change of Address)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":us.law/irs-form-1040\":{\":title\":\"IRS Form 1040 — Individual Income Tax Return\",\":issuer\":\"Internal Revenue Service\",\":url\":\"https://www.irs.gov/forms-pubs/about-form-1040\",\":citation\":\"IRS Form 1040 (Individual Income Tax Return)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":us.law/irs-circular-230\":{\":title\":\"Treasury Circular 230 — Regulations on Practice Before the IRS\",\":issuer\":\"U.S. Department of the Treasury\",\":url\":\"https://www.irs.gov/tax-professionals/roundup-of-circular-230-updates\",\":citation\":\"31 U.S.C. §330; Treasury Circular 230\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":us.law/ca-dmv-address-change\":{\":title\":\"California DMV — Address Change\",\":issuer\":\"California Department of Motor Vehicles\",\":url\":\"https://www.dmv.ca.gov/portal/dmv/detail/online/dl\",\":citation\":\"California Vehicle Code §4600 et seq. (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":us.law/ny-dmv-address-change\":{\":title\":\"New York DMV — Address Change\",\":issuer\":\"New York State Department of Motor Vehicles\",\":url\":\"https://dmv.ny.gov/dmv-records/change-address\",\":citation\":\"New York Vehicle and Traffic Law §170 et seq. (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":us.law/de-dmv-address-change\":{\":title\":\"Delaware DMV — Address Change\",\":issuer\":\"Delaware Department of Motor Vehicles\",\":url\":\"https://dmv.delaware.gov/services/driver-license/address-change.shtml\",\":citation\":\"21 Del. C. §2101 et seq. (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":us.law/ca-sos-registered-agent\":{\":title\":\"California Secretary of State — Registered Agent / Principal Office Change\",\":issuer\":\"California Secretary of State\",\":url\":\"https://bizfileonline.sos.ca.gov/\",\":citation\":\"California Corporations Code §2000 et seq. (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":us.law/ny-dos-annual-report\":{\":title\":\"New York Department of State — Biennial Statement / Annual Report\",\":issuer\":\"New York Department of State, Division of Corporations\",\":url\":\"https://www.dos.ny.gov/corps/\",\":citation\":\"New York Business Corporation Law §101 et seq. (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":us.law/de-dos-annual-report\":{\":title\":\"Delaware Secretary of State — Annual Report / Franchise Tax\",\":issuer\":\"Delaware Secretary of State, Division of Corporations\",\":url\":\"https://icis.corp.delaware.gov/ecorp/\",\":citation\":\"21 Del. C. §101 et seq. (candidate-only, unverified)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":us.law/ca-bpc-6125\":{\":title\":\"California Business and Professions Code §6125 — Unauthorized Practice of Law\",\":issuer\":\"California Legislature\",\":url\":\"https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=6125\",\":citation\":\"Cal. Bus. & Prof. Code §6125\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":us.law/ny-judiciary-law-475\":{\":title\":\"New York Judiciary Law §475 — Unauthorized Practice of Law\",\":issuer\":\"New York State Legislature\",\":url\":\"https://www.nysenate.gov/legislation/laws/JUD/475\",\":citation\":\"N.Y. Jud. Law §475\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null}}",
      "packProcedures": "[{\":procedure/id\":\":us/person-address-change-usps\",\":procedure/title\":\"USPS Change of Address — Individual Address Change\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":within-days\",\":days\":10,\":anchor\":\":moved-on\",\":note\":\"USPS recommends filing at least 10 days before the move; forward mail as soon as possible.\"},\":submit-to\":{\":agency\":\":us/usps\",\":name\":\"United States Postal Service\"},\":forms\":[\"USPS Form 3746 (Change of Address)\",\"Online: https://about.usps.com/forms/ps3746.pdf\"],\":unknowns\":[\":us/primary-statute-unverified\",\":us/fee-structure-unverified\",\":us/online-vs-paper-processing-unverified\"],\":sources\":[\":us.law/usps-form-3746\"]},{\":procedure/id\":\":us/person-address-change-irs\",\":procedure/title\":\"IRS Form 8822 — Change of Address with IRS\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":promptly\",\":note\":\"IRS recommends updating address as soon as possible after a move to ensure receipt of tax correspondence and refunds.\"},\":submit-to\":{\":agency\":\":us/irs\",\":name\":\"Internal Revenue Service\"},\":forms\":[\"IRS Form 8822 (Change of Address)\"],\":unknowns\":[\":us/primary-statute-unverified\",\":us/online-vs-paper-processing-unverified\"],\":sources\":[\":us.law/irs-form-8822\"]},{\":procedure/id\":\":us/person-address-change-dmv-ca\",\":procedure/title\":\"California DMV — Driver License Address Change\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":within-days\",\":days\":10,\":anchor\":\":moved-on\",\":note\":\"California Vehicle Code requires address change within 10 days of moving (candidate-only, unverified).\"},\":submit-to\":{\":agency\":\":us/ca-dmv\",\":name\":\"California Department of Motor Vehicles\"},\":forms\":[\"DL 300 (Driver License Application or Change of Address)\"],\":unknowns\":[\":us/primary-statute-unverified\",\":us/fee-structure-unverified\",\":us/online-vs-in-person-unverified\"],\":sources\":[\":us.law/ca-dmv-address-change\"]},{\":procedure/id\":\":us/person-address-change-dmv-ny\",\":procedure/title\":\"New York DMV — Driver License Address Change\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":within-days\",\":days\":10,\":anchor\":\":moved-on\",\":note\":\"New York Vehicle and Traffic Law requires address change within 10 days (candidate-only, unverified).\"},\":submit-to\":{\":agency\":\":us/ny-dmv\",\":name\":\"New York State Department of Motor Vehicles\"},\":forms\":[\"MV-44 (Application for Driver License or Non-Driver License)\"],\":unknowns\":[\":us/primary-statute-unverified\",\":us/fee-structure-unverified\",\":us/online-vs-in-person-unverified\"],\":sources\":[\":us.law/ny-dmv-address-change\"]},{\":procedure/id\":\":us/person-address-change-dmv-de\",\":procedure/title\":\"Delaware DMV — Driver License Address Change\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":within-days\",\":days\":30,\":anchor\":\":moved-on\",\":note\":\"Delaware law requires address change within 30 days (candidate-only, unverified).\"},\":submit-to\":{\":agency\":\":us/de-dmv\",\":name\":\"Delaware Department of Motor Vehicles\"},\":forms\":[\"DL-001 (Driver License Application)\"],\":unknowns\":[\":us/primary-statute-unverified\",\":us/fee-structure-unverified\",\":us/online-vs-in-person-unverified\"],\":sources\":[\":us.law/de-dmv-address-change\"]},{\":procedure/id\":\":us/corporation-registered-agent-change\",\":procedure/title\":\"Corporate Registered Agent / Principal Office Change\",\":subject\":\":corporation\",\":applies-when\":[\":head-office-move\",\":corporate-change\"],\":deadline\":{\":kind\":\":promptly\",\":note\":\"Registered agent and principal office changes should be filed promptly after the change occurs; specific deadlines vary by state.\"},\":submit-to\":{\":agency\":\":us/state-sos\",\":name\":\"State Secretary of State (CA, NY, DE)\"},\":forms\":[\"California: Form S-342 (Statement of Information) or registered agent change filing\",\"New York: Form DOS-1000 (Statement of Change of Registered Agent)\",\"Delaware: Form D-101 (Change of Registered Agent/Office)\"],\":unknowns\":[\":us/primary-statute-unverified\",\":us/fee-structure-unverified\",\":us/state-specific-deadlines-unverified\"],\":sources\":[\":us.law/ca-sos-registered-agent\",\":us.law/ny-dos-annual-report\",\":us.law/de-dos-annual-report\"]},{\":procedure/id\":\":us/corporation-annual-report-franchise-tax\",\":procedure/title\":\"Corporate Annual Report / Franchise Tax Filing\",\":subject\":\":corporation\",\":applies-when\":[\":head-office-move\",\":corporate-change\"],\":deadline\":{\":kind\":\":statutory-deadline\",\":anchor\":\":event-date\",\":due-month-day\":\"04-15\",\":note\":\"California: Statement of Information due by the last day of the month in which the anniversary month falls (candidate-only). Delaware: Annual Report due by August 15 (candidate-only). New York: Biennial Statement due every two years (candidate-only). All deadlines unverified.\"},\":submit-to\":{\":agency\":\":us/state-sos\",\":name\":\"State Secretary of State (CA, NY, DE)\"},\":forms\":[\"California: Form S-342 (Statement of Information)\",\"New York: Biennial Statement (online filing)\",\"Delaware: Annual Report (online filing)\"],\":unknowns\":[\":us/primary-statute-unverified\",\":us/fee-structure-unverified\",\":us/state-specific-deadlines-unverified\",\":us/franchise-tax-calculation-unverified\"],\":sources\":[\":us.law/ca-sos-registered-agent\",\":us.law/ny-dos-annual-report\",\":us.law/de-dos-annual-report\"]},{\":procedure/id\":\":us/person-income-tax-filing\",\":procedure/title\":\"Individual Income Tax Return — IRS Form 1040\",\":subject\":\":person\",\":applies-when\":\":tax-return\",\":deadline\":{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"04-15\",\":note\":\"Federal individual income tax return due by April 15 of the following tax year (candidate-only, unverified for any extensions or special circumstances).\"},\":submit-to\":{\":agency\":\":us/irs\",\":name\":\"Internal Revenue Service\"},\":forms\":[\"IRS Form 1040 (Individual Income Tax Return)\",\"IRS Form 1040-SR (for taxpayers age 65 or older)\"],\":unknowns\":[\":us/primary-statute-unverified\",\":us/state-tax-filing-requirements-unverified\",\":us/extension-availability-unverified\",\":us/refund-processing-timelines-unverified\"],\":sources\":[\":us.law/irs-form-1040\"]}]"
    }
  },
  {
    "objectApiName": "SeidoUsPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/us.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[0]",
      "procedureId": ":us/person-address-change-usps",
      "procedureTitle": "USPS Change of Address — Individual Address Change",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":10,\":anchor\":\":moved-on\",\":note\":\"USPS recommends filing at least 10 days before the move; forward mail as soon as possible.\"}",
      "submitTo": "{\":agency\":\":us/usps\",\":name\":\"United States Postal Service\"}",
      "forms": "[\"USPS Form 3746 (Change of Address)\",\"Online: https://about.usps.com/forms/ps3746.pdf\"]",
      "unknowns": "[\":us/primary-statute-unverified\",\":us/fee-structure-unverified\",\":us/online-vs-paper-processing-unverified\"]",
      "sources": "[\":us.law/usps-form-3746\"]"
    }
  },
  {
    "objectApiName": "SeidoUsPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[1]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/us.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[1]",
      "procedureId": ":us/person-address-change-irs",
      "procedureTitle": "IRS Form 8822 — Change of Address with IRS",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":promptly\",\":note\":\"IRS recommends updating address as soon as possible after a move to ensure receipt of tax correspondence and refunds.\"}",
      "submitTo": "{\":agency\":\":us/irs\",\":name\":\"Internal Revenue Service\"}",
      "forms": "[\"IRS Form 8822 (Change of Address)\"]",
      "unknowns": "[\":us/primary-statute-unverified\",\":us/online-vs-paper-processing-unverified\"]",
      "sources": "[\":us.law/irs-form-8822\"]"
    }
  },
  {
    "objectApiName": "SeidoUsPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[2]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/us.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[2]",
      "procedureId": ":us/person-address-change-dmv-ca",
      "procedureTitle": "California DMV — Driver License Address Change",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":10,\":anchor\":\":moved-on\",\":note\":\"California Vehicle Code requires address change within 10 days of moving (candidate-only, unverified).\"}",
      "submitTo": "{\":agency\":\":us/ca-dmv\",\":name\":\"California Department of Motor Vehicles\"}",
      "forms": "[\"DL 300 (Driver License Application or Change of Address)\"]",
      "unknowns": "[\":us/primary-statute-unverified\",\":us/fee-structure-unverified\",\":us/online-vs-in-person-unverified\"]",
      "sources": "[\":us.law/ca-dmv-address-change\"]"
    }
  },
  {
    "objectApiName": "SeidoUsPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[3]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/us.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[3]",
      "procedureId": ":us/person-address-change-dmv-ny",
      "procedureTitle": "New York DMV — Driver License Address Change",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":10,\":anchor\":\":moved-on\",\":note\":\"New York Vehicle and Traffic Law requires address change within 10 days (candidate-only, unverified).\"}",
      "submitTo": "{\":agency\":\":us/ny-dmv\",\":name\":\"New York State Department of Motor Vehicles\"}",
      "forms": "[\"MV-44 (Application for Driver License or Non-Driver License)\"]",
      "unknowns": "[\":us/primary-statute-unverified\",\":us/fee-structure-unverified\",\":us/online-vs-in-person-unverified\"]",
      "sources": "[\":us.law/ny-dmv-address-change\"]"
    }
  },
  {
    "objectApiName": "SeidoUsPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[4]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/us.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[4]",
      "procedureId": ":us/person-address-change-dmv-de",
      "procedureTitle": "Delaware DMV — Driver License Address Change",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":30,\":anchor\":\":moved-on\",\":note\":\"Delaware law requires address change within 30 days (candidate-only, unverified).\"}",
      "submitTo": "{\":agency\":\":us/de-dmv\",\":name\":\"Delaware Department of Motor Vehicles\"}",
      "forms": "[\"DL-001 (Driver License Application)\"]",
      "unknowns": "[\":us/primary-statute-unverified\",\":us/fee-structure-unverified\",\":us/online-vs-in-person-unverified\"]",
      "sources": "[\":us.law/de-dmv-address-change\"]"
    }
  },
  {
    "objectApiName": "SeidoUsPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[5]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/us.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[5]",
      "procedureId": ":us/corporation-registered-agent-change",
      "procedureTitle": "Corporate Registered Agent / Principal Office Change",
      "subject": ":corporation",
      "appliesWhen": "[\":head-office-move\",\":corporate-change\"]",
      "deadline": "{\":kind\":\":promptly\",\":note\":\"Registered agent and principal office changes should be filed promptly after the change occurs; specific deadlines vary by state.\"}",
      "submitTo": "{\":agency\":\":us/state-sos\",\":name\":\"State Secretary of State (CA, NY, DE)\"}",
      "forms": "[\"California: Form S-342 (Statement of Information) or registered agent change filing\",\"New York: Form DOS-1000 (Statement of Change of Registered Agent)\",\"Delaware: Form D-101 (Change of Registered Agent/Office)\"]",
      "unknowns": "[\":us/primary-statute-unverified\",\":us/fee-structure-unverified\",\":us/state-specific-deadlines-unverified\"]",
      "sources": "[\":us.law/ca-sos-registered-agent\",\":us.law/ny-dos-annual-report\",\":us.law/de-dos-annual-report\"]"
    }
  },
  {
    "objectApiName": "SeidoUsPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[6]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/us.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[6]",
      "procedureId": ":us/corporation-annual-report-franchise-tax",
      "procedureTitle": "Corporate Annual Report / Franchise Tax Filing",
      "subject": ":corporation",
      "appliesWhen": "[\":head-office-move\",\":corporate-change\"]",
      "deadline": "{\":kind\":\":statutory-deadline\",\":anchor\":\":event-date\",\":due-month-day\":\"04-15\",\":note\":\"California: Statement of Information due by the last day of the month in which the anniversary month falls (candidate-only). Delaware: Annual Report due by August 15 (candidate-only). New York: Biennial Statement due every two years (candidate-only). All deadlines unverified.\"}",
      "submitTo": "{\":agency\":\":us/state-sos\",\":name\":\"State Secretary of State (CA, NY, DE)\"}",
      "forms": "[\"California: Form S-342 (Statement of Information)\",\"New York: Biennial Statement (online filing)\",\"Delaware: Annual Report (online filing)\"]",
      "unknowns": "[\":us/primary-statute-unverified\",\":us/fee-structure-unverified\",\":us/state-specific-deadlines-unverified\",\":us/franchise-tax-calculation-unverified\"]",
      "sources": "[\":us.law/ca-sos-registered-agent\",\":us.law/ny-dos-annual-report\",\":us.law/de-dos-annual-report\"]"
    }
  },
  {
    "objectApiName": "SeidoUsPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[7]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/us.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/us.edn#:pack/procedures[7]",
      "procedureId": ":us/person-income-tax-filing",
      "procedureTitle": "Individual Income Tax Return — IRS Form 1040",
      "subject": ":person",
      "appliesWhen": ":tax-return",
      "deadline": "{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"04-15\",\":note\":\"Federal individual income tax return due by April 15 of the following tax year (candidate-only, unverified for any extensions or special circumstances).\"}",
      "submitTo": "{\":agency\":\":us/irs\",\":name\":\"Internal Revenue Service\"}",
      "forms": "[\"IRS Form 1040 (Individual Income Tax Return)\",\"IRS Form 1040-SR (for taxpayers age 65 or older)\"]",
      "unknowns": "[\":us/primary-statute-unverified\",\":us/state-tax-filing-requirements-unverified\",\":us/extension-availability-unverified\",\":us/refund-processing-timelines-unverified\"]",
      "sources": "[\":us.law/irs-form-1040\"]"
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
          "ns": "us",
          "name": "federal-and-initial-states"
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
              "name": "us"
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
          "name": "en"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "requires-subdivision"
        },
        true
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
                "ns": "us.state",
                "name": "us-ca"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "California (us-ca)"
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
                "ns": "us.state",
                "name": "us-ny"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "New York (us-ny)"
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
                "ns": "us.state",
                "name": "us-de"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Delaware (us-de)"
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
        "8106659ee6ca02af6e6a85ebaf2793adb1a567943779b94347d4eb4e3e5f66bf"
      ],
      [
        {
          "$edn": "kw",
          "ns": "generation",
          "name": "response-sha256"
        },
        "64e231ef4d77ce3df903d772c0fa8a15553140280f42a854a6d9a7975b73b0cf"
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
                "ns": "us.profession",
                "name": "unauthorized-practice-of-law"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Unauthorized Practice of Law (UPL) — State Bar Monopoly"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "California Business and Professions Code §6125 et seq.; New York Judiciary Law §475; Delaware Chancery Court Rules — all candidate-only, unverified"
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
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Only licensed attorneys admitted to the bar of the relevant state may provide legal representation, render legal advice, or appear in court. Non-attorney software or administrative tools must not simulate, substitute for, or facilitate unauthorized legal practice. This pack does not provide legal advice."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "us.profession",
                "name": "irs-circular-230-tax-representation"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "IRS Circular 230 — Authorized Tax Practice Monopoly"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "31 U.S.C. §330; Treasury Circular 230 (10 CFR Part 10) — candidate-only, unverified"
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
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Only CPAs, Enrolled Agents (EA), enrolled attorneys, and other practitioners authorized under Circular 230 may represent taxpayers before the IRS in examinations, audits, or proceedings. This pack does not provide tax advice, prepare returns, or act as a tax representative."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "us.profession",
                "name": "state-cpa-monopoly"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "State CPA Practice Act — Certified Public Accountant Monopoly"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "California Business and Professions Code §5000 et seq.; New York Education Law Article 15; Delaware Title 24, Chapter 1 — all candidate-only, unverified"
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
                          "name": "legal-representation"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Only state-licensed CPAs may perform attest engagements, prepare certain financial statements under state law, or represent clients before state tax authorities in some jurisdictions. This pack does not provide accounting or tax preparation services."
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
            "No SHA-256 hash verification has been performed on any cited statute, form, or official portal page.",
            "All statutory citations are candidate-only and marked unverified; primary statute retrieval has not been executed.",
            "State-level subdivision coverage is limited to CA, NY, and DE; all other US states are uncovered and require explicit enumeration.",
            "requiresSubdivision=true is enforced: if a state is omitted from the request, the pack must fail-closed and not generate procedures for that state.",
            "No verification of current form versions (e.g., IRS Form 1040 revision year) has been performed.",
            "Corporate filing deadlines vary by state of incorporation and entity type; no comprehensive state-by-state deadline matrix is included.",
            "DMV address update procedures differ significantly by state; only CA, NY, and DE are provisionally covered.",
            "No verification of whether any cited state statute has been amended, repealed, or superseded since draft creation."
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
                "ns": "us.law",
                "name": "usps-form-3746"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "USPS Form 3746 — Change of Address"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "United States Postal Service"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://about.usps.com/forms/ps3746.pdf"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "USPS Form 3746 (Change of Address)"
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
                "ns": "us.law",
                "name": "irs-form-8822"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "IRS Form 8822 — Change of Address"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Internal Revenue Service"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.irs.gov/forms-pubs/about-form-8822"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "IRS Form 8822 (Change of Address)"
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
                "ns": "us.law",
                "name": "irs-form-1040"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "IRS Form 1040 — Individual Income Tax Return"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Internal Revenue Service"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.irs.gov/forms-pubs/about-form-1040"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "IRS Form 1040 (Individual Income Tax Return)"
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
                "ns": "us.law",
                "name": "irs-circular-230"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Treasury Circular 230 — Regulations on Practice Before the IRS"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "U.S. Department of the Treasury"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.irs.gov/tax-professionals/roundup-of-circular-230-updates"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "31 U.S.C. §330; Treasury Circular 230"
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
                "ns": "us.law",
                "name": "ca-dmv-address-change"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "California DMV — Address Change"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "California Department of Motor Vehicles"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.dmv.ca.gov/portal/dmv/detail/online/dl"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "California Vehicle Code §4600 et seq. (candidate-only, unverified)"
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
                "ns": "us.law",
                "name": "ny-dmv-address-change"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "New York DMV — Address Change"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "New York State Department of Motor Vehicles"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://dmv.ny.gov/dmv-records/change-address"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "New York Vehicle and Traffic Law §170 et seq. (candidate-only, unverified)"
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
                "ns": "us.law",
                "name": "de-dmv-address-change"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Delaware DMV — Address Change"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Delaware Department of Motor Vehicles"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://dmv.delaware.gov/services/driver-license/address-change.shtml"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "21 Del. C. §2101 et seq. (candidate-only, unverified)"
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
                "ns": "us.law",
                "name": "ca-sos-registered-agent"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "California Secretary of State — Registered Agent / Principal Office Change"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "California Secretary of State"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://bizfileonline.sos.ca.gov/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "California Corporations Code §2000 et seq. (candidate-only, unverified)"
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
                "ns": "us.law",
                "name": "ny-dos-annual-report"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "New York Department of State — Biennial Statement / Annual Report"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "New York Department of State, Division of Corporations"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.dos.ny.gov/corps/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "New York Business Corporation Law §101 et seq. (candidate-only, unverified)"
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
                "ns": "us.law",
                "name": "de-dos-annual-report"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Delaware Secretary of State — Annual Report / Franchise Tax"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Delaware Secretary of State, Division of Corporations"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://icis.corp.delaware.gov/ecorp/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "21 Del. C. §101 et seq. (candidate-only, unverified)"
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
                "ns": "us.law",
                "name": "ca-bpc-6125"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "California Business and Professions Code §6125 — Unauthorized Practice of Law"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "California Legislature"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=6125"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Cal. Bus. & Prof. Code §6125"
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
                "ns": "us.law",
                "name": "ny-judiciary-law-475"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "New York Judiciary Law §475 — Unauthorized Practice of Law"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "New York State Legislature"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.nysenate.gov/legislation/laws/JUD/475"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "N.Y. Jud. Law §475"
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
                    "ns": "us",
                    "name": "person-address-change-usps"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "USPS Change of Address — Individual Address Change"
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
                        10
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
                        "USPS recommends filing at least 10 days before the move; forward mail as soon as possible."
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
                          "ns": "us",
                          "name": "usps"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "United States Postal Service"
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
                      "USPS Form 3746 (Change of Address)",
                      "Online: https://about.usps.com/forms/ps3746.pdf"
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
                        "ns": "us",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "fee-structure-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "online-vs-paper-processing-unverified"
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
                        "ns": "us.law",
                        "name": "usps-form-3746"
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
                    "ns": "us",
                    "name": "person-address-change-irs"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "IRS Form 8822 — Change of Address with IRS"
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
                          "name": "promptly"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "IRS recommends updating address as soon as possible after a move to ensure receipt of tax correspondence and refunds."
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
                          "ns": "us",
                          "name": "irs"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Internal Revenue Service"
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
                      "IRS Form 8822 (Change of Address)"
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
                        "ns": "us",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "online-vs-paper-processing-unverified"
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
                        "ns": "us.law",
                        "name": "irs-form-8822"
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
                    "ns": "us",
                    "name": "person-address-change-dmv-ca"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "California DMV — Driver License Address Change"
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
                        10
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
                        "California Vehicle Code requires address change within 10 days of moving (candidate-only, unverified)."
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
                          "ns": "us",
                          "name": "ca-dmv"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "California Department of Motor Vehicles"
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
                      "DL 300 (Driver License Application or Change of Address)"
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
                        "ns": "us",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "fee-structure-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "online-vs-in-person-unverified"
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
                        "ns": "us.law",
                        "name": "ca-dmv-address-change"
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
                    "ns": "us",
                    "name": "person-address-change-dmv-ny"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "New York DMV — Driver License Address Change"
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
                        10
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
                        "New York Vehicle and Traffic Law requires address change within 10 days (candidate-only, unverified)."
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
                          "ns": "us",
                          "name": "ny-dmv"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "New York State Department of Motor Vehicles"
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
                      "MV-44 (Application for Driver License or Non-Driver License)"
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
                        "ns": "us",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "fee-structure-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "online-vs-in-person-unverified"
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
                        "ns": "us.law",
                        "name": "ny-dmv-address-change"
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
                    "ns": "us",
                    "name": "person-address-change-dmv-de"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Delaware DMV — Driver License Address Change"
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
                        "Delaware law requires address change within 30 days (candidate-only, unverified)."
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
                          "ns": "us",
                          "name": "de-dmv"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Delaware Department of Motor Vehicles"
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
                      "DL-001 (Driver License Application)"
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
                        "ns": "us",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "fee-structure-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "online-vs-in-person-unverified"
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
                        "ns": "us.law",
                        "name": "de-dmv-address-change"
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
                    "ns": "us",
                    "name": "corporation-registered-agent-change"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Corporate Registered Agent / Principal Office Change"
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
                        "Registered agent and principal office changes should be filed promptly after the change occurs; specific deadlines vary by state."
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
                          "ns": "us",
                          "name": "state-sos"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "State Secretary of State (CA, NY, DE)"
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
                      "California: Form S-342 (Statement of Information) or registered agent change filing",
                      "New York: Form DOS-1000 (Statement of Change of Registered Agent)",
                      "Delaware: Form D-101 (Change of Registered Agent/Office)"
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
                        "ns": "us",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "fee-structure-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "state-specific-deadlines-unverified"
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
                        "ns": "us.law",
                        "name": "ca-sos-registered-agent"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us.law",
                        "name": "ny-dos-annual-report"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us.law",
                        "name": "de-dos-annual-report"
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
                    "ns": "us",
                    "name": "corporation-annual-report-franchise-tax"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Corporate Annual Report / Franchise Tax Filing"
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
                          "name": "event-date"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "due-month-day"
                        },
                        "04-15"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "California: Statement of Information due by the last day of the month in which the anniversary month falls (candidate-only). Delaware: Annual Report due by August 15 (candidate-only). New York: Biennial Statement due every two years (candidate-only). All deadlines unverified."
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
                          "ns": "us",
                          "name": "state-sos"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "State Secretary of State (CA, NY, DE)"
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
                      "California: Form S-342 (Statement of Information)",
                      "New York: Biennial Statement (online filing)",
                      "Delaware: Annual Report (online filing)"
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
                        "ns": "us",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "fee-structure-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "state-specific-deadlines-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "franchise-tax-calculation-unverified"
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
                        "ns": "us.law",
                        "name": "ca-sos-registered-agent"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us.law",
                        "name": "ny-dos-annual-report"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us.law",
                        "name": "de-dos-annual-report"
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
                    "ns": "us",
                    "name": "person-income-tax-filing"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Individual Income Tax Return — IRS Form 1040"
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
                        "04-15"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "Federal individual income tax return due by April 15 of the following tax year (candidate-only, unverified for any extensions or special circumstances)."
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
                          "ns": "us",
                          "name": "irs"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Internal Revenue Service"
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
                      "IRS Form 1040 (Individual Income Tax Return)",
                      "IRS Form 1040-SR (for taxpayers age 65 or older)"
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
                        "ns": "us",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "state-tax-filing-requirements-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "extension-availability-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "us",
                        "name": "refund-processing-timelines-unverified"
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
                        "ns": "us.law",
                        "name": "irs-form-1040"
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
