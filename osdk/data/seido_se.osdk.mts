// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: seido/se.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "seido/se.edn",
  "sourceSha256": "fedc37b09d85b28fe26ee20eaa8c264dfd2ab9eec7ced1fb5f2faed5d7dc55e1",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:34:20.531Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeidoSeRecord",
  "SeidoSePackProceduresItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":agency",
    "keyKind": "keyword",
    "localName": "agency",
    "osdkProperty": "agency",
    "occurrences": 1
  },
  {
    "ednKey": ":anchor",
    "keyKind": "keyword",
    "localName": "anchor",
    "osdkProperty": "anchor",
    "occurrences": 1
  },
  {
    "ednKey": ":api",
    "keyKind": "keyword",
    "localName": "api",
    "osdkProperty": "api",
    "occurrences": 1
  },
  {
    "ednKey": ":applies-when",
    "keyKind": "keyword",
    "localName": "applies-when",
    "osdkProperty": "appliesWhen",
    "occurrences": 1
  },
  {
    "ednKey": ":commit",
    "keyKind": "keyword",
    "localName": "commit",
    "osdkProperty": "commit",
    "occurrences": 1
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
    "occurrences": 1
  },
  {
    "ednKey": ":digest-scope",
    "keyKind": "keyword",
    "localName": "digest-scope",
    "osdkProperty": "digestScope",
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
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
    "occurrences": 2
  },
  {
    "ednKey": ":issuer",
    "keyKind": "keyword",
    "localName": "issuer",
    "osdkProperty": "issuer",
    "occurrences": 3
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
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
    "ednKey": ":law-revision-id",
    "keyKind": "keyword",
    "localName": "law-revision-id",
    "osdkProperty": "lawRevisionId",
    "occurrences": 1
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 3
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
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 1
  },
  {
    "ednKey": ":procedure/id",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "id",
    "osdkProperty": "procedureId",
    "occurrences": 1
  },
  {
    "ednKey": ":procedure/title",
    "keyKind": "keyword",
    "namespace": "procedure",
    "localName": "title",
    "osdkProperty": "procedureTitle",
    "occurrences": 1
  },
  {
    "ednKey": ":references",
    "keyKind": "keyword",
    "localName": "references",
    "osdkProperty": "references",
    "occurrences": 1
  },
  {
    "ednKey": ":registry",
    "keyKind": "keyword",
    "localName": "registry",
    "osdkProperty": "registry",
    "occurrences": 1
  },
  {
    "ednKey": ":retrieved-on",
    "keyKind": "keyword",
    "localName": "retrieved-on",
    "osdkProperty": "retrievedOn",
    "occurrences": 3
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
    "ednKey": ":se.fixture/kommun-a",
    "keyKind": "keyword",
    "namespace": "se.fixture",
    "localName": "kommun-a",
    "osdkProperty": "seFixtureKommunA",
    "occurrences": 1
  },
  {
    "ednKey": ":se.kommun/goteborg",
    "keyKind": "keyword",
    "namespace": "se.kommun",
    "localName": "goteborg",
    "osdkProperty": "seKommunGoteborg",
    "occurrences": 1
  },
  {
    "ednKey": ":se.law/fbl-25",
    "keyKind": "keyword",
    "namespace": "se.law",
    "localName": "fbl-25",
    "osdkProperty": "seLawFbl25",
    "occurrences": 1
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 4
  },
  {
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 1
  },
  {
    "ednKey": ":subject",
    "keyKind": "keyword",
    "localName": "subject",
    "osdkProperty": "subject",
    "occurrences": 1
  },
  {
    "ednKey": ":submit-to",
    "keyKind": "keyword",
    "localName": "submit-to",
    "osdkProperty": "submitTo",
    "occurrences": 1
  },
  {
    "ednKey": ":title",
    "keyKind": "keyword",
    "localName": "title",
    "osdkProperty": "title",
    "occurrences": 3
  },
  {
    "ednKey": ":topic",
    "keyKind": "keyword",
    "localName": "topic",
    "osdkProperty": "topic",
    "occurrences": 2
  },
  {
    "ednKey": ":unknowns",
    "keyKind": "keyword",
    "localName": "unknowns",
    "osdkProperty": "unknowns",
    "occurrences": 1
  },
  {
    "ednKey": ":url",
    "keyKind": "keyword",
    "localName": "url",
    "osdkProperty": "url",
    "occurrences": 3
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeidoSeRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/se.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/se.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/se.edn#root",
      "packId": ":se/folkbokforing-move",
      "packVersion": "2026.11.18-1",
      "packJurisdiction": "[\":se\"]",
      "packLanguage": ":sv",
      "packRequiresSubdivision": false,
      "packSubdivisions": "{\":se.kommun/goteborg\":{\":name\":\"Göteborgs kommun\",\":fixture\":false,\":knowledge\":{\":registry\":\"cloud-itonami/app-itonami-itonami-registry\",\":commit\":\"312b6f648b16e7994bf9e57af3ca05495bcb786e\",\":path\":\"skills/knowledge/municipal-ordinance-knowledge/references/municipality/swe-gothenburg/datascript-tx.edn\",\":sha256\":\"9da4e5626a0b934cea180fe83a10e4062392dd4706bacdb26f631069b0856fdb\"},\":references\":[{\":id\":\":se.goteborg/lokala-ordningsforeskrifter\",\":title\":\"Lokala ordningsföreskrifter för Göteborgs kommun\",\":issuer\":\"Göteborgs Stad\",\":url\":\"https://goteborg.se/wps/wcm/connect/6b3e77e8-c13a-4d62-bcc4-f7809e7a4912/Lokala+ordningsf%C3%B6reskrifter+f%C3%B6r+G%C3%B6teborgs+kommun.pdf?MOD=AJPERES\",\":topic\":\":public-order\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"66ce988d3f9daa0e573218246bc0d5bbca4569fb5baa71937fc447a039f3005b\"},{\":id\":\":se.goteborg/stadsmiljopolicy\",\":title\":\"Göteborgs Stadsmiljöpolicy\",\":issuer\":\"Göteborgs Stad\",\":url\":\"https://goteborg.se/wps/wcm/connect/3ffbf99d-7a74-48b3-8cf4-e88192e91e59/G%C3%B6teborgs+stadsmilj%C3%B6policy+%C3%B6vergripande.pdf?MOD=AJPERES\",\":topic\":\":urban-planning\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"6b7cec808d8666e636de8f0a04afa375885690a254610b57d8882d59b800cec0\"}]},\":se.fixture/kommun-a\":{\":name\":\"Fiktiv kommun A（テスト用・実在しない）\",\":fixture\":true}}",
      "packCheckedOn": "2026-11-18",
      "packReviewBy": "2027-02-18",
      "reviewStatus": ":unreviewed",
      "reviewReviewer": "",
      "reviewReviewedOn": "",
      "packSources": "{\":se.law/fbl-25\":{\":title\":\"Folkbokföringslag (1991:481) 25 §\",\":issuer\":\"Sveriges riksdag（Regeringskansliet / Lagrummet）\",\":url\":\"https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/folkbokforingslag-1991481_sfs-1991-481/\",\":api\":\"https://data.riksdagen.se/dokument/sfs-1991-481.text\",\":law-revision-id\":\"SFS 1991:481 ändrad t.o.m. SFS 2026:1613\",\":digest-scope\":\":whole-document\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"bdaa12bc4ea3eb5cb6b3fab600325820e299cf3193e45de98e2de7bdf2b0bf7d\"}}",
      "packProcedures": "[{\":procedure/id\":\":se/flyttanmalan\",\":procedure/title\":\"Flyttanmälan（引越しの届出）\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":within-days\",\":days\":7,\":anchor\":\":moved-on\"},\":submit-to\":{\":agency\":\":se/skatteverket\",\":name\":\"Skatteverket\"},\":unknowns\":[\":se/postal-address-change-without-move\"],\":sources\":[\":se.law/fbl-25\"]}]"
    }
  },
  {
    "objectApiName": "SeidoSePackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/se.edn#:pack/procedures[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/se.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/se.edn#:pack/procedures[0]",
      "procedureId": ":se/flyttanmalan",
      "procedureTitle": "Flyttanmälan（引越しの届出）",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":7,\":anchor\":\":moved-on\"}",
      "submitTo": "{\":agency\":\":se/skatteverket\",\":name\":\"Skatteverket\"}",
      "unknowns": "[\":se/postal-address-change-without-move\"]",
      "sources": "[\":se.law/fbl-25\"]"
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
          "ns": "se",
          "name": "folkbokforing-move"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "pack",
          "name": "version"
        },
        "2026.11.18-1"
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
              "name": "se"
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
          "name": "sv"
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
                "ns": "se.kommun",
                "name": "goteborg"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Göteborgs kommun"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "fixture"
                    },
                    false
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "knowledge"
                    },
                    {
                      "$edn": "map",
                      "entries": [
                        [
                          {
                            "$edn": "kw",
                            "name": "registry"
                          },
                          "cloud-itonami/app-itonami-itonami-registry"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "commit"
                          },
                          "312b6f648b16e7994bf9e57af3ca05495bcb786e"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "path"
                          },
                          "skills/knowledge/municipal-ordinance-knowledge/references/municipality/swe-gothenburg/datascript-tx.edn"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "sha256"
                          },
                          "9da4e5626a0b934cea180fe83a10e4062392dd4706bacdb26f631069b0856fdb"
                        ]
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "references"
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
                                "ns": "se.goteborg",
                                "name": "lokala-ordningsforeskrifter"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "title"
                              },
                              "Lokala ordningsföreskrifter för Göteborgs kommun"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "issuer"
                              },
                              "Göteborgs Stad"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "url"
                              },
                              "https://goteborg.se/wps/wcm/connect/6b3e77e8-c13a-4d62-bcc4-f7809e7a4912/Lokala+ordningsf%C3%B6reskrifter+f%C3%B6r+G%C3%B6teborgs+kommun.pdf?MOD=AJPERES"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "topic"
                              },
                              {
                                "$edn": "kw",
                                "name": "public-order"
                              }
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
                              "66ce988d3f9daa0e573218246bc0d5bbca4569fb5baa71937fc447a039f3005b"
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
                                "ns": "se.goteborg",
                                "name": "stadsmiljopolicy"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "title"
                              },
                              "Göteborgs Stadsmiljöpolicy"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "issuer"
                              },
                              "Göteborgs Stad"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "url"
                              },
                              "https://goteborg.se/wps/wcm/connect/3ffbf99d-7a74-48b3-8cf4-e88192e91e59/G%C3%B6teborgs+stadsmilj%C3%B6policy+%C3%B6vergripande.pdf?MOD=AJPERES"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "topic"
                              },
                              {
                                "$edn": "kw",
                                "name": "urban-planning"
                              }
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
                              "6b7cec808d8666e636de8f0a04afa375885690a254610b57d8882d59b800cec0"
                            ]
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "ns": "se.fixture",
                "name": "kommun-a"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Fiktiv kommun A（テスト用・実在しない）"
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
        "2026-11-18"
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
          "name": "sources"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "se.law",
                "name": "fbl-25"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Folkbokföringslag (1991:481) 25 §"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Sveriges riksdag（Regeringskansliet / Lagrummet）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/folkbokforingslag-1991481_sfs-1991-481/"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://data.riksdagen.se/dokument/sfs-1991-481.text"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "SFS 1991:481 ändrad t.o.m. SFS 2026:1613"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "digest-scope"
                    },
                    {
                      "$edn": "kw",
                      "name": "whole-document"
                    }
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
                    "bdaa12bc4ea3eb5cb6b3fab600325820e299cf3193e45de98e2de7bdf2b0bf7d"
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
                    "ns": "se",
                    "name": "flyttanmalan"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Flyttanmälan（引越しの届出）"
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
                          "ns": "se",
                          "name": "skatteverket"
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "name"
                        },
                        "Skatteverket"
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
                        "ns": "se",
                        "name": "postal-address-change-without-move"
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
                        "ns": "se.law",
                        "name": "fbl-25"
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
