// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: seido/gb.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "seido/gb.edn",
  "sourceSha256": "7600fdb4668471774f04c83cc9d199abdb649a559894033873455b96fd7d51da",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-14T15:42:53.259Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeidoGbRecord",
  "SeidoGbPackProceduresItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":agency",
    "keyKind": "keyword",
    "localName": "agency",
    "osdkProperty": "agency",
    "occurrences": 6
  },
  {
    "ednKey": ":anchor",
    "keyKind": "keyword",
    "localName": "anchor",
    "osdkProperty": "anchor",
    "occurrences": 5
  },
  {
    "ednKey": ":applies-when",
    "keyKind": "keyword",
    "localName": "applies-when",
    "osdkProperty": "appliesWhen",
    "occurrences": 6
  },
  {
    "ednKey": ":citation",
    "keyKind": "keyword",
    "localName": "citation",
    "osdkProperty": "citation",
    "occurrences": 6
  },
  {
    "ednKey": ":days",
    "keyKind": "keyword",
    "localName": "days",
    "osdkProperty": "days",
    "occurrences": 3
  },
  {
    "ednKey": ":deadline",
    "keyKind": "keyword",
    "localName": "deadline",
    "osdkProperty": "deadline",
    "occurrences": 6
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
    "occurrences": 6
  },
  {
    "ednKey": ":gb.law/companies-act-2006",
    "keyKind": "keyword",
    "namespace": "gb.law",
    "localName": "companies-act-2006",
    "osdkProperty": "gbLawCompaniesAct2006",
    "occurrences": 1
  },
  {
    "ednKey": ":gb.law/dvla-v5c-address-change",
    "keyKind": "keyword",
    "namespace": "gb.law",
    "localName": "dvla-v5c-address-change",
    "osdkProperty": "gbLawDvlaV5cAddressChange",
    "occurrences": 1
  },
  {
    "ednKey": ":gb.law/electoral-register-update",
    "keyKind": "keyword",
    "namespace": "gb.law",
    "localName": "electoral-register-update",
    "osdkProperty": "gbLawElectoralRegisterUpdate",
    "occurrences": 1
  },
  {
    "ednKey": ":gb.law/hmrc-self-assessment",
    "keyKind": "keyword",
    "namespace": "gb.law",
    "localName": "hmrc-self-assessment",
    "osdkProperty": "gbLawHmrcSelfAssessment",
    "occurrences": 1
  },
  {
    "ednKey": ":gb.law/legal-services-act-2007",
    "keyKind": "keyword",
    "namespace": "gb.law",
    "localName": "legal-services-act-2007",
    "osdkProperty": "gbLawLegalServicesAct2007",
    "occurrences": 1
  },
  {
    "ednKey": ":gb.law/local-government-act-1972",
    "keyKind": "keyword",
    "namespace": "gb.law",
    "localName": "local-government-act-1972",
    "osdkProperty": "gbLawLocalGovernmentAct1972",
    "occurrences": 1
  },
  {
    "ednKey": ":gb.nation/england-wales",
    "keyKind": "keyword",
    "namespace": "gb.nation",
    "localName": "england-wales",
    "osdkProperty": "gbNationEnglandWales",
    "occurrences": 1
  },
  {
    "ednKey": ":gb.nation/northern-ireland",
    "keyKind": "keyword",
    "namespace": "gb.nation",
    "localName": "northern-ireland",
    "osdkProperty": "gbNationNorthernIreland",
    "occurrences": 1
  },
  {
    "ednKey": ":gb.nation/scotland",
    "keyKind": "keyword",
    "namespace": "gb.nation",
    "localName": "scotland",
    "osdkProperty": "gbNationScotland",
    "occurrences": 1
  },
  {
    "ednKey": ":gb.profession/reserved-legal-activities",
    "keyKind": "keyword",
    "namespace": "gb.profession",
    "localName": "reserved-legal-activities",
    "osdkProperty": "gbProfessionReservedLegalActivities",
    "occurrences": 1
  },
  {
    "ednKey": ":gb.profession/tax-representation",
    "keyKind": "keyword",
    "namespace": "gb.profession",
    "localName": "tax-representation",
    "osdkProperty": "gbProfessionTaxRepresentation",
    "occurrences": 1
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
    "occurrences": 6
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 6
  },
  {
    "ednKey": ":monopoly-scope",
    "keyKind": "keyword",
    "localName": "monopoly-scope",
    "osdkProperty": "monopolyScope",
    "occurrences": 2
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 9
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 6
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
    "occurrences": 2
  },
  {
    "ednKey": ":procedure/id",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "id",
    "osdkProperty": "procedureId",
    "occurrences": 6
  },
  {
    "ednKey": ":procedure/title",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "title",
    "osdkProperty": "procedureTitle",
    "occurrences": 6
  },
  {
    "ednKey": ":retrieval/status",
    "keyKind": "keyword",
    "namespace": "retrieval",
    "localName": "status",
    "osdkProperty": "retrievalStatus",
    "occurrences": 7
  },
  {
    "ednKey": ":retrieved-on",
    "keyKind": "keyword",
    "localName": "retrieved-on",
    "osdkProperty": "retrievedOn",
    "occurrences": 6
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
    "occurrences": 6
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 6
  },
  {
    "ednKey": ":statute-citation",
    "keyKind": "keyword",
    "localName": "statute-citation",
    "osdkProperty": "statuteCitation",
    "occurrences": 2
  },
  {
    "ednKey": ":subject",
    "keyKind": "keyword",
    "localName": "subject",
    "osdkProperty": "subject",
    "occurrences": 6
  },
  {
    "ednKey": ":submit-to",
    "keyKind": "keyword",
    "localName": "submit-to",
    "osdkProperty": "submitTo",
    "occurrences": 6
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 8
  },
  {
    "ednKey": ":unknowns",
    "keyKind": "keyword",
    "localName": "unknowns",
    "osdkProperty": "unknowns",
    "occurrences": 6
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 6
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeidoGbRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/gb.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/gb.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/gb.edn#root",
      "packId": ":gb/uk-administrative-procedures",
      "packVersion": "2026.12.14-1",
      "packJurisdiction": "[\":gb\"]",
      "packLanguage": ":en",
      "packRequiresSubdivision": false,
      "packAutoSubmitAllowed": false,
      "packSubdivisions": "{\":gb.nation/england-wales\":{\":name\":\"England and Wales\",\":fixture\":false},\":gb.nation/scotland\":{\":name\":\"Scotland\",\":fixture\":false},\":gb.nation/northern-ireland\":{\":name\":\"Northern Ireland\",\":fixture\":false}}",
      "packCheckedOn": "2026-12-14",
      "packReviewBy": "2027-03-14",
      "reviewStatus": ":unreviewed",
      "reviewReviewer": "",
      "reviewReviewedOn": "",
      "retrievalStatus": ":murakumo-draft-unverified",
      "generationEngine": ":murakumo/qwen4-35b-a3b",
      "generationGeneratedAt": "2026-12-14T15:42:53.259Z",
      "generationPromptSha256": "3e428934a623d26d8c00f61f8d4ddb087380e16b998532e7f73f4e3fcf90b52b",
      "generationResponseSha256": "0b49c3708cc041d8e7f9c1cd124f96e588302bc01c162266650a5ddef229fafb",
      "packRegulatedProfessions": "{\":gb.profession/reserved-legal-activities\":{\":title\":\"Reserved Legal Activities under the Legal Services Act 2007\",\":statute-citation\":\"Legal Services Act 2007, ss.12–14 (reserved legal activities: conduct of litigation, reserved instrument activities, probate activities, notarial services, administration of oaths)\",\":monopoly-scope\":[\":legal-representation\",\":probate-administration\",\":notarial-services\",\":administration-of-oaths\"],\":policy\":\"Candidate-only boundary statement. Reserved legal activities under the Legal Services Act 2007 may only be performed by qualified persons registered with the SRA, Law Society, Master of the Rolls, or other relevant approving bodies. This pack does not provide legal advice, legal representation, or act as a proxy filer for any reserved activity.\"},\":gb.profession/tax-representation\":{\":title\":\"Tax Agent / Tax Representation Boundary (HMRC)\",\":statute-citation\":\"Finance Act 2004, s.13 (conditions for tax agents); HMRC guidance on agent authorisation\",\":monopoly-scope\":[\":tax-representation\"],\":policy\":\"Candidate-only boundary statement. Acting as a tax agent or representing a taxpayer before HMRC requires appropriate authorisation and professional standing. This pack does not provide tax advice, act as a tax agent, or submit returns on behalf of any individual or entity.\"}}",
      "packKnownGaps": "[\"No SHA-256 hash verification has been performed for any cited statute or official guidance document; all citations are unverified and may require reconfirmation against current legislation.\",\"Northern Ireland uses the Driver and Vehicle Licensing Agency (DVA) rather than DVLA for driving licence and vehicle registration matters; the DVA-specific procedures and form references are not covered in this draft.\",\"Scotland-specific variations for Council Tax and Electoral Register procedures (e.g., different local authority structures, Scottish Electoral Register rules under the Representation of the People (Scotland) Regulations 2001) are not detailed.\",\"Companies House filing requirements for Scottish and Northern Ireland incorporated entities (e.g., different confirmation statement rules or registered office requirements) are not fully differentiated from England & Wales.\",\"HMRC Self Assessment deadline variations for Scotland (e.g., earlier tax year start on 6 April vs 1 May in some contexts) and Northern Ireland (e.g., different tax credit treatment) are not exhaustively mapped.\",\"The exact current form numbers and online submission pathways for each procedure may have changed since the last verification; users must confirm with official government portals before use.\"]",
      "packSources": "{\":gb.law/local-government-act-1972\":{\":title\":\"Local Government Act 1972 (Council Tax and Electoral Register provisions)\",\":issuer\":\"Legislation.gov.uk (Parliament of the United Kingdom)\",\":url\":\"https://www.legislation.gov.uk/ukpga/1972/58\",\":citation\":\"Local Government Act 1972, ss.89–101 (Council Tax); Representation of the People Act 1983, ss.8–10 (Electoral Register)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":gb.law/dvla-v5c-address-change\":{\":title\":\"DVLA Guidance: Changing Your Address on Your Driving Licence and V5C\",\":issuer\":\"Driver and Vehicle Licensing Agency (DVLA)\",\":url\":\"https://www.gov.uk/change-address-driving-licence\",\":citation\":\"DVLA online service; V5C (Form V62); driving licence address change\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":gb.law/companies-act-2006\":{\":title\":\"Companies Act 2006 (Registered Office and Confirmation Statement)\",\":issuer\":\"Legislation.gov.uk (Parliament of the United Kingdom)\",\":url\":\"https://www.legislation.gov.uk/ukpga/2006/32\",\":citation\":\"Companies Act 2006, ss.16–17 (registered office); ss.989–992 (confirmation statement); Companies House Form AD01; Form CS01\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":gb.law/hmrc-self-assessment\":{\":title\":\"HMRC Self Assessment Tax Return Guidance\",\":issuer\":\"HM Revenue & Customs (HMRC)\",\":url\":\"https://www.gov.uk/self-assessment-tax-returns\",\":citation\":\"Income Tax (Earnings and Pensions) Act 2003; Income Tax (Trading and Other Income) Act 2005; Self Assessment return filing requirements\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":gb.law/legal-services-act-2007\":{\":title\":\"Legal Services Act 2007\",\":issuer\":\"Legislation.gov.uk (Parliament of the United Kingdom)\",\":url\":\"https://www.legislation.gov.uk/ukpga/2007/29\",\":citation\":\"Legal Services Act 2007, ss.12–14 (reserved legal activities)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":gb.law/electoral-register-update\":{\":title\":\"Electoral Commission: How to Update Your Electoral Registration\",\":issuer\":\"Electoral Commission\",\":url\":\"https://www.electoralcommission.org.uk/i-am-a/voter/register-to-vote\",\":citation\":\"Representation of the People Act 1983; Electoral Registration and Administration Act 2013\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null}}",
      "packProcedures": "[{\":procedure/id\":\":gb/council-tax-address-change\",\":procedure/title\":\"Council Tax Change of Address Notification\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\",\":note\":\"Notify your new local council within 14 days of moving; the old council will be notified automatically in many areas.\"},\":submit-to\":{\":agency\":\":gb/local-council\",\":name\":\"Local Council (Billing Department)\"},\":forms\":[\"Council Tax change of address form (varies by council)\",\"Online council tax address change portal\"],\":unknowns\":[\":gb/primary-statute-unverified\",\":gb/council-tax-form-variant-by-council-unverified\"],\":sources\":[\":gb.law/local-government-act-1972\"]},{\":procedure/id\":\":gb/electoral-register-address-update\",\":procedure/title\":\"Electoral Register Address Update\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":within-days\",\":days\":10,\":anchor\":\":moved-on\",\":note\":\"Update your electoral registration with your new local council as soon as possible after moving; you remain registered at your old address until you notify the change.\"},\":submit-to\":{\":agency\":\":gb/local-council\",\":name\":\"Local Council Electoral Registration Office\"},\":forms\":[\"Electoral Register form of address change (online or paper)\",\"Canvass form (if prompted by council)\"],\":unknowns\":[\":gb/primary-statute-unverified\",\":gb/scotland-electoral-register-variation-unverified\",\":gb/northern-ireland-electoral-register-variation-unverified\"],\":sources\":[\":gb.law/local-government-act-1972\",\":gb.law/electoral-register-update\"]},{\":procedure/id\":\":gb/dvla-driving-licence-v5c-address-change\",\":procedure/title\":\"DVLA Driving Licence and V5C Vehicle Registration Address Change\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":promptly\",\":note\":\"Update your driving licence address with DVLA as soon as you move; update V5C vehicle registration with DVLA within 5 working days of moving.\"},\":submit-to\":{\":agency\":\":gb/dvla\",\":name\":\"Driver and Vehicle Licensing Agency (DVLA)\"},\":forms\":[\"Online DVLA address change service\",\"V62 (V5C vehicle registration change of address form)\",\"D780 (driving licence address change form)\"],\":unknowns\":[\":gb/primary-statute-unverified\",\":gb/northern-ireland-dva-not-dvla-unverified\",\":gb/dvla-form-number-current-verification-unverified\"],\":sources\":[\":gb.law/dvla-v5c-address-change\"]},{\":procedure/id\":\":gb/companies-house-registered-office-change\",\":procedure/title\":\"Companies House Registered Office Address Change (Form AD01)\",\":subject\":\":corporation\",\":applies-when\":[\":head-office-move\",\":corporate-change\"],\":deadline\":{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":event-date\",\":note\":\"File Form AD01 with Companies House within 14 days of changing the registered office address.\"},\":submit-to\":{\":agency\":\":gb/companies-house\",\":name\":\"Companies House\"},\":forms\":[\"Form AD01 (Change of Registered Office Address)\"],\":unknowns\":[\":gb/primary-statute-unverified\",\":gb/scottish-registered-office-variation-unverified\",\":gb/northern-ireland-registered-office-variation-unverified\"],\":sources\":[\":gb.law/companies-act-2006\"]},{\":procedure/id\":\":gb/companies-house-confirmation-statement\",\":procedure/title\":\"Companies House Confirmation Statement (Form CS01)\",\":subject\":\":corporation\",\":applies-when\":[\":head-office-move\",\":corporate-change\"],\":deadline\":{\":kind\":\":statutory-deadline\",\":anchor\":\":event-date\",\":due-month-day\":\"04-30\",\":note\":\"Confirmation statement must be filed within 14 days of the confirmation statement date (anniversary of incorporation or last filing); due date varies by company.\"},\":submit-to\":{\":agency\":\":gb/companies-house\",\":name\":\"Companies House\"},\":forms\":[\"Form CS01 (Confirmation Statement)\"],\":unknowns\":[\":gb/primary-statute-unverified\",\":gb/scottish-confirmation-statement-variation-unverified\",\":gb/northern-ireland-confirmation-statement-variation-unverified\"],\":sources\":[\":gb.law/companies-act-2006\"]},{\":procedure/id\":\":gb/hmrc-self-assessment-tax-return\",\":procedure/title\":\"HMRC Self Assessment Tax Return Filing\",\":subject\":\":person\",\":applies-when\":\":tax-return\",\":deadline\":{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"01-31\",\":note\":\"Paper Self Assessment returns must be filed by 31 January following the end of the tax year; online filing deadline is 31 May.\"},\":submit-to\":{\":agency\":\":gb/hmrc\",\":name\":\"HM Revenue & Customs (HMRC)\"},\":forms\":[\"SA100 (Self Assessment main return)\",\"SA100-S (Self Assessment supplementary pages)\",\"Online Self Assessment portal\"],\":unknowns\":[\":gb/primary-statute-unverified\",\":gb/scotland-tax-year-variation-unverified\",\":gb/northern-ireland-tax-credit-variation-unverified\",\":gb/hmrc-form-number-current-verification-unverified\"],\":sources\":[\":gb.law/hmrc-self-assessment\"]}]"
    }
  },
  {
    "objectApiName": "SeidoGbPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/gb.edn#:pack/procedures[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/gb.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/gb.edn#:pack/procedures[0]",
      "procedureId": ":gb/council-tax-address-change",
      "procedureTitle": "Council Tax Change of Address Notification",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\",\":note\":\"Notify your new local council within 14 days of moving; the old council will be notified automatically in many areas.\"}",
      "submitTo": "{\":agency\":\":gb/local-council\",\":name\":\"Local Council (Billing Department)\"}",
      "forms": "[\"Council Tax change of address form (varies by council)\",\"Online council tax address change portal\"]",
      "unknowns": "[\":gb/primary-statute-unverified\",\":gb/council-tax-form-variant-by-council-unverified\"]",
      "sources": "[\":gb.law/local-government-act-1972\"]"
    }
  },
  {
    "objectApiName": "SeidoGbPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/gb.edn#:pack/procedures[1]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/gb.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/gb.edn#:pack/procedures[1]",
      "procedureId": ":gb/electoral-register-address-update",
      "procedureTitle": "Electoral Register Address Update",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":10,\":anchor\":\":moved-on\",\":note\":\"Update your electoral registration with your new local council as soon as possible after moving; you remain registered at your old address until you notify the change.\"}",
      "submitTo": "{\":agency\":\":gb/local-council\",\":name\":\"Local Council Electoral Registration Office\"}",
      "forms": "[\"Electoral Register form of address change (online or paper)\",\"Canvass form (if prompted by council)\"]",
      "unknowns": "[\":gb/primary-statute-unverified\",\":gb/scotland-electoral-register-variation-unverified\",\":gb/northern-ireland-electoral-register-variation-unverified\"]",
      "sources": "[\":gb.law/local-government-act-1972\",\":gb.law/electoral-register-update\"]"
    }
  },
  {
    "objectApiName": "SeidoGbPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/gb.edn#:pack/procedures[2]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/gb.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/gb.edn#:pack/procedures[2]",
      "procedureId": ":gb/dvla-driving-licence-v5c-address-change",
      "procedureTitle": "DVLA Driving Licence and V5C Vehicle Registration Address Change",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":promptly\",\":note\":\"Update your driving licence address with DVLA as soon as you move; update V5C vehicle registration with DVLA within 5 working days of moving.\"}",
      "submitTo": "{\":agency\":\":gb/dvla\",\":name\":\"Driver and Vehicle Licensing Agency (DVLA)\"}",
      "forms": "[\"Online DVLA address change service\",\"V62 (V5C vehicle registration change of address form)\",\"D780 (driving licence address change form)\"]",
      "unknowns": "[\":gb/primary-statute-unverified\",\":gb/northern-ireland-dva-not-dvla-unverified\",\":gb/dvla-form-number-current-verification-unverified\"]",
      "sources": "[\":gb.law/dvla-v5c-address-change\"]"
    }
  },
  {
    "objectApiName": "SeidoGbPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/gb.edn#:pack/procedures[3]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/gb.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/gb.edn#:pack/procedures[3]",
      "procedureId": ":gb/companies-house-registered-office-change",
      "procedureTitle": "Companies House Registered Office Address Change (Form AD01)",
      "subject": ":corporation",
      "appliesWhen": "[\":head-office-move\",\":corporate-change\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":event-date\",\":note\":\"File Form AD01 with Companies House within 14 days of changing the registered office address.\"}",
      "submitTo": "{\":agency\":\":gb/companies-house\",\":name\":\"Companies House\"}",
      "forms": "[\"Form AD01 (Change of Registered Office Address)\"]",
      "unknowns": "[\":gb/primary-statute-unverified\",\":gb/scottish-registered-office-variation-unverified\",\":gb/northern-ireland-registered-office-variation-unverified\"]",
      "sources": "[\":gb.law/companies-act-2006\"]"
    }
  },
  {
    "objectApiName": "SeidoGbPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/gb.edn#:pack/procedures[4]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/gb.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/gb.edn#:pack/procedures[4]",
      "procedureId": ":gb/companies-house-confirmation-statement",
      "procedureTitle": "Companies House Confirmation Statement (Form CS01)",
      "subject": ":corporation",
      "appliesWhen": "[\":head-office-move\",\":corporate-change\"]",
      "deadline": "{\":kind\":\":statutory-deadline\",\":anchor\":\":event-date\",\":due-month-day\":\"04-30\",\":note\":\"Confirmation statement must be filed within 14 days of the confirmation statement date (anniversary of incorporation or last filing); due date varies by company.\"}",
      "submitTo": "{\":agency\":\":gb/companies-house\",\":name\":\"Companies House\"}",
      "forms": "[\"Form CS01 (Confirmation Statement)\"]",
      "unknowns": "[\":gb/primary-statute-unverified\",\":gb/scottish-confirmation-statement-variation-unverified\",\":gb/northern-ireland-confirmation-statement-variation-unverified\"]",
      "sources": "[\":gb.law/companies-act-2006\"]"
    }
  },
  {
    "objectApiName": "SeidoGbPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/gb.edn#:pack/procedures[5]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/gb.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/gb.edn#:pack/procedures[5]",
      "procedureId": ":gb/hmrc-self-assessment-tax-return",
      "procedureTitle": "HMRC Self Assessment Tax Return Filing",
      "subject": ":person",
      "appliesWhen": ":tax-return",
      "deadline": "{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"01-31\",\":note\":\"Paper Self Assessment returns must be filed by 31 January following the end of the tax year; online filing deadline is 31 May.\"}",
      "submitTo": "{\":agency\":\":gb/hmrc\",\":name\":\"HM Revenue & Customs (HMRC)\"}",
      "forms": "[\"SA100 (Self Assessment main return)\",\"SA100-S (Self Assessment supplementary pages)\",\"Online Self Assessment portal\"]",
      "unknowns": "[\":gb/primary-statute-unverified\",\":gb/scotland-tax-year-variation-unverified\",\":gb/northern-ireland-tax-credit-variation-unverified\",\":gb/hmrc-form-number-current-verification-unverified\"]",
      "sources": "[\":gb.law/hmrc-self-assessment\"]"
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
          "ns": "gb",
          "name": "uk-administrative-procedures"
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
              "name": "gb"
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
                "ns": "gb.nation",
                "name": "england-wales"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "England and Wales"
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
                "ns": "gb.nation",
                "name": "scotland"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Scotland"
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
                "ns": "gb.nation",
                "name": "northern-ireland"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Northern Ireland"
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
        "3e428934a623d26d8c00f61f8d4ddb087380e16b998532e7f73f4e3fcf90b52b"
      ],
      [
        {
          "$edn": "kw",
          "ns": "generation",
          "name": "response-sha256"
        },
        "0b49c3708cc041d8e7f9c1cd124f96e588302bc01c162266650a5ddef229fafb"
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
                "ns": "gb.profession",
                "name": "reserved-legal-activities"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Reserved Legal Activities under the Legal Services Act 2007"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "Legal Services Act 2007, ss.12–14 (reserved legal activities: conduct of litigation, reserved instrument activities, probate activities, notarial services, administration of oaths)"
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
                          "name": "probate-administration"
                        },
                        {
                          "$edn": "kw",
                          "name": "notarial-services"
                        },
                        {
                          "$edn": "kw",
                          "name": "administration-of-oaths"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Candidate-only boundary statement. Reserved legal activities under the Legal Services Act 2007 may only be performed by qualified persons registered with the SRA, Law Society, Master of the Rolls, or other relevant approving bodies. This pack does not provide legal advice, legal representation, or act as a proxy filer for any reserved activity."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "gb.profession",
                "name": "tax-representation"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Tax Agent / Tax Representation Boundary (HMRC)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "Finance Act 2004, s.13 (conditions for tax agents); HMRC guidance on agent authorisation"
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
                    "Candidate-only boundary statement. Acting as a tax agent or representing a taxpayer before HMRC requires appropriate authorisation and professional standing. This pack does not provide tax advice, act as a tax agent, or submit returns on behalf of any individual or entity."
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
            "No SHA-256 hash verification has been performed for any cited statute or official guidance document; all citations are unverified and may require reconfirmation against current legislation.",
            "Northern Ireland uses the Driver and Vehicle Licensing Agency (DVA) rather than DVLA for driving licence and vehicle registration matters; the DVA-specific procedures and form references are not covered in this draft.",
            "Scotland-specific variations for Council Tax and Electoral Register procedures (e.g., different local authority structures, Scottish Electoral Register rules under the Representation of the People (Scotland) Regulations 2001) are not detailed.",
            "Companies House filing requirements for Scottish and Northern Ireland incorporated entities (e.g., different confirmation statement rules or registered office requirements) are not fully differentiated from England & Wales.",
            "HMRC Self Assessment deadline variations for Scotland (e.g., earlier tax year start on 6 April vs 1 May in some contexts) and Northern Ireland (e.g., different tax credit treatment) are not exhaustively mapped.",
            "The exact current form numbers and online submission pathways for each procedure may have changed since the last verification; users must confirm with official government portals before use."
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
                "ns": "gb.law",
                "name": "local-government-act-1972"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Local Government Act 1972 (Council Tax and Electoral Register provisions)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Legislation.gov.uk (Parliament of the United Kingdom)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.legislation.gov.uk/ukpga/1972/58"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Local Government Act 1972, ss.89–101 (Council Tax); Representation of the People Act 1983, ss.8–10 (Electoral Register)"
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
                "ns": "gb.law",
                "name": "dvla-v5c-address-change"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "DVLA Guidance: Changing Your Address on Your Driving Licence and V5C"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Driver and Vehicle Licensing Agency (DVLA)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.gov.uk/change-address-driving-licence"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "DVLA online service; V5C (Form V62); driving licence address change"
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
                "ns": "gb.law",
                "name": "companies-act-2006"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Companies Act 2006 (Registered Office and Confirmation Statement)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Legislation.gov.uk (Parliament of the United Kingdom)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.legislation.gov.uk/ukpga/2006/32"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Companies Act 2006, ss.16–17 (registered office); ss.989–992 (confirmation statement); Companies House Form AD01; Form CS01"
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
                "ns": "gb.law",
                "name": "hmrc-self-assessment"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "HMRC Self Assessment Tax Return Guidance"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "HM Revenue & Customs (HMRC)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.gov.uk/self-assessment-tax-returns"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Income Tax (Earnings and Pensions) Act 2003; Income Tax (Trading and Other Income) Act 2005; Self Assessment return filing requirements"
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
                "ns": "gb.law",
                "name": "legal-services-act-2007"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Legal Services Act 2007"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Legislation.gov.uk (Parliament of the United Kingdom)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.legislation.gov.uk/ukpga/2007/29"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Legal Services Act 2007, ss.12–14 (reserved legal activities)"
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
                "ns": "gb.law",
                "name": "electoral-register-update"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Electoral Commission: How to Update Your Electoral Registration"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Electoral Commission"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.electoralcommission.org.uk/i-am-a/voter/register-to-vote"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "Representation of the People Act 1983; Electoral Registration and Administration Act 2013"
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
                    "ns": "gb",
                    "name": "council-tax-address-change"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Council Tax Change of Address Notification"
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
                        "Notify your new local council within 14 days of moving; the old council will be notified automatically in many areas."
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
                          "ns": "gb",
                          "name": "local-council"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Local Council (Billing Department)"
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
                      "Council Tax change of address form (varies by council)",
                      "Online council tax address change portal"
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
                        "ns": "gb",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "gb",
                        "name": "council-tax-form-variant-by-council-unverified"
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
                        "ns": "gb.law",
                        "name": "local-government-act-1972"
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
                    "ns": "gb",
                    "name": "electoral-register-address-update"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Electoral Register Address Update"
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
                        "Update your electoral registration with your new local council as soon as possible after moving; you remain registered at your old address until you notify the change."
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
                          "ns": "gb",
                          "name": "local-council"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Local Council Electoral Registration Office"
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
                      "Electoral Register form of address change (online or paper)",
                      "Canvass form (if prompted by council)"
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
                        "ns": "gb",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "gb",
                        "name": "scotland-electoral-register-variation-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "gb",
                        "name": "northern-ireland-electoral-register-variation-unverified"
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
                        "ns": "gb.law",
                        "name": "local-government-act-1972"
                      },
                      {
                        "$edn": "kw",
                        "ns": "gb.law",
                        "name": "electoral-register-update"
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
                    "ns": "gb",
                    "name": "dvla-driving-licence-v5c-address-change"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "DVLA Driving Licence and V5C Vehicle Registration Address Change"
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
                        "Update your driving licence address with DVLA as soon as you move; update V5C vehicle registration with DVLA within 5 working days of moving."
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
                          "ns": "gb",
                          "name": "dvla"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Driver and Vehicle Licensing Agency (DVLA)"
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
                      "Online DVLA address change service",
                      "V62 (V5C vehicle registration change of address form)",
                      "D780 (driving licence address change form)"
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
                        "ns": "gb",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "gb",
                        "name": "northern-ireland-dva-not-dvla-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "gb",
                        "name": "dvla-form-number-current-verification-unverified"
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
                        "ns": "gb.law",
                        "name": "dvla-v5c-address-change"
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
                    "ns": "gb",
                    "name": "companies-house-registered-office-change"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Companies House Registered Office Address Change (Form AD01)"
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
                        14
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
                        "File Form AD01 with Companies House within 14 days of changing the registered office address."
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
                          "ns": "gb",
                          "name": "companies-house"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Companies House"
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
                      "Form AD01 (Change of Registered Office Address)"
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
                        "ns": "gb",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "gb",
                        "name": "scottish-registered-office-variation-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "gb",
                        "name": "northern-ireland-registered-office-variation-unverified"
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
                        "ns": "gb.law",
                        "name": "companies-act-2006"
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
                    "ns": "gb",
                    "name": "companies-house-confirmation-statement"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Companies House Confirmation Statement (Form CS01)"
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
                        "04-30"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "Confirmation statement must be filed within 14 days of the confirmation statement date (anniversary of incorporation or last filing); due date varies by company."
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
                          "ns": "gb",
                          "name": "companies-house"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Companies House"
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
                      "Form CS01 (Confirmation Statement)"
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
                        "ns": "gb",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "gb",
                        "name": "scottish-confirmation-statement-variation-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "gb",
                        "name": "northern-ireland-confirmation-statement-variation-unverified"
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
                        "ns": "gb.law",
                        "name": "companies-act-2006"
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
                    "ns": "gb",
                    "name": "hmrc-self-assessment-tax-return"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "HMRC Self Assessment Tax Return Filing"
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
                        "01-31"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "Paper Self Assessment returns must be filed by 31 January following the end of the tax year; online filing deadline is 31 May."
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
                          "ns": "gb",
                          "name": "hmrc"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "HM Revenue & Customs (HMRC)"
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
                      "SA100 (Self Assessment main return)",
                      "SA100-S (Self Assessment supplementary pages)",
                      "Online Self Assessment portal"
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
                        "ns": "gb",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "gb",
                        "name": "scotland-tax-year-variation-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "gb",
                        "name": "northern-ireland-tax-credit-variation-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "gb",
                        "name": "hmrc-form-number-current-verification-unverified"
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
                        "ns": "gb.law",
                        "name": "hmrc-self-assessment"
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
