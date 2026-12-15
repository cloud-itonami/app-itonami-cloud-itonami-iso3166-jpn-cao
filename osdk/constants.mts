export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-jpn-cao" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.caocrossministerialcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166JpnCao" as const;
export const ONTOLOGY_DISPLAY_NAME = "Cabinet Office Cross-Ministerial Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating eligibility screening and compliance governance across Cabinet-Office-coordinated cross-ministerial programs administered by the Japanese Cabinet Office (内閣府)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cao-cross-ministerial-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrossMinisterialProgram": "entityId",
  "EligibilityScreening": "entityId",
  "OperatorEntity": "entityId",
  "ComplianceGovernor": "entityId",
  "AuditLedgerEntry": "entityId",
  "MinistryJurisdiction": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-eligibility-screening": {
    "objectType": "EligibilityScreening",
    "primaryKey": "entityId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "update-ministry-jurisdiction-scope": {
    "objectType": "MinistryJurisdiction",
    "primaryKey": "entityId"
  },
  "activate-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  },
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
