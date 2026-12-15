import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EffectPlan } from './EffectPlan.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MstPutRecordEffect {
  export type PropertyKeys =
    | 'createdAt'
    | 'effectId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isEmitted'
    | 'planId'
    | 'recordKey'
    | 'recordValue'
    | 'sequenceIndex'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly containingPlan: $SingleLinkAccessor<EffectPlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectId'
     */
    readonly effectId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEmitted'
     */
    readonly isEmitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlanId'
     */
    readonly planId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordKey'
     */
    readonly recordKey: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordValue'
     */
    readonly recordValue: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SequenceIndex'
     */
    readonly sequenceIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MstPutRecordEffect, MstPutRecordEffect.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MstPutRecordEffect.Props = keyof MstPutRecordEffect.Props,
  > = $Osdk.Instance<MstPutRecordEffect, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MstPutRecordEffect.Props = keyof MstPutRecordEffect.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MstPutRecordEffect extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MstPutRecordEffect';
  primaryKeyApiName: 'effectId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MstPutRecordEffect.ObjectSet;
    props: MstPutRecordEffect.Props;
    linksType: MstPutRecordEffect.Links;
    strictProps: MstPutRecordEffect.StrictProps;
    requiredProps: 'effectId';
    apiName: 'MstPutRecordEffect';
    description: 'A single planned effect representing a put-record operation on the Merkle Sparse Tree (MST).';
    displayName: 'MST Put-Record Effect';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      containingPlan: $ObjectMetadata.Link<EffectPlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'effectId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectId'
       */
      effectId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEmitted'
       */
      isEmitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlanId'
       */
      planId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordKey'
       */
      recordKey: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordValue'
       */
      recordValue: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SequenceIndex'
       */
      sequenceIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MstPutRecordEffect';
    status: 'ACTIVE';
    titleProperty: 'effectId';
    type: 'object';
    visibility: undefined;
  };
}

export const MstPutRecordEffect = {
  type: 'object',
  apiName: 'MstPutRecordEffect',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'effectId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MstPutRecordEffect',
  },
} satisfies MstPutRecordEffect & { internalDoNotUseMetadata: { rid: string } } as MstPutRecordEffect;
