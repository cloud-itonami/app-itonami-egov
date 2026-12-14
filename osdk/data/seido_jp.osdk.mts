// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: seido/jp.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "seido/jp.edn",
  "sourceSha256": "e91df175b59008a5d2f42a4906628ca6c515cc13873f71094fe7bf5822920d8e",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-14T15:42:53.259Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeidoJpRecord",
  "SeidoJpPackProceduresItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": "2025",
    "keyKind": "other",
    "localName": "2025",
    "osdkProperty": "prop2025",
    "occurrences": 2
  },
  {
    "ednKey": "2026",
    "keyKind": "other",
    "localName": "2026",
    "osdkProperty": "prop2026",
    "occurrences": 1
  },
  {
    "ednKey": "2027",
    "keyKind": "other",
    "localName": "2027",
    "osdkProperty": "prop2027",
    "occurrences": 1
  },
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
    "occurrences": 12
  },
  {
    "ednKey": ":api",
    "keyKind": "keyword",
    "localName": "api",
    "osdkProperty": "api",
    "occurrences": 20
  },
  {
    "ednKey": ":applies-when",
    "keyKind": "keyword",
    "localName": "applies-when",
    "osdkProperty": "appliesWhen",
    "occurrences": 12
  },
  {
    "ednKey": ":categories",
    "keyKind": "keyword",
    "localName": "categories",
    "osdkProperty": "categories",
    "occurrences": 1
  },
  {
    "ednKey": ":confirmed-on",
    "keyKind": "keyword",
    "localName": "confirmed-on",
    "osdkProperty": "confirmedOn",
    "occurrences": 6
  },
  {
    "ednKey": ":days",
    "keyKind": "keyword",
    "localName": "days",
    "osdkProperty": "days",
    "occurrences": 6
  },
  {
    "ednKey": ":deadline",
    "keyKind": "keyword",
    "localName": "deadline",
    "osdkProperty": "deadline",
    "occurrences": 12
  },
  {
    "ednKey": ":due-month-day",
    "keyKind": "keyword",
    "localName": "due-month-day",
    "osdkProperty": "dueMonthDay",
    "occurrences": 4
  },
  {
    "ednKey": ":electronic-books",
    "keyKind": "keyword",
    "localName": "electronic-books",
    "osdkProperty": "electronicBooks",
    "occurrences": 1
  },
  {
    "ednKey": ":electronic-transactions",
    "keyKind": "keyword",
    "localName": "electronic-transactions",
    "osdkProperty": "electronicTransactions",
    "occurrences": 1
  },
  {
    "ednKey": ":fixture",
    "keyKind": "keyword",
    "localName": "fixture",
    "osdkProperty": "fixture",
    "occurrences": 2
  },
  {
    "ednKey": ":forms",
    "keyKind": "keyword",
    "localName": "forms",
    "osdkProperty": "forms",
    "occurrences": 5
  },
  {
    "ednKey": ":in-force-from",
    "keyKind": "keyword",
    "localName": "in-force-from",
    "osdkProperty": "inForceFrom",
    "occurrences": 20
  },
  {
    "ednKey": ":issue",
    "keyKind": "keyword",
    "localName": "issue",
    "osdkProperty": "issue",
    "occurrences": 1
  },
  {
    "ednKey": ":issuer",
    "keyKind": "keyword",
    "localName": "issuer",
    "osdkProperty": "issuer",
    "occurrences": 32
  },
  {
    "ednKey": ":jp.cao/national-holidays-2026-2027",
    "keyKind": "keyword",
    "namespace": "jp.cao",
    "localName": "national-holidays-2026-2027",
    "osdkProperty": "jpCaoNationalHolidays20262027",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.fixture/city-a",
    "keyKind": "keyword",
    "namespace": "jp.fixture",
    "localName": "city-a",
    "osdkProperty": "jpFixtureCityA",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.fixture/city-b",
    "keyKind": "keyword",
    "namespace": "jp.fixture",
    "localName": "city-b",
    "osdkProperty": "jpFixtureCityB",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/administrative-holidays-1",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "administrative-holidays-1",
    "osdkProperty": "jpLawAdministrativeHolidays1",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/denshichobo-4",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "denshichobo-4",
    "osdkProperty": "jpLawDenshichobo4",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/denshichobo-7",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "denshichobo-7",
    "osdkProperty": "jpLawDenshichobo7",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/jumin-22",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "jumin-22",
    "osdkProperty": "jpLawJumin22",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/jumin-23",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "jumin-23",
    "osdkProperty": "jpLawJumin23",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/jumin-24",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "jumin-24",
    "osdkProperty": "jpLawJumin24",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/jumin-30-46",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "jumin-30-46",
    "osdkProperty": "jpLawJumin3046",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/kaisha-915",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "kaisha-915",
    "osdkProperty": "jpLawKaisha915",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/koseki-49",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "koseki-49",
    "osdkProperty": "jpLawKoseki49",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/koseki-86",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "koseki-86",
    "osdkProperty": "jpLawKoseki86",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/shohi-37",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "shohi-37",
    "osdkProperty": "jpLawShohi37",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/shohi-45",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "shohi-45",
    "osdkProperty": "jpLawShohi45",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/shotoku-120",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "shotoku-120",
    "osdkProperty": "jpLawShotoku120",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/shotoku-143",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "shotoku-143",
    "osdkProperty": "jpLawShotoku143",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/shotoku-144",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "shotoku-144",
    "osdkProperty": "jpLawShotoku144",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/tsusoku-10",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "tsusoku-10",
    "osdkProperty": "jpLawTsusoku10",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/tsusoku-18",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "tsusoku-18",
    "osdkProperty": "jpLawTsusoku18",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/tsusoku-19",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "tsusoku-19",
    "osdkProperty": "jpLawTsusoku19",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/tsusoku-rei-2",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "tsusoku-rei-2",
    "osdkProperty": "jpLawTsusokuRei2",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.law/zeirishi-52",
    "keyKind": "keyword",
    "namespace": "jp.law",
    "localName": "zeirishi-52",
    "osdkProperty": "jpLawZeirishi52",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.nta/blue-approval-a1-8",
    "keyKind": "keyword",
    "namespace": "jp.nta",
    "localName": "blue-approval-a1-8",
    "osdkProperty": "jpNtaBlueApprovalA18",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.nta/denshichobo-gaiyo",
    "keyKind": "keyword",
    "namespace": "jp.nta",
    "localName": "denshichobo-gaiyo",
    "osdkProperty": "jpNtaDenshichoboGaiyo",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.nta/denshichobo-tokusetsu",
    "keyKind": "keyword",
    "namespace": "jp.nta",
    "localName": "denshichobo-tokusetsu",
    "osdkProperty": "jpNtaDenshichoboTokusetsu",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.nta/e-tax",
    "keyKind": "keyword",
    "namespace": "jp.nta",
    "localName": "e-tax",
    "osdkProperty": "jpNtaETax",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.nta/election-holiday-r07",
    "keyKind": "keyword",
    "namespace": "jp.nta",
    "localName": "election-holiday-r07",
    "osdkProperty": "jpNtaElectionHolidayR07",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.nta/income-return-2025",
    "keyKind": "keyword",
    "namespace": "jp.nta",
    "localName": "income-return-2025",
    "osdkProperty": "jpNtaIncomeReturn2025",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.nta/invoice-2tokurei",
    "keyKind": "keyword",
    "namespace": "jp.nta",
    "localName": "invoice-2tokurei",
    "osdkProperty": "jpNtaInvoice2tokurei",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.nta/shohi-6505",
    "keyKind": "keyword",
    "namespace": "jp.nta",
    "localName": "shohi-6505",
    "osdkProperty": "jpNtaShohi6505",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.nta/shotoku-2020",
    "keyKind": "keyword",
    "namespace": "jp.nta",
    "localName": "shotoku-2020",
    "osdkProperty": "jpNtaShotoku2020",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.nta/shotoku-2070",
    "keyKind": "keyword",
    "namespace": "jp.nta",
    "localName": "shotoku-2070",
    "osdkProperty": "jpNtaShotoku2070",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.nta/simplified-election-d1-22",
    "keyKind": "keyword",
    "namespace": "jp.nta",
    "localName": "simplified-election-d1-22",
    "osdkProperty": "jpNtaSimplifiedElectionD122",
    "occurrences": 1
  },
  {
    "ednKey": ":jp.profession/zeirishi",
    "keyKind": "keyword",
    "namespace": "jp.profession",
    "localName": "zeirishi",
    "osdkProperty": "jpProfessionZeirishi",
    "occurrences": 1
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 12
  },
  {
    "ednKey": ":law-revision-id",
    "keyKind": "keyword",
    "localName": "law-revision-id",
    "osdkProperty": "lawRevisionId",
    "occurrences": 26
  },
  {
    "ednKey": ":mandatory?",
    "keyKind": "keyword",
    "localName": "mandatory?",
    "osdkProperty": "mandatory",
    "occurrences": 3
  },
  {
    "ednKey": ":moj-commercial-registry-ecert",
    "keyKind": "keyword",
    "localName": "moj-commercial-registry-ecert",
    "osdkProperty": "mojCommercialRegistryEcert",
    "occurrences": 1
  },
  {
    "ednKey": ":monopoly-scope",
    "keyKind": "keyword",
    "localName": "monopoly-scope",
    "osdkProperty": "monopolyScope",
    "occurrences": 1
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 7
  },
  {
    "ednKey": ":overview",
    "keyKind": "keyword",
    "localName": "overview",
    "osdkProperty": "overview",
    "occurrences": 1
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
    "ednKey": ":pack/electronic-preservation-requirements",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "electronic-preservation-requirements",
    "osdkProperty": "packElectronicPreservationRequirements",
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
    "ednKey": ":pack/related-apps",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "related-apps",
    "osdkProperty": "packRelatedApps",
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
    "ednKey": ":pack/tax-holidays",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "tax-holidays",
    "osdkProperty": "packTaxHolidays",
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
    "occurrences": 1
  },
  {
    "ednKey": ":procedure/id",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "id",
    "osdkProperty": "procedureId",
    "occurrences": 12
  },
  {
    "ednKey": ":procedure/title",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "title",
    "osdkProperty": "procedureTitle",
    "occurrences": 12
  },
  {
    "ednKey": ":repo",
    "keyKind": "keyword",
    "localName": "repo",
    "osdkProperty": "repo",
    "occurrences": 1
  },
  {
    "ednKey": ":retrieved-on",
    "keyKind": "keyword",
    "localName": "retrieved-on",
    "osdkProperty": "retrievedOn",
    "occurrences": 26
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
    "ednKey": ":scanner-storage",
    "keyKind": "keyword",
    "localName": "scanner-storage",
    "osdkProperty": "scannerStorage",
    "occurrences": 1
  },
  {
    "ednKey": ":scope",
    "keyKind": "keyword",
    "localName": "scope",
    "osdkProperty": "scope",
    "occurrences": 1
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 26
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 12
  },
  {
    "ednKey": ":start-month-day",
    "keyKind": "keyword",
    "localName": "start-month-day",
    "osdkProperty": "startMonthDay",
    "occurrences": 2
  },
  {
    "ednKey": ":statute",
    "keyKind": "keyword",
    "localName": "statute",
    "osdkProperty": "statute",
    "occurrences": 1
  },
  {
    "ednKey": ":statute-books-and-scanners",
    "keyKind": "keyword",
    "localName": "statute-books-and-scanners",
    "osdkProperty": "statuteBooksAndScanners",
    "occurrences": 1
  },
  {
    "ednKey": ":statute-electronic-transactions",
    "keyKind": "keyword",
    "localName": "statute-electronic-transactions",
    "osdkProperty": "statuteElectronicTransactions",
    "occurrences": 1
  },
  {
    "ednKey": ":subject",
    "keyKind": "keyword",
    "localName": "subject",
    "osdkProperty": "subject",
    "occurrences": 12
  },
  {
    "ednKey": ":submit-to",
    "keyKind": "keyword",
    "localName": "submit-to",
    "osdkProperty": "submitTo",
    "occurrences": 12
  },
  {
    "ednKey": ":summary",
    "keyKind": "keyword",
    "localName": "summary",
    "osdkProperty": "summary",
    "occurrences": 3
  },
  {
    "ednKey": ":tax/accounting-type",
    "keyKind": "keyword",
    "namespace": "tax",
    "localName": "accounting-type",
    "osdkProperty": "taxAccountingType",
    "occurrences": 2
  },
  {
    "ednKey": ":tax/category",
    "keyKind": "keyword",
    "namespace": "tax",
    "localName": "category",
    "osdkProperty": "taxCategory",
    "occurrences": 5
  },
  {
    "ednKey": ":tax/year-sources",
    "keyKind": "keyword",
    "namespace": "tax",
    "localName": "year-sources",
    "osdkProperty": "taxYearSources",
    "occurrences": 2
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 33
  },
  {
    "ednKey": ":unknowns",
    "keyKind": "keyword",
    "localName": "unknowns",
    "osdkProperty": "unknowns",
    "occurrences": 9
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 32
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeidoJpRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/jp.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/jp.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/jp.edn#root",
      "packId": ":jp/residence-and-corporate-address",
      "packVersion": "2026.12.07-1",
      "packJurisdiction": "[\":jp\"]",
      "packLanguage": ":ja",
      "packRequiresSubdivision": false,
      "packSubdivisions": "{\":jp.fixture/city-a\":{\":name\":\"架空市A（テスト用・実在しない）\",\":fixture\":true},\":jp.fixture/city-b\":{\":name\":\"架空市B（テスト用・実在しない）\",\":fixture\":true}}",
      "packCheckedOn": "2026-11-23",
      "packReviewBy": "2027-02-18",
      "reviewStatus": ":unreviewed",
      "reviewReviewer": "",
      "reviewReviewedOn": "",
      "packAutoSubmitAllowed": false,
      "packRelatedApps": "{\":moj-commercial-registry-ecert\":{\":repo\":\"cloud-itonami/app-itonami-touki\",\":issue\":\"AWAI-4436\",\":scope\":\"MOJ commercial registry electronic certificates & corporate registry filing\"}}",
      "packKnownGaps": "[\"実在市区町村ごとの窓口・独自様式は未収録（架空市A/Bのみ）\",\"会社法第916条（管轄外本店移転）と法務省商業登記電子証明書は cloud-itonami/app-itonami-touki (AWAI-4436) を参照\"]",
      "packTaxHolidays": "{\"2026\":[\"2026-01-01\",\"2026-01-12\",\"2026-02-11\",\"2026-02-23\",\"2026-03-20\",\"2026-04-29\",\"2026-05-03\",\"2026-05-04\",\"2026-05-05\",\"2026-05-06\",\"2026-07-20\",\"2026-08-11\",\"2026-09-21\",\"2026-09-22\",\"2026-09-23\",\"2026-10-12\",\"2026-11-03\",\"2026-11-23\"],\"2027\":[\"2027-01-01\",\"2027-01-11\",\"2027-02-11\",\"2027-02-23\",\"2027-03-21\",\"2027-03-22\",\"2027-04-29\",\"2027-05-03\",\"2027-05-04\",\"2027-05-05\",\"2027-07-19\",\"2027-08-11\",\"2027-09-20\",\"2027-09-23\",\"2027-10-11\",\"2027-11-03\",\"2027-11-23\"]}",
      "packRegulatedProfessions": "{\":jp.profession/zeirishi\":{\":statute\":\":jp.law/zeirishi-52\",\":title\":\"税理士業務の制限（税理士法 第52条）\",\":monopoly-scope\":[\":tax-representation\",\":tax-document-preparation\",\":tax-consultation\"],\":policy\":\"税務代理・税務書類作成・個別税務相談は行わない。本人が自ら行う申告手続の候補・期限・提出先の案内に限る。\"}}",
      "packElectronicPreservationRequirements": "{\":statute-books-and-scanners\":\":jp.law/denshichobo-4\",\":statute-electronic-transactions\":\":jp.law/denshichobo-7\",\":overview\":\"電子計算機を使用して作成する国税関係帳簿書類の保存方法等の特例に関する法律（電子帳簿保存法）に基づく概要\",\":categories\":{\":electronic-transactions\":{\":mandatory?\":true,\":summary\":\"電子取引（メール・クラウド等で授受したPDFの請求書・領収書等）は電子データのまま保存することが義務。紙保存への出力代替不可。真実性・可視性の確保が必要。\"},\":electronic-books\":{\":mandatory?\":false,\":summary\":\"最初からPC等で作成した国税関係帳簿書類のデータ保存は任意。優良電子帳簿は過少申告加算税の軽減等の特典あり。\"},\":scanner-storage\":{\":mandatory?\":false,\":summary\":\"紙で受領または作成した書類をスキャナ等で読み取って保存する制度（任意）。\"}}}",
      "packSources": "{\":jp.law/jumin-22\":{\":title\":\"住民基本台帳法 第22条（転入届）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/342AC0000000081\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_22\",\":law-revision-id\":\"342AC0000000081_20261024_508AC0000000066\",\":in-force-from\":\"2026-10-24\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"4fcd8ce5cb628859634e33ac4c64fe14c2a9f768caf7a72d4395ed83d21ccd2b\"},\":jp.law/jumin-23\":{\":title\":\"住民基本台帳法 第23条（転居届）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/342AC0000000081\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_23\",\":law-revision-id\":\"342AC0000000081_20261024_508AC0000000066\",\":in-force-from\":\"2026-10-24\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"04a5056658bf91d0d65e169f9afd340854aa8460ed8b22baa8fd98926094cb1f\"},\":jp.law/jumin-24\":{\":title\":\"住民基本台帳法 第24条（転出届）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/342AC0000000081\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_24\",\":law-revision-id\":\"342AC0000000081_20261024_508AC0000000066\",\":in-force-from\":\"2026-10-24\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"0b2692450e352983aa517f667e46c6935e206468b3cec92c735ef306121570da\"},\":jp.law/kaisha-915\":{\":title\":\"会社法 第915条（変更の登記）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/417AC0000000086\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/417AC0000000086?law_full_text_format=json&elm=MainProvision-Article_915\",\":law-revision-id\":\"417AC0000000086_20260812_508AC0000000064\",\":in-force-from\":\"2026-08-12\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"48bdca4c76f3685e4463760d511a9cb9aae5d5c981d6b4ee03b57501aab6321a\"},\":jp.law/koseki-49\":{\":title\":\"戸籍法 第49条（出生届）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/322AC0000000224\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/322AC0000000224?law_full_text_format=json&elm=MainProvision-Article_49\",\":law-revision-id\":\"322AC0000000224_20260903_508AC0000000027\",\":in-force-from\":\"2026-09-03\",\":retrieved-on\":\"2026-11-23\",\":sha256\":\"e160c11b1cdd57d3113d127890dbcdba1c0ad17a64107004594f4f65fbbb13e2\"},\":jp.law/koseki-86\":{\":title\":\"戸籍法 第86条（死亡届）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/322AC0000000224\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/322AC0000000224?law_full_text_format=json&elm=MainProvision-Article_86\",\":law-revision-id\":\"322AC0000000224_20260903_508AC0000000027\",\":in-force-from\":\"2026-09-03\",\":retrieved-on\":\"2026-11-23\",\":sha256\":\"b559e46a2c690b4c5c6844d7d841eb551a8d05dcb05f4f42e2bc8cc36c5e4ff8\"},\":jp.law/jumin-30-46\":{\":title\":\"住民基本台帳法 第30条の46（中長期在留者等が住所を定めた場合の転入届の特例）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/342AC0000000081\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_30_46\",\":law-revision-id\":\"342AC0000000081_20261024_508AC0000000066\",\":in-force-from\":\"2026-10-24\",\":retrieved-on\":\"2026-11-23\",\":sha256\":\"360bbb25492b5af0a2ef64775bdc22b7ee33bcff6b84e408be06d973df5966f4\"},\":jp.law/shotoku-120\":{\":title\":\"所得税法 第120条（確定所得申告）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/340AC0000000033\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/340AC0000000033?law_full_text_format=json&elm=MainProvision-Article_120\",\":law-revision-id\":\"340AC0000000033_20261001_507AC0000000070\",\":in-force-from\":\"2026-10-01\",\":retrieved-on\":\"2026-11-26\",\":sha256\":\"fb6e7acb23339be99b6198346e43c38fab24faa34c7d40f42e65b73df1218332\"},\":jp.law/shotoku-143\":{\":title\":\"所得税法 第143条（青色申告）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/340AC0000000033\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/340AC0000000033?law_full_text_format=json&elm=MainProvision-Article_143\",\":law-revision-id\":\"340AC0000000033_20261001_507AC0000000070\",\":in-force-from\":\"2026-10-01\",\":retrieved-on\":\"2026-11-26\",\":sha256\":\"af4d77b60c4b7eef4887ade597d097fbfeae7b734441fc8dcce09215f5ed4385\"},\":jp.law/shotoku-144\":{\":title\":\"所得税法 第144条（青色申告の承認の申請）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/340AC0000000033\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/340AC0000000033?law_full_text_format=json&elm=MainProvision-Article_144\",\":law-revision-id\":\"340AC0000000033_20261001_507AC0000000070\",\":in-force-from\":\"2026-10-01\",\":retrieved-on\":\"2026-11-26\",\":sha256\":\"c367f3ca523c4006a4151b544578b10644a91e68733c87ede1c30428b1fe6a4d\"},\":jp.law/tsusoku-10\":{\":title\":\"国税通則法 第10条（期間の計算及び期限の特例）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/337AC0000000066\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/337AC0000000066?law_full_text_format=json&elm=MainProvision-Article_10\",\":law-revision-id\":\"337AC0000000066_20261101_507AC0000000013\",\":in-force-from\":\"2026-11-01\",\":retrieved-on\":\"2026-11-26\",\":sha256\":\"5a54b4cb4496e92b4a5cb1d2c032ea0095992f2e20fa464a7478fd9c6978d99e\"},\":jp.law/tsusoku-rei-2\":{\":title\":\"国税通則法施行令 第2条（期限の特例）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/337CO0000000135\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/337CO0000000135?law_full_text_format=json&elm=MainProvision-Article_2\",\":law-revision-id\":\"337CO0000000135_20260401_507CO0000000126\",\":in-force-from\":\"2026-04-01\",\":retrieved-on\":\"2026-12-07\",\":sha256\":\"f77863d66e24743e51a3bc282fed48062e514e4f4aec7e60bf7012337bc75395\"},\":jp.law/administrative-holidays-1\":{\":title\":\"行政機関の休日に関する法律 第1条\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/363AC0000000091\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/363AC0000000091?law_full_text_format=json&elm=MainProvision-Article_1\",\":law-revision-id\":\"363AC0000000091_19920501_404AC0000000028\",\":in-force-from\":\"1992-05-01\",\":retrieved-on\":\"2026-12-07\",\":sha256\":\"e672788f2274f27dbe9227346580b7c8e65311bfa5312e137dd511e5cfa9fed0\"},\":jp.cao/national-holidays-2026-2027\":{\":title\":\"国民の祝日 CSV（2026・2027年分を使用）\",\":issuer\":\"内閣府\",\":url\":\"https://www8.cao.go.jp/chosei/shukujitsu/syukujitsu.csv\",\":law-revision-id\":\":not-applicable\",\":retrieved-on\":\"2026-12-07\",\":sha256\":\"cec37a743c96995cdb9cb52b685c9003634682a9b0e1a640a6b9b96881fe964a\"},\":jp.law/tsusoku-18\":{\":title\":\"国税通則法 第18条（期限後申告）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/337AC0000000066\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/337AC0000000066?law_full_text_format=json&elm=MainProvision-Article_18\",\":law-revision-id\":\"337AC0000000066_20261101_507AC0000000013\",\":in-force-from\":\"2026-11-01\",\":retrieved-on\":\"2026-11-26\",\":sha256\":\"9d90ce3f2b37fe45d2fd64bed0db1025a1d1e3f794108457e1184ecee854579b\"},\":jp.law/tsusoku-19\":{\":title\":\"国税通則法 第19条（修正申告）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/337AC0000000066\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/337AC0000000066?law_full_text_format=json&elm=MainProvision-Article_19\",\":law-revision-id\":\"337AC0000000066_20261101_507AC0000000013\",\":in-force-from\":\"2026-11-01\",\":retrieved-on\":\"2026-11-26\",\":sha256\":\"211522492b86d5da1586dacf825de6660b8d5c2f197713ad0c2d2c21db694d4c\"},\":jp.law/shohi-45\":{\":title\":\"消費税法 第45条（確定申告）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/363AC0000000108\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/363AC0000000108?law_full_text_format=json&elm=MainProvision-Article_45\",\":law-revision-id\":\"363AC0000000108_20261101_507AC0000000013\",\":in-force-from\":\"2026-11-01\",\":retrieved-on\":\"2026-11-26\",\":sha256\":\"be538bd3d7b412b6c23046a374bed7ef4e3ba593cb8122c54deb2ddbc578c92e\"},\":jp.law/shohi-37\":{\":title\":\"消費税法 第37条（中小事業者の仕入れに係る消費税額の控除の特例）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/363AC0000000108\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/363AC0000000108?law_full_text_format=json&elm=MainProvision-Article_37\",\":law-revision-id\":\"363AC0000000108_20261101_507AC0000000013\",\":in-force-from\":\"2026-11-01\",\":retrieved-on\":\"2026-11-26\",\":sha256\":\"737af1455c25634b365af587edba1f9a6c261df942702c8a2db812d4f006cc87\"},\":jp.law/zeirishi-52\":{\":title\":\"税理士法 第52条（税理士業務の制限）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/326AC1000000237\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/326AC1000000237?law_full_text_format=json&elm=MainProvision-Article_52\",\":law-revision-id\":\"326AC1000000237_20251001_505AC0000000053\",\":in-force-from\":\"2025-10-01\",\":retrieved-on\":\"2026-11-26\",\":sha256\":\"4539b86b8973efff65b555cafa1b54a01738cc8367f6d6c62caef3331903a06e\"},\":jp.law/denshichobo-4\":{\":title\":\"電子計算機を使用して作成する国税関係帳簿書類の保存方法等の特例に関する法律 第4条（国税関係帳簿書類の電磁的記録による保存等）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/410AC0000000025\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/410AC0000000025?law_full_text_format=json&elm=MainProvision-Article_4\",\":law-revision-id\":\"410AC0000000025_20250401_507AC0000000013\",\":in-force-from\":\"2025-04-01\",\":retrieved-on\":\"2026-11-26\",\":sha256\":\"96b1c05f68565478099ac6c1ca3dc5b4ae8e5d349b4abe078120342716cad94c\"},\":jp.law/denshichobo-7\":{\":title\":\"電子計算機を使用して作成する国税関係帳簿書類の保存方法等の特例に関する法律 第7条（電子取引の取引情報に係る電磁的記録の保存）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/410AC0000000025\",\":api\":\"https://laws.e-gov.go.jp/api/2/law_data/410AC0000000025?law_full_text_format=json&elm=MainProvision-Article_7\",\":law-revision-id\":\"410AC0000000025_20250401_507AC0000000013\",\":in-force-from\":\"2025-04-01\",\":retrieved-on\":\"2026-11-26\",\":sha256\":\"9e80d1292ea6c467761cf815d6a8fcf88bf3603c6fd05537be206907ca42bd06\"},\":jp.nta/shotoku-2020\":{\":title\":\"No.2020 確定申告｜国税庁\",\":issuer\":\"国税庁（National Tax Agency Japan）\",\":url\":\"https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2020.htm\",\":confirmed-on\":\"2026-11-26\"},\":jp.nta/shotoku-2070\":{\":title\":\"No.2070 青色申告制度｜国税庁\",\":issuer\":\"国税庁（National Tax Agency Japan）\",\":url\":\"https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2070.htm\",\":confirmed-on\":\"2026-11-26\"},\":jp.nta/shohi-6505\":{\":title\":\"No.6505 簡易課税制度｜国税庁\",\":issuer\":\"国税庁（National Tax Agency Japan）\",\":url\":\"https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6505.htm\",\":law-revision-id\":\":not-applicable\",\":retrieved-on\":\"2026-12-07\",\":sha256\":\"68f108c84050c27ae52dcb41b88999ff3ceeeb21cebbd5068c197e7ac1d555e9\"},\":jp.nta/blue-approval-a1-8\":{\":title\":\"A1-8 所得税の青色申告承認申請手続\",\":issuer\":\"国税庁\",\":url\":\"https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shinkoku/annai/09.htm\",\":law-revision-id\":\":not-applicable\",\":retrieved-on\":\"2026-12-07\",\":sha256\":\"c9133cca3a85ca4ae7d4061e6b290df0273a46a76dec4965792dca370d0e9189\"},\":jp.nta/simplified-election-d1-22\":{\":title\":\"D1-22 消費税簡易課税制度選択届出手続\",\":issuer\":\"国税庁\",\":url\":\"https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shohi/annai/1461_13.htm\",\":law-revision-id\":\":not-applicable\",\":retrieved-on\":\"2026-12-07\",\":sha256\":\"5ebfe85eac5d7c462389b9bc904494d522a4179303700c57fd552859fa8e70e9\"},\":jp.nta/election-holiday-r07\":{\":title\":\"消費税の各種届出書（令和7年分）注6\",\":issuer\":\"国税庁\",\":url\":\"https://www.keisan.nta.go.jp/r7yokuaru/shohizei/shohizeishikumi/kihonshikumi/todokedesho.html\",\":law-revision-id\":\":not-applicable\",\":retrieved-on\":\"2026-12-07\",\":sha256\":\"a083a12cfb3a2fae13eefeee069aba9b455b3106d73a4796d1fc45d795b67c49\"},\":jp.nta/income-return-2025\":{\":title\":\"令和7年分の所得税等の確定申告期間（国税庁メールマガジン第248号）\",\":issuer\":\"国税庁\",\":url\":\"https://www.nta.go.jp/merumaga/backnumber/2026/26_2.htm\",\":law-revision-id\":\":not-applicable\",\":retrieved-on\":\"2026-12-07\",\":sha256\":\"ed93c1c8d52555901b3773a07ea88234a3ec030978b7b4044bbaed10a3be1bbb\"},\":jp.nta/invoice-2tokurei\":{\":title\":\"２割特例 特設ページ｜国税庁\",\":issuer\":\"国税庁（National Tax Agency Japan）\",\":url\":\"https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/invoice_2tokurei.htm\",\":confirmed-on\":\"2026-11-26\"},\":jp.nta/e-tax\":{\":title\":\"【e-Tax】国税電子申告・納税システム(イータックス)\",\":issuer\":\"国税庁（National Tax Agency Japan）\",\":url\":\"https://www.e-tax.nta.go.jp/\",\":confirmed-on\":\"2026-11-26\"},\":jp.nta/denshichobo-tokusetsu\":{\":title\":\"電子帳簿等保存制度特設サイト｜国税庁\",\":issuer\":\"国税庁（National Tax Agency Japan）\",\":url\":\"https://www.nta.go.jp/law/joho-zeikaishaku/sonota/jirei/tokusetsu/index.htm\",\":confirmed-on\":\"2026-11-26\"},\":jp.nta/denshichobo-gaiyo\":{\":title\":\"電子帳簿保存法の概要｜国税庁\",\":issuer\":\"国税庁（National Tax Agency Japan）\",\":url\":\"https://www.nta.go.jp/law/joho-zeikaishaku/sonota/jirei/02.htm\",\":confirmed-on\":\"2026-11-26\"}}",
      "packProcedures": "[{\":procedure/id\":\":jp/tenshutsu-todoke\",\":procedure/title\":\"転出届\",\":subject\":\":person\",\":applies-when\":\":move-between-municipalities\",\":deadline\":{\":kind\":\":before\",\":anchor\":\":moved-on\"},\":submit-to\":\":from-municipality\",\":sources\":[\":jp.law/jumin-24\"]},{\":procedure/id\":\":jp/tennyu-todoke\",\":procedure/title\":\"転入届\",\":subject\":\":person\",\":applies-when\":\":move-between-municipalities\",\":deadline\":{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"},\":submit-to\":\":to-municipality\",\":sources\":[\":jp.law/jumin-22\"]},{\":procedure/id\":\":jp/tenkyo-todoke\",\":procedure/title\":\"転居届\",\":subject\":\":person\",\":applies-when\":\":move-within-municipality\",\":deadline\":{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"},\":submit-to\":\":to-municipality\",\":sources\":[\":jp.law/jumin-23\"]},{\":procedure/id\":\":jp/honten-iten-toki\",\":procedure/title\":\"本店移転の変更登記\",\":subject\":\":kabushiki-kaisha\",\":applies-when\":\":head-office-move\",\":deadline\":{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"},\":submit-to\":\":registry-office\",\":unknowns\":[\":jp/honten-iten-across-registry-offices\"],\":sources\":[\":jp.law/kaisha-915\"]},{\":procedure/id\":\":jp/shusshin-todoke\",\":procedure/title\":\"出生届\",\":subject\":\":person\",\":applies-when\":\":birth\",\":deadline\":{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":born-on\"},\":submit-to\":\":to-municipality\",\":unknowns\":[\":jp/birth-abroad-3-month-period-not-encoded\"],\":sources\":[\":jp.law/koseki-49\"]},{\":procedure/id\":\":jp/shibou-todoke\",\":procedure/title\":\"死亡届\",\":subject\":\":person\",\":applies-when\":\":death\",\":deadline\":{\":kind\":\":within-days\",\":days\":7,\":anchor\":\":died-on\"},\":submit-to\":\":to-municipality\",\":unknowns\":[\":jp/death-abroad-period-not-encoded\",\":jp/death-deadline-anchor-is-knowledge-date\"],\":sources\":[\":jp.law/koseki-86\"]},{\":procedure/id\":\":jp/gaikokujin-tennyu-todoke\",\":procedure/title\":\"外国人住民転入届（中長期在留者等）\",\":subject\":\":person\",\":applies-when\":\":foreign-resident-move\",\":deadline\":{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"},\":submit-to\":\":to-municipality\",\":unknowns\":[\":jp/foreign-resident-category-table-not-encoded\"],\":sources\":[\":jp.law/jumin-30-46\"]},{\":procedure/id\":\":jp/shotoku-kakutei-shinkoku-aoiro\",\":procedure/title\":\"所得税確定申告（青色申告）\",\":subject\":\":person\",\":applies-when\":[\":tax-return\",\":aoiro-tax-return\"],\":tax/category\":\":income-tax\",\":tax/accounting-type\":\":blue\",\":forms\":[\"所得税確定申告書（第一表・第二表）\",\"青色申告決算書（一般用）\"],\":deadline\":{\":kind\":\":statutory-period\",\":anchor\":\":tax-year\",\":start-month-day\":\"02-16\",\":due-month-day\":\"03-15\"},\":submit-to\":{\":agency\":\":jp/tax-office\",\":name\":\"所轄税務署\"},\":unknowns\":[\":jp/income-deduction-eligibility\",\":jp/e-tax-or-paper-method\",\":jp/tax-accountant-involvement\"],\":sources\":[\":jp.law/shotoku-120\",\":jp.law/shotoku-143\",\":jp.law/tsusoku-10\",\":jp.nta/shotoku-2020\",\":jp.nta/shotoku-2070\",\":jp.law/zeirishi-52\",\":jp.law/denshichobo-7\",\":jp.law/tsusoku-rei-2\",\":jp.law/administrative-holidays-1\",\":jp.cao/national-holidays-2026-2027\"],\":tax/year-sources\":{\"2025\":[\":jp.nta/income-return-2025\"]}},{\":procedure/id\":\":jp/shotoku-kakutei-shinkoku-shiroiro\",\":procedure/title\":\"所得税確定申告（白色申告）\",\":subject\":\":person\",\":applies-when\":[\":tax-return\",\":shiroiro-tax-return\"],\":tax/category\":\":income-tax\",\":tax/accounting-type\":\":white\",\":forms\":[\"所得税確定申告書（第一表・第二表）\",\"収支内訳書（一般用）\"],\":deadline\":{\":kind\":\":statutory-period\",\":anchor\":\":tax-year\",\":start-month-day\":\"02-16\",\":due-month-day\":\"03-15\"},\":submit-to\":{\":agency\":\":jp/tax-office\",\":name\":\"所轄税務署\"},\":unknowns\":[\":jp/income-deduction-eligibility\",\":jp/e-tax-or-paper-method\",\":jp/tax-accountant-involvement\"],\":sources\":[\":jp.law/shotoku-120\",\":jp.law/tsusoku-10\",\":jp.nta/shotoku-2020\",\":jp.law/zeirishi-52\",\":jp.law/denshichobo-7\",\":jp.law/tsusoku-rei-2\",\":jp.law/administrative-holidays-1\",\":jp.cao/national-holidays-2026-2027\"],\":tax/year-sources\":{\"2025\":[\":jp.nta/income-return-2025\"]}},{\":procedure/id\":\":jp/aoiro-shinkoku-shonin-shinsei\",\":procedure/title\":\"所得税の青色申告承認申請手続\",\":subject\":\":person\",\":applies-when\":[\":tax-return\",\":aoiro-application\"],\":tax/category\":\":income-tax-approval\",\":forms\":[\"所得税の青色申告承認申請書\"],\":deadline\":{\":kind\":\":blue-approval\",\":anchor\":\":blue-application-year\",\":due-month-day\":\"03-15\"},\":submit-to\":{\":agency\":\":jp/tax-office\",\":name\":\"所轄税務署\"},\":unknowns\":[\":jp/blue-approval-exceptional-timing-not-encoded\"],\":sources\":[\":jp.law/shotoku-144\",\":jp.nta/blue-approval-a1-8\",\":jp.law/zeirishi-52\",\":jp.law/tsusoku-10\",\":jp.law/tsusoku-rei-2\",\":jp.law/administrative-holidays-1\",\":jp.cao/national-holidays-2026-2027\"]},{\":procedure/id\":\":jp/shohi-kakutei-shinkoku\",\":procedure/title\":\"消費税確定申告（個人事業者）\",\":subject\":\":person\",\":applies-when\":[\":tax-return\",\":consumption-tax-return\"],\":tax/category\":\":consumption-tax\",\":forms\":[\"消費税及び地方消費税確定申告書\",\"付表\"],\":deadline\":{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"03-31\"},\":submit-to\":{\":agency\":\":jp/tax-office\",\":name\":\"所轄税務署\"},\":unknowns\":[\":jp/consumption-tax-calculation-method\",\":jp/invoice-registration-status\"],\":sources\":[\":jp.law/shohi-45\",\":jp.law/tsusoku-10\",\":jp.law/shohi-37\",\":jp.nta/shohi-6505\",\":jp.nta/invoice-2tokurei\",\":jp.law/zeirishi-52\",\":jp.law/denshichobo-7\",\":jp.law/tsusoku-rei-2\",\":jp.law/administrative-holidays-1\",\":jp.cao/national-holidays-2026-2027\"]},{\":procedure/id\":\":jp/kani-kazei-sentaku-todoke\",\":procedure/title\":\"消費税簡易課税制度選択届出手続\",\":subject\":\":person\",\":applies-when\":[\":tax-return\",\":simplified-tax-selection\"],\":tax/category\":\":consumption-tax-selection\",\":forms\":[\"消費税簡易課税制度選択届出書\"],\":deadline\":{\":kind\":\":simplified-election\",\":anchor\":\":intended-period-start\"},\":submit-to\":{\":agency\":\":jp/tax-office\",\":name\":\"所轄税務署\"},\":unknowns\":[\":jp/base-period-sales-under-50m-yen-not-verified\",\":jp/simplified-election-exceptional-timing-not-encoded\"],\":sources\":[\":jp.law/shohi-37\",\":jp.nta/shohi-6505\",\":jp.nta/simplified-election-d1-22\",\":jp.nta/election-holiday-r07\",\":jp.law/zeirishi-52\"]}]"
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/jp.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[0]",
      "procedureId": ":jp/tenshutsu-todoke",
      "procedureTitle": "転出届",
      "subject": ":person",
      "appliesWhen": ":move-between-municipalities",
      "deadline": "{\":kind\":\":before\",\":anchor\":\":moved-on\"}",
      "submitTo": ":from-municipality",
      "sources": "[\":jp.law/jumin-24\"]"
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[1]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/jp.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[1]",
      "procedureId": ":jp/tennyu-todoke",
      "procedureTitle": "転入届",
      "subject": ":person",
      "appliesWhen": ":move-between-municipalities",
      "deadline": "{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"}",
      "submitTo": ":to-municipality",
      "sources": "[\":jp.law/jumin-22\"]"
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[2]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/jp.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[2]",
      "procedureId": ":jp/tenkyo-todoke",
      "procedureTitle": "転居届",
      "subject": ":person",
      "appliesWhen": ":move-within-municipality",
      "deadline": "{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"}",
      "submitTo": ":to-municipality",
      "sources": "[\":jp.law/jumin-23\"]"
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[3]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/jp.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[3]",
      "procedureId": ":jp/honten-iten-toki",
      "procedureTitle": "本店移転の変更登記",
      "subject": ":kabushiki-kaisha",
      "appliesWhen": ":head-office-move",
      "deadline": "{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"}",
      "submitTo": ":registry-office",
      "sources": "[\":jp.law/kaisha-915\"]",
      "unknowns": "[\":jp/honten-iten-across-registry-offices\"]"
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[4]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/jp.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[4]",
      "procedureId": ":jp/shusshin-todoke",
      "procedureTitle": "出生届",
      "subject": ":person",
      "appliesWhen": ":birth",
      "deadline": "{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":born-on\"}",
      "submitTo": ":to-municipality",
      "sources": "[\":jp.law/koseki-49\"]",
      "unknowns": "[\":jp/birth-abroad-3-month-period-not-encoded\"]"
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[5]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/jp.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[5]",
      "procedureId": ":jp/shibou-todoke",
      "procedureTitle": "死亡届",
      "subject": ":person",
      "appliesWhen": ":death",
      "deadline": "{\":kind\":\":within-days\",\":days\":7,\":anchor\":\":died-on\"}",
      "submitTo": ":to-municipality",
      "sources": "[\":jp.law/koseki-86\"]",
      "unknowns": "[\":jp/death-abroad-period-not-encoded\",\":jp/death-deadline-anchor-is-knowledge-date\"]"
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[6]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/jp.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[6]",
      "procedureId": ":jp/gaikokujin-tennyu-todoke",
      "procedureTitle": "外国人住民転入届（中長期在留者等）",
      "subject": ":person",
      "appliesWhen": ":foreign-resident-move",
      "deadline": "{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"}",
      "submitTo": ":to-municipality",
      "sources": "[\":jp.law/jumin-30-46\"]",
      "unknowns": "[\":jp/foreign-resident-category-table-not-encoded\"]"
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[7]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/jp.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[7]",
      "procedureId": ":jp/shotoku-kakutei-shinkoku-aoiro",
      "procedureTitle": "所得税確定申告（青色申告）",
      "subject": ":person",
      "appliesWhen": "[\":tax-return\",\":aoiro-tax-return\"]",
      "deadline": "{\":kind\":\":statutory-period\",\":anchor\":\":tax-year\",\":start-month-day\":\"02-16\",\":due-month-day\":\"03-15\"}",
      "submitTo": "{\":agency\":\":jp/tax-office\",\":name\":\"所轄税務署\"}",
      "sources": "[\":jp.law/shotoku-120\",\":jp.law/shotoku-143\",\":jp.law/tsusoku-10\",\":jp.nta/shotoku-2020\",\":jp.nta/shotoku-2070\",\":jp.law/zeirishi-52\",\":jp.law/denshichobo-7\",\":jp.law/tsusoku-rei-2\",\":jp.law/administrative-holidays-1\",\":jp.cao/national-holidays-2026-2027\"]",
      "unknowns": "[\":jp/income-deduction-eligibility\",\":jp/e-tax-or-paper-method\",\":jp/tax-accountant-involvement\"]",
      "taxCategory": ":income-tax",
      "taxAccountingType": ":blue",
      "forms": "[\"所得税確定申告書（第一表・第二表）\",\"青色申告決算書（一般用）\"]",
      "taxYearSources": "{\"2025\":[\":jp.nta/income-return-2025\"]}"
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[8]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/jp.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[8]",
      "procedureId": ":jp/shotoku-kakutei-shinkoku-shiroiro",
      "procedureTitle": "所得税確定申告（白色申告）",
      "subject": ":person",
      "appliesWhen": "[\":tax-return\",\":shiroiro-tax-return\"]",
      "deadline": "{\":kind\":\":statutory-period\",\":anchor\":\":tax-year\",\":start-month-day\":\"02-16\",\":due-month-day\":\"03-15\"}",
      "submitTo": "{\":agency\":\":jp/tax-office\",\":name\":\"所轄税務署\"}",
      "sources": "[\":jp.law/shotoku-120\",\":jp.law/tsusoku-10\",\":jp.nta/shotoku-2020\",\":jp.law/zeirishi-52\",\":jp.law/denshichobo-7\",\":jp.law/tsusoku-rei-2\",\":jp.law/administrative-holidays-1\",\":jp.cao/national-holidays-2026-2027\"]",
      "unknowns": "[\":jp/income-deduction-eligibility\",\":jp/e-tax-or-paper-method\",\":jp/tax-accountant-involvement\"]",
      "taxCategory": ":income-tax",
      "taxAccountingType": ":white",
      "forms": "[\"所得税確定申告書（第一表・第二表）\",\"収支内訳書（一般用）\"]",
      "taxYearSources": "{\"2025\":[\":jp.nta/income-return-2025\"]}"
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[9]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/jp.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[9]",
      "procedureId": ":jp/aoiro-shinkoku-shonin-shinsei",
      "procedureTitle": "所得税の青色申告承認申請手続",
      "subject": ":person",
      "appliesWhen": "[\":tax-return\",\":aoiro-application\"]",
      "deadline": "{\":kind\":\":blue-approval\",\":anchor\":\":blue-application-year\",\":due-month-day\":\"03-15\"}",
      "submitTo": "{\":agency\":\":jp/tax-office\",\":name\":\"所轄税務署\"}",
      "sources": "[\":jp.law/shotoku-144\",\":jp.nta/blue-approval-a1-8\",\":jp.law/zeirishi-52\",\":jp.law/tsusoku-10\",\":jp.law/tsusoku-rei-2\",\":jp.law/administrative-holidays-1\",\":jp.cao/national-holidays-2026-2027\"]",
      "unknowns": "[\":jp/blue-approval-exceptional-timing-not-encoded\"]",
      "taxCategory": ":income-tax-approval",
      "forms": "[\"所得税の青色申告承認申請書\"]"
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[10]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/jp.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[10]",
      "procedureId": ":jp/shohi-kakutei-shinkoku",
      "procedureTitle": "消費税確定申告（個人事業者）",
      "subject": ":person",
      "appliesWhen": "[\":tax-return\",\":consumption-tax-return\"]",
      "deadline": "{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"03-31\"}",
      "submitTo": "{\":agency\":\":jp/tax-office\",\":name\":\"所轄税務署\"}",
      "sources": "[\":jp.law/shohi-45\",\":jp.law/tsusoku-10\",\":jp.law/shohi-37\",\":jp.nta/shohi-6505\",\":jp.nta/invoice-2tokurei\",\":jp.law/zeirishi-52\",\":jp.law/denshichobo-7\",\":jp.law/tsusoku-rei-2\",\":jp.law/administrative-holidays-1\",\":jp.cao/national-holidays-2026-2027\"]",
      "unknowns": "[\":jp/consumption-tax-calculation-method\",\":jp/invoice-registration-status\"]",
      "taxCategory": ":consumption-tax",
      "forms": "[\"消費税及び地方消費税確定申告書\",\"付表\"]"
    }
  },
  {
    "objectApiName": "SeidoJpPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[11]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/jp.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/jp.edn#:pack/procedures[11]",
      "procedureId": ":jp/kani-kazei-sentaku-todoke",
      "procedureTitle": "消費税簡易課税制度選択届出手続",
      "subject": ":person",
      "appliesWhen": "[\":tax-return\",\":simplified-tax-selection\"]",
      "deadline": "{\":kind\":\":simplified-election\",\":anchor\":\":intended-period-start\"}",
      "submitTo": "{\":agency\":\":jp/tax-office\",\":name\":\"所轄税務署\"}",
      "sources": "[\":jp.law/shohi-37\",\":jp.nta/shohi-6505\",\":jp.nta/simplified-election-d1-22\",\":jp.nta/election-holiday-r07\",\":jp.law/zeirishi-52\"]",
      "unknowns": "[\":jp/base-period-sales-under-50m-yen-not-verified\",\":jp/simplified-election-exceptional-timing-not-encoded\"]",
      "taxCategory": ":consumption-tax-selection",
      "forms": "[\"消費税簡易課税制度選択届出書\"]"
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
          "ns": "jp",
          "name": "residence-and-corporate-address"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "version"
        },
        "2026.12.07-1"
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
              "name": "jp"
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
          "name": "ja"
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
          "name": "subdivisions"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "jp.fixture",
                "name": "city-a"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "架空市A（テスト用・実在しない）"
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
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.fixture",
                "name": "city-b"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "架空市B（テスト用・実在しない）"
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
        "2026-11-23"
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "review-by"
        },
        "2027-02-18"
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
          "ns": "pack",
          "name": "auto-submit-allowed"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "related-apps"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "moj-commercial-registry-ecert"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "repo"
                    },
                    "cloud-itonami/app-itonami-touki"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issue"
                    },
                    "AWAI-4436"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "scope"
                    },
                    "MOJ commercial registry electronic certificates & corporate registry filing"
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
            "実在市区町村ごとの窓口・独自様式は未収録（架空市A/Bのみ）",
            "会社法第916条（管轄外本店移転）と法務省商業登記電子証明書は cloud-itonami/app-itonami-touki (AWAI-4436) を参照"
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "tax-holidays"
        },
        {
          "$edn": "map",
          "entries": [
            [
              2026,
              {
                "$edn": "set",
                "items": [
                  "2026-01-01",
                  "2026-01-12",
                  "2026-02-11",
                  "2026-02-23",
                  "2026-03-20",
                  "2026-04-29",
                  "2026-05-03",
                  "2026-05-04",
                  "2026-05-05",
                  "2026-05-06",
                  "2026-07-20",
                  "2026-08-11",
                  "2026-09-21",
                  "2026-09-22",
                  "2026-09-23",
                  "2026-10-12",
                  "2026-11-03",
                  "2026-11-23"
                ]
              }
            ],
            [
              2027,
              {
                "$edn": "set",
                "items": [
                  "2027-01-01",
                  "2027-01-11",
                  "2027-02-11",
                  "2027-02-23",
                  "2027-03-21",
                  "2027-03-22",
                  "2027-04-29",
                  "2027-05-03",
                  "2027-05-04",
                  "2027-05-05",
                  "2027-07-19",
                  "2027-08-11",
                  "2027-09-20",
                  "2027-09-23",
                  "2027-10-11",
                  "2027-11-03",
                  "2027-11-23"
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
          "name": "regulated-professions"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "jp.profession",
                "name": "zeirishi"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "statute"
                    },
                    {
                      "$edn": "kw",
                      "ns": "jp.law",
                      "name": "zeirishi-52"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "税理士業務の制限（税理士法 第52条）"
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
                          "name": "tax-document-preparation"
                        },
                        {
                          "$edn": "kw",
                          "name": "tax-consultation"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "税務代理・税務書類作成・個別税務相談は行わない。本人が自ら行う申告手続の候補・期限・提出先の案内に限る。"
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
          "name": "electronic-preservation-requirements"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "statute-books-and-scanners"
              },
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "denshichobo-4"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "statute-electronic-transactions"
              },
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "denshichobo-7"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "overview"
              },
              "電子計算機を使用して作成する国税関係帳簿書類の保存方法等の特例に関する法律（電子帳簿保存法）に基づく概要"
            ],
            [
              {
                "$edn": "kw",
                "name": "categories"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "electronic-transactions"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "mandatory?"
                          },
                          true
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "summary"
                          },
                          "電子取引（メール・クラウド等で授受したPDFの請求書・領収書等）は電子データのまま保存することが義務。紙保存への出力代替不可。真実性・可視性の確保が必要。"
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "electronic-books"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "mandatory?"
                          },
                          false
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "summary"
                          },
                          "最初からPC等で作成した国税関係帳簿書類のデータ保存は任意。優良電子帳簿は過少申告加算税の軽減等の特典あり。"
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "scanner-storage"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "mandatory?"
                          },
                          false
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "summary"
                          },
                          "紙で受領または作成した書類をスキャナ等で読み取って保存する制度（任意）。"
                        ]
                      ]
                    }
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
          "name": "sources"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "jumin-22"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "住民基本台帳法 第22条（転入届）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/342AC0000000081"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_22"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "342AC0000000081_20261024_508AC0000000066"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-10-24"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-18"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "4fcd8ce5cb628859634e33ac4c64fe14c2a9f768caf7a72d4395ed83d21ccd2b"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "jumin-23"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "住民基本台帳法 第23条（転居届）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/342AC0000000081"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_23"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "342AC0000000081_20261024_508AC0000000066"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-10-24"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-18"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "04a5056658bf91d0d65e169f9afd340854aa8460ed8b22baa8fd98926094cb1f"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "jumin-24"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "住民基本台帳法 第24条（転出届）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/342AC0000000081"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_24"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "342AC0000000081_20261024_508AC0000000066"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-10-24"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-18"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "0b2692450e352983aa517f667e46c6935e206468b3cec92c735ef306121570da"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "kaisha-915"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "会社法 第915条（変更の登記）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/417AC0000000086"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/417AC0000000086?law_full_text_format=json&elm=MainProvision-Article_915"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "417AC0000000086_20260812_508AC0000000064"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-08-12"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-18"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "48bdca4c76f3685e4463760d511a9cb9aae5d5c981d6b4ee03b57501aab6321a"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "koseki-49"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "戸籍法 第49条（出生届）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/322AC0000000224"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/322AC0000000224?law_full_text_format=json&elm=MainProvision-Article_49"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "322AC0000000224_20260903_508AC0000000027"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-09-03"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-23"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "e160c11b1cdd57d3113d127890dbcdba1c0ad17a64107004594f4f65fbbb13e2"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "koseki-86"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "戸籍法 第86条（死亡届）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/322AC0000000224"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/322AC0000000224?law_full_text_format=json&elm=MainProvision-Article_86"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "322AC0000000224_20260903_508AC0000000027"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-09-03"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-23"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "b559e46a2c690b4c5c6844d7d841eb551a8d05dcb05f4f42e2bc8cc36c5e4ff8"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "jumin-30-46"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "住民基本台帳法 第30条の46（中長期在留者等が住所を定めた場合の転入届の特例）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/342AC0000000081"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/342AC0000000081?law_full_text_format=json&elm=MainProvision-Article_30_46"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "342AC0000000081_20261024_508AC0000000066"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-10-24"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-23"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "360bbb25492b5af0a2ef64775bdc22b7ee33bcff6b84e408be06d973df5966f4"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "shotoku-120"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "所得税法 第120条（確定所得申告）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/340AC0000000033"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/340AC0000000033?law_full_text_format=json&elm=MainProvision-Article_120"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "340AC0000000033_20261001_507AC0000000070"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-10-01"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-26"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "fb6e7acb23339be99b6198346e43c38fab24faa34c7d40f42e65b73df1218332"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "shotoku-143"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "所得税法 第143条（青色申告）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/340AC0000000033"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/340AC0000000033?law_full_text_format=json&elm=MainProvision-Article_143"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "340AC0000000033_20261001_507AC0000000070"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-10-01"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-26"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "af4d77b60c4b7eef4887ade597d097fbfeae7b734441fc8dcce09215f5ed4385"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "shotoku-144"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "所得税法 第144条（青色申告の承認の申請）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/340AC0000000033"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/340AC0000000033?law_full_text_format=json&elm=MainProvision-Article_144"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "340AC0000000033_20261001_507AC0000000070"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-10-01"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-26"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "c367f3ca523c4006a4151b544578b10644a91e68733c87ede1c30428b1fe6a4d"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "tsusoku-10"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "国税通則法 第10条（期間の計算及び期限の特例）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/337AC0000000066"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/337AC0000000066?law_full_text_format=json&elm=MainProvision-Article_10"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "337AC0000000066_20261101_507AC0000000013"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-11-01"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-26"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "5a54b4cb4496e92b4a5cb1d2c032ea0095992f2e20fa464a7478fd9c6978d99e"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "tsusoku-rei-2"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "国税通則法施行令 第2条（期限の特例）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/337CO0000000135"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/337CO0000000135?law_full_text_format=json&elm=MainProvision-Article_2"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "337CO0000000135_20260401_507CO0000000126"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-04-01"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-12-07"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "f77863d66e24743e51a3bc282fed48062e514e4f4aec7e60bf7012337bc75395"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "administrative-holidays-1"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "行政機関の休日に関する法律 第1条"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/363AC0000000091"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/363AC0000000091?law_full_text_format=json&elm=MainProvision-Article_1"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "363AC0000000091_19920501_404AC0000000028"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "1992-05-01"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-12-07"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "e672788f2274f27dbe9227346580b7c8e65311bfa5312e137dd511e5cfa9fed0"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.cao",
                "name": "national-holidays-2026-2027"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "国民の祝日 CSV（2026・2027年分を使用）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "内閣府"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www8.cao.go.jp/chosei/shukujitsu/syukujitsu.csv"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    {
                      "$edn": "kw",
                      "name": "not-applicable"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-12-07"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "cec37a743c96995cdb9cb52b685c9003634682a9b0e1a640a6b9b96881fe964a"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "tsusoku-18"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "国税通則法 第18条（期限後申告）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/337AC0000000066"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/337AC0000000066?law_full_text_format=json&elm=MainProvision-Article_18"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "337AC0000000066_20261101_507AC0000000013"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-11-01"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-26"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "9d90ce3f2b37fe45d2fd64bed0db1025a1d1e3f794108457e1184ecee854579b"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "tsusoku-19"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "国税通則法 第19条（修正申告）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/337AC0000000066"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/337AC0000000066?law_full_text_format=json&elm=MainProvision-Article_19"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "337AC0000000066_20261101_507AC0000000013"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-11-01"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-26"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "211522492b86d5da1586dacf825de6660b8d5c2f197713ad0c2d2c21db694d4c"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "shohi-45"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "消費税法 第45条（確定申告）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/363AC0000000108"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/363AC0000000108?law_full_text_format=json&elm=MainProvision-Article_45"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "363AC0000000108_20261101_507AC0000000013"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-11-01"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-26"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "be538bd3d7b412b6c23046a374bed7ef4e3ba593cb8122c54deb2ddbc578c92e"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "shohi-37"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "消費税法 第37条（中小事業者の仕入れに係る消費税額の控除の特例）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/363AC0000000108"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/363AC0000000108?law_full_text_format=json&elm=MainProvision-Article_37"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "363AC0000000108_20261101_507AC0000000013"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2026-11-01"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-26"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "737af1455c25634b365af587edba1f9a6c261df942702c8a2db812d4f006cc87"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "zeirishi-52"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "税理士法 第52条（税理士業務の制限）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/326AC1000000237"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/326AC1000000237?law_full_text_format=json&elm=MainProvision-Article_52"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "326AC1000000237_20251001_505AC0000000053"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2025-10-01"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-26"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "4539b86b8973efff65b555cafa1b54a01738cc8367f6d6c62caef3331903a06e"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "denshichobo-4"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "電子計算機を使用して作成する国税関係帳簿書類の保存方法等の特例に関する法律 第4条（国税関係帳簿書類の電磁的記録による保存等）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/410AC0000000025"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/410AC0000000025?law_full_text_format=json&elm=MainProvision-Article_4"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "410AC0000000025_20250401_507AC0000000013"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2025-04-01"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-26"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "96b1c05f68565478099ac6c1ca3dc5b4ae8e5d349b4abe078120342716cad94c"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.law",
                "name": "denshichobo-7"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "電子計算機を使用して作成する国税関係帳簿書類の保存方法等の特例に関する法律 第7条（電子取引の取引情報に係る電磁的記録の保存）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "e-Gov 法令検索（デジタル庁）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://laws.e-gov.go.jp/law/410AC0000000025"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://laws.e-gov.go.jp/api/2/law_data/410AC0000000025?law_full_text_format=json&elm=MainProvision-Article_7"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "410AC0000000025_20250401_507AC0000000013"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2025-04-01"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-11-26"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "9e80d1292ea6c467761cf815d6a8fcf88bf3603c6fd05537be206907ca42bd06"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.nta",
                "name": "shotoku-2020"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "No.2020 確定申告｜国税庁"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国税庁（National Tax Agency Japan）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2020.htm"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "confirmed-on"
                    },
                    "2026-11-26"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.nta",
                "name": "shotoku-2070"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "No.2070 青色申告制度｜国税庁"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国税庁（National Tax Agency Japan）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2070.htm"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "confirmed-on"
                    },
                    "2026-11-26"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.nta",
                "name": "shohi-6505"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "No.6505 簡易課税制度｜国税庁"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国税庁（National Tax Agency Japan）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6505.htm"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    {
                      "$edn": "kw",
                      "name": "not-applicable"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-12-07"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "68f108c84050c27ae52dcb41b88999ff3ceeeb21cebbd5068c197e7ac1d555e9"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.nta",
                "name": "blue-approval-a1-8"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "A1-8 所得税の青色申告承認申請手続"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国税庁"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shinkoku/annai/09.htm"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    {
                      "$edn": "kw",
                      "name": "not-applicable"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-12-07"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "c9133cca3a85ca4ae7d4061e6b290df0273a46a76dec4965792dca370d0e9189"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.nta",
                "name": "simplified-election-d1-22"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "D1-22 消費税簡易課税制度選択届出手続"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国税庁"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shohi/annai/1461_13.htm"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    {
                      "$edn": "kw",
                      "name": "not-applicable"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-12-07"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "5ebfe85eac5d7c462389b9bc904494d522a4179303700c57fd552859fa8e70e9"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.nta",
                "name": "election-holiday-r07"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "消費税の各種届出書（令和7年分）注6"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国税庁"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.keisan.nta.go.jp/r7yokuaru/shohizei/shohizeishikumi/kihonshikumi/todokedesho.html"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    {
                      "$edn": "kw",
                      "name": "not-applicable"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-12-07"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "a083a12cfb3a2fae13eefeee069aba9b455b3106d73a4796d1fc45d795b67c49"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.nta",
                "name": "income-return-2025"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "令和7年分の所得税等の確定申告期間（国税庁メールマガジン第248号）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国税庁"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.nta.go.jp/merumaga/backnumber/2026/26_2.htm"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    {
                      "$edn": "kw",
                      "name": "not-applicable"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "2026-12-07"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "ed93c1c8d52555901b3773a07ea88234a3ec030978b7b4044bbaed10a3be1bbb"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.nta",
                "name": "invoice-2tokurei"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "２割特例 特設ページ｜国税庁"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国税庁（National Tax Agency Japan）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/invoice_2tokurei.htm"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "confirmed-on"
                    },
                    "2026-11-26"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.nta",
                "name": "e-tax"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "【e-Tax】国税電子申告・納税システム(イータックス)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国税庁（National Tax Agency Japan）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.e-tax.nta.go.jp/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "confirmed-on"
                    },
                    "2026-11-26"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.nta",
                "name": "denshichobo-tokusetsu"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "電子帳簿等保存制度特設サイト｜国税庁"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国税庁（National Tax Agency Japan）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.nta.go.jp/law/joho-zeikaishaku/sonota/jirei/tokusetsu/index.htm"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "confirmed-on"
                    },
                    "2026-11-26"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "jp.nta",
                "name": "denshichobo-gaiyo"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "電子帳簿保存法の概要｜国税庁"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国税庁（National Tax Agency Japan）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.nta.go.jp/law/joho-zeikaishaku/sonota/jirei/02.htm"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "confirmed-on"
                    },
                    "2026-11-26"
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
                    "ns": "jp",
                    "name": "tenshutsu-todoke"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "転出届"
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
                    "name": "move-between-municipalities"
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
                          "name": "before"
                        }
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
                    "$edn": "kw",
                    "name": "from-municipality"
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
                        "ns": "jp.law",
                        "name": "jumin-24"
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
                    "ns": "jp",
                    "name": "tennyu-todoke"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "転入届"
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
                    "name": "move-between-municipalities"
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
                    "$edn": "kw",
                    "name": "to-municipality"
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
                        "ns": "jp.law",
                        "name": "jumin-22"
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
                    "ns": "jp",
                    "name": "tenkyo-todoke"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "転居届"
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
                    "name": "move-within-municipality"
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
                    "$edn": "kw",
                    "name": "to-municipality"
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
                        "ns": "jp.law",
                        "name": "jumin-23"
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
                    "ns": "jp",
                    "name": "honten-iten-toki"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "本店移転の変更登記"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "subject"
                  },
                  {
                    "$edn": "kw",
                    "name": "kabushiki-kaisha"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "applies-when"
                  },
                  {
                    "$edn": "kw",
                    "name": "head-office-move"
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
                    "$edn": "kw",
                    "name": "registry-office"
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
                        "ns": "jp",
                        "name": "honten-iten-across-registry-offices"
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
                        "ns": "jp.law",
                        "name": "kaisha-915"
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
                    "ns": "jp",
                    "name": "shusshin-todoke"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "出生届"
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
                    "name": "birth"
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
                          "name": "born-on"
                        }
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
                    "$edn": "kw",
                    "name": "to-municipality"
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
                        "ns": "jp",
                        "name": "birth-abroad-3-month-period-not-encoded"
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
                        "ns": "jp.law",
                        "name": "koseki-49"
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
                    "ns": "jp",
                    "name": "shibou-todoke"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "死亡届"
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
                    "name": "death"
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
                        7
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "anchor"
                        },
                        {
                          "$edn": "kw",
                          "name": "died-on"
                        }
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
                    "$edn": "kw",
                    "name": "to-municipality"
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
                        "ns": "jp",
                        "name": "death-abroad-period-not-encoded"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp",
                        "name": "death-deadline-anchor-is-knowledge-date"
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
                        "ns": "jp.law",
                        "name": "koseki-86"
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
                    "ns": "jp",
                    "name": "gaikokujin-tennyu-todoke"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "外国人住民転入届（中長期在留者等）"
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
                    "name": "foreign-resident-move"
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
                    "$edn": "kw",
                    "name": "to-municipality"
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
                        "ns": "jp",
                        "name": "foreign-resident-category-table-not-encoded"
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
                        "ns": "jp.law",
                        "name": "jumin-30-46"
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
                    "ns": "jp",
                    "name": "shotoku-kakutei-shinkoku-aoiro"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "所得税確定申告（青色申告）"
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
                        "name": "aoiro-tax-return"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "tax",
                    "name": "category"
                  },
                  {
                    "$edn": "kw",
                    "name": "income-tax"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "tax",
                    "name": "accounting-type"
                  },
                  {
                    "$edn": "kw",
                    "name": "blue"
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
                      "所得税確定申告書（第一表・第二表）",
                      "青色申告決算書（一般用）"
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
                          "name": "statutory-period"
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
                          "name": "start-month-day"
                        },
                        "02-16"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "due-month-day"
                        },
                        "03-15"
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
                          "ns": "jp",
                          "name": "tax-office"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "所轄税務署"
                      ]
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
                        "ns": "jp",
                        "name": "income-deduction-eligibility"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp",
                        "name": "e-tax-or-paper-method"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp",
                        "name": "tax-accountant-involvement"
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
                        "ns": "jp.law",
                        "name": "shotoku-120"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "shotoku-143"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "tsusoku-10"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.nta",
                        "name": "shotoku-2020"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.nta",
                        "name": "shotoku-2070"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "zeirishi-52"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "denshichobo-7"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "tsusoku-rei-2"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "administrative-holidays-1"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.cao",
                        "name": "national-holidays-2026-2027"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "tax",
                    "name": "year-sources"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        2025,
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "kw",
                              "ns": "jp.nta",
                              "name": "income-return-2025"
                            }
                          ]
                        }
                      ]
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
                    "ns": "jp",
                    "name": "shotoku-kakutei-shinkoku-shiroiro"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "所得税確定申告（白色申告）"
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
                        "name": "shiroiro-tax-return"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "tax",
                    "name": "category"
                  },
                  {
                    "$edn": "kw",
                    "name": "income-tax"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "tax",
                    "name": "accounting-type"
                  },
                  {
                    "$edn": "kw",
                    "name": "white"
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
                      "所得税確定申告書（第一表・第二表）",
                      "収支内訳書（一般用）"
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
                          "name": "statutory-period"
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
                          "name": "start-month-day"
                        },
                        "02-16"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "due-month-day"
                        },
                        "03-15"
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
                          "ns": "jp",
                          "name": "tax-office"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "所轄税務署"
                      ]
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
                        "ns": "jp",
                        "name": "income-deduction-eligibility"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp",
                        "name": "e-tax-or-paper-method"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp",
                        "name": "tax-accountant-involvement"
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
                        "ns": "jp.law",
                        "name": "shotoku-120"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "tsusoku-10"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.nta",
                        "name": "shotoku-2020"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "zeirishi-52"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "denshichobo-7"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "tsusoku-rei-2"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "administrative-holidays-1"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.cao",
                        "name": "national-holidays-2026-2027"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "tax",
                    "name": "year-sources"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        2025,
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "kw",
                              "ns": "jp.nta",
                              "name": "income-return-2025"
                            }
                          ]
                        }
                      ]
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
                    "ns": "jp",
                    "name": "aoiro-shinkoku-shonin-shinsei"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "所得税の青色申告承認申請手続"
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
                        "name": "aoiro-application"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "tax",
                    "name": "category"
                  },
                  {
                    "$edn": "kw",
                    "name": "income-tax-approval"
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
                      "所得税の青色申告承認申請書"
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
                          "name": "blue-approval"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "anchor"
                        },
                        {
                          "$edn": "kw",
                          "name": "blue-application-year"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "due-month-day"
                        },
                        "03-15"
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
                          "ns": "jp",
                          "name": "tax-office"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "所轄税務署"
                      ]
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
                        "ns": "jp",
                        "name": "blue-approval-exceptional-timing-not-encoded"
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
                        "ns": "jp.law",
                        "name": "shotoku-144"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.nta",
                        "name": "blue-approval-a1-8"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "zeirishi-52"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "tsusoku-10"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "tsusoku-rei-2"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "administrative-holidays-1"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.cao",
                        "name": "national-holidays-2026-2027"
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
                    "ns": "jp",
                    "name": "shohi-kakutei-shinkoku"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "消費税確定申告（個人事業者）"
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
                        "name": "consumption-tax-return"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "tax",
                    "name": "category"
                  },
                  {
                    "$edn": "kw",
                    "name": "consumption-tax"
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
                      "消費税及び地方消費税確定申告書",
                      "付表"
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
                          "name": "tax-year"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "due-month-day"
                        },
                        "03-31"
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
                          "ns": "jp",
                          "name": "tax-office"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "所轄税務署"
                      ]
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
                        "ns": "jp",
                        "name": "consumption-tax-calculation-method"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp",
                        "name": "invoice-registration-status"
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
                        "ns": "jp.law",
                        "name": "shohi-45"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "tsusoku-10"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "shohi-37"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.nta",
                        "name": "shohi-6505"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.nta",
                        "name": "invoice-2tokurei"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "zeirishi-52"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "denshichobo-7"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "tsusoku-rei-2"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "administrative-holidays-1"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.cao",
                        "name": "national-holidays-2026-2027"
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
                    "ns": "jp",
                    "name": "kani-kazei-sentaku-todoke"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "消費税簡易課税制度選択届出手続"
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
                        "name": "simplified-tax-selection"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "tax",
                    "name": "category"
                  },
                  {
                    "$edn": "kw",
                    "name": "consumption-tax-selection"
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
                      "消費税簡易課税制度選択届出書"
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
                          "name": "simplified-election"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "anchor"
                        },
                        {
                          "$edn": "kw",
                          "name": "intended-period-start"
                        }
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
                          "ns": "jp",
                          "name": "tax-office"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "所轄税務署"
                      ]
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
                        "ns": "jp",
                        "name": "base-period-sales-under-50m-yen-not-verified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp",
                        "name": "simplified-election-exceptional-timing-not-encoded"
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
                        "ns": "jp.law",
                        "name": "shohi-37"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.nta",
                        "name": "shohi-6505"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.nta",
                        "name": "simplified-election-d1-22"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.nta",
                        "name": "election-holiday-r07"
                      },
                      {
                        "$edn": "kw",
                        "ns": "jp.law",
                        "name": "zeirishi-52"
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
