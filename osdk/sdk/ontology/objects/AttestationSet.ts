import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GateDeclaration } from './GateDeclaration.js';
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

export namespace AttestationSet {
  export type PropertyKeys =
    | 'attestationSetId'
    | 'collectedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateCount'
    | 'governanceStatus'
    | 'isComplete'
    | 'satisfiedGateCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly satisfiedGates: GateDeclaration.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationSetId'
     */
    readonly attestationSetId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CollectedAt'
     */
    readonly collectedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GateCount'
     */
    readonly gateCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsComplete'
     */
    readonly isComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SatisfiedGateCount'
     */
    readonly satisfiedGateCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AttestationSet, AttestationSet.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttestationSet.Props = keyof AttestationSet.Props,
  > = $Osdk.Instance<AttestationSet, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AttestationSet.Props = keyof AttestationSet.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AttestationSet extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AttestationSet';
  primaryKeyApiName: 'attestationSetId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AttestationSet.ObjectSet;
    props: AttestationSet.Props;
    linksType: AttestationSet.Links;
    strictProps: AttestationSet.StrictProps;
    requiredProps: 'attestationSetId';
    apiName: 'AttestationSet';
    description: 'A collection of attestations that must satisfy all declared gates before the planner emits effects.';
    displayName: 'Attestation Set';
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
      satisfiedGates: $ObjectMetadata.Link<GateDeclaration, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'attestationSetId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationSetId'
       */
      attestationSetId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CollectedAt'
       */
      collectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GateCount'
       */
      gateCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsComplete'
       */
      isComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SatisfiedGateCount'
       */
      satisfiedGateCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.AttestationSet';
    status: 'ACTIVE';
    titleProperty: 'attestationSetId';
    type: 'object';
    visibility: undefined;
  };
}

export const AttestationSet = {
  type: 'object',
  apiName: 'AttestationSet',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'attestationSetId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AttestationSet',
  },
} satisfies AttestationSet & { internalDoNotUseMetadata: { rid: string } } as AttestationSet;
