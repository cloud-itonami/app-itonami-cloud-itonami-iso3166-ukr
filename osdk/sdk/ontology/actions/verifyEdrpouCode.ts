import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyEdrpouCode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogItemId: {
      displayName: 'CatalogItemId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    edrpouCode: {
      displayName: 'EdrpouCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    edrpouVerified: {
      displayName: 'EdrpouVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procurementEligible: {
      displayName: 'ProcurementEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Verifies the EDRPOU code of a compliance registry entry against the Ukrainian state register and updates the edrpouVerified flag.
   */
  export interface Params {
    readonly catalogItemId?: ActionParam.PrimitiveType<'string'> | null;

    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly edrpouCode: ActionParam.PrimitiveType<'string'>;

    readonly edrpouVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly procurementEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies the EDRPOU code of a compliance registry entry against the Ukrainian state register and updates the edrpouVerified flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyEdrpouCode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyEdrpouCode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies the EDRPOU code of a compliance registry entry against the Ukrainian state register and updates the edrpouVerified flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [catalogItemId]
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} edrpouCode
 * @param {ActionParam.PrimitiveType<"boolean">} edrpouVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [procurementEligible]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyEdrpouCode extends ActionDefinition<verifyEdrpouCode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyEdrpouCode';
    description: 'Verifies the EDRPOU code of a compliance registry entry against the Ukrainian state register and updates the edrpouVerified flag.';
    displayName: 'Verify EDRPOU Code';
    modifiedEntities: {
      ComplianceRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyEdrpouCode.ParamsDefinition;
    rid: 'ri.action.verify-edrpou-code';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-edrpou-code';

    signatures: verifyEdrpouCode.Signatures;
  };
  apiName: 'verifyEdrpouCode';
  type: 'action';
  unsanitizedApiName: 'verify-edrpou-code';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyEdrpouCode: verifyEdrpouCode = {
  apiName: 'verifyEdrpouCode',
  type: 'action',
  unsanitizedApiName: 'verify-edrpou-code',
  osdkMetadata: $osdkMetadata,
};
