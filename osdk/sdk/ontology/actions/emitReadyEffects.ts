import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitReadyEffects {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectId: {
      displayName: 'EffectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEmitted: {
      displayName: 'IsEmitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordKey: {
      displayName: 'RecordKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordValue: {
      displayName: 'RecordValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sequenceIndex: {
      displayName: 'SequenceIndex';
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
   * Marks all effects in a ready plan as emitted, transitioning them from planned to dispatched state.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEmitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordKey: ActionParam.PrimitiveType<'string'>;

    readonly recordValue: ActionParam.PrimitiveType<'string'>;

    readonly sequenceIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks all effects in a ready plan as emitted, transitioning them from planned to dispatched state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitReadyEffects.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitReadyEffects.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks all effects in a ready plan as emitted, transitioning them from planned to dispatched state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} effectId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEmitted]
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"string">} recordKey
 * @param {ActionParam.PrimitiveType<"string">} recordValue
 * @param {ActionParam.PrimitiveType<"integer">} sequenceIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitReadyEffects extends ActionDefinition<emitReadyEffects.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitReadyEffects';
    description: 'Marks all effects in a ready plan as emitted, transitioning them from planned to dispatched state.';
    displayName: 'Emit Ready Effects';
    modifiedEntities: {
      MstPutRecordEffect: {
        created: true;
        modified: false;
      };
    };
    parameters: emitReadyEffects.ParamsDefinition;
    rid: 'ri.action.emit-ready-effects';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-ready-effects';

    signatures: emitReadyEffects.Signatures;
  };
  apiName: 'emitReadyEffects';
  type: 'action';
  unsanitizedApiName: 'emit-ready-effects';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitReadyEffects: emitReadyEffects = {
  apiName: 'emitReadyEffects',
  type: 'action',
  unsanitizedApiName: 'emit-ready-effects',
  osdkMetadata: $osdkMetadata,
};
