// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-egov :: hermes/profiles/kaisha/itonami.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-egov",
  "relativePath": "hermes/profiles/kaisha/itonami.edn",
  "sourceSha256": "4e10dd731edb9af07e15c5435b13db05fe16e74542dca96018341d160a73d3b7",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:34:20.531Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "KaishaItonamiRecord",
  "KaishaItonamiCapabilitiesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":agent/kind",
    "keyKind": "keyword",
    "namespace": "agent",
    "localName": "kind",
    "osdkProperty": "agentKind",
    "occurrences": 1
  },
  {
    "ednKey": ":authorities",
    "keyKind": "keyword",
    "localName": "authorities",
    "osdkProperty": "authorities",
    "occurrences": 1
  },
  {
    "ednKey": ":authority",
    "keyKind": "keyword",
    "localName": "authority",
    "osdkProperty": "authority",
    "occurrences": 1
  },
  {
    "ednKey": ":awai/business",
    "keyKind": "keyword",
    "namespace": "awai",
    "localName": "business",
    "osdkProperty": "awaiBusiness",
    "occurrences": 1
  },
  {
    "ednKey": ":capabilities",
    "keyKind": "keyword",
    "localName": "capabilities",
    "osdkProperty": "capabilities",
    "occurrences": 1
  },
  {
    "ednKey": ":capability",
    "keyKind": "keyword",
    "localName": "capability",
    "osdkProperty": "capability",
    "occurrences": 21
  },
  {
    "ednKey": ":cron?",
    "keyKind": "keyword",
    "localName": "cron?",
    "osdkProperty": "cron",
    "occurrences": 1
  },
  {
    "ednKey": ":decision",
    "keyKind": "keyword",
    "localName": "decision",
    "osdkProperty": "decision",
    "occurrences": 21
  },
  {
    "ednKey": ":default-decision",
    "keyKind": "keyword",
    "localName": "default-decision",
    "osdkProperty": "defaultDecision",
    "occurrences": 1
  },
  {
    "ednKey": ":deny-hosts",
    "keyKind": "keyword",
    "localName": "deny-hosts",
    "osdkProperty": "denyHosts",
    "occurrences": 1
  },
  {
    "ednKey": ":egov",
    "keyKind": "keyword",
    "localName": "egov",
    "osdkProperty": "egov",
    "occurrences": 1
  },
  {
    "ednKey": ":engine",
    "keyKind": "keyword",
    "localName": "engine",
    "osdkProperty": "engine",
    "occurrences": 2
  },
  {
    "ednKey": ":ids",
    "keyKind": "keyword",
    "localName": "ids",
    "osdkProperty": "ids",
    "occurrences": 1
  },
  {
    "ednKey": ":inference",
    "keyKind": "keyword",
    "localName": "inference",
    "osdkProperty": "inference",
    "occurrences": 1
  },
  {
    "ednKey": ":inference-rail",
    "keyKind": "keyword",
    "localName": "inference-rail",
    "osdkProperty": "inferenceRail",
    "occurrences": 1
  },
  {
    "ednKey": ":institution-packs",
    "keyKind": "keyword",
    "localName": "institution-packs",
    "osdkProperty": "institutionPacks",
    "occurrences": 1
  },
  {
    "ednKey": ":invocation",
    "keyKind": "keyword",
    "localName": "invocation",
    "osdkProperty": "invocation",
    "occurrences": 1
  },
  {
    "ednKey": ":itonami/schema",
    "keyKind": "keyword",
    "namespace": "itonami",
    "localName": "schema",
    "osdkProperty": "itonamiSchema",
    "occurrences": 1
  },
  {
    "ednKey": ":mode",
    "keyKind": "keyword",
    "localName": "mode",
    "osdkProperty": "mode",
    "occurrences": 1
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 5
  },
  {
    "ednKey": ":order",
    "keyKind": "keyword",
    "localName": "order",
    "osdkProperty": "order",
    "occurrences": 1
  },
  {
    "ednKey": ":org/github",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "github",
    "osdkProperty": "orgGithub",
    "occurrences": 1
  },
  {
    "ednKey": ":org/unit",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "unit",
    "osdkProperty": "orgUnit",
    "occurrences": 1
  },
  {
    "ednKey": ":org/world",
    "keyKind": "keyword",
    "namespace": "org",
    "localName": "world",
    "osdkProperty": "orgWorld",
    "occurrences": 1
  },
  {
    "ednKey": ":placement",
    "keyKind": "keyword",
    "localName": "placement",
    "osdkProperty": "placement",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/description",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "description",
    "osdkProperty": "profileDescription",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/hermes-compatible",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "hermes-compatible",
    "osdkProperty": "profileHermesCompatible",
    "occurrences": 1
  },
  {
    "ednKey": ":profile/id",
    "keyKind": "keyword",
    "namespace": "profile",
    "localName": "id",
    "osdkProperty": "profileId",
    "occurrences": 1
  },
  {
    "ednKey": ":rails",
    "keyKind": "keyword",
    "localName": "rails",
    "osdkProperty": "rails",
    "occurrences": 1
  },
  {
    "ednKey": ":ref",
    "keyKind": "keyword",
    "localName": "ref",
    "osdkProperty": "ref",
    "occurrences": 1
  },
  {
    "ednKey": ":repo",
    "keyKind": "keyword",
    "localName": "repo",
    "osdkProperty": "repo",
    "occurrences": 1
  },
  {
    "ednKey": ":results",
    "keyKind": "keyword",
    "localName": "results",
    "osdkProperty": "results",
    "occurrences": 1
  },
  {
    "ednKey": ":runtime",
    "keyKind": "keyword",
    "localName": "runtime",
    "osdkProperty": "runtime",
    "occurrences": 1
  },
  {
    "ednKey": ":scheduler",
    "keyKind": "keyword",
    "localName": "scheduler",
    "osdkProperty": "scheduler",
    "occurrences": 1
  },
  {
    "ednKey": ":secrets",
    "keyKind": "keyword",
    "localName": "secrets",
    "osdkProperty": "secrets",
    "occurrences": 1
  },
  {
    "ednKey": ":source",
    "keyKind": "keyword",
    "localName": "source",
    "osdkProperty": "source",
    "occurrences": 1
  },
  {
    "ednKey": ":state",
    "keyKind": "keyword",
    "localName": "state",
    "osdkProperty": "state",
    "occurrences": 1
  },
  {
    "ednKey": ":tracking",
    "keyKind": "keyword",
    "localName": "tracking",
    "osdkProperty": "tracking",
    "occurrences": 1
  },
  {
    "ednKey": ":workspace",
    "keyKind": "keyword",
    "localName": "workspace",
    "osdkProperty": "workspace",
    "occurrences": 1
  },
  {
    "ednKey": ":yakuwari/id",
    "keyKind": "keyword",
    "namespace": "yakuwari",
    "localName": "id",
    "osdkProperty": "yakuwariId",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "KaishaItonamiRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#root",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#root",
      "capabilities": "[{\":capability\":\":read_source\",\":decision\":\":autonomous\",\":note\":\"制度パックと、組織が渡した事実だけを読む\"},{\":capability\":\":plan_procedures\",\":decision\":\":autonomous\",\":note\":\"代表権の確認が取れているときだけ候補を返す。登記の受否は決めない\"},{\":capability\":\":draft_artifact\",\":decision\":\":autonomous\",\":note\":\"申請書の下書きと確認表。代表者の確認と署名は人が行う\"},{\":capability\":\":prepare_share_packet\",\":decision\":\":ask\",\":note\":\"組織の承認者が受領者・目的・項目・期限を承認したときだけ\"},{\":capability\":\":record_local_receipt\",\":decision\":\":autonomous\",\":note\":\"自分の判断の証跡だけ\"},{\":capability\":\":submit_to_authority\",\":decision\":\":blocked\"},{\":capability\":\":issue_administrative_decision\",\":decision\":\":blocked\"},{\":capability\":\":determine_eligibility\",\":decision\":\":blocked\"},{\":capability\":\":external_messaging\",\":decision\":\":blocked\"},{\":capability\":\":publish\",\":decision\":\":blocked\"},{\":capability\":\":spend\",\":decision\":\":blocked\"},{\":capability\":\":transfer_funds\",\":decision\":\":blocked\"},{\":capability\":\":storage_upload\",\":decision\":\":blocked\"},{\":capability\":\":delete_data\",\":decision\":\":blocked\"},{\":capability\":\":manage_services\",\":decision\":\":blocked\"},{\":capability\":\":delegate_task\",\":decision\":\":blocked\"},{\":capability\":\":git_push\",\":decision\":\":blocked\"},{\":capability\":\":git_merge\",\":decision\":\":blocked\"},{\":capability\":\":use_signing_identity\",\":decision\":\":blocked\"},{\":capability\":\":export_private_keys\",\":decision\":\":blocked\"},{\":capability\":\":enable_cron\",\":decision\":\":blocked\"}]",
      "orgUnit": ":awai-itonami-dapps",
      "authority": "{\":default-decision\":\":blocked\",\":source\":\":yakuwari\",\":ref\":\"yakuwari.edn\"}",
      "profileDescription": "Kaisha: 法人・団体の登記変更などの手続きを、代表権を確認したうえで出典つき候補として整理する（国民側・組織）",
      "profileId": "kaisha",
      "ids": "{\":repo\":\"network-awai/app-itonami-egov\",\":yakuwari/id\":\"kaisha\"}",
      "state": "{\":workspace\":\":host-local\",\":results\":\":cid-receipts\",\":secrets\":\":never-leave-host\"}",
      "invocation": ":on-demand",
      "profileHermesCompatible": true,
      "agentKind": ":organization-assistant",
      "inference": "{\":rails\":[\":murakumo\"],\":authorities\":[\"api.murakumo.cloud\"],\":deny-hosts\":[\"openrouter.ai\"]}",
      "runtime": "{\":engine\":\":itonami-agent\",\":scheduler\":\":itonami\"}",
      "orgWorld": ":awai",
      "itonamiSchema": "cloud.itonami.profile.v2",
      "placement": "{\":mode\":\":local\",\":order\":[\":local\"],\":inference-rail\":\":murakumo\"}",
      "egov": "{\":engine\":\"itonami.egov.core\",\":institution-packs\":[\"seido/jp.edn\",\"seido/us.edn\"],\":tracking\":[\"AWAI-155\",\"AWAI-3147\"]}",
      "cron": false,
      "orgGithub": "network-awai",
      "awaiBusiness": ":awai-network"
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[0]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[0]",
      "capability": ":read_source",
      "decision": ":autonomous",
      "note": "制度パックと、組織が渡した事実だけを読む"
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[1]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[1]",
      "capability": ":plan_procedures",
      "decision": ":autonomous",
      "note": "代表権の確認が取れているときだけ候補を返す。登記の受否は決めない"
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[2]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[2]",
      "capability": ":draft_artifact",
      "decision": ":autonomous",
      "note": "申請書の下書きと確認表。代表者の確認と署名は人が行う"
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[3]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[3]",
      "capability": ":prepare_share_packet",
      "decision": ":ask",
      "note": "組織の承認者が受領者・目的・項目・期限を承認したときだけ"
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[4]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[4]",
      "capability": ":record_local_receipt",
      "decision": ":autonomous",
      "note": "自分の判断の証跡だけ"
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[5]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[5]",
      "capability": ":submit_to_authority",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[6]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[6]",
      "capability": ":issue_administrative_decision",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[7]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[7]",
      "capability": ":determine_eligibility",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[8]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[8]",
      "capability": ":external_messaging",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[9]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[9]",
      "capability": ":publish",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[10]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[10]",
      "capability": ":spend",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[11]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[11]",
      "capability": ":transfer_funds",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[12]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[12]",
      "capability": ":storage_upload",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[13]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[13]",
      "capability": ":delete_data",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[14]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[14]",
      "capability": ":manage_services",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[15]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[15]",
      "capability": ":delegate_task",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[16]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[16]",
      "capability": ":git_push",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[17]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[17]",
      "capability": ":git_merge",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[18]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[18]",
      "capability": ":use_signing_identity",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[19]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[19]",
      "capability": ":export_private_keys",
      "decision": ":blocked",
      "note": ""
    }
  },
  {
    "objectApiName": "KaishaItonamiCapabilitiesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[20]",
      "artifactId": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn",
      "title": "cloud-itonami/app-itonami-egov::hermes/profiles/kaisha/itonami.edn#:capabilities[20]",
      "capability": ":enable_cron",
      "decision": ":blocked",
      "note": ""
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
          "name": "capabilities"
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
                  "制度パックと、組織が渡した事実だけを読む"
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
                  "代表権の確認が取れているときだけ候補を返す。登記の受否は決めない"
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
                  "申請書の下書きと確認表。代表者の確認と署名は人が行う"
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
                  "組織の承認者が受領者・目的・項目・期限を承認したときだけ"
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
                  "自分の判断の証跡だけ"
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
          "ns": "org",
          "name": "unit"
        },
        {
          "$edn": "kw",
          "name": "awai-itonami-dapps"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "authority"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "default-decision"
              },
              {
                "$edn": "kw",
                "name": "blocked"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "source"
              },
              {
                "$edn": "kw",
                "name": "yakuwari"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "ref"
              },
              "yakuwari.edn"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "description"
        },
        "Kaisha: 法人・団体の登記変更などの手続きを、代表権を確認したうえで出典つき候補として整理する（国民側・組織）"
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "id"
        },
        "kaisha"
      ],
      [
        {
          "$edn": "kw",
          "name": "ids"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "repo"
              },
              "network-awai/app-itonami-egov"
            ],
            [
              {
                "$edn": "kw",
                "ns": "yakuwari",
                "name": "id"
              },
              "kaisha"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "state"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "workspace"
              },
              {
                "$edn": "kw",
                "name": "host-local"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "results"
              },
              {
                "$edn": "kw",
                "name": "cid-receipts"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "secrets"
              },
              {
                "$edn": "kw",
                "name": "never-leave-host"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "invocation"
        },
        {
          "$edn": "kw",
          "name": "on-demand"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "profile",
          "name": "hermes-compatible"
        },
        true
      ],
      [
        {
          "$edn": "kw",
          "ns": "agent",
          "name": "kind"
        },
        {
          "$edn": "kw",
          "name": "organization-assistant"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "inference"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "rails"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "murakumo"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "authorities"
              },
              {
                "$edn": "vec",
                "items": [
                  "api.murakumo.cloud"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "deny-hosts"
              },
              {
                "$edn": "vec",
                "items": [
                  "openrouter.ai"
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "runtime"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "engine"
              },
              {
                "$edn": "kw",
                "name": "itonami-agent"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "scheduler"
              },
              {
                "$edn": "kw",
                "name": "itonami"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "org",
          "name": "world"
        },
        {
          "$edn": "kw",
          "name": "awai"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "itonami",
          "name": "schema"
        },
        "cloud.itonami.profile.v2"
      ],
      [
        {
          "$edn": "kw",
          "name": "placement"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "mode"
              },
              {
                "$edn": "kw",
                "name": "local"
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "order"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "name": "local"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "inference-rail"
              },
              {
                "$edn": "kw",
                "name": "murakumo"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "egov"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "engine"
              },
              "itonami.egov.core"
            ],
            [
              {
                "$edn": "kw",
                "name": "institution-packs"
              },
              {
                "$edn": "vec",
                "items": [
                  "seido/jp.edn",
                  "seido/us.edn"
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "tracking"
              },
              {
                "$edn": "vec",
                "items": [
                  "AWAI-155",
                  "AWAI-3147"
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "cron?"
        },
        false
      ],
      [
        {
          "$edn": "kw",
          "ns": "org",
          "name": "github"
        },
        "network-awai"
      ],
      [
        {
          "$edn": "kw",
          "ns": "awai",
          "name": "business"
        },
        {
          "$edn": "kw",
          "name": "awai-network"
        }
      ]
    ]
  }
] as const;
