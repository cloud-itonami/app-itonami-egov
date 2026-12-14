// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: seido/ca.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "seido/ca.edn",
  "sourceSha256": "3ae54806c3170126aab7bbb2fd222ffcf7dbd049fcbb338ed2402235dd2ecb99",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-14T15:42:53.259Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeidoCaRecord",
  "SeidoCaPackProceduresItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":agency",
    "keyKind": "keyword",
    "localName": "agency",
    "osdkProperty": "agency",
    "occurrences": 4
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
    "occurrences": 4
  },
  {
    "ednKey": ":ca.law/bc-companies-registry",
    "keyKind": "keyword",
    "namespace": "ca.law",
    "localName": "bc-companies-registry",
    "osdkProperty": "caLawBcCompaniesRegistry",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.law/bc-icbc-msp",
    "keyKind": "keyword",
    "namespace": "ca.law",
    "localName": "bc-icbc-msp",
    "osdkProperty": "caLawBcIcbcMsp",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.law/corporations-canada",
    "keyKind": "keyword",
    "namespace": "ca.law",
    "localName": "corporations-canada",
    "osdkProperty": "caLawCorporationsCanada",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.law/cra-address-change",
    "keyKind": "keyword",
    "namespace": "ca.law",
    "localName": "cra-address-change",
    "osdkProperty": "caLawCraAddressChange",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.law/cra-t1-filing",
    "keyKind": "keyword",
    "namespace": "ca.law",
    "localName": "cra-t1-filing",
    "osdkProperty": "caLawCraT1Filing",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.law/ontario-corporations",
    "keyKind": "keyword",
    "namespace": "ca.law",
    "localName": "ontario-corporations",
    "osdkProperty": "caLawOntarioCorporations",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.law/ontario-serviceontario",
    "keyKind": "keyword",
    "namespace": "ca.law",
    "localName": "ontario-serviceontario",
    "osdkProperty": "caLawOntarioServiceontario",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.law/quebec-ramq-saaq",
    "keyKind": "keyword",
    "namespace": "ca.law",
    "localName": "quebec-ramq-saaq",
    "osdkProperty": "caLawQuebecRamqSaaq",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.law/quebec-registre-entreprises",
    "keyKind": "keyword",
    "namespace": "ca.law",
    "localName": "quebec-registre-entreprises",
    "osdkProperty": "caLawQuebecRegistreEntreprises",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.profession/cpa-tax-representation",
    "keyKind": "keyword",
    "namespace": "ca.profession",
    "localName": "cpa-tax-representation",
    "osdkProperty": "caProfessionCpaTaxRepresentation",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.profession/law-society-upl",
    "keyKind": "keyword",
    "namespace": "ca.profession",
    "localName": "law-society-upl",
    "osdkProperty": "caProfessionLawSocietyUpl",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.profession/quebec-notary",
    "keyKind": "keyword",
    "namespace": "ca.profession",
    "localName": "quebec-notary",
    "osdkProperty": "caProfessionQuebecNotary",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.province/ca-bc",
    "keyKind": "keyword",
    "namespace": "ca.province",
    "localName": "ca-bc",
    "osdkProperty": "caProvinceCaBc",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.province/ca-on",
    "keyKind": "keyword",
    "namespace": "ca.province",
    "localName": "ca-on",
    "osdkProperty": "caProvinceCaOn",
    "occurrences": 1
  },
  {
    "ednKey": ":ca.province/ca-qc",
    "keyKind": "keyword",
    "namespace": "ca.province",
    "localName": "ca-qc",
    "osdkProperty": "caProvinceCaQc",
    "occurrences": 1
  },
  {
    "ednKey": ":citation",
    "keyKind": "keyword",
    "localName": "citation",
    "osdkProperty": "citation",
    "occurrences": 9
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
    "occurrences": 4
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
    "occurrences": 4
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
    "occurrences": 9
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 4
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
    "occurrences": 7
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 4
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
    "occurrences": 4
  },
  {
    "ednKey": ":procedure/title",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "title",
    "osdkProperty": "procedureTitle",
    "occurrences": 4
  },
  {
    "ednKey": ":retrieval/status",
    "keyKind": "keyword",
    "namespace": "retrieval",
    "localName": "status",
    "osdkProperty": "retrievalStatus",
    "occurrences": 10
  },
  {
    "ednKey": ":retrieved-on",
    "keyKind": "keyword",
    "localName": "retrieved-on",
    "osdkProperty": "retrievedOn",
    "occurrences": 9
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
    "occurrences": 9
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 4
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
    "occurrences": 4
  },
  {
    "ednKey": ":submit-to",
    "keyKind": "keyword",
    "localName": "submit-to",
    "osdkProperty": "submitTo",
    "occurrences": 4
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 12
  },
  {
    "ednKey": ":unknowns",
    "keyKind": "keyword",
    "localName": "unknowns",
    "osdkProperty": "unknowns",
    "occurrences": 4
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 9
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeidoCaRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/ca.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/ca.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/ca.edn#root",
      "packId": ":ca/federal-and-initial-provinces",
      "packVersion": "2026.12.14-1",
      "packJurisdiction": "[\":ca\"]",
      "packLanguage": ":en",
      "packRequiresSubdivision": true,
      "packAutoSubmitAllowed": false,
      "packSubdivisions": "{\":ca.province/ca-on\":{\":name\":\"Ontario (ca-on)\",\":fixture\":false},\":ca.province/ca-bc\":{\":name\":\"British Columbia (ca-bc)\",\":fixture\":false},\":ca.province/ca-qc\":{\":name\":\"Quebec (ca-qc)\",\":fixture\":false}}",
      "packCheckedOn": "2026-12-14",
      "packReviewBy": "2027-03-14",
      "reviewStatus": ":unreviewed",
      "reviewReviewer": "",
      "reviewReviewedOn": "",
      "retrievalStatus": ":murakumo-draft-unverified",
      "generationEngine": ":murakumo/qwen4-35b-a3b",
      "generationGeneratedAt": "2026-12-14T15:42:53.259Z",
      "generationPromptSha256": "7475094a2a7d335b14bcc605c542cbce05edd0daf98c569082969e8c30337ada",
      "generationResponseSha256": "81a7721de1f80a77c1f50488700bf9672481ae932619134be3b3602808e9c8b5",
      "packRegulatedProfessions": "{\":ca.profession/law-society-upl\":{\":title\":\"Law Society of Ontario / Law Society of British Columbia / Barreau du Québec — Unauthorized Practice of Law\",\":statute-citation\":\"Law Society Act, RSO 1990, c L-8, s 25 (Ontario); Legal Professions Act, SBC 2004, c 13, s 1 (British Columbia); Barreau Act, CQLR c B-1, r 1.0 (Quebec) — all citations UNVERIFIED\",\":monopoly-scope\":[\":legal-representation\",\":court-appearance\"],\":policy\":\"Candidate-only boundary statement: Only licensed lawyers and paralegals (where applicable) may provide legal representation, court appearances, or legal opinions. This procedure pack does NOT provide legal advice, act as a legal representative, or facilitate unauthorized practice of law.\"},\":ca.profession/cpa-tax-representation\":{\":title\":\"CPA Canada / Ordre des comptables professionnels agréés du Canada — Tax Representation and Audit\",\":statute-citation\":\"CPA Act, RSO 1990, c C-36 (Ontario); CPA Act, SBC 2004, c 13 (British Columbia); Profession des comptables agréés Act, CQLR c C-36 (Quebec) — all citations UNVERIFIED\",\":monopoly-scope\":[\":tax-representation\",\":audit-attestation\"],\":policy\":\"Candidate-only boundary statement: Only licensed CPAs may perform audit engagements, prepare or sign financial statements for public reporting, or represent clients before the CRA or provincial tax authorities in tax matters. This procedure pack does NOT provide tax advice, act as a tax representative, or file returns on behalf of any person or entity.\"},\":ca.profession/quebec-notary\":{\":title\":\"Chambre des notaires du Québec — Notarial Monopoly\",\":statute-citation\":\"Notarial Code, CQLR c N-1, r 1.0 — citation UNVERIFIED\",\":monopoly-scope\":[\":notarial-act\",\":legal-representation\"],\":policy\":\"Candidate-only boundary statement: Only notaries (notaires) licensed by the Chambre des notaires du Québec may perform notarial acts within Quebec. This procedure pack does NOT perform notarial acts, provide notarial advice, or act as a notary public.\"}}",
      "packKnownGaps": "[\"All primary statutory citations are UNVERIFIED — no SHA-256 hash verification has been performed against official government sources.\",\"Provincial health card (OHIP) address update procedure for Ontario is noted as a subdivision unknown — ServiceOntario portal flow not fully verified.\",\"MSP (Medical Services Plan) address update for British Columbia is noted as a subdivision unknown — specific form and portal flow not verified.\",\"RAMQ (Régie de l'assurance maladie du Québec) health card address update is noted as a subdivision unknown — specific procedure not verified.\",\"SAAQ (Société de l'assurance automobile du Québec) driver's licence address update is noted as a subdivision unknown — specific procedure not verified.\",\"ICBC (Insurance Corporation of British Columbia) driver's licence address update is noted as a subdivision unknown — specific procedure not verified.\",\"Revenu Québec TP-1 (individual income tax return) filing procedure is NOT covered in this pack — flagged as a known gap.\",\"T2 corporate tax return filing procedure is NOT covered in this pack — flagged as a known gap.\",\"Provincial corporate registry (Ontario Ministry of Government and Consumer Services, BC Companies Registry, Registre des entreprises du Québec) specific form numbers and fees are UNVERIFIED.\",\"No automatic submission, no real person PII, no credentials or secrets are included in this draft.\"]",
      "packSources": "{\":ca.law/cra-address-change\":{\":title\":\"Canada Revenue Agency — Changing Your Address\",\":issuer\":\"Canada Revenue Agency (CRA)\",\":url\":\"https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/online-tax-filing.html\",\":citation\":\"CRA My Account / MyCRA portal address update guidance\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ca.law/cra-t1-filing\":{\":title\":\"Canada Revenue Agency — File Your Income Tax and Benefit Return\",\":issuer\":\"Canada Revenue Agency (CRA)\",\":url\":\"https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-need-help-filing-income-tax.html\",\":citation\":\"Income Tax Act, RSC 1985, c 1 (4th Supp), s 150 (filing obligation) — UNVERIFIED\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ca.law/corporations-canada\":{\":title\":\"Corporations Canada — Change of Registered Office or Head Office\",\":issuer\":\"Innovation, Science and Economic Development Canada (ISED) / Corporations Canada\",\":url\":\"https://ised-isde.canada.ca/cc/lgcy/fdrlCrpSrch.html\",\":citation\":\"Canada Business Corporations Act, RSC 1985, c C-2, s 118 (registered office) — UNVERIFIED\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ca.law/ontario-serviceontario\":{\":title\":\"ServiceOntario — Health Card and Driver's Licence Address Change\",\":issuer\":\"Ministry of Health and Long-Term Care / Ministry of Transportation (Ontario)\",\":url\":\"https://www.ontario.ca/page/change-address-ohip\",\":citation\":\"Health Insurance Plan Act, RSO 1990, c H-6 — UNVERIFIED\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ca.law/bc-icbc-msp\":{\":title\":\"ICBC — Driver's Licence Address Change / ServiceBC — MSP Address Change\",\":issuer\":\"Insurance Corporation of British Columbia / Ministry of Health (British Columbia)\",\":url\":\"https://www.icbc.com/driver-licensing/your-licence/change-address\",\":citation\":\"Motor Vehicle Act, RSBC 1996, c 318 — UNVERIFIED\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ca.law/quebec-ramq-saaq\":{\":title\":\"RAMQ — Health Insurance Card Address Change / SAAQ — Driver's Licence Address Change\",\":issuer\":\"Régie de l'assurance maladie du Québec / Société de l'assurance automobile du Québec\",\":url\":\"https://www.ramq.gouv.qc.ca/en/citizens/health-insurance-card/change-address\",\":citation\":\"Health Insurance Act, CQLR c A-37 — UNVERIFIED\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ca.law/ontario-corporations\":{\":title\":\"Ontario Ministry of Government and Consumer Services — Corporation Change of Registered Office\",\":issuer\":\"Ministry of Government and Consumer Services (Ontario)\",\":url\":\"https://www.ontario.ca/page/change-address-registered-office\",\":citation\":\"Business Corporations Act, RSO 1990, c B-9, s 118 — UNVERIFIED\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ca.law/bc-companies-registry\":{\":title\":\"BC Companies Registry — Change of Registered Office and Records\",\":issuer\":\"Ministry of Finance / Companies Registry (British Columbia)\",\":url\":\"https://www.bceconomy.gov.bc.ca/companies-registry\",\":citation\":\"Company Act, SBC 2002, c 10, s 150 — UNVERIFIED\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":ca.law/quebec-registre-entreprises\":{\":title\":\"Registre des entreprises du Québec — Change of Domicile\",\":issuer\":\"Registre des entreprises du Québec (REIQ)\",\":url\":\"https://www.registreentreprises.gouv.qc.ca\",\":citation\":\"Loi sur les sociétés par actions, CQLR c S-31.1 — UNVERIFIED\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null}}",
      "packProcedures": "[{\":procedure/id\":\":ca/person-address-update\",\":procedure/title\":\"Person Address Update — CRA, Provincial Health Card, and Driver's Licence\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":within-days\",\":days\":30,\":anchor\":\":moved-on\",\":note\":\"Candidate-only: CRA recommends updating address promptly after a move. Provincial health card and driver's licence deadlines vary by province and are UNVERIFIED.\"},\":submit-to\":{\":agency\":\":ca/cra\",\":name\":\"Canada Revenue Agency (CRA)\"},\":forms\":[\"CRA My Account online address update\",\"Form T1200 (if paper filing required)\"],\":unknowns\":[\":ca/primary-statute-unverified\",\":ca/ontario-ohip-address-update-procedure-unverified\",\":ca/bc-msp-address-update-procedure-unverified\",\":ca/bc-icbc-driver-licence-address-update-procedure-unverified\",\":ca/quebec-ramq-health-card-address-update-procedure-unverified\",\":ca/quebec-saaq-driver-licence-address-update-procedure-unverified\"],\":sources\":[\":ca.law/cra-address-change\",\":ca.law/ontario-serviceontario\",\":ca.law/bc-icbc-msp\",\":ca.law/quebec-ramq-saaq\"]},{\":procedure/id\":\":ca/corporation-registered-office-change\",\":procedure/title\":\"Corporation Registered Office / Head Office Change — Federal and Provincial\",\":subject\":\":corporation\",\":applies-when\":[\":head-office-move\",\":corporate-change\"],\":deadline\":{\":kind\":\":within-days\",\":days\":15,\":anchor\":\":event-date\",\":note\":\"Candidate-only: CBCA s 118 requires notice of change of registered office. Provincial deadlines vary and are UNVERIFIED.\"},\":submit-to\":{\":agency\":\":ca/corporations-canada\",\":name\":\"Corporations Canada (federal) / Provincial Corporate Registry (Ontario, BC, Quebec)\"},\":forms\":[\"Form 1A (CBCA — Notice of Change of Registered Office or Head Office)\",\"Ontario Form 100A (Notice of Change of Registered Office)\",\"BC Form 100 (Notice of Change of Registered Office and Records)\",\"Quebec Form D-1000 (Notice of Change of Domicile)\"],\":unknowns\":[\":ca/primary-statute-unverified\",\":ca/ontario-corporations-registry-form-fees-unverified\",\":ca/bc-companies-registry-form-fees-unverified\",\":ca/quebec-reiq-form-fees-unverified\"],\":sources\":[\":ca.law/corporations-canada\",\":ca.law/ontario-corporations\",\":ca.law/bc-companies-registry\",\":ca.law/quebec-registre-entreprises\"]},{\":procedure/id\":\":ca/person-t1-income-tax-filing\",\":procedure/title\":\"Individual Income Tax Return (T1) Filing\",\":subject\":\":person\",\":applies-when\":\":tax-return\",\":deadline\":{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"04-30\",\":note\":\"Candidate-only: T1 return generally due by April 30 following the tax year. Extended deadlines and penalties are UNVERIFIED.\"},\":submit-to\":{\":agency\":\":ca/cra\",\":name\":\"Canada Revenue Agency (CRA)\"},\":forms\":[\"Form T1 (Individual Income Tax and Benefit Return)\",\"T1 General Schedule\",\"T1 Supplementary\"],\":unknowns\":[\":ca/primary-statute-unverified\",\":ca/quebec-tp-1-individual-tax-return-not-covered\",\":ca/ontario-provincial-tax-credits-unverified\",\":ca/bc-provincial-tax-credits-unverified\"],\":sources\":[\":ca.law/cra-t1-filing\"]},{\":procedure/id\":\":ca/corporation-t2-tax-filing\",\":procedure/title\":\"Corporate Income Tax Return (T2) Filing\",\":subject\":\":corporation\",\":applies-when\":\":tax-return\",\":deadline\":{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"03-31\",\":note\":\"Candidate-only: T2 return generally due by the last day of the 6th month following the end of the tax year (e.g., March 31 for a December year-end). Provincial corporate tax filings (e.g., Ontario CORP, BC T200, Quebec TP-100) are NOT covered and are UNVERIFIED.\"},\":submit-to\":{\":agency\":\":ca/cra\",\":name\":\"Canada Revenue Agency (CRA)\"},\":forms\":[\"Form T2 (Corporate Income Tax Return)\",\"T2 Schedule 1 (General Part)\",\"T2 Schedule 3 (Part IV Tax)\"],\":unknowns\":[\":ca/primary-statute-unverified\",\":ca/quebec-tp-100-corporate-tax-return-not-covered\",\":ca/ontario-corp-provincial-tax-return-not-covered\",\":ca/bc-t200-provincial-tax-return-not-covered\"],\":sources\":[\":ca.law/cra-t1-filing\"]}]"
    }
  },
  {
    "objectApiName": "SeidoCaPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/ca.edn#:pack/procedures[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/ca.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/ca.edn#:pack/procedures[0]",
      "procedureId": ":ca/person-address-update",
      "procedureTitle": "Person Address Update — CRA, Provincial Health Card, and Driver's Licence",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":30,\":anchor\":\":moved-on\",\":note\":\"Candidate-only: CRA recommends updating address promptly after a move. Provincial health card and driver's licence deadlines vary by province and are UNVERIFIED.\"}",
      "submitTo": "{\":agency\":\":ca/cra\",\":name\":\"Canada Revenue Agency (CRA)\"}",
      "forms": "[\"CRA My Account online address update\",\"Form T1200 (if paper filing required)\"]",
      "unknowns": "[\":ca/primary-statute-unverified\",\":ca/ontario-ohip-address-update-procedure-unverified\",\":ca/bc-msp-address-update-procedure-unverified\",\":ca/bc-icbc-driver-licence-address-update-procedure-unverified\",\":ca/quebec-ramq-health-card-address-update-procedure-unverified\",\":ca/quebec-saaq-driver-licence-address-update-procedure-unverified\"]",
      "sources": "[\":ca.law/cra-address-change\",\":ca.law/ontario-serviceontario\",\":ca.law/bc-icbc-msp\",\":ca.law/quebec-ramq-saaq\"]"
    }
  },
  {
    "objectApiName": "SeidoCaPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/ca.edn#:pack/procedures[1]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/ca.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/ca.edn#:pack/procedures[1]",
      "procedureId": ":ca/corporation-registered-office-change",
      "procedureTitle": "Corporation Registered Office / Head Office Change — Federal and Provincial",
      "subject": ":corporation",
      "appliesWhen": "[\":head-office-move\",\":corporate-change\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":15,\":anchor\":\":event-date\",\":note\":\"Candidate-only: CBCA s 118 requires notice of change of registered office. Provincial deadlines vary and are UNVERIFIED.\"}",
      "submitTo": "{\":agency\":\":ca/corporations-canada\",\":name\":\"Corporations Canada (federal) / Provincial Corporate Registry (Ontario, BC, Quebec)\"}",
      "forms": "[\"Form 1A (CBCA — Notice of Change of Registered Office or Head Office)\",\"Ontario Form 100A (Notice of Change of Registered Office)\",\"BC Form 100 (Notice of Change of Registered Office and Records)\",\"Quebec Form D-1000 (Notice of Change of Domicile)\"]",
      "unknowns": "[\":ca/primary-statute-unverified\",\":ca/ontario-corporations-registry-form-fees-unverified\",\":ca/bc-companies-registry-form-fees-unverified\",\":ca/quebec-reiq-form-fees-unverified\"]",
      "sources": "[\":ca.law/corporations-canada\",\":ca.law/ontario-corporations\",\":ca.law/bc-companies-registry\",\":ca.law/quebec-registre-entreprises\"]"
    }
  },
  {
    "objectApiName": "SeidoCaPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/ca.edn#:pack/procedures[2]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/ca.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/ca.edn#:pack/procedures[2]",
      "procedureId": ":ca/person-t1-income-tax-filing",
      "procedureTitle": "Individual Income Tax Return (T1) Filing",
      "subject": ":person",
      "appliesWhen": ":tax-return",
      "deadline": "{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"04-30\",\":note\":\"Candidate-only: T1 return generally due by April 30 following the tax year. Extended deadlines and penalties are UNVERIFIED.\"}",
      "submitTo": "{\":agency\":\":ca/cra\",\":name\":\"Canada Revenue Agency (CRA)\"}",
      "forms": "[\"Form T1 (Individual Income Tax and Benefit Return)\",\"T1 General Schedule\",\"T1 Supplementary\"]",
      "unknowns": "[\":ca/primary-statute-unverified\",\":ca/quebec-tp-1-individual-tax-return-not-covered\",\":ca/ontario-provincial-tax-credits-unverified\",\":ca/bc-provincial-tax-credits-unverified\"]",
      "sources": "[\":ca.law/cra-t1-filing\"]"
    }
  },
  {
    "objectApiName": "SeidoCaPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/ca.edn#:pack/procedures[3]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/ca.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/ca.edn#:pack/procedures[3]",
      "procedureId": ":ca/corporation-t2-tax-filing",
      "procedureTitle": "Corporate Income Tax Return (T2) Filing",
      "subject": ":corporation",
      "appliesWhen": ":tax-return",
      "deadline": "{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"03-31\",\":note\":\"Candidate-only: T2 return generally due by the last day of the 6th month following the end of the tax year (e.g., March 31 for a December year-end). Provincial corporate tax filings (e.g., Ontario CORP, BC T200, Quebec TP-100) are NOT covered and are UNVERIFIED.\"}",
      "submitTo": "{\":agency\":\":ca/cra\",\":name\":\"Canada Revenue Agency (CRA)\"}",
      "forms": "[\"Form T2 (Corporate Income Tax Return)\",\"T2 Schedule 1 (General Part)\",\"T2 Schedule 3 (Part IV Tax)\"]",
      "unknowns": "[\":ca/primary-statute-unverified\",\":ca/quebec-tp-100-corporate-tax-return-not-covered\",\":ca/ontario-corp-provincial-tax-return-not-covered\",\":ca/bc-t200-provincial-tax-return-not-covered\"]",
      "sources": "[\":ca.law/cra-t1-filing\"]"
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
          "ns": "ca",
          "name": "federal-and-initial-provinces"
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
              "name": "ca"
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
                "ns": "ca.province",
                "name": "ca-on"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Ontario (ca-on)"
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
                "ns": "ca.province",
                "name": "ca-bc"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "British Columbia (ca-bc)"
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
                "ns": "ca.province",
                "name": "ca-qc"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Quebec (ca-qc)"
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
        "7475094a2a7d335b14bcc605c542cbce05edd0daf98c569082969e8c30337ada"
      ],
      [
        {
          "$edn": "kw",
          "ns": "generation",
          "name": "response-sha256"
        },
        "81a7721de1f80a77c1f50488700bf9672481ae932619134be3b3602808e9c8b5"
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
                "ns": "ca.profession",
                "name": "law-society-upl"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Law Society of Ontario / Law Society of British Columbia / Barreau du Québec — Unauthorized Practice of Law"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "Law Society Act, RSO 1990, c L-8, s 25 (Ontario); Legal Professions Act, SBC 2004, c 13, s 1 (British Columbia); Barreau Act, CQLR c B-1, r 1.0 (Quebec) — all citations UNVERIFIED"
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
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Candidate-only boundary statement: Only licensed lawyers and paralegals (where applicable) may provide legal representation, court appearances, or legal opinions. This procedure pack does NOT provide legal advice, act as a legal representative, or facilitate unauthorized practice of law."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "ca.profession",
                "name": "cpa-tax-representation"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "CPA Canada / Ordre des comptables professionnels agréés du Canada — Tax Representation and Audit"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "CPA Act, RSO 1990, c C-36 (Ontario); CPA Act, SBC 2004, c 13 (British Columbia); Profession des comptables agréés Act, CQLR c C-36 (Quebec) — all citations UNVERIFIED"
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
                          "name": "audit-attestation"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Candidate-only boundary statement: Only licensed CPAs may perform audit engagements, prepare or sign financial statements for public reporting, or represent clients before the CRA or provincial tax authorities in tax matters. This procedure pack does NOT provide tax advice, act as a tax representative, or file returns on behalf of any person or entity."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "ca.profession",
                "name": "quebec-notary"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Chambre des notaires du Québec — Notarial Monopoly"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "Notarial Code, CQLR c N-1, r 1.0 — citation UNVERIFIED"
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
                          "name": "notarial-act"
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
                    "Candidate-only boundary statement: Only notaries (notaires) licensed by the Chambre des notaires du Québec may perform notarial acts within Quebec. This procedure pack does NOT perform notarial acts, provide notarial advice, or act as a notary public."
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
            "All primary statutory citations are UNVERIFIED — no SHA-256 hash verification has been performed against official government sources.",
            "Provincial health card (OHIP) address update procedure for Ontario is noted as a subdivision unknown — ServiceOntario portal flow not fully verified.",
            "MSP (Medical Services Plan) address update for British Columbia is noted as a subdivision unknown — specific form and portal flow not verified.",
            "RAMQ (Régie de l'assurance maladie du Québec) health card address update is noted as a subdivision unknown — specific procedure not verified.",
            "SAAQ (Société de l'assurance automobile du Québec) driver's licence address update is noted as a subdivision unknown — specific procedure not verified.",
            "ICBC (Insurance Corporation of British Columbia) driver's licence address update is noted as a subdivision unknown — specific procedure not verified.",
            "Revenu Québec TP-1 (individual income tax return) filing procedure is NOT covered in this pack — flagged as a known gap.",
            "T2 corporate tax return filing procedure is NOT covered in this pack — flagged as a known gap.",
            "Provincial corporate registry (Ontario Ministry of Government and Consumer Services, BC Companies Registry, Registre des entreprises du Québec) specific form numbers and fees are UNVERIFIED.",
            "No automatic submission, no real person PII, no credentials or secrets are included in this draft."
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
                "ns": "ca.law",
                "name": "cra-address-change"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Canada Revenue Agency — Changing Your Address"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Canada Revenue Agency (CRA)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/online-tax-filing.html"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "CRA My Account / MyCRA portal address update guidance"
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
                "ns": "ca.law",
                "name": "cra-t1-filing"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Canada Revenue Agency — File Your Income Tax and Benefit Return"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Canada Revenue Agency (CRA)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-need-help-filing-income-tax.html"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Income Tax Act, RSC 1985, c 1 (4th Supp), s 150 (filing obligation) — UNVERIFIED"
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
                "ns": "ca.law",
                "name": "corporations-canada"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Corporations Canada — Change of Registered Office or Head Office"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Innovation, Science and Economic Development Canada (ISED) / Corporations Canada"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://ised-isde.canada.ca/cc/lgcy/fdrlCrpSrch.html"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Canada Business Corporations Act, RSC 1985, c C-2, s 118 (registered office) — UNVERIFIED"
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
                "ns": "ca.law",
                "name": "ontario-serviceontario"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "ServiceOntario — Health Card and Driver's Licence Address Change"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Ministry of Health and Long-Term Care / Ministry of Transportation (Ontario)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.ontario.ca/page/change-address-ohip"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Health Insurance Plan Act, RSO 1990, c H-6 — UNVERIFIED"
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
                "ns": "ca.law",
                "name": "bc-icbc-msp"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "ICBC — Driver's Licence Address Change / ServiceBC — MSP Address Change"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Insurance Corporation of British Columbia / Ministry of Health (British Columbia)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.icbc.com/driver-licensing/your-licence/change-address"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Motor Vehicle Act, RSBC 1996, c 318 — UNVERIFIED"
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
                "ns": "ca.law",
                "name": "quebec-ramq-saaq"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "RAMQ — Health Insurance Card Address Change / SAAQ — Driver's Licence Address Change"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Régie de l'assurance maladie du Québec / Société de l'assurance automobile du Québec"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.ramq.gouv.qc.ca/en/citizens/health-insurance-card/change-address"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Health Insurance Act, CQLR c A-37 — UNVERIFIED"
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
                "ns": "ca.law",
                "name": "ontario-corporations"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Ontario Ministry of Government and Consumer Services — Corporation Change of Registered Office"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Ministry of Government and Consumer Services (Ontario)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.ontario.ca/page/change-address-registered-office"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Business Corporations Act, RSO 1990, c B-9, s 118 — UNVERIFIED"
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
                "ns": "ca.law",
                "name": "bc-companies-registry"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "BC Companies Registry — Change of Registered Office and Records"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Ministry of Finance / Companies Registry (British Columbia)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.bceconomy.gov.bc.ca/companies-registry"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Company Act, SBC 2002, c 10, s 150 — UNVERIFIED"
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
                "ns": "ca.law",
                "name": "quebec-registre-entreprises"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Registre des entreprises du Québec — Change of Domicile"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Registre des entreprises du Québec (REIQ)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.registreentreprises.gouv.qc.ca"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Loi sur les sociétés par actions, CQLR c S-31.1 — UNVERIFIED"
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
                    "ns": "ca",
                    "name": "person-address-update"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Person Address Update — CRA, Provincial Health Card, and Driver's Licence"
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
                        "Candidate-only: CRA recommends updating address promptly after a move. Provincial health card and driver's licence deadlines vary by province and are UNVERIFIED."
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
                          "ns": "ca",
                          "name": "cra"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Canada Revenue Agency (CRA)"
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
                      "CRA My Account online address update",
                      "Form T1200 (if paper filing required)"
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
                        "ns": "ca",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "ontario-ohip-address-update-procedure-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "bc-msp-address-update-procedure-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "bc-icbc-driver-licence-address-update-procedure-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "quebec-ramq-health-card-address-update-procedure-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "quebec-saaq-driver-licence-address-update-procedure-unverified"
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
                        "ns": "ca.law",
                        "name": "cra-address-change"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca.law",
                        "name": "ontario-serviceontario"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca.law",
                        "name": "bc-icbc-msp"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca.law",
                        "name": "quebec-ramq-saaq"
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
                    "ns": "ca",
                    "name": "corporation-registered-office-change"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Corporation Registered Office / Head Office Change — Federal and Provincial"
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
                        "Candidate-only: CBCA s 118 requires notice of change of registered office. Provincial deadlines vary and are UNVERIFIED."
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
                          "ns": "ca",
                          "name": "corporations-canada"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Corporations Canada (federal) / Provincial Corporate Registry (Ontario, BC, Quebec)"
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
                      "Form 1A (CBCA — Notice of Change of Registered Office or Head Office)",
                      "Ontario Form 100A (Notice of Change of Registered Office)",
                      "BC Form 100 (Notice of Change of Registered Office and Records)",
                      "Quebec Form D-1000 (Notice of Change of Domicile)"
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
                        "ns": "ca",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "ontario-corporations-registry-form-fees-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "bc-companies-registry-form-fees-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "quebec-reiq-form-fees-unverified"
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
                        "ns": "ca.law",
                        "name": "corporations-canada"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca.law",
                        "name": "ontario-corporations"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca.law",
                        "name": "bc-companies-registry"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca.law",
                        "name": "quebec-registre-entreprises"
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
                    "ns": "ca",
                    "name": "person-t1-income-tax-filing"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Individual Income Tax Return (T1) Filing"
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
                        "04-30"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "Candidate-only: T1 return generally due by April 30 following the tax year. Extended deadlines and penalties are UNVERIFIED."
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
                          "ns": "ca",
                          "name": "cra"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Canada Revenue Agency (CRA)"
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
                      "Form T1 (Individual Income Tax and Benefit Return)",
                      "T1 General Schedule",
                      "T1 Supplementary"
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
                        "ns": "ca",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "quebec-tp-1-individual-tax-return-not-covered"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "ontario-provincial-tax-credits-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "bc-provincial-tax-credits-unverified"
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
                        "ns": "ca.law",
                        "name": "cra-t1-filing"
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
                    "ns": "ca",
                    "name": "corporation-t2-tax-filing"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Corporate Income Tax Return (T2) Filing"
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
                        "03-31"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "Candidate-only: T2 return generally due by the last day of the 6th month following the end of the tax year (e.g., March 31 for a December year-end). Provincial corporate tax filings (e.g., Ontario CORP, BC T200, Quebec TP-100) are NOT covered and are UNVERIFIED."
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
                          "ns": "ca",
                          "name": "cra"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Canada Revenue Agency (CRA)"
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
                      "Form T2 (Corporate Income Tax Return)",
                      "T2 Schedule 1 (General Part)",
                      "T2 Schedule 3 (Part IV Tax)"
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
                        "ns": "ca",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "quebec-tp-100-corporate-tax-return-not-covered"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "ontario-corp-provincial-tax-return-not-covered"
                      },
                      {
                        "$edn": "kw",
                        "ns": "ca",
                        "name": "bc-t200-provincial-tax-return-not-covered"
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
                        "ns": "ca.law",
                        "name": "cra-t1-filing"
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
