// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: hermes/profiles/shakai/yakuwari.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "hermes/profiles/shakai/yakuwari.edn",
  "sourceSha256": "2e8922d8fa2cc06723a66ae27482fc3122241f997794b83e12cff1ee1900c09c",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:34:20.531Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ShakaiYakuwariRecord",
  "ShakaiYakuwariYakuwariCapabilitiesItem",
  "ShakaiYakuwariYakuwariRunnersItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 21
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 21
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 5
  },
  {
    "ednKey": ":runner",
    "keyKind": "keyword",
    "localName": "runner",
    "osdkProperty": "runner",
    "occurrences": 1
  },
  {
    "ednKey": ":weight",
    "keyKind": "keyword",
    "localName": "weight",
    "osdkProperty": "weight",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/capabilities",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "capabilities",
    "osdkProperty": "yakuwariCapabilities",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/runners",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "runners",
    "osdkProperty": "yakuwariRunners",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ShakaiYakuwariRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#root",
      "yakuwariCapabilities": "[{\":capability\":\":read_source\",\":decision\":\":autonomous\",\":note\":\"制度パック（seido/*.edn）と、本人が渡した事実だけを読む\"},{\":capability\":\":plan_procedures\",\":decision\":\":autonomous\",\":note\":\"候補・期限・出典・不明点を返す。届出の要否や受理は決めない\"},{\":capability\":\":draft_artifact\",\":decision\":\":autonomous\",\":note\":\"届出書の下書きと確認表。本人が確認するまで提出物にならない\"},{\":capability\":\":prepare_share_packet\",\":decision\":\":ask\",\":note\":\"本人が受領者・目的・項目・期限を指定して承認したときだけ、同意した項目で受け渡し票を作る。送信はしない\"},{\":capability\":\":record_local_receipt\",\":decision\":\":autonomous\",\":note\":\"自分の判断の証跡だけを host-local に残す\"},{\":capability\":\":submit_to_authority\",\":decision\":\":blocked\"},{\":capability\":\":issue_administrative_decision\",\":decision\":\":blocked\"},{\":capability\":\":determine_eligibility\",\":decision\":\":blocked\"},{\":capability\":\":external_messaging\",\":decision\":\":blocked\"},{\":capability\":\":publish\",\":decision\":\":blocked\"},{\":capability\":\":spend\",\":decision\":\":blocked\"},{\":capability\":\":transfer_funds\",\":decision\":\":blocked\"},{\":capability\":\":storage_upload\",\":decision\":\":blocked\"},{\":capability\":\":delete_data\",\":decision\":\":blocked\"},{\":capability\":\":manage_services\",\":decision\":\":blocked\"},{\":capability\":\":delegate_task\",\":decision\":\":blocked\"},{\":capability\":\":git_push\",\":decision\":\":blocked\"},{\":capability\":\":git_merge\",\":decision\":\":blocked\"},{\":capability\":\":use_signing_identity\",\":decision\":\":blocked\"},{\":capability\":\":export_private_keys\",\":decision\":\":blocked\"},{\":capability\":\":enable_cron\",\":decision\":\":blocked\"}]",
      "yakuwariRunners": "[{\":runner\":\":itonami-agent\",\":weight\":1}]"
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[0]",
      "capability": ":read_source",
      "decision": ":autonomous",
      "note": "制度パック（seido/*.edn）と、本人が渡した事実だけを読む"
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[1]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[1]",
      "capability": ":plan_procedures",
      "decision": ":autonomous",
      "note": "候補・期限・出典・不明点を返す。届出の要否や受理は決めない"
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[2]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[2]",
      "capability": ":draft_artifact",
      "decision": ":autonomous",
      "note": "届出書の下書きと確認表。本人が確認するまで提出物にならない"
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[3]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[3]",
      "capability": ":prepare_share_packet",
      "decision": ":ask",
      "note": "本人が受領者・目的・項目・期限を指定して承認したときだけ、同意した項目で受け渡し票を作る。送信はしない"
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[4]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[4]",
      "capability": ":record_local_receipt",
      "decision": ":autonomous",
      "note": "自分の判断の証跡だけを host-local に残す"
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[5]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[5]",
      "capability": ":submit_to_authority",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[6]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[6]",
      "capability": ":issue_administrative_decision",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[7]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[7]",
      "capability": ":determine_eligibility",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[8]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[8]",
      "capability": ":external_messaging",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[9]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[9]",
      "capability": ":publish",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[10]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[10]",
      "capability": ":spend",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[11]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[11]",
      "capability": ":transfer_funds",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[12]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[12]",
      "capability": ":storage_upload",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[13]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[13]",
      "capability": ":delete_data",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[14]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[14]",
      "capability": ":manage_services",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[15]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[15]",
      "capability": ":delegate_task",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[16]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[16]",
      "capability": ":git_push",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[17]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[17]",
      "capability": ":git_merge",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[18]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[18]",
      "capability": ":use_signing_identity",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[19]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[19]",
      "capability": ":export_private_keys",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[20]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/capabilities[20]",
      "capability": ":enable_cron",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "ShakaiYakuwariYakuwariRunnersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/runners[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/shakai/yakuwari.edn#:yakuwari/runners[0]",
      "runner": ":itonami-agent",
      "weight": 1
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
          "name": "capabilities",
          "ns": "yakuwari"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "read_source"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "制度パック（seido/*.edn）と、本人が渡した事実だけを読む"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "plan_procedures"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "候補・期限・出典・不明点を返す。届出の要否や受理は決めない"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "draft_artifact"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "届出書の下書きと確認表。本人が確認するまで提出物にならない"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "prepare_share_packet"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "ask"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "本人が受領者・目的・項目・期限を指定して承認したときだけ、同意した項目で受け渡し票を作る。送信はしない"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "record_local_receipt"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "autonomous"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "自分の判断の証跡だけを host-local に残す"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "submit_to_authority"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "issue_administrative_decision"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "determine_eligibility"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "external_messaging"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "publish"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "spend"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "transfer_funds"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "storage_upload"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "delete_data"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "manage_services"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "delegate_task"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "git_push"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "git_merge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "use_signing_identity"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "export_private_keys"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
                    "name": "capability"
                  },
                  {
                    "$edn": "kw",
                    "name": "enable_cron"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "decision"
                  },
                  {
                    "$edn": "kw",
                    "name": "blocked"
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
          "name": "runners",
          "ns": "yakuwari"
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
                    "name": "runner"
                  },
                  {
                    "$edn": "kw",
                    "name": "itonami-agent"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "weight"
                  },
                  1
                ]
              ]
            }
          ]
        }
      ]
    ],
    "defaultNs": "yakuwari"
  }
] as const;
