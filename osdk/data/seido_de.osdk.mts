// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: seido/de.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "seido/de.edn",
  "sourceSha256": "76e9f40492752a881a73f6d77d5337615a8f036a266cc7758ab2af2d977011ca",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:34:20.531Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeidoDeRecord",
  "SeidoDePackProceduresItem"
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
    "ednKey": ":commit",
    "keyKind": "keyword",
    "localName": "commit",
    "osdkProperty": "commit",
    "occurrences": 2
  },
  {
    "ednKey": ":days",
    "keyKind": "keyword",
    "localName": "days",
    "osdkProperty": "days",
    "occurrences": 1
  },
  {
    "ednKey": ":de.fixture/gemeinde-a",
    "keyKind": "keyword",
    "namespace": "de.fixture",
    "localName": "gemeinde-a",
    "osdkProperty": "deFixtureGemeindeA",
    "occurrences": 1
  },
  {
    "ednKey": ":de.land/berlin",
    "keyKind": "keyword",
    "namespace": "de.land",
    "localName": "berlin",
    "osdkProperty": "deLandBerlin",
    "occurrences": 1
  },
  {
    "ednKey": ":de.law/bmg-17",
    "keyKind": "keyword",
    "namespace": "de.law",
    "localName": "bmg-17",
    "osdkProperty": "deLawBmg17",
    "occurrences": 1
  },
  {
    "ednKey": ":de.stadt/muenchen",
    "keyKind": "keyword",
    "namespace": "de.stadt",
    "localName": "muenchen",
    "osdkProperty": "deStadtMuenchen",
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
    "occurrences": 3
  },
  {
    "ednKey": ":id",
    "keyKind": "keyword",
    "localName": "id",
    "osdkProperty": "id",
    "occurrences": 4
  },
  {
    "ednKey": ":issuer",
    "keyKind": "keyword",
    "localName": "issuer",
    "osdkProperty": "issuer",
    "occurrences": 5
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
    "occurrences": 2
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
    "occurrences": 2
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
    "occurrences": 2
  },
  {
    "ednKey": ":registry",
    "keyKind": "keyword",
    "localName": "registry",
    "osdkProperty": "registry",
    "occurrences": 2
  },
  {
    "ednKey": ":retrieved-on",
    "keyKind": "keyword",
    "localName": "retrieved-on",
    "osdkProperty": "retrievedOn",
    "occurrences": 5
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
    "occurrences": 7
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
    "occurrences": 5
  },
  {
    "ednKey": ":topic",
    "keyKind": "keyword",
    "localName": "topic",
    "osdkProperty": "topic",
    "occurrences": 4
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
    "occurrences": 5
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeidoDeRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/de.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/de.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/de.edn#root",
      "packId": ":de/melderecht-move",
      "packVersion": "2026.11.18-1",
      "packJurisdiction": "[\":de\"]",
      "packLanguage": ":de",
      "packRequiresSubdivision": false,
      "packSubdivisions": "{\":de.land/berlin\":{\":name\":\"Land Berlin\",\":fixture\":false,\":knowledge\":{\":registry\":\"cloud-itonami/app-itonami-itonami-registry\",\":commit\":\"318be726826f8a3a430249135e20bfae22d147ff\",\":path\":\"skills/knowledge/municipal-ordinance-knowledge/references/municipality/deu-berlin/datascript-tx.edn\",\":sha256\":\"dedd5b55f39e3982f8cabf88a3a4d174009c575569060e8381f49cd324309cc7\"},\":references\":[{\":id\":\":de.berlin/informationsfreiheitsgesetz\",\":title\":\"Berliner Informationsfreiheitsgesetz (IFG)\",\":issuer\":\"Berliner Beauftragte für Datenschutz und Informationsfreiheit\",\":url\":\"https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/gesetzestexte/2025-GVBl_IFG.pdf\",\":topic\":\":freedom-of-information\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"a1a0ca2f687b71a912db85770f5fe2e43efeac202c4bf5a8bec915b542c3ebf9\"},{\":id\":\":de.berlin/datenschutzgesetz\",\":title\":\"Berliner Datenschutzgesetz (BlnDSG)\",\":issuer\":\"Berliner Beauftragte für Datenschutz und Informationsfreiheit\",\":url\":\"https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/gesetzestexte/2022-BlnBDI_BlnDSG.pdf\",\":topic\":\":data-protection\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"f2aacc3ca88af018687cf93291320046ed59b83373c49a52768c31afa418e5dd\"}]},\":de.stadt/muenchen\":{\":name\":\"Landeshauptstadt München\",\":fixture\":false,\":knowledge\":{\":registry\":\"cloud-itonami/app-itonami-itonami-registry\",\":commit\":\"318be726826f8a3a430249135e20bfae22d147ff\",\":path\":\"skills/knowledge/municipal-ordinance-knowledge/references/municipality/deu-munich/datascript-tx.edn\",\":sha256\":\"4052c9bb09550cafca6a4893ec26417753c9c38f174e3c33c506c7b859666266\"},\":references\":[{\":id\":\":de.muenchen/gruenanlagensatzung\",\":title\":\"Satzung über die Benutzung der städtischen öffentlichen Grünanlagen (Grünanlagensatzung)\",\":issuer\":\"Landeshauptstadt München\",\":url\":\"https://stadt.muenchen.de/rathaus/stadtrecht/vorschrift/810/version1/0.html\",\":topic\":\":public-space\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"d0f94e5d5d573601f1f3e0ee55780305e2a2588494764f538b495f65598d420a\"},{\":id\":\":de.muenchen/strassenreinigungssatzung\",\":title\":\"Satzung über die Straßenreinigung der Landeshauptstadt München (Straßenreinigungssatzung)\",\":issuer\":\"Landeshauptstadt München\",\":url\":\"https://stadt.muenchen.de/rathaus/stadtrecht/vorschrift/240/version3/0.html\",\":topic\":\":sanitation\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"df03ef8c96b847568f97869bdf026f61734f435060437a7a850cd366e4f1790b\"}]},\":de.fixture/gemeinde-a\":{\":name\":\"Fiktive Gemeinde A（テスト用・実在しない）\",\":fixture\":true}}",
      "packCheckedOn": "2026-11-18",
      "packReviewBy": "2027-02-18",
      "reviewStatus": ":unreviewed",
      "reviewReviewer": "",
      "reviewReviewedOn": "",
      "packSources": "{\":de.law/bmg-17\":{\":title\":\"Bundesmeldegesetz (BMG) § 17 Anmeldung, Abmeldung\",\":issuer\":\"Bundesministerium der Justiz / juris（gesetze-im-internet.de、非公式の統合版）\",\":url\":\"https://www.gesetze-im-internet.de/bmg/__17.html\",\":api\":\"https://www.gesetze-im-internet.de/bmg/xml.zip\",\":law-revision-id\":\"BMG, zuletzt geändert durch Art. 10 G v. 22.7.2026 I Nr. 222（xml.zip builddate 20261116220005）\",\":digest-scope\":\":section-page\",\":retrieved-on\":\"2026-11-18\",\":sha256\":\"c377275ab2ce15f8393536c53549b96c22c6b31b06f37e87ac8ab0ee4c1905cb\"}}",
      "packProcedures": "[{\":procedure/id\":\":de/anmeldung\",\":procedure/title\":\"Anmeldung（住所の届出）\",\":subject\":\":person\",\":applies-when\":[\":move-within-municipality\",\":move-between-municipalities\"],\":deadline\":{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"},\":submit-to\":\":to-municipality\",\":unknowns\":[\":de/competent-meldebehoerde-not-in-cited-section\"],\":sources\":[\":de.law/bmg-17\"]}]"
    }
  },
  {
    "objectApiName": "SeidoDePackProceduresItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::seido/de.edn#:pack/procedures[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::seido/de.edn",
      "title": "cloud-itonami/app-itonami-egov::seido/de.edn#:pack/procedures[0]",
      "procedureId": ":de/anmeldung",
      "procedureTitle": "Anmeldung（住所の届出）",
      "subject": ":person",
      "appliesWhen": "[\":move-within-municipality\",\":move-between-municipalities\"]",
      "deadline": "{\":kind\":\":within-days\",\":days\":14,\":anchor\":\":moved-on\"}",
      "submitTo": ":to-municipality",
      "unknowns": "[\":de/competent-meldebehoerde-not-in-cited-section\"]",
      "sources": "[\":de.law/bmg-17\"]"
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
          "ns": "de",
          "name": "melderecht-move"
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
              "name": "de"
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
                "ns": "de.land",
                "name": "berlin"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Land Berlin"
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
                          "skills/knowledge/municipal-ordinance-knowledge/references/municipality/deu-berlin/datascript-tx.edn"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "sha256"
                          },
                          "dedd5b55f39e3982f8cabf88a3a4d174009c575569060e8381f49cd324309cc7"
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
                                "ns": "de.berlin",
                                "name": "informationsfreiheitsgesetz"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "title"
                              },
                              "Berliner Informationsfreiheitsgesetz (IFG)"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "issuer"
                              },
                              "Berliner Beauftragte für Datenschutz und Informationsfreiheit"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "url"
                              },
                              "https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/gesetzestexte/2025-GVBl_IFG.pdf"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "topic"
                              },
                              {
                                "$edn": "kw",
                                "name": "freedom-of-information"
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
                              "a1a0ca2f687b71a912db85770f5fe2e43efeac202c4bf5a8bec915b542c3ebf9"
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
                                "ns": "de.berlin",
                                "name": "datenschutzgesetz"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "title"
                              },
                              "Berliner Datenschutzgesetz (BlnDSG)"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "issuer"
                              },
                              "Berliner Beauftragte für Datenschutz und Informationsfreiheit"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "url"
                              },
                              "https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/gesetzestexte/2022-BlnBDI_BlnDSG.pdf"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "topic"
                              },
                              {
                                "$edn": "kw",
                                "name": "data-protection"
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
                              "f2aacc3ca88af018687cf93291320046ed59b83373c49a52768c31afa418e5dd"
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
                "ns": "de.stadt",
                "name": "muenchen"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "name"
                    },
                    "Landeshauptstadt München"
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
                          "skills/knowledge/municipal-ordinance-knowledge/references/municipality/deu-munich/datascript-tx.edn"
                        ],
                        [
                          {
                            "$edn": "kw",
                            "name": "sha256"
                          },
                          "4052c9bb09550cafca6a4893ec26417753c9c38f174e3c33c506c7b859666266"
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
                                "ns": "de.muenchen",
                                "name": "gruenanlagensatzung"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "title"
                              },
                              "Satzung über die Benutzung der städtischen öffentlichen Grünanlagen (Grünanlagensatzung)"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "issuer"
                              },
                              "Landeshauptstadt München"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "url"
                              },
                              "https://stadt.muenchen.de/rathaus/stadtrecht/vorschrift/810/version1/0.html"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "topic"
                              },
                              {
                                "$edn": "kw",
                                "name": "public-space"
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
                              "d0f94e5d5d573601f1f3e0ee55780305e2a2588494764f538b495f65598d420a"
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
                                "ns": "de.muenchen",
                                "name": "strassenreinigungssatzung"
                              }
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "title"
                              },
                              "Satzung über die Straßenreinigung der Landeshauptstadt München (Straßenreinigungssatzung)"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "issuer"
                              },
                              "Landeshauptstadt München"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "url"
                              },
                              "https://stadt.muenchen.de/rathaus/stadtrecht/vorschrift/240/version3/0.html"
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "topic"
                              },
                              {
                                "$edn": "kw",
                                "name": "sanitation"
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
                              "df03ef8c96b847568f97869bdf026f61734f435060437a7a850cd366e4f1790b"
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
                "ns": "de.fixture",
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
                "ns": "de.law",
                "name": "bmg-17"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "title"
                    },
                    "Bundesmeldegesetz (BMG) § 17 Anmeldung, Abmeldung"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "issuer"
                    },
                    "Bundesministerium der Justiz / juris（gesetze-im-internet.de、非公式の統合版）"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "url"
                    },
                    "https://www.gesetze-im-internet.de/bmg/__17.html"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "api"
                    },
                    "https://www.gesetze-im-internet.de/bmg/xml.zip"
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "law-revision-id"
                    },
                    "BMG, zuletzt geändert durch Art. 10 G v. 22.7.2026 I Nr. 222（xml.zip builddate 20261116220005）"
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
                    "c377275ab2ce15f8393536c53549b96c22c6b31b06f37e87ac8ab0ee4c1905cb"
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
                    "ns": "de",
                    "name": "anmeldung"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "procedure",
                    "name": "title"
                  },
                  "Anmeldung（住所の届出）"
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
                        "ns": "de",
                        "name": "competent-meldebehoerde-not-in-cited-section"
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
                        "ns": "de.law",
                        "name": "bmg-17"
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
