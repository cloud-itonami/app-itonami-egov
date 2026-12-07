// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: seido/at.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "seido/at.edn",
  "sourceSha256": "492c9e002dc220485ebe9a4934a70fa7c9e60ebd62e0cd33dcde1ee5ee02b2d3",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:34:20.531Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeidoAtRecord",
  "SeidoAtPackProceduresItem"
] as const;

export const EDN_KEY_MAPPING = [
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
    "ednKey": ":at.fixture/gemeinde-a",
    "keyKind": "keyword",
    "namespace": "at.fixture",
    "localName": "gemeinde-a",
    "osdkProperty": "atFixtureGemeindeA",
    "occurrences": 1
  },
  {
    "ednKey": ":at.gemeinde/wien",
    "keyKind": "keyword",
    "namespace": "at.gemeinde",
    "localName": "wien",
    "osdkProperty": "atGemeindeWien",
    "occurrences": 1
  },
  {
    "ednKey": ":at.law/meldeg-3",
    "keyKind": "keyword",
    "namespace": "at.law",
    "localName": "meldeg-3",
    "osdkProperty": "atLawMeldeg3",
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
    "occurrences": 1
  },
  {
    "ednKey": ":in-force-from",
    "keyKind": "keyword",
    "localName": "in-force-from",
    "osdkProperty": "inForceFrom",
    "occurrences": 1
  },
  {
    "ednKey": ":issuer",
    "keyKind": "keyword",
    "localName": "issuer",
    "osdkProperty": "issuer",
    "occurrences": 2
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
    "occurrences": 2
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
    "occurrences": 2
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
    "occurrences": 3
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
    "occurrences": 2
  },
  {
    "ednKey": ":topic",
    "keyKind": "keyword",
    "localName": "topic",
    "osdkProperty": "topic",
    "occurrences": 1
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
    "occurrences": 2
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeidoAtRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/at.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/at.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/at.edn#root",
      "packId": ":at/meldegesetz-move",
      "packVersion": "2026.11.18-1",
      "packJurisdiction": "[\":at\"]",
      "packLanguage": ":de",
      "packRequiresSubdivision": false,
      "packSubdivisions": "{\":at.gemeinde/wien\":{\":name\":\"Wien\",\":fixture\":false,\":knowledge\":{\":registry\":\"cloud-itonami/app-itonami-itonami-registry\",\":commit\":\"318be726826f8a3a430249135e20bfae22d147ff\",\":path\":\"skills/knowledge/municipal-ordinance-knowledge/references/municipality/aut-vienna/datascript-tx.edn\",\":sha256\":\"e63bf3206cf66ba3259230af9cb89c9618d80ce0a87239432aab1a7939ec686e\"},\":references\":[{\":id\":\":at.wien/bauordnung-geschichte\",\":title\":\"Bauordnung（Wien Geschichte Wiki、歴史の解説）\",\":issuer\":\"Stadt Wien（Wien Geschichte Wiki）\",\":url\":\"https://www.geschichtewiki.wien.gv.at/Bauordnung\",\":topic\":\":building\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"ed5d40dd9fe695eb49e1fcea9e3f06a1db79d03e90e05335cf69d074c6ef4e36\"}]},\":at.fixture/gemeinde-a\":{\":name\":\"Fiktive Gemeinde A（テスト用・実在しない）\",\":fixture\":true}}",
      "packCheckedOn": "2026-11-18",
      "packReviewBy": "2027-02-18",
      "reviewStatus": ":unreviewed",
      "reviewReviewer": "",
      "reviewReviewedOn": "",
      "packSources": "{\":at.law/meldeg-3\":{\":title\":\"Meldegesetz 1991 (MeldeG) § 3 Unterkunft in Wohnungen; An- oder Ummeldung\",\":issuer\":\"Rechtsinformationssystem des Bundes (RIS), Bundeskanzleramt\",\":url\":\"https://ogd.ris.bka.gv.at/Dokumente/Bundesnormen/NOR40257117/NOR40257117.html\",\":api\":\"https://data.bka.gv.at/ris/api/v2.6/Bundesrecht?Applikation=BrKons&Gesetzesnummer=10005799&Abschnitt.Von=3&Abschnitt.Bis=3&Abschnitt.Typ=Paragraph&Fassung.FassungVom=2026-11-18\",\":law-revision-id\":\"NOR40257117（Gesetzesnummer 10005799）\",\":in-force-from\":\"2023-12-12\",\":digest-scope\":\":section-page\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"29646d2d192f307a02a5b57c5890ffe2715bd0d1d61e8e6ee59655b0011aee82\"}}",
      "packProcedures": "[{\":procedure/id\":\":at/anmeldung\",\":procedure/title\":\"Anmeldung oder Ummeldung（住所の届出）\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":within-days\",\":days\":3,\":anchor\":\":moved-on\"},\":submit-to\":\":to-municipality\",\":unknowns\":[\":at/anmeldung-or-ummeldung-not-distinguished\",\":at/abmeldung-not-covered\"],\":sources\":[\":at.law/meldeg-3\"]}]"
    }
  },
  {
    "objectApiName": "SeidoAtPackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/at.edn#:pack/procedures[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/at.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/at.edn#:pack/procedures[0]",
      "procedureId": ":at/anmeldung",
      "procedureTitle": "Anmeldung oder Ummeldung（住所の届出）",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":3,\":anchor\":\":moved-on\"}",
      "submitTo": ":to-municipality",
      "unknowns": "[\":at/anmeldung-or-ummeldung-not-distinguished\",\":at/abmeldung-not-covered\"]",
      "sources": "[\":at.law/meldeg-3\"]"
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
          "ns": "at",
          "name": "meldegesetz-move"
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
              "name": "at"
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
          "name": "de"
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
                "ns": "at.gemeinde",
                "name": "wien"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Wien"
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
                          "318be726826f8a3a430249135e20bfae22d147ff"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "path"
                          },
                          "skills/knowledge/municipal-ordinance-knowledge/references/municipality/aut-vienna/datascript-tx.edn"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "sha256"
                          },
                          "e63bf3206cf66ba3259230af9cb89c9618d80ce0a87239432aab1a7939ec686e"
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
                                "ns": "at.wien",
                                "name": "bauordnung-geschichte"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "title"
                              },
                              "Bauordnung（Wien Geschichte Wiki、歴史の解説）"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "issuer"
                              },
                              "Stadt Wien（Wien Geschichte Wiki）"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "url"
                              },
                              "https://www.geschichtewiki.wien.gv.at/Bauordnung"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "topic"
                              },
                              {
                                "$edn": "kw",
                                "name": "building"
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
                              "ed5d40dd9fe695eb49e1fcea9e3f06a1db79d03e90e05335cf69d074c6ef4e36"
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
                "ns": "at.fixture",
                "name": "gemeinde-a"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Fiktive Gemeinde A（テスト用・実在しない）"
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
                "ns": "at.law",
                "name": "meldeg-3"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Meldegesetz 1991 (MeldeG) § 3 Unterkunft in Wohnungen; An- oder Ummeldung"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Rechtsinformationssystem des Bundes (RIS), Bundeskanzleramt"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://ogd.ris.bka.gv.at/Dokumente/Bundesnormen/NOR40257117/NOR40257117.html"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://data.bka.gv.at/ris/api/v2.6/Bundesrecht?Applikation=BrKons&Gesetzesnummer=10005799&Abschnitt.Von=3&Abschnitt.Bis=3&Abschnitt.Typ=Paragraph&Fassung.FassungVom=2026-11-18"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "NOR40257117（Gesetzesnummer 10005799）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "in-force-from"
                    },
                    "2023-12-12"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "digest-scope"
                    },
                    {
                      "$edn": "kw",
                      "name": "section-page"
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
                    "29646d2d192f307a02a5b57c5890ffe2715bd0d1d61e8e6ee59655b0011aee82"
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
                    "ns": "at",
                    "name": "anmeldung"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Anmeldung oder Ummeldung（住所の届出）"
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
                        3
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
                        "ns": "at",
                        "name": "anmeldung-or-ummeldung-not-distinguished"
                      },
                      {
                        "$edn": "kw",
                        "ns": "at",
                        "name": "abmeldung-not-covered"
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
                        "ns": "at.law",
                        "name": "meldeg-3"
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
