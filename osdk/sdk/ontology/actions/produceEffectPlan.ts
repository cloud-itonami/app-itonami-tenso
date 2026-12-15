import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace produceEffectPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blockingGateIds: {
      displayName: 'BlockingGateIds';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectCount: {
      displayName: 'EffectCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    namespaceId: {
      displayName: 'NamespaceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plannedAt: {
      displayName: 'PlannedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Invokes the Murakumo planner to produce a plan: blocked if any gate is unsatisfied, ready with effects if all gates are attested.
   */
  export interface Params {
    readonly blockingGateIds: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly namespaceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly planId: ActionParam.PrimitiveType<'string'>;

    readonly plannedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes the Murakumo planner to produce a plan: blocked if any gate is unsatisfied, ready with effects if all gates are attested.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: produceEffectPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<produceEffectPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes the Murakumo planner to produce a plan: blocked if any gate is unsatisfied, ready with effects if all gates are attested.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} blockingGateIds
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} effectCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [namespaceId]
 * @param {ActionParam.PrimitiveType<"string">} planId
 * @param {ActionParam.PrimitiveType<"timestamp">} [plannedAt]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface produceEffectPlan extends ActionDefinition<produceEffectPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'produceEffectPlan';
    description: 'Invokes the Murakumo planner to produce a plan: blocked if any gate is unsatisfied, ready with effects if all gates are attested.';
    displayName: 'Produce Effect Plan';
    modifiedEntities: {
      EffectPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: produceEffectPlan.ParamsDefinition;
    rid: 'ri.action.produce-effect-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'produce-effect-plan';

    signatures: produceEffectPlan.Signatures;
  };
  apiName: 'produceEffectPlan';
  type: 'action';
  unsanitizedApiName: 'produce-effect-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const produceEffectPlan: produceEffectPlan = {
  apiName: 'produceEffectPlan',
  type: 'action',
  unsanitizedApiName: 'produce-effect-plan',
  osdkMetadata: $osdkMetadata,
};
