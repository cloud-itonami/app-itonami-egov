// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: docs/evidence/jp-address-change-fixture-run.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "docs/evidence/jp-address-change-fixture-run.edn",
  "sourceSha256": "e2088e3469fa1c616bbf099541f246bebf5b39672dcf26e4cdf02c6481b97640",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:34:20.531Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "EvidenceJpAddressChangeFixtureRunRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":address-confirmed?",
    "keyKind": "keyword",
    "localName": "address-confirmed?",
    "osdkProperty": "addressConfirmed",
    "occurrences": 1
  },
  {
    "ednKey": ":agency",
    "keyKind": "keyword",
    "localName": "agency",
    "osdkProperty": "agency",
    "occurrences": 3
  },
  {
    "ednKey": ":applies-when",
    "keyKind": "keyword",
    "localName": "applies-when",
    "osdkProperty": "appliesWhen",
    "occurrences": 1
  },
  {
    "ednKey": ":candidates",
    "keyKind": "keyword",
    "localName": "candidates",
    "osdkProperty": "candidates",
    "occurrences": 1
  },
  {
    "ednKey": ":checklist",
    "keyKind": "keyword",
    "localName": "checklist",
    "osdkProperty": "checklist",
    "occurrences": 1
  },
  {
    "ednKey": ":confirmed?",
    "keyKind": "keyword",
    "localName": "confirmed?",
    "osdkProperty": "confirmed",
    "occurrences": 1
  },
  {
    "ednKey": ":consent",
    "keyKind": "keyword",
    "localName": "consent",
    "osdkProperty": "consent",
    "occurrences": 1
  },
  {
    "ednKey": ":country",
    "keyKind": "keyword",
    "localName": "country",
    "osdkProperty": "country",
    "occurrences": 5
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
    "occurrences": 2
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 2
  },
  {
    "ednKey": ":due",
    "keyKind": "keyword",
    "localName": "due",
    "osdkProperty": "due",
    "occurrences": 1
  },
  {
    "ednKey": ":due-before",
    "keyKind": "keyword",
    "localName": "due-before",
    "osdkProperty": "dueBefore",
    "occurrences": 1
  },
  {
    "ednKey": ":event",
    "keyKind": "keyword",
    "localName": "event",
    "osdkProperty": "event",
    "occurrences": 1
  },
  {
    "ednKey": ":expires",
    "keyKind": "keyword",
    "localName": "expires",
    "osdkProperty": "expires",
    "occurrences": 1
  },
  {
    "ednKey": ":facts",
    "keyKind": "keyword",
    "localName": "facts",
    "osdkProperty": "facts",
    "occurrences": 1
  },
  {
    "ednKey": ":from",
    "keyKind": "keyword",
    "localName": "from",
    "osdkProperty": "from",
    "occurrences": 3
  },
  {
    "ednKey": ":handoff",
    "keyKind": "keyword",
    "localName": "handoff",
    "osdkProperty": "handoff",
    "occurrences": 1
  },
  {
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
    "occurrences": 7
  },
  {
    "ednKey": ":in-force-from",
    "keyKind": "keyword",
    "localName": "in-force-from",
    "osdkProperty": "inForceFrom",
    "occurrences": 2
  },
  {
    "ednKey": ":issuer",
    "keyKind": "keyword",
    "localName": "issuer",
    "osdkProperty": "issuer",
    "occurrences": 2
  },
  {
    "ednKey": ":items",
    "keyKind": "keyword",
    "localName": "items",
    "osdkProperty": "items",
    "occurrences": 1
  },
  {
    "ednKey": ":jurisdiction",
    "keyKind": "keyword",
    "localName": "jurisdiction",
    "osdkProperty": "jurisdiction",
    "occurrences": 1
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 2
  },
  {
    "ednKey": ":law-revision-id",
    "keyKind": "keyword",
    "localName": "law-revision-id",
    "osdkProperty": "lawRevisionId",
    "occurrences": 2
  },
  {
    "ednKey": ":local-references",
    "keyKind": "keyword",
    "localName": "local-references",
    "osdkProperty": "localReferences",
    "occurrences": 1
  },
  {
    "ednKey": ":moved-on",
    "keyKind": "keyword",
    "localName": "moved-on",
    "osdkProperty": "movedOn",
    "occurrences": 2
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 1
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 2
  },
  {
    "ednKey": ":pack",
    "keyKind": "keyword",
    "localName": "pack",
    "osdkProperty": "pack",
    "occurrences": 2
  },
  {
    "ednKey": ":packet/expires",
    "keyKind": "keyword",
    "namespace": "packet",
    "localName": "expires",
    "osdkProperty": "packetExpires",
    "occurrences": 1
  },
  {
    "ednKey": ":packet/items",
    "keyKind": "keyword",
    "namespace": "packet",
    "localName": "items",
    "osdkProperty": "packetItems",
    "occurrences": 1
  },
  {
    "ednKey": ":packet/pack",
    "keyKind": "keyword",
    "namespace": "packet",
    "localName": "pack",
    "osdkProperty": "packetPack",
    "occurrences": 1
  },
  {
    "ednKey": ":packet/purpose",
    "keyKind": "keyword",
    "namespace": "packet",
    "localName": "purpose",
    "osdkProperty": "packetPurpose",
    "occurrences": 1
  },
  {
    "ednKey": ":packet/recipient",
    "keyKind": "keyword",
    "namespace": "packet",
    "localName": "recipient",
    "osdkProperty": "packetRecipient",
    "occurrences": 1
  },
  {
    "ednKey": ":person",
    "keyKind": "keyword",
    "localName": "person",
    "osdkProperty": "person",
    "occurrences": 1
  },
  {
    "ednKey": ":prepared-by",
    "keyKind": "keyword",
    "localName": "prepared-by",
    "osdkProperty": "preparedBy",
    "occurrences": 1
  },
  {
    "ednKey": ":principal",
    "keyKind": "keyword",
    "localName": "principal",
    "osdkProperty": "principal",
    "occurrences": 1
  },
  {
    "ednKey": ":principal-ref",
    "keyKind": "keyword",
    "localName": "principal-ref",
    "osdkProperty": "principalRef",
    "occurrences": 1
  },
  {
    "ednKey": ":procedure/id",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "id",
    "osdkProperty": "procedureId",
    "occurrences": 2
  },
  {
    "ednKey": ":procedure/title",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "title",
    "osdkProperty": "procedureTitle",
    "occurrences": 2
  },
  {
    "ednKey": ":procedures",
    "keyKind": "keyword",
    "localName": "procedures",
    "osdkProperty": "procedures",
    "occurrences": 2
  },
  {
    "ednKey": ":purpose",
    "keyKind": "keyword",
    "localName": "purpose",
    "osdkProperty": "purpose",
    "occurrences": 1
  },
  {
    "ednKey": ":recipient",
    "keyKind": "keyword",
    "localName": "recipient",
    "osdkProperty": "recipient",
    "occurrences": 1
  },
  {
    "ednKey": ":retrieved-on",
    "keyKind": "keyword",
    "localName": "retrieved-on",
    "osdkProperty": "retrievedOn",
    "occurrences": 2
  },
  {
    "ednKey": ":review",
    "keyKind": "keyword",
    "localName": "review",
    "osdkProperty": "review",
    "occurrences": 3
  },
  {
    "ednKey": ":review-by",
    "keyKind": "keyword",
    "localName": "review-by",
    "osdkProperty": "reviewBy",
    "occurrences": 3
  },
  {
    "ednKey": ":role",
    "keyKind": "keyword",
    "localName": "role",
    "osdkProperty": "role",
    "occurrences": 1
  },
  {
    "ednKey": ":roles",
    "keyKind": "keyword",
    "localName": "roles",
    "osdkProperty": "roles",
    "occurrences": 1
  },
  {
    "ednKey": ":run/fixtures",
    "keyKind": "keyword",
    "namespace": "run",
    "localName": "fixtures",
    "osdkProperty": "runFixtures",
    "occurrences": 1
  },
  {
    "ednKey": ":run/today",
    "keyKind": "keyword",
    "namespace": "run",
    "localName": "today",
    "osdkProperty": "runToday",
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
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 2
  },
  {
    "ednKey": ":staff",
    "keyKind": "keyword",
    "localName": "staff",
    "osdkProperty": "staff",
    "occurrences": 1
  },
  {
    "ednKey": ":standing",
    "keyKind": "keyword",
    "localName": "standing",
    "osdkProperty": "standing",
    "occurrences": 2
  },
  {
    "ednKey": ":status",
    "keyKind": "keyword",
    "localName": "status",
    "osdkProperty": "status",
    "occurrences": 3
  },
  {
    "ednKey": ":step/after-submission",
    "keyKind": "keyword",
    "namespace": "step",
    "localName": "after-submission",
    "osdkProperty": "stepAfterSubmission",
    "occurrences": 1
  },
  {
    "ednKey": ":step/matsuri-intake",
    "keyKind": "keyword",
    "namespace": "step",
    "localName": "matsuri-intake",
    "osdkProperty": "stepMatsuriIntake",
    "occurrences": 1
  },
  {
    "ednKey": ":step/shakai-plan",
    "keyKind": "keyword",
    "namespace": "step",
    "localName": "shakai-plan",
    "osdkProperty": "stepShakaiPlan",
    "occurrences": 1
  },
  {
    "ednKey": ":step/share-packet",
    "keyKind": "keyword",
    "namespace": "step",
    "localName": "share-packet",
    "osdkProperty": "stepSharePacket",
    "occurrences": 1
  },
  {
    "ednKey": ":subdivision",
    "keyKind": "keyword",
    "localName": "subdivision",
    "osdkProperty": "subdivision",
    "occurrences": 5
  },
  {
    "ednKey": ":submission-proposal",
    "keyKind": "keyword",
    "localName": "submission-proposal",
    "osdkProperty": "submissionProposal",
    "occurrences": 1
  },
  {
    "ednKey": ":submit-to",
    "keyKind": "keyword",
    "localName": "submit-to",
    "osdkProperty": "submitTo",
    "occurrences": 2
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 2
  },
  {
    "ednKey": ":to",
    "keyKind": "keyword",
    "localName": "to",
    "osdkProperty": "to",
    "occurrences": 3
  },
  {
    "ednKey": ":unknowns",
    "keyKind": "keyword",
    "localName": "unknowns",
    "osdkProperty": "unknowns",
    "occurrences": 2
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 2
  },
  {
    "ednKey": ":version",
    "keyKind": "keyword",
    "localName": "version",
    "osdkProperty": "version",
    "occurrences": 3
  },
  {
    "ednKey": ":without-receipt",
    "keyKind": "keyword",
    "localName": "without-receipt",
    "osdkProperty": "withoutReceipt",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "EvidenceJpAddressChangeFixtureRunRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::docs/evidence/jp-address-change-fixture-run.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::docs/evidence/jp-address-change-fixture-run.edn",
      "title": "cloud-itonami/app-itonami-egov::docs/evidence/jp-address-change-fixture-run.edn#root",
      "runToday": "2026-11-23",
      "runFixtures": "{\":facts\":{\":person\":\"fixture-person-1\",\":event\":\":move\",\":from\":{\":country\":\":jp\",\":subdivision\":\":jp.fixture/city-a\"},\":to\":{\":country\":\":jp\",\":subdivision\":\":jp.fixture/city-b\"},\":moved-on\":\"2026-11-20\",\":address-confirmed?\":true},\":consent\":{\":decision\":\":approved\",\":recipient\":\":jp.fixture/city-b-office\",\":purpose\":\":address-change-intake\",\":items\":[\":moved-on\",\":procedures\",\":from\",\":principal-ref\",\":to\"],\":expires\":\"2026-12-31\"},\":agency\":{\":id\":\":jp.fixture/city-b-office\",\":name\":\"架空市B 市民課（テスト用）\",\":jurisdiction\":{\":country\":\":jp\",\":subdivision\":\":jp.fixture/city-b\"},\":confirmed?\":true},\":staff\":{\":id\":\"fixture-staff-1\",\":agency\":\":jp.fixture/city-b-office\",\":roles\":[\":intake\"]}}",
      "stepShakaiPlan": "{\":status\":\":candidates\",\":principal\":\"fixture-person-1\",\":applies-when\":\":move-between-municipalities\",\":candidates\":[{\":procedure/id\":\":jp/tenshutsu-todoke\",\":procedure/title\":\"転出届\",\":standing\":\":candidate\",\":deadline\":{\":kind\":\":before\",\":due-before\":\"2026-11-20\"},\":submit-to\":\":jp.fixture/city-a\",\":sources\":[{\":title\":\"住民基本台帳法 第24条（転出届）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/342AC0000000081\",\":law-revision-id\":\"342AC0000000081_20261024_508AC0000000066\",\":in-force-from\":\"2026-10-24\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"0b2692450e352983aa517f667e46c6935e206468b3cec92c735ef306121570da\",\":id\":\":jp.law/jumin-24\"}],\":unknowns\":[]},{\":procedure/id\":\":jp/tennyu-todoke\",\":procedure/title\":\"転入届\",\":standing\":\":candidate\",\":deadline\":{\":kind\":\":within-days\",\":days\":14,\":from\":\"2026-11-20\",\":due\":\"2026-12-04\"},\":submit-to\":\":jp.fixture/city-b\",\":sources\":[{\":title\":\"住民基本台帳法 第22条（転入届）\",\":issuer\":\"e-Gov 法令検索（デジタル庁）\",\":url\":\"https://laws.e-gov.go.jp/law/342AC0000000081\",\":law-revision-id\":\"342AC0000000081_20261024_508AC0000000066\",\":in-force-from\":\"2026-10-24\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"4fcd8ce5cb628859634e33ac4c64fe14c2a9f768caf7a72d4395ed83d21ccd2b\",\":id\":\":jp.law/jumin-22\"}],\":unknowns\":[]}],\":pack\":{\":id\":\":jp/residence-and-corporate-address\",\":version\":\"2026.12.07-1\",\":review\":\":unreviewed\",\":review-by\":\"2027-02-18\"},\":submission-proposal\":\":withheld-unreviewed-pack\",\":local-references\":[],\":note\":\"候補の一覧であり、届出の要否や受理を決めるのは当局。\"}",
      "stepSharePacket": "{\":status\":\":packet\",\":packet/recipient\":\":jp.fixture/city-b-office\",\":packet/purpose\":\":address-change-intake\",\":packet/expires\":\"2026-12-31\",\":packet/pack\":{\":id\":\":jp/residence-and-corporate-address\",\":version\":\"2026.12.07-1\",\":review\":\":unreviewed\",\":review-by\":\"2027-02-18\"},\":packet/items\":{\":moved-on\":\"2026-11-20\",\":procedures\":[\":jp/tenshutsu-todoke\",\":jp/tennyu-todoke\"],\":from\":{\":country\":\":jp\",\":subdivision\":\":jp.fixture/city-a\"},\":principal-ref\":\"fixture-person-1\",\":to\":{\":country\":\":jp\",\":subdivision\":\":jp.fixture/city-b\"}}}",
      "stepMatsuriIntake": "{\":handoff\":{\":to\":\":human-reviewer\",\":role\":\":case-reviewer\"},\":prepared-by\":\"fixture-staff-1\",\":agency\":\":jp.fixture/city-b-office\",\":note\":\"受付準備まで。受理・不受理・審査・通知の決定は担当者が行う。\",\":status\":\":ready-for-human-review\",\":procedures\":[\":jp/tennyu-todoke\"],\":checklist\":[\"届出事項（住民基本台帳法 第22条第1項各号）が揃っているかを担当者が確認する\",\"住所の異動に関する文書（同条第2項）の添付を担当者が確認する\",\"転入日から14日以内かを担当者が確認し、過ぎていれば扱いを担当者が判断する\"],\":pack\":{\":id\":\":jp/residence-and-corporate-address\",\":version\":\"2026.12.07-1\",\":review\":\":unreviewed\",\":review-by\":\"2027-02-18\"},\":decision\":null}",
      "stepAfterSubmission": "{\":without-receipt\":\":submitted-unconfirmed\"}"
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
          "ns": "run",
          "name": "today"
        },
        "2026-11-23"
      ],
      [
        {
          "$edn": "kw",
          "ns": "run",
          "name": "fixtures"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "facts"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "person"
                    },
                    "fixture-person-1"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "event"
                    },
                    {
                      "$edn": "kw",
                      "name": "move"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "from"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "country"
                          },
                          {
                            "$edn": "kw",
                            "name": "jp"
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "subdivision"
                          },
                          {
                            "$edn": "kw",
                            "ns": "jp.fixture",
                            "name": "city-a"
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "to"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "country"
                          },
                          {
                            "$edn": "kw",
                            "name": "jp"
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "subdivision"
                          },
                          {
                            "$edn": "kw",
                            "ns": "jp.fixture",
                            "name": "city-b"
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "moved-on"
                    },
                    "2026-11-20"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "address-confirmed?"
                    },
                    true
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "consent"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "decision"
                    },
                    {
                      "$edn": "kw",
                      "name": "approved"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "recipient"
                    },
                    {
                      "$edn": "kw",
                      "ns": "jp.fixture",
                      "name": "city-b-office"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "purpose"
                    },
                    {
                      "$edn": "kw",
                      "name": "address-change-intake"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "items"
                    },
                    {
                      "$edn": "set",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "moved-on"
                        },
                        {
                          "$edn": "kw",
                          "name": "procedures"
                        },
                        {
                          "$edn": "kw",
                          "name": "from"
                        },
                        {
                          "$edn": "kw",
                          "name": "principal-ref"
                        },
                        {
                          "$edn": "kw",
                          "name": "to"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "expires"
                    },
                    "2026-12-31"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "agency"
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
                      "ns": "jp.fixture",
                      "name": "city-b-office"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "架空市B 市民課（テスト用）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "jurisdiction"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "country"
                          },
                          {
                            "$edn": "kw",
                            "name": "jp"
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "subdivision"
                          },
                          {
                            "$edn": "kw",
                            "ns": "jp.fixture",
                            "name": "city-b"
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "confirmed?"
                    },
                    true
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "staff"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "id"
                    },
                    "fixture-staff-1"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "agency"
                    },
                    {
                      "$edn": "kw",
                      "ns": "jp.fixture",
                      "name": "city-b-office"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "roles"
                    },
                    {
                      "$edn": "set",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "intake"
                        }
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
          "ns": "step",
          "name": "shakai-plan"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "status"
              },
              {
                "$edn": "kw",
                "name": "candidates"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "principal"
              },
              "fixture-person-1"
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
                "name": "candidates"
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
                          "name": "standing"
                        },
                        {
                          "$edn": "kw",
                          "name": "candidate"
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
                                "name": "due-before"
                              },
                              "2026-11-20"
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
                          "ns": "jp.fixture",
                          "name": "city-a"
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
                                ],
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "id"
                                  },
                                  {
                                    "$edn": "kw",
                                    "ns": "jp.law",
                                    "name": "jumin-24"
                                  }
                                ]
                              ]
                            }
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
                          "items": []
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
                          "name": "standing"
                        },
                        {
                          "$edn": "kw",
                          "name": "candidate"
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
                                "name": "from"
                              },
                              "2026-11-20"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "due"
                              },
                              "2026-12-04"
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
                          "ns": "jp.fixture",
                          "name": "city-b"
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
                                ],
                                [
                                  {
                                    "$edn": "kw",
                                    "name": "id"
                                  },
                                  {
                                    "$edn": "kw",
                                    "ns": "jp.law",
                                    "name": "jumin-22"
                                  }
                                ]
                              ]
                            }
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
                          "items": []
                        }
                      ]
                    ]
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "pack"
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
                      "ns": "jp",
                      "name": "residence-and-corporate-address"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "version"
                    },
                    "2026.12.07-1"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "review"
                    },
                    {
                      "$edn": "kw",
                      "name": "unreviewed"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "review-by"
                    },
                    "2027-02-18"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "submission-proposal"
              },
              {
                "$edn": "kw",
                "name": "withheld-unreviewed-pack"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "local-references"
              },
              {
                "$edn": "vec",
                "items": []
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "note"
              },
              "候補の一覧であり、届出の要否や受理を決めるのは当局。"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "step",
          "name": "share-packet"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "status"
              },
              {
                "$edn": "kw",
                "name": "packet"
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "packet",
                "name": "recipient"
              },
              {
                "$edn": "kw",
                "ns": "jp.fixture",
                "name": "city-b-office"
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "packet",
                "name": "purpose"
              },
              {
                "$edn": "kw",
                "name": "address-change-intake"
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "packet",
                "name": "expires"
              },
              "2026-12-31"
            ],
            [
              {
                "$edn": "kw",
                "ns": "packet",
                "name": "pack"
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
                      "ns": "jp",
                      "name": "residence-and-corporate-address"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "version"
                    },
                    "2026.12.07-1"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "review"
                    },
                    {
                      "$edn": "kw",
                      "name": "unreviewed"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "review-by"
                    },
                    "2027-02-18"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "packet",
                "name": "items"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "moved-on"
                    },
                    "2026-11-20"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "procedures"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "ns": "jp",
                          "name": "tenshutsu-todoke"
                        },
                        {
                          "$edn": "kw",
                          "ns": "jp",
                          "name": "tennyu-todoke"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "from"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "country"
                          },
                          {
                            "$edn": "kw",
                            "name": "jp"
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "subdivision"
                          },
                          {
                            "$edn": "kw",
                            "ns": "jp.fixture",
                            "name": "city-a"
                          }
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "principal-ref"
                    },
                    "fixture-person-1"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "to"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "country"
                          },
                          {
                            "$edn": "kw",
                            "name": "jp"
                          }
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "subdivision"
                          },
                          {
                            "$edn": "kw",
                            "ns": "jp.fixture",
                            "name": "city-b"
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
      ],
      [
        {
          "$edn": "kw",
          "ns": "step",
          "name": "matsuri-intake"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "handoff"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "to"
                    },
                    {
                      "$edn": "kw",
                      "name": "human-reviewer"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "role"
                    },
                    {
                      "$edn": "kw",
                      "name": "case-reviewer"
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "prepared-by"
              },
              "fixture-staff-1"
            ],
            [
              {
                "$edn": "kw",
                "name": "agency"
              },
              {
                "$edn": "kw",
                "ns": "jp.fixture",
                "name": "city-b-office"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "note"
              },
              "受付準備まで。受理・不受理・審査・通知の決定は担当者が行う。"
            ],
            [
              {
                "$edn": "kw",
                "name": "status"
              },
              {
                "$edn": "kw",
                "name": "ready-for-human-review"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "procedures"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "ns": "jp",
                    "name": "tennyu-todoke"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "checklist"
              },
              {
                "$edn": "vec",
                "items": [
                  "届出事項（住民基本台帳法 第22条第1項各号）が揃っているかを担当者が確認する",
                  "住所の異動に関する文書（同条第2項）の添付を担当者が確認する",
                  "転入日から14日以内かを担当者が確認し、過ぎていれば扱いを担当者が判断する"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "pack"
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
                      "ns": "jp",
                      "name": "residence-and-corporate-address"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "version"
                    },
                    "2026.12.07-1"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "review"
                    },
                    {
                      "$edn": "kw",
                      "name": "unreviewed"
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "review-by"
                    },
                    "2027-02-18"
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "decision"
              },
              null
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "step",
          "name": "after-submission"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "without-receipt"
              },
              {
                "$edn": "kw",
                "name": "submitted-unconfirmed"
              }
            ]
          ]
        }
      ]
    ]
  }
] as const;
