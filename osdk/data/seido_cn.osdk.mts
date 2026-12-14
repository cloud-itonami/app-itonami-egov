// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: seido/cn.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "seido/cn.edn",
  "sourceSha256": "04d221ac5a706c03c4c54e1686d04bdd28759d092a1baef907bbe659d5df345e",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-14T15:42:53.259Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeidoCnRecord",
  "SeidoCnPackProceduresItem"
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
    "occurrences": 5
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
    "ednKey": ":cn.division/cn-bj",
    "keyKind": "keyword",
    "namespace": "cn.division",
    "localName": "cn-bj",
    "osdkProperty": "cnDivisionCnBj",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.division/cn-sh",
    "keyKind": "keyword",
    "namespace": "cn.division",
    "localName": "cn-sh",
    "osdkProperty": "cnDivisionCnSh",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.law/beijing-residence-permit",
    "keyKind": "keyword",
    "namespace": "cn.law",
    "localName": "beijing-residence-permit",
    "osdkProperty": "cnLawBeijingResidencePermit",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.law/company-registration",
    "keyKind": "keyword",
    "namespace": "cn.law",
    "localName": "company-registration",
    "osdkProperty": "cnLawCompanyRegistration",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.law/cpa-law",
    "keyKind": "keyword",
    "namespace": "cn.law",
    "localName": "cpa-law",
    "osdkProperty": "cnLawCpaLaw",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.law/hukou-regulations",
    "keyKind": "keyword",
    "namespace": "cn.law",
    "localName": "hukou-regulations",
    "osdkProperty": "cnLawHukouRegulations",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.law/iit-annual-settlement",
    "keyKind": "keyword",
    "namespace": "cn.law",
    "localName": "iit-annual-settlement",
    "osdkProperty": "cnLawIitAnnualSettlement",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.law/lawyers-law",
    "keyKind": "keyword",
    "namespace": "cn.law",
    "localName": "lawyers-law",
    "osdkProperty": "cnLawLawyersLaw",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.law/notary-law",
    "keyKind": "keyword",
    "namespace": "cn.law",
    "localName": "notary-law",
    "osdkProperty": "cnLawNotaryLaw",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.law/samr-credit-system",
    "keyKind": "keyword",
    "namespace": "cn.law",
    "localName": "samr-credit-system",
    "osdkProperty": "cnLawSamrCreditSystem",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.law/shanghai-residence-permit",
    "keyKind": "keyword",
    "namespace": "cn.law",
    "localName": "shanghai-residence-permit",
    "osdkProperty": "cnLawShanghaiResidencePermit",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.law/tax-agent-regulation",
    "keyKind": "keyword",
    "namespace": "cn.law",
    "localName": "tax-agent-regulation",
    "osdkProperty": "cnLawTaxAgentRegulation",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.profession/prc-cpa",
    "keyKind": "keyword",
    "namespace": "cn.profession",
    "localName": "prc-cpa",
    "osdkProperty": "cnProfessionPrcCpa",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.profession/prc-lawyer",
    "keyKind": "keyword",
    "namespace": "cn.profession",
    "localName": "prc-lawyer",
    "osdkProperty": "cnProfessionPrcLawyer",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.profession/prc-notary",
    "keyKind": "keyword",
    "namespace": "cn.profession",
    "localName": "prc-notary",
    "osdkProperty": "cnProfessionPrcNotary",
    "occurrences": 1
  },
  {
    "ednKey": ":cn.profession/prc-tax-agent",
    "keyKind": "keyword",
    "namespace": "cn.profession",
    "localName": "prc-tax-agent",
    "osdkProperty": "cnProfessionPrcTaxAgent",
    "occurrences": 1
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
    "occurrences": 4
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
    "ednKey": ":pack/scrutiny",
    "keyKind": "keyword",
    "namespace": "pack",
    "localName": "scrutiny",
    "osdkProperty": "packScrutiny",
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
    "occurrences": 4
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
    "occurrences": 4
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
    "objectApiName": "SeidoCnRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/cn.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/cn.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/cn.edn#root",
      "packId": ":cn/national-and-municipalities",
      "packVersion": "2026.12.14-1",
      "packJurisdiction": "[\":cn\"]",
      "packLanguage": ":zh-Hans",
      "packRequiresSubdivision": true,
      "packAutoSubmitAllowed": false,
      "packScrutiny": ":charter-rider-2g",
      "packSubdivisions": "{\":cn.division/cn-bj\":{\":name\":\"Beijing Municipality (北京市 / cn-bj)\",\":fixture\":false},\":cn.division/cn-sh\":{\":name\":\"Shanghai Municipality (上海市 / cn-sh)\",\":fixture\":false}}",
      "packCheckedOn": "2026-12-14",
      "packReviewBy": "2027-03-14",
      "reviewStatus": ":unreviewed",
      "reviewReviewer": "",
      "reviewReviewedOn": "",
      "retrievalStatus": ":murakumo-draft-unverified",
      "generationEngine": ":murakumo/qwen4-35b-a3b",
      "generationGeneratedAt": "2026-12-14T15:42:53.259Z",
      "generationPromptSha256": "999a7504e040db3638a06f49e036ada5fde15fc434139e83c977569ac0917642",
      "generationResponseSha256": "249e691cb6262411dcafb2e93ead816f0591d1a3d18a0c57e98833b1ddf4c7b7",
      "packRegulatedProfessions": "{\":cn.profession/prc-lawyer\":{\":title\":\"执业律师 (Licensed PRC Lawyer)\",\":statute-citation\":\"中华人民共和国律师法 (PRC Lawyers Law), Art. 25 & Art. 28\",\":monopoly-scope\":[\":legal-representation\",\":court-advocacy\",\":legal-opinion\"],\":policy\":\"Only licensed lawyers registered with provincial judicial bureaus may act as legal representatives in litigation, provide formal legal opinions, or conduct court advocacy. This pack does not constitute legal advice and does not authorize any proxy filing or legal representation.\"},\":cn.profession/prc-cpa\":{\":title\":\"注册会计师 (Certified Public Accountant, CPA)\",\":statute-citation\":\"中华人民共和国注册会计师法 (PRC CPA Law), Art. 19 & Art. 20\",\":monopoly-scope\":[\":audit-opinion\",\":internal-control-review\"],\":policy\":\"Only CPA firms registered with the Ministry of Finance may issue audit reports or internal-control review opinions. This pack does not constitute audit advice and does not authorize any proxy filing or assurance engagement.\"},\":cn.profession/prc-tax-agent\":{\":title\":\"涉税专业服务机构 / 税务师 (Tax Agent / Tax-Related Professional Service Organization)\",\":statute-citation\":\"国家税务总局关于税务师行业监管办法 (STA Regulatory Measures for Tax Agent Industry), 2017 Announcement No. 65\",\":monopoly-scope\":[\":tax-representation\",\":tax-appeal-agency\"],\":policy\":\"Tax agents registered with STA may act as tax representatives in administrative tax matters. This pack does not constitute tax advice and does not authorize any proxy tax filing or tax appeal representation.\"},\":cn.profession/prc-notary\":{\":title\":\"公证员 (Notary Public)\",\":statute-citation\":\"中华人民共和国公证法 (PRC Notary Law), Art. 18 & Art. 23\",\":monopoly-scope\":[\":notarial-certification\",\":document-authentication\"],\":policy\":\"Only notaries registered with provincial justice bureaus may issue notarial certificates. This pack does not constitute notarial certification and does not authorize any document authentication.\"}}",
      "packKnownGaps": "[\"No primary statutory text has been retrieved or SHA-256 verified for any cited law or regulation.\",\"Subdivision-level implementation rules for Beijing (cn-bj) and Shanghai (cn-sh) — including local PSB residence-permit regulations, local SAMR domicile-change procedures, and local STA tax-settlement portals — are not covered and remain unverified.\",\"Hukou transfer procedures between provinces (跨省迁移) involve multi-agency coordination not fully captured in this draft.\",\"The exact form numbers and current versions of residence-permit application forms and tax-settlement forms may have changed since last official publication.\",\"No verification of whether the cited STA announcements remain in force or have been superseded.\",\"Corporate domicile change in Shanghai may require additional district-level pre-approvals not reflected here.\",\"Individual income tax annual settlement portal (个人所得税年度汇算) procedures may differ between national and provincial tax bureaus.\"]",
      "packSources": "{\":cn.law/hukou-regulations\":{\":title\":\"中国国务院户口登记条例 (PRC State Council Regulations on Household Registration)\",\":issuer\":\"国务院 (State Council)\",\":url\":\"https://www.gov.cn/zhengce/content/2016-02/content_5042000.htm\",\":citation\":\"户口登记条例 (1958, amended 2016)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":cn.law/beijing-residence-permit\":{\":title\":\"北京市居住登记卡 / 居住证办理规定 (Beijing Residence Permit Regulations)\",\":issuer\":\"北京市公安局 (Beijing Municipal Public Security Bureau)\",\":url\":\"https://gaj.beijing.gov.cn/\",\":citation\":\"北京市居住登记卡/居住证办理工作规范\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":cn.law/shanghai-residence-permit\":{\":title\":\"上海市居住证办理规定 (Shanghai Residence Permit Regulations)\",\":issuer\":\"上海市公安局 (Shanghai Municipal Public Security Bureau)\",\":url\":\"https://gaj.sh.gov.cn/\",\":citation\":\"上海市居住证办理工作规范\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":cn.law/company-registration\":{\":title\":\"中华人民共和国公司登记管理条例 (PRC Company Registration Administration Regulations)\",\":issuer\":\"国家市场监督管理总局 (State Administration for Market Regulation, SAMR)\",\":url\":\"https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/fgs/\",\":citation\":\"公司登记管理条例 (2016 revision)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":cn.law/samr-credit-system\":{\":title\":\"国家企业信用信息公示系统 (National Enterprise Credit Information Publicity System)\",\":issuer\":\"国家市场监督管理总局 (SAMR)\",\":url\":\"https://www.gsxt.gov.cn/\",\":citation\":\"企业信息公示暂行条例\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":cn.law/iit-annual-settlement\":{\":title\":\"个人所得税综合所得汇算清缴办法 (Individual Income Tax Comprehensive Income Annual Settlement Measures)\",\":issuer\":\"国家税务总局 (State Taxation Administration, STA)\",\":url\":\"https://www.chinatax.gov.cn/chinatax/n810341/n810755/index.html\",\":citation\":\"STA Announcement on Annual Settlement of Comprehensive Income\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":cn.law/lawyers-law\":{\":title\":\"中华人民共和国律师法 (PRC Lawyers Law)\",\":issuer\":\"全国人民代表大会常务委员会 (NPC Standing Committee)\",\":url\":\"http://www.npc.gov.cn/npc/c30834/201904/2e2e2e2e2e2e4e2e2e2e2e2e4e2e.html\",\":citation\":\"律师法 (2017 revision)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":cn.law/cpa-law\":{\":title\":\"中华人民共和国注册会计师法 (PRC Certified Public Accountants Law)\",\":issuer\":\"全国人民代表大会常务委员会 (NPC Standing Committee)\",\":url\":\"http://www.npc.gov.cn/npc/c30834/201904/2e2e2e2e2e2e4e2e2e2e2e2e4e2e.html\",\":citation\":\"注册会计师法 (2014 revision)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":cn.law/tax-agent-regulation\":{\":title\":\"国家税务总局关于税务师行业监管办法 (STA Tax Agent Industry Regulatory Measures)\",\":issuer\":\"国家税务总局 (State Taxation Administration)\",\":url\":\"https://www.chinatax.gov.cn/chinatax/n810341/n810755/index.html\",\":citation\":\"STA Announcement No. 65 (2017)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null},\":cn.law/notary-law\":{\":title\":\"中华人民共和国公证法 (PRC Notary Law)\",\":issuer\":\"全国人民代表大会常务委员会 (NPC Standing Committee)\",\":url\":\"http://www.npc.gov.cn/npc/c30834/201904/2e2e2e2e2e2e4e2e2e2e2e2e4e2e.html\",\":citation\":\"公证法 (2017 revision)\",\":retrieval/status\":\":murakumo-draft-unverified\",\":retrieved-on\":null,\":sha256\":null}}",
      "packProcedures": "[{\":procedure/id\":\":cn/hukou-move-within-municipality\",\":procedure/title\":\"户口迁移 — 市内迁移 (Hukou Transfer — Within Same Municipality)\",\":subject\":\":person\",\":applies-when\":\":move-within-municipality\",\":deadline\":{\":kind\":\":within-days\",\":days\":30,\":anchor\":\":moved-on\",\":note\":\"Hukou transfer within same city typically requires completion within 30 days of move; local PSB rules may vary.\"},\":submit-to\":{\":agency\":\":cn/psb\",\":name\":\"户籍所在地派出所 (Local Police Station / Household Registration Office)\"},\":forms\":[\"户口迁移申请表\",\"迁入地入户申请\"],\":unknowns\":[\":cn/primary-statute-unverified\",\":cn/bj-local-rules-unverified\",\":cn/sh-local-rules-unverified\"],\":sources\":[\":cn.law/hukou-regulations\",\":cn.law/beijing-residence-permit\",\":cn.law/shanghai-residence-permit\"]},{\":procedure/id\":\":cn/hukou-move-between-municipalities\",\":procedure/title\":\"户口迁移 — 跨市/跨省迁移 (Hukou Transfer — Between Cities / Provinces)\",\":subject\":\":person\",\":applies-when\":\":move-between-municipalities\",\":deadline\":{\":kind\":\":within-days\",\":days\":30,\":anchor\":\":moved-on\",\":note\":\"Cross-city/cross-province hukou transfer requires migration certificate from origin PSB and registration at destination PSB; typically within 30 days.\"},\":submit-to\":{\":agency\":\":cn/psb\",\":name\":\"迁入地公安机关户籍管理部门 (Destination PSB Household Registration Department)\"},\":forms\":[\"户口迁移证\",\"迁入地入户申请\"],\":unknowns\":[\":cn/primary-statute-unverified\",\":cn/bj-local-rules-unverified\",\":cn/sh-local-rules-unverified\"],\":sources\":[\":cn.law/hukou-regulations\",\":cn.law/beijing-residence-permit\",\":cn.law/shanghai-residence-permit\"]},{\":procedure/id\":\":cn/residence-permit-registration\",\":procedure/title\":\"居住证办理 / 暂住登记 (Residence Permit / Temporary Accommodation Registration)\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":within-days\",\":days\":7,\":anchor\":\":moved-on\",\":note\":\"Temporary accommodation registration (暂住登记) typically required within 7 days of arrival; residence permit (居住证) application requires 6 months of continuous residence in most cities.\"},\":submit-to\":{\":agency\":\":cn/psb\",\":name\":\"居住地社区事务受理服务中心 / 公安派出所 (Community Affairs Service Center / Local PSB)\"},\":forms\":[\"北京市居住登记卡申请表\",\"上海市居住证申请表\"],\":unknowns\":[\":cn/primary-statute-unverified\",\":cn/bj-local-rules-unverified\",\":cn/sh-local-rules-unverified\"],\":sources\":[\":cn.law/beijing-residence-permit\",\":cn.law/shanghai-residence-permit\"]},{\":procedure/id\":\":cn/corporate-domicile-change\",\":procedure/title\":\"公司住所变更登记 (Corporate Domicile / Registered Address Change Registration)\",\":subject\":\":corporation\",\":applies-when\":[\":head-office-move\",\":corporate-change\"],\":deadline\":{\":kind\":\":within-days\",\":days\":30,\":anchor\":\":event-date\",\":note\":\"Company Registration Administration Regulations require domicile change registration within 30 days of the change event.\"},\":submit-to\":{\":agency\":\":cn/samr\",\":name\":\"市场监督管理局 (Market Supervision Administration / SAMR local branch)\"},\":forms\":[\"公司登记（备案）申请书\",\"住所变更提交材料清单\"],\":unknowns\":[\":cn/primary-statute-unverified\",\":cn/bj-local-rules-unverified\",\":cn/sh-local-rules-unverified\"],\":sources\":[\":cn.law/company-registration\",\":cn.law/samr-credit-system\"]},{\":procedure/id\":\":cn/iit-annual-settlement\",\":procedure/title\":\"个人所得税综合所得汇算清缴 (Individual Income Tax Comprehensive Income Annual Settlement)\",\":subject\":\":person\",\":applies-when\":\":tax-return\",\":deadline\":{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"03-31\",\":note\":\"Annual settlement for comprehensive income (wages, salaries, labor remuneration, royalties) is due by March 31 of the following tax year.\"},\":submit-to\":{\":agency\":\":cn/sta\",\":name\":\"国家税务总局 / 主管税务机关 (State Taxation Administration / Local Tax Bureau)\"},\":forms\":[\"个人所得税年度自行纳税申报表\",\"综合所得汇算清缴申报表\"],\":unknowns\":[\":cn/primary-statute-unverified\",\":cn/bj-local-rules-unverified\",\":cn/sh-local-rules-unverified\"],\":sources\":[\":cn.law/iit-annual-settlement\"]}]"
    }
  },
  {
    "objectApiName": "SeidoCnPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/cn.edn#:pack/procedures[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/cn.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/cn.edn#:pack/procedures[0]",
      "procedureId": ":cn/hukou-move-within-municipality",
      "procedureTitle": "户口迁移 — 市内迁移 (Hukou Transfer — Within Same Municipality)",
      "subject": ":person",
      "appliesWhen": ":move-within-municipality",
      "deadline": "{\":kind\":\":within-days\",\":days\":30,\":anchor\":\":moved-on\",\":note\":\"Hukou transfer within same city typically requires completion within 30 days of move; local PSB rules may vary.\"}",
      "submitTo": "{\":agency\":\":cn/psb\",\":name\":\"户籍所在地派出所 (Local Police Station / Household Registration Office)\"}",
      "forms": "[\"户口迁移申请表\",\"迁入地入户申请\"]",
      "unknowns": "[\":cn/primary-statute-unverified\",\":cn/bj-local-rules-unverified\",\":cn/sh-local-rules-unverified\"]",
      "sources": "[\":cn.law/hukou-regulations\",\":cn.law/beijing-residence-permit\",\":cn.law/shanghai-residence-permit\"]"
    }
  },
  {
    "objectApiName": "SeidoCnPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/cn.edn#:pack/procedures[1]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/cn.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/cn.edn#:pack/procedures[1]",
      "procedureId": ":cn/hukou-move-between-municipalities",
      "procedureTitle": "户口迁移 — 跨市/跨省迁移 (Hukou Transfer — Between Cities / Provinces)",
      "subject": ":person",
      "appliesWhen": ":move-between-municipalities",
      "deadline": "{\":kind\":\":within-days\",\":days\":30,\":anchor\":\":moved-on\",\":note\":\"Cross-city/cross-province hukou transfer requires migration certificate from origin PSB and registration at destination PSB; typically within 30 days.\"}",
      "submitTo": "{\":agency\":\":cn/psb\",\":name\":\"迁入地公安机关户籍管理部门 (Destination PSB Household Registration Department)\"}",
      "forms": "[\"户口迁移证\",\"迁入地入户申请\"]",
      "unknowns": "[\":cn/primary-statute-unverified\",\":cn/bj-local-rules-unverified\",\":cn/sh-local-rules-unverified\"]",
      "sources": "[\":cn.law/hukou-regulations\",\":cn.law/beijing-residence-permit\",\":cn.law/shanghai-residence-permit\"]"
    }
  },
  {
    "objectApiName": "SeidoCnPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/cn.edn#:pack/procedures[2]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/cn.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/cn.edn#:pack/procedures[2]",
      "procedureId": ":cn/residence-permit-registration",
      "procedureTitle": "居住证办理 / 暂住登记 (Residence Permit / Temporary Accommodation Registration)",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":7,\":anchor\":\":moved-on\",\":note\":\"Temporary accommodation registration (暂住登记) typically required within 7 days of arrival; residence permit (居住证) application requires 6 months of continuous residence in most cities.\"}",
      "submitTo": "{\":agency\":\":cn/psb\",\":name\":\"居住地社区事务受理服务中心 / 公安派出所 (Community Affairs Service Center / Local PSB)\"}",
      "forms": "[\"北京市居住登记卡申请表\",\"上海市居住证申请表\"]",
      "unknowns": "[\":cn/primary-statute-unverified\",\":cn/bj-local-rules-unverified\",\":cn/sh-local-rules-unverified\"]",
      "sources": "[\":cn.law/beijing-residence-permit\",\":cn.law/shanghai-residence-permit\"]"
    }
  },
  {
    "objectApiName": "SeidoCnPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/cn.edn#:pack/procedures[3]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/cn.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/cn.edn#:pack/procedures[3]",
      "procedureId": ":cn/corporate-domicile-change",
      "procedureTitle": "公司住所变更登记 (Corporate Domicile / Registered Address Change Registration)",
      "subject": ":corporation",
      "appliesWhen": "[\":head-office-move\",\":corporate-change\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":30,\":anchor\":\":event-date\",\":note\":\"Company Registration Administration Regulations require domicile change registration within 30 days of the change event.\"}",
      "submitTo": "{\":agency\":\":cn/samr\",\":name\":\"市场监督管理局 (Market Supervision Administration / SAMR local branch)\"}",
      "forms": "[\"公司登记（备案）申请书\",\"住所变更提交材料清单\"]",
      "unknowns": "[\":cn/primary-statute-unverified\",\":cn/bj-local-rules-unverified\",\":cn/sh-local-rules-unverified\"]",
      "sources": "[\":cn.law/company-registration\",\":cn.law/samr-credit-system\"]"
    }
  },
  {
    "objectApiName": "SeidoCnPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/cn.edn#:pack/procedures[4]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/cn.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/cn.edn#:pack/procedures[4]",
      "procedureId": ":cn/iit-annual-settlement",
      "procedureTitle": "个人所得税综合所得汇算清缴 (Individual Income Tax Comprehensive Income Annual Settlement)",
      "subject": ":person",
      "appliesWhen": ":tax-return",
      "deadline": "{\":kind\":\":statutory-deadline\",\":anchor\":\":tax-year\",\":due-month-day\":\"03-31\",\":note\":\"Annual settlement for comprehensive income (wages, salaries, labor remuneration, royalties) is due by March 31 of the following tax year.\"}",
      "submitTo": "{\":agency\":\":cn/sta\",\":name\":\"国家税务总局 / 主管税务机关 (State Taxation Administration / Local Tax Bureau)\"}",
      "forms": "[\"个人所得税年度自行纳税申报表\",\"综合所得汇算清缴申报表\"]",
      "unknowns": "[\":cn/primary-statute-unverified\",\":cn/bj-local-rules-unverified\",\":cn/sh-local-rules-unverified\"]",
      "sources": "[\":cn.law/iit-annual-settlement\"]"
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
          "ns": "cn",
          "name": "national-and-municipalities"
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
              "name": "cn"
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
          "name": "zh-Hans"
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
          "name": "scrutiny"
        },
        {
          "$edn": "kw",
          "name": "charter-rider-2g"
        }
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
                "ns": "cn.division",
                "name": "cn-bj"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Beijing Municipality (北京市 / cn-bj)"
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
                "ns": "cn.division",
                "name": "cn-sh"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Shanghai Municipality (上海市 / cn-sh)"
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
        "999a7504e040db3638a06f49e036ada5fde15fc434139e83c977569ac0917642"
      ],
      [
        {
          "$edn": "kw",
          "ns": "generation",
          "name": "response-sha256"
        },
        "249e691cb6262411dcafb2e93ead816f0591d1a3d18a0c57e98833b1ddf4c7b7"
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
                "ns": "cn.profession",
                "name": "prc-lawyer"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "执业律师 (Licensed PRC Lawyer)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "中华人民共和国律师法 (PRC Lawyers Law), Art. 25 & Art. 28"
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
                          "name": "court-advocacy"
                        },
                        {
                          "$edn": "kw",
                          "name": "legal-opinion"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Only licensed lawyers registered with provincial judicial bureaus may act as legal representatives in litigation, provide formal legal opinions, or conduct court advocacy. This pack does not constitute legal advice and does not authorize any proxy filing or legal representation."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "cn.profession",
                "name": "prc-cpa"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "注册会计师 (Certified Public Accountant, CPA)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "中华人民共和国注册会计师法 (PRC CPA Law), Art. 19 & Art. 20"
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
                          "name": "audit-opinion"
                        },
                        {
                          "$edn": "kw",
                          "name": "internal-control-review"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Only CPA firms registered with the Ministry of Finance may issue audit reports or internal-control review opinions. This pack does not constitute audit advice and does not authorize any proxy filing or assurance engagement."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "cn.profession",
                "name": "prc-tax-agent"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "涉税专业服务机构 / 税务师 (Tax Agent / Tax-Related Professional Service Organization)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "国家税务总局关于税务师行业监管办法 (STA Regulatory Measures for Tax Agent Industry), 2017 Announcement No. 65"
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
                          "name": "tax-appeal-agency"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Tax agents registered with STA may act as tax representatives in administrative tax matters. This pack does not constitute tax advice and does not authorize any proxy tax filing or tax appeal representation."
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "cn.profession",
                "name": "prc-notary"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "公证员 (Notary Public)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "statute-citation"
                    },
                    "中华人民共和国公证法 (PRC Notary Law), Art. 18 & Art. 23"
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
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "policy"
                    },
                    "Only notaries registered with provincial justice bureaus may issue notarial certificates. This pack does not constitute notarial certification and does not authorize any document authentication."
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
            "Subdivision-level implementation rules for Beijing (cn-bj) and Shanghai (cn-sh) — including local PSB residence-permit regulations, local SAMR domicile-change procedures, and local STA tax-settlement portals — are not covered and remain unverified.",
            "Hukou transfer procedures between provinces (跨省迁移) involve multi-agency coordination not fully captured in this draft.",
            "The exact form numbers and current versions of residence-permit application forms and tax-settlement forms may have changed since last official publication.",
            "No verification of whether the cited STA announcements remain in force or have been superseded.",
            "Corporate domicile change in Shanghai may require additional district-level pre-approvals not reflected here.",
            "Individual income tax annual settlement portal (个人所得税年度汇算) procedures may differ between national and provincial tax bureaus."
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
                "ns": "cn.law",
                "name": "hukou-regulations"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "中国国务院户口登记条例 (PRC State Council Regulations on Household Registration)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国务院 (State Council)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.gov.cn/zhengce/content/2016-02/content_5042000.htm"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "户口登记条例 (1958, amended 2016)"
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
                "ns": "cn.law",
                "name": "beijing-residence-permit"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "北京市居住登记卡 / 居住证办理规定 (Beijing Residence Permit Regulations)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "北京市公安局 (Beijing Municipal Public Security Bureau)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://gaj.beijing.gov.cn/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "北京市居住登记卡/居住证办理工作规范"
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
                "ns": "cn.law",
                "name": "shanghai-residence-permit"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "上海市居住证办理规定 (Shanghai Residence Permit Regulations)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "上海市公安局 (Shanghai Municipal Public Security Bureau)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://gaj.sh.gov.cn/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "上海市居住证办理工作规范"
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
                "ns": "cn.law",
                "name": "company-registration"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "中华人民共和国公司登记管理条例 (PRC Company Registration Administration Regulations)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国家市场监督管理总局 (State Administration for Market Regulation, SAMR)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/fgs/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "公司登记管理条例 (2016 revision)"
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
                "ns": "cn.law",
                "name": "samr-credit-system"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "国家企业信用信息公示系统 (National Enterprise Credit Information Publicity System)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国家市场监督管理总局 (SAMR)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.gsxt.gov.cn/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "企业信息公示暂行条例"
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
                "ns": "cn.law",
                "name": "iit-annual-settlement"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "个人所得税综合所得汇算清缴办法 (Individual Income Tax Comprehensive Income Annual Settlement Measures)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国家税务总局 (State Taxation Administration, STA)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.chinatax.gov.cn/chinatax/n810341/n810755/index.html"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "STA Announcement on Annual Settlement of Comprehensive Income"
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
                "ns": "cn.law",
                "name": "lawyers-law"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "中华人民共和国律师法 (PRC Lawyers Law)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "全国人民代表大会常务委员会 (NPC Standing Committee)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "http://www.npc.gov.cn/npc/c30834/201904/2e2e2e2e2e2e4e2e2e2e2e2e4e2e.html"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "律师法 (2017 revision)"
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
                "ns": "cn.law",
                "name": "cpa-law"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "中华人民共和国注册会计师法 (PRC Certified Public Accountants Law)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "全国人民代表大会常务委员会 (NPC Standing Committee)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "http://www.npc.gov.cn/npc/c30834/201904/2e2e2e2e2e2e4e2e2e2e2e2e4e2e.html"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "注册会计师法 (2014 revision)"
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
                "ns": "cn.law",
                "name": "tax-agent-regulation"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "国家税务总局关于税务师行业监管办法 (STA Tax Agent Industry Regulatory Measures)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "国家税务总局 (State Taxation Administration)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.chinatax.gov.cn/chinatax/n810341/n810755/index.html"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "STA Announcement No. 65 (2017)"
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
                "ns": "cn.law",
                "name": "notary-law"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "中华人民共和国公证法 (PRC Notary Law)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "全国人民代表大会常务委员会 (NPC Standing Committee)"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "http://www.npc.gov.cn/npc/c30834/201904/2e2e2e2e2e2e4e2e2e2e2e2e4e2e.html"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "公证法 (2017 revision)"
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
                    "ns": "cn",
                    "name": "hukou-move-within-municipality"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "户口迁移 — 市内迁移 (Hukou Transfer — Within Same Municipality)"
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
                        "Hukou transfer within same city typically requires completion within 30 days of move; local PSB rules may vary."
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
                          "ns": "cn",
                          "name": "psb"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "户籍所在地派出所 (Local Police Station / Household Registration Office)"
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
                      "户口迁移申请表",
                      "迁入地入户申请"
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
                        "ns": "cn",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn",
                        "name": "bj-local-rules-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn",
                        "name": "sh-local-rules-unverified"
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
                        "ns": "cn.law",
                        "name": "hukou-regulations"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn.law",
                        "name": "beijing-residence-permit"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn.law",
                        "name": "shanghai-residence-permit"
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
                    "ns": "cn",
                    "name": "hukou-move-between-municipalities"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "户口迁移 — 跨市/跨省迁移 (Hukou Transfer — Between Cities / Provinces)"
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
                        "Cross-city/cross-province hukou transfer requires migration certificate from origin PSB and registration at destination PSB; typically within 30 days."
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
                          "ns": "cn",
                          "name": "psb"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "迁入地公安机关户籍管理部门 (Destination PSB Household Registration Department)"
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
                      "户口迁移证",
                      "迁入地入户申请"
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
                        "ns": "cn",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn",
                        "name": "bj-local-rules-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn",
                        "name": "sh-local-rules-unverified"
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
                        "ns": "cn.law",
                        "name": "hukou-regulations"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn.law",
                        "name": "beijing-residence-permit"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn.law",
                        "name": "shanghai-residence-permit"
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
                    "ns": "cn",
                    "name": "residence-permit-registration"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "居住证办理 / 暂住登记 (Residence Permit / Temporary Accommodation Registration)"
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
                        7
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
                        "Temporary accommodation registration (暂住登记) typically required within 7 days of arrival; residence permit (居住证) application requires 6 months of continuous residence in most cities."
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
                          "ns": "cn",
                          "name": "psb"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "居住地社区事务受理服务中心 / 公安派出所 (Community Affairs Service Center / Local PSB)"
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
                      "北京市居住登记卡申请表",
                      "上海市居住证申请表"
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
                        "ns": "cn",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn",
                        "name": "bj-local-rules-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn",
                        "name": "sh-local-rules-unverified"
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
                        "ns": "cn.law",
                        "name": "beijing-residence-permit"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn.law",
                        "name": "shanghai-residence-permit"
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
                    "ns": "cn",
                    "name": "corporate-domicile-change"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "公司住所变更登记 (Corporate Domicile / Registered Address Change Registration)"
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
                        30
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
                        "Company Registration Administration Regulations require domicile change registration within 30 days of the change event."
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
                          "ns": "cn",
                          "name": "samr"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "市场监督管理局 (Market Supervision Administration / SAMR local branch)"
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
                      "公司登记（备案）申请书",
                      "住所变更提交材料清单"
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
                        "ns": "cn",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn",
                        "name": "bj-local-rules-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn",
                        "name": "sh-local-rules-unverified"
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
                        "ns": "cn.law",
                        "name": "company-registration"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn.law",
                        "name": "samr-credit-system"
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
                    "ns": "cn",
                    "name": "iit-annual-settlement"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "个人所得税综合所得汇算清缴 (Individual Income Tax Comprehensive Income Annual Settlement)"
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
                        "03-31"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "note"
                        },
                        "Annual settlement for comprehensive income (wages, salaries, labor remuneration, royalties) is due by March 31 of the following tax year."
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
                          "ns": "cn",
                          "name": "sta"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "国家税务总局 / 主管税务机关 (State Taxation Administration / Local Tax Bureau)"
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
                      "个人所得税年度自行纳税申报表",
                      "综合所得汇算清缴申报表"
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
                        "ns": "cn",
                        "name": "primary-statute-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn",
                        "name": "bj-local-rules-unverified"
                      },
                      {
                        "$edn": "kw",
                        "ns": "cn",
                        "name": "sh-local-rules-unverified"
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
                        "ns": "cn.law",
                        "name": "iit-annual-settlement"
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
