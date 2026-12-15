export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-ukr" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ukrmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Ukr" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ukraine Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for governing public-sector market-entry compliance, procurement registry, and national cultural-catalog provenance for Ukraine (ISO3166 UKR)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ukr-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ComplianceRegistryEntry": "entityId",
  "StatutoryObligation": "obligationId",
  "CultureCatalogItem": "catalogItemId",
  "MarketEntryPhase": "phaseId",
  "AuditLedgerRecord": "ledgerRecordId"
} as const;
export const ACTION_BINDINGS = {
  "verify-edrpou-code": {
    "objectType": "ComplianceRegistryEntry",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "fulfill-statutory-obligation": {
    "objectType": "StatutoryObligation",
    "primaryKey": "obligationId"
  },
  "register-culture-catalog-item": {
    "objectType": "CultureCatalogItem",
    "primaryKey": "catalogItemId"
  },
  "append-audit-ledger-record": {
    "objectType": "AuditLedgerRecord",
    "primaryKey": "ledgerRecordId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
