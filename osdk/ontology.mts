import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objComplianceRegistryEntry = defineObject({
  apiName: "ComplianceRegistryEntry",
  displayName: "Market-Entry Compliance Registry Entry",
  pluralDisplayName: "Market-Entry Compliance Registry Entrys",
  description: "A single entity registered in the public-sector market-entry compliance registry for Ukraine, tracking statutory status, EDRPOU verification, and procurement eligibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    edrpouCode: str(),
    edrpouVerified: bool(),
    registrationDate: ts(),
    procurementEligible: bool(),
    complianceScore: dbl(),
    catalogItemId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryObligation = defineObject({
  apiName: "StatutoryObligation",
  displayName: "Statutory Obligation",
  pluralDisplayName: "Statutory Obligations",
  description: "A legal or regulatory obligation imposed on a market-entry entity under Ukrainian public-sector law, tracked through the statute catalog.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    statuteCode: str(),
    obligationType: str(),
    deadline: ts(),
    fulfilled: bool(),
    sourceUrl: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogItem = defineObject({
  apiName: "CultureCatalogItem",
  displayName: "National Culture Catalog Item",
  pluralDisplayName: "National Culture Catalog Items",
  description: "A single entry in the country-level regional-culture catalog for Ukraine, covering national dishes, protected products, beverages, crafts, festivals, and heritage sites.",
  primaryKeyPropertyApiName: "catalogItemId",
  titlePropertyApiName: "catalogItemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogItemId: str(),
    iso3Code: str(),
    category: str(),
    summary: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the market-entry compliance workflow, governed by the phase transition rules in the governor contract.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isTerminal: bool(),
    governorContractVersion: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerRecord = defineObject({
  apiName: "AuditLedgerRecord",
  displayName: "Audit Ledger Record",
  pluralDisplayName: "Audit Ledger Records",
  description: "An immutable audit record capturing a state transition or data mutation in the compliance system, ensuring traceability and public-spend transparency.",
  primaryKeyPropertyApiName: "ledgerRecordId",
  titlePropertyApiName: "ledgerRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerRecordId: str(),
    actionType: str(),
    actorId: str(),
    timestamp: ts(),
    payloadHash: str(),
    immutable: bool(),
    entityId: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasStatutoryObligation = defineLink({
  apiName: "hasStatutoryObligation",
  one: {
    object: objComplianceRegistryEntry,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryObligation,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByPhase = defineLink({
  apiName: "governedByPhase",
  one: {
    object: objComplianceRegistryEntry,
    metadata: {
      apiName: "currentPhase",
      displayName: "currentPhase",
      pluralDisplayName: "currentPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governedEntries",
      displayName: "governedEntries",
      pluralDisplayName: "governedEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducedAuditRecord = defineLink({
  apiName: "producedAuditRecord",
  one: {
    object: objComplianceRegistryEntry,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerRecord,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogItemForCountry = defineLink({
  apiName: "catalogItemForCountry",
  one: {
    object: objCultureCatalogItem,
    metadata: {
      apiName: "linkedEntries",
      displayName: "linkedEntries",
      pluralDisplayName: "linkedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceRegistryEntry,
    metadata: {
      apiName: "catalogItem",
      displayName: "catalogItem",
      pluralDisplayName: "catalogItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "catalogItemId",
});

export const linkPhaseTransitionRecord = defineLink({
  apiName: "phaseTransitionRecord",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "transitionRecords",
      displayName: "transitionRecords",
      pluralDisplayName: "transitionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerRecord,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionVerifyEdrpouCode = defineCreateObjectAction({
  objectType: objComplianceRegistryEntry,
  apiName: "verify-edrpou-code",
  displayName: "Verify EDRPOU Code",
  description: "Verifies the EDRPOU code of a compliance registry entry against the Ukrainian state register and updates the edrpouVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    edrpouCode: reqStr(),
    edrpouVerified: reqBool(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a compliance registry entry to the next phase in the market-entry workflow, enforcing governor contract rules.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isTerminal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFulfillStatutoryObligation = defineCreateObjectAction({
  objectType: objStatutoryObligation,
  apiName: "fulfill-statutory-obligation",
  displayName: "Fulfill Statutory Obligation",
  description: "Marks a statutory obligation as fulfilled and records the fulfillment timestamp.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    statuteCode: reqStr(),
    obligationType: reqStr(),
    deadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCultureCatalogItem = defineCreateObjectAction({
  objectType: objCultureCatalogItem,
  apiName: "register-culture-catalog-item",
  displayName: "Register Culture Catalog Item",
  description: "Registers a new national culture catalog item with mandatory source URL and retrieval timestamp provenance.",
  status: "active",
  parameterConfiguration: {
    catalogItemId: reqStr(),
    iso3Code: reqStr(),
    category: reqStr(),
    summary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerRecord = defineCreateObjectAction({
  objectType: objAuditLedgerRecord,
  apiName: "append-audit-ledger-record",
  displayName: "Append Audit Ledger Record",
  description: "Appends an immutable audit record to the ledger capturing a state transition or data mutation.",
  status: "active",
  parameterConfiguration: {
    ledgerRecordId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    timestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
