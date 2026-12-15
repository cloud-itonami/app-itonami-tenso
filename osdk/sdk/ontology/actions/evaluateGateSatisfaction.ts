import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateGateSatisfaction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationSetId: {
      displayName: 'AttestationSetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declaredAt: {
      displayName: 'DeclaredAt';
      multiplicity: false;
      nullable: true;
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
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateType: {
      displayName: 'GateType';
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
    isSatisfied: {
      displayName: 'IsSatisfied';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    requiredAttestations: {
      displayName: 'RequiredAttestations';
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
   * Re-checks whether a gate declaration has sufficient attestations and updates the isSatisfied flag.
   */
  export interface Params {
    readonly attestationSetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly cellId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declaredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSatisfied: ActionParam.PrimitiveType<'boolean'>;

    readonly requiredAttestations: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-checks whether a gate declaration has sufficient attestations and updates the isSatisfied flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateGateSatisfaction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateGateSatisfaction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-checks whether a gate declaration has sufficient attestations and updates the isSatisfied flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [attestationSetId]
 * @param {ActionParam.PrimitiveType<"string">} [cellId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [declaredAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} gateType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSatisfied
 * @param {ActionParam.PrimitiveType<"integer">} requiredAttestations
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateGateSatisfaction extends ActionDefinition<evaluateGateSatisfaction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateGateSatisfaction';
    description: 'Re-checks whether a gate declaration has sufficient attestations and updates the isSatisfied flag.';
    displayName: 'Evaluate Gate Satisfaction';
    modifiedEntities: {
      GateDeclaration: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateGateSatisfaction.ParamsDefinition;
    rid: 'ri.action.evaluate-gate-satisfaction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-gate-satisfaction';

    signatures: evaluateGateSatisfaction.Signatures;
  };
  apiName: 'evaluateGateSatisfaction';
  type: 'action';
  unsanitizedApiName: 'evaluate-gate-satisfaction';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateGateSatisfaction: evaluateGateSatisfaction = {
  apiName: 'evaluateGateSatisfaction',
  type: 'action',
  unsanitizedApiName: 'evaluate-gate-satisfaction',
  osdkMetadata: $osdkMetadata,
};
