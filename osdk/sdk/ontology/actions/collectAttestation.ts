import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace collectAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationSetId: {
      displayName: 'AttestationSetId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    collectedAt: {
      displayName: 'CollectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateCount: {
      displayName: 'GateCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    satisfiedGateCount: {
      displayName: 'SatisfiedGateCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Adds an attestation to the set and re-evaluates whether all declared gates are now satisfied.
   */
  export interface Params {
    readonly attestationSetId: ActionParam.PrimitiveType<'string'>;

    readonly collectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete: ActionParam.PrimitiveType<'boolean'>;

    readonly satisfiedGateCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds an attestation to the set and re-evaluates whether all declared gates are now satisfied.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: collectAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<collectAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds an attestation to the set and re-evaluates whether all declared gates are now satisfied.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationSetId
 * @param {ActionParam.PrimitiveType<"timestamp">} [collectedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} gateCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isComplete
 * @param {ActionParam.PrimitiveType<"integer">} satisfiedGateCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface collectAttestation extends ActionDefinition<collectAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'collectAttestation';
    description: 'Adds an attestation to the set and re-evaluates whether all declared gates are now satisfied.';
    displayName: 'Collect Attestation';
    modifiedEntities: {
      AttestationSet: {
        created: true;
        modified: false;
      };
    };
    parameters: collectAttestation.ParamsDefinition;
    rid: 'ri.action.collect-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'collect-attestation';

    signatures: collectAttestation.Signatures;
  };
  apiName: 'collectAttestation';
  type: 'action';
  unsanitizedApiName: 'collect-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const collectAttestation: collectAttestation = {
  apiName: 'collectAttestation',
  type: 'action',
  unsanitizedApiName: 'collect-attestation',
  osdkMetadata: $osdkMetadata,
};
