// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: docs/sources/pack-inputs.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "docs/sources/pack-inputs.edn",
  "sourceSha256": "fe8d6afb4d3c20fc991218915d85ec08dcbd112323fdce8b5064f4eda61dd4e4",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-24T22:46:35.318Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SourcesPackInputsRecord",
  "SourcesPackInputsGroupsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":checked-on",
    "keyKind": "keyword",
    "localName": "checked-on",
    "osdkProperty": "checkedOn",
    "occurrences": 1
  },
  {
    "ednKey": ":citation",
    "keyKind": "keyword",
    "localName": "citation",
    "osdkProperty": "citation",
    "occurrences": 1
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 6
  },
  {
    "ednKey": ":draft",
    "keyKind": "keyword",
    "localName": "draft",
    "osdkProperty": "draft",
    "occurrences": 1
  },
  {
    "ednKey": ":draft-differs",
    "keyKind": "keyword",
    "localName": "draft-differs",
    "osdkProperty": "draftDiffers",
    "occurrences": 1
  },
  {
    "ednKey": ":first-targets",
    "keyKind": "keyword",
    "localName": "first-targets",
    "osdkProperty": "firstTargets",
    "occurrences": 1
  },
  {
    "ednKey": ":found",
    "keyKind": "keyword",
    "localName": "found",
    "osdkProperty": "found",
    "occurrences": 5
  },
  {
    "ednKey": ":groups",
    "keyKind": "keyword",
    "localName": "groups",
    "osdkProperty": "groups",
    "occurrences": 1
  },
  {
    "ednKey": ":http",
    "keyKind": "keyword",
    "localName": "http",
    "osdkProperty": "http",
    "occurrences": 3
  },
  {
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
    "occurrences": 6
  },
  {
    "ednKey": ":issuer",
    "keyKind": "keyword",
    "localName": "issuer",
    "osdkProperty": "issuer",
    "occurrences": 1
  },
  {
    "ednKey": ":jp",
    "keyKind": "keyword",
    "localName": "jp",
    "osdkProperty": "jp",
    "occurrences": 1
  },
  {
    "ednKey": ":knowledge",
    "keyKind": "keyword",
    "localName": "knowledge",
    "osdkProperty": "knowledge",
    "occurrences": 1
  },
  {
    "ednKey": ":mapping",
    "keyKind": "keyword",
    "localName": "mapping",
    "osdkProperty": "mapping",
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
    "ednKey": ":procedure",
    "keyKind": "keyword",
    "localName": "procedure",
    "osdkProperty": "procedure",
    "occurrences": 1
  },
  {
    "ednKey": ":quote",
    "keyKind": "keyword",
    "localName": "quote",
    "osdkProperty": "quote",
    "occurrences": 1
  },
  {
    "ednKey": ":readings",
    "keyKind": "keyword",
    "localName": "readings",
    "osdkProperty": "readings",
    "occurrences": 1
  },
  {
    "ednKey": ":reason",
    "keyKind": "keyword",
    "localName": "reason",
    "osdkProperty": "reason",
    "occurrences": 8
  },
  {
    "ednKey": ":retrieval/status",
    "keyKind": "keyword",
    "namespace": "retrieval",
    "localName": "status",
    "osdkProperty": "retrievalStatus",
    "occurrences": 1
  },
  {
    "ednKey": ":retrieved-on",
    "keyKind": "keyword",
    "localName": "retrieved-on",
    "osdkProperty": "retrievedOn",
    "occurrences": 1
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 2
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 4
  },
  {
    "ednKey": ":state",
    "keyKind": "keyword",
    "localName": "state",
    "osdkProperty": "state",
    "occurrences": 3
  },
  {
    "ednKey": ":target",
    "keyKind": "keyword",
    "localName": "target",
    "osdkProperty": "target",
    "occurrences": 2
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 1
  },
  {
    "ednKey": ":unverified",
    "keyKind": "keyword",
    "localName": "unverified",
    "osdkProperty": "unverified",
    "occurrences": 1
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 4
  },
  {
    "ednKey": ":us",
    "keyKind": "keyword",
    "localName": "us",
    "osdkProperty": "us",
    "occurrences": 1
  },
  {
    "ednKey": ":validity",
    "keyKind": "keyword",
    "localName": "validity",
    "osdkProperty": "validity",
    "occurrences": 1
  },
  {
    "ednKey": ":what",
    "keyKind": "keyword",
    "localName": "what",
    "osdkProperty": "what",
    "occurrences": 6
  },
  {
    "ednKey": ":where",
    "keyKind": "keyword",
    "localName": "where",
    "osdkProperty": "where",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SourcesPackInputsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn",
      "title": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#root",
      "checkedOn": "2026-12-25",
      "groups": "[{\":id\":\":primary-law\",\":what\":\"法令・官公庁の公開ページ（一次情報）\",\":decision\":\":use\",\":reason\":\"手続き・期限・提出先を条文で確かめられる。日本・スウェーデン・ドイツ・オーストリアのパックはこの方法で作った。\"},{\":id\":\":municipality-catalog\",\":what\":\"自治体の条例カタログ 62 件（元の repo は 2026-11-17 に削除。中身は registry の skill に移した）\",\":where\":\"cloud-itonami/app-itonami-itonami-registry skills/knowledge/municipal-ordinance-knowledge\",\":decision\":\":reference\",\":reason\":\"題名・制定日・URL の目録で、手続き・期限・様式がない。目録だけからは手続きを作らない。日本の自治体は入っていない。\"},{\":id\":\":isic-84xx\",\":what\":\"cloud-itonami-isic-8411, 8411-electoral, 8412, 8413, 8421, 8422, 8423, 8430\",\":decision\":\":not-used\",\":reason\":\"行政の仕事の分類と blueprint で、法令の出典ではない。分類の名前としてだけ使う（owner 2026-11-23）。\"},{\":id\":\":iso3166\",\":what\":\"cloud-itonami-iso3166-*\",\":decision\":\":not-used\",\":reason\":\"事業者の市場参入の blueprint で、住民の手続きの出典ではない（owner 2026-11-23）。国の指定は :jp や :us をそのまま使う。\"},{\":id\":\":gov\",\":what\":\"app-itonami-gov（公的機関の公開台帳）\",\":decision\":\":reference\",\":reason\":\"機関が在ることの記録で、手続きの根拠ではない。\"},{\":id\":\":gov-municipality\",\":what\":\"app-itonami-gov-municipality（建築許可の雛形）\",\":decision\":\":not-used\",\":reason\":\"動く中身がない雛形（R0 scaffold）。\"}]",
      "mapping": "{\":pack/sources\":{\":title\":\"条の見出し\",\":issuer\":\"公布した機関\",\":url\":\"条文のページか API\",\":citation\":\"条番号\",\":retrieved-on\":\"取得日 YYYY-MM-DD\",\":sha256\":\"取得した応答そのものの sha256\",\":retrieval/status\":\":verified-primary-source\"},\":validity\":\"施行日と失効日は、出典が示すときだけ出典の項に書く。パック全体は :pack/checked-on と :pack/review-by で止める。\",\":pack/subdivisions\":{\":knowledge\":\"目録を参考にする自治体は registry の :commit :path :sha256 を固定する。例は seido/se.edn の Göteborg。\"},\":unverified\":\"取得できなかった出典は :sha256 nil のまま残し、手続きの :unknowns に書く。\"}",
      "firstTargets": "{\":jp\":{\":target\":[\":jp.fixture/city-a\",\":jp.fixture/city-b\"],\":reason\":\"実在の自治体は入れず、架空の 2 市で進める（owner 2026-11-23）。\"},\":us\":{\":target\":\":us.state/us-de\",\":reason\":\"下書きにある 3 州のうち、州法の条文を機械で読めたのはデラウェアだけ。\",\":readings\":[{\":state\":\":us.state/us-de\",\":url\":\"https://delcode.delaware.gov/title21/c003/index.html\",\":http\":200,\":sha256\":\"6c06bb17243efd4e971f9a1f4cab1b758bd6ae444dafe65bce6a4e7e20fa07f4\"},{\":state\":\":us.state/us-ca\",\":url\":\"https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=14600\",\":http\":403},{\":state\":\":us.state/us-ny\",\":url\":\"https://www.nysenate.gov/legislation/laws/VAT/505\",\":http\":403}],\":draft-differs\":[{\":procedure\":\":us/person-address-change-dmv-de\",\":draft\":\"21 Del. C. §2101 et seq. / 30 日\",\":found\":\"21 Del. C. § 315\",\":quote\":\"fails or neglects within 1 month after any change of such person’s address to notify the Department\"},{\":source\":\":us.law/usps-form-3746\",\":found\":\"URL は 404\"},{\":source\":\":us.law/ca-dmv-address-change\",\":found\":\"URL は 404\"},{\":source\":\":us.law/ny-dmv-address-change\",\":found\":\"URL は 404\"},{\":source\":\":us.law/de-dmv-address-change\",\":found\":\"dmv.delaware.gov の名前が引けない\"}]}}"
    }
  },
  {
    "objectApiName": "SourcesPackInputsGroupsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#:groups[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn",
      "title": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#:groups[0]",
      "id": ":primary-law",
      "what": "法令・官公庁の公開ページ（一次情報）",
      "decision": ":use",
      "reason": "手続き・期限・提出先を条文で確かめられる。日本・スウェーデン・ドイツ・オーストリアのパックはこの方法で作った。"
    }
  },
  {
    "objectApiName": "SourcesPackInputsGroupsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#:groups[1]",
      "artifactId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn",
      "title": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#:groups[1]",
      "id": ":municipality-catalog",
      "what": "自治体の条例カタログ 62 件（元の repo は 2026-11-17 に削除。中身は registry の skill に移した）",
      "decision": ":reference",
      "reason": "題名・制定日・URL の目録で、手続き・期限・様式がない。目録だけからは手続きを作らない。日本の自治体は入っていない。",
      "where": "cloud-itonami/app-itonami-itonami-registry skills/knowledge/municipal-ordinance-knowledge"
    }
  },
  {
    "objectApiName": "SourcesPackInputsGroupsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#:groups[2]",
      "artifactId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn",
      "title": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#:groups[2]",
      "id": ":isic-84xx",
      "what": "cloud-itonami-isic-8411, 8411-electoral, 8412, 8413, 8421, 8422, 8423, 8430",
      "decision": ":not-used",
      "reason": "行政の仕事の分類と blueprint で、法令の出典ではない。分類の名前としてだけ使う（owner 2026-11-23）。"
    }
  },
  {
    "objectApiName": "SourcesPackInputsGroupsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#:groups[3]",
      "artifactId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn",
      "title": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#:groups[3]",
      "id": ":iso3166",
      "what": "cloud-itonami-iso3166-*",
      "decision": ":not-used",
      "reason": "事業者の市場参入の blueprint で、住民の手続きの出典ではない（owner 2026-11-23）。国の指定は :jp や :us をそのまま使う。"
    }
  },
  {
    "objectApiName": "SourcesPackInputsGroupsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#:groups[4]",
      "artifactId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn",
      "title": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#:groups[4]",
      "id": ":gov",
      "what": "app-itonami-gov（公的機関の公開台帳）",
      "decision": ":reference",
      "reason": "機関が在ることの記録で、手続きの根拠ではない。"
    }
  },
  {
    "objectApiName": "SourcesPackInputsGroupsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#:groups[5]",
      "artifactId": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn",
      "title": "cloud-itonami/app-itonami-egov::docs/sources/pack-inputs.edn#:groups[5]",
      "id": ":gov-municipality",
      "what": "app-itonami-gov-municipality（建築許可の雛形）",
      "decision": ":not-used",
      "reason": "動く中身がない雛形（R0 scaffold）。"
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
          "name": "checked-on"
        },
        "2026-12-25"
      ],
      [
        {
          "$edn": "kw",
          "name": "groups"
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
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "name": "primary-law"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "what"
                  },
                  "法令・官公庁の公開ページ（一次情報）"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "use"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "reason"
                  },
                  "手続き・期限・提出先を条文で確かめられる。日本・スウェーデン・ドイツ・オーストリアのパックはこの方法で作った。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "name": "municipality-catalog"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "what"
                  },
                  "自治体の条例カタログ 62 件（元の repo は 2026-11-17 に削除。中身は registry の skill に移した）"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "where"
                  },
                  "cloud-itonami/app-itonami-itonami-registry skills/knowledge/municipal-ordinance-knowledge"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "reference"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "reason"
                  },
                  "題名・制定日・URL の目録で、手続き・期限・様式がない。目録だけからは手続きを作らない。日本の自治体は入っていない。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "name": "isic-84xx"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "what"
                  },
                  "cloud-itonami-isic-8411, 8411-electoral, 8412, 8413, 8421, 8422, 8423, 8430"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "not-used"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "reason"
                  },
                  "行政の仕事の分類と blueprint で、法令の出典ではない。分類の名前としてだけ使う（owner 2026-11-23）。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "name": "iso3166"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "what"
                  },
                  "cloud-itonami-iso3166-*"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "not-used"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "reason"
                  },
                  "事業者の市場参入の blueprint で、住民の手続きの出典ではない（owner 2026-11-23）。国の指定は :jp や :us をそのまま使う。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "name": "gov"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "what"
                  },
                  "app-itonami-gov（公的機関の公開台帳）"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "reference"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "reason"
                  },
                  "機関が在ることの記録で、手続きの根拠ではない。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "name": "gov-municipality"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "what"
                  },
                  "app-itonami-gov-municipality（建築許可の雛形）"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "not-used"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "reason"
                  },
                  "動く中身がない雛形（R0 scaffold）。"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "mapping"
        },
        {
          "$edn": "map",
          "entries": [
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
                      "name": "title"
                    },
                    "条の見出し"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "公布した機関"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "条文のページか API"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "citation"
                    },
                    "条番号"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "retrieved-on"
                    },
                    "取得日 YYYY-MM-DD"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "sha256"
                    },
                    "取得した応答そのものの sha256"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "ns": "retrieval",
                      "name": "status"
                    },
                    {
                      "$edn": "kw",
                      "name": "verified-primary-source"
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "validity"
              },
              "施行日と失効日は、出典が示すときだけ出典の項に書く。パック全体は :pack/checked-on と :pack/review-by で止める。"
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
                      "name": "knowledge"
                    },
                    "目録を参考にする自治体は registry の :commit :path :sha256 を固定する。例は seido/se.edn の Göteborg。"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "unverified"
              },
              "取得できなかった出典は :sha256 nil のまま残し、手続きの :unknowns に書く。"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "first-targets"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "jp"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "target"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "ns": "jp.fixture",
                          "name": "city-a"
                        },
                        {
                          "$edn": "kw",
                          "ns": "jp.fixture",
                          "name": "city-b"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "reason"
                    },
                    "実在の自治体は入れず、架空の 2 市で進める（owner 2026-11-23）。"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "us"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "target"
                    },
                    {
                      "$edn": "kw",
                      "ns": "us.state",
                      "name": "us-de"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "reason"
                    },
                    "下書きにある 3 州のうち、州法の条文を機械で読めたのはデラウェアだけ。"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "readings"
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
                                "name": "state"
                              },
                              {
                                "$edn": "kw",
                                "ns": "us.state",
                                "name": "us-de"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "url"
                              },
                              "https://delcode.delaware.gov/title21/c003/index.html"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "http"
                              },
                              200
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "sha256"
                              },
                              "6c06bb17243efd4e971f9a1f4cab1b758bd6ae444dafe65bce6a4e7e20fa07f4"
                            ]
                          ]
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "state"
                              },
                              {
                                "$edn": "kw",
                                "ns": "us.state",
                                "name": "us-ca"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "url"
                              },
                              "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=VEH&sectionNum=14600"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "http"
                              },
                              403
                            ]
                          ]
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "state"
                              },
                              {
                                "$edn": "kw",
                                "ns": "us.state",
                                "name": "us-ny"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "url"
                              },
                              "https://www.nysenate.gov/legislation/laws/VAT/505"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "http"
                              },
                              403
                            ]
                          ]
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "draft-differs"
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
                                "name": "procedure"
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
                                "name": "draft"
                              },
                              "21 Del. C. §2101 et seq. / 30 日"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "found"
                              },
                              "21 Del. C. § 315"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "quote"
                              },
                              "fails or neglects within 1 month after any change of such person’s address to notify the Department"
                            ]
                          ]
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "source"
                              },
                              {
                                "$edn": "kw",
                                "ns": "us.law",
                                "name": "usps-form-3746"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "found"
                              },
                              "URL は 404"
                            ]
                          ]
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "source"
                              },
                              {
                                "$edn": "kw",
                                "ns": "us.law",
                                "name": "ca-dmv-address-change"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "found"
                              },
                              "URL は 404"
                            ]
                          ]
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "source"
                              },
                              {
                                "$edn": "kw",
                                "ns": "us.law",
                                "name": "ny-dmv-address-change"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "found"
                              },
                              "URL は 404"
                            ]
                          ]
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "source"
                              },
                              {
                                "$edn": "kw",
                                "ns": "us.law",
                                "name": "de-dmv-address-change"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "found"
                              },
                              "dmv.delaware.gov の名前が引けない"
                            ]
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ]
          ]
        }
      ]
    ]
  }
] as const;
