export const REPO_FULL_NAME = "cloud-itonami/app-itonami-tenso" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-tenso-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tensomurakumoplanner" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiTenso" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tenso Murakumo Manifest Planner" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the pure Murakumo planner that converts manifest cells and attestation sets into gated MST put-record effect plans." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tenso-murakumo-planner-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ManifestCell": "cellId",
  "AttestationSet": "attestationSetId",
  "GateDeclaration": "gateId",
  "MstPutRecordEffect": "effectId",
  "EffectPlan": "planId",
  "MurakumoNamespace": "namespaceId"
} as const;
export const ACTION_BINDINGS = {
  "register-manifest-cell": {
    "objectType": "ManifestCell",
    "primaryKey": "cellId"
  },
  "collect-attestation": {
    "objectType": "AttestationSet",
    "primaryKey": "attestationSetId"
  },
  "evaluate-gate-satisfaction": {
    "objectType": "GateDeclaration",
    "primaryKey": "gateId"
  },
  "produce-effect-plan": {
    "objectType": "EffectPlan",
    "primaryKey": "planId"
  },
  "emit-ready-effects": {
    "objectType": "MstPutRecordEffect",
    "primaryKey": "effectId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
