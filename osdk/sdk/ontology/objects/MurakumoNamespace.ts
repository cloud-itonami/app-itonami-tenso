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

export namespace MurakumoNamespace {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fullyQualifiedName'
    | 'governanceStatus'
    | 'hasIo'
    | 'lastModified'
    | 'namespaceId'
    | 'sourceLineCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly producedPlans: EffectPlan.ObjectSet;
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
     *   display name: 'FullyQualifiedName'
     */
    readonly fullyQualifiedName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasIo'
     */
    readonly hasIo: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModified'
     */
    readonly lastModified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NamespaceId'
     */
    readonly namespaceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SourceLineCount'
     */
    readonly sourceLineCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MurakumoNamespace, MurakumoNamespace.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MurakumoNamespace.Props = keyof MurakumoNamespace.Props,
  > = $Osdk.Instance<MurakumoNamespace, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MurakumoNamespace.Props = keyof MurakumoNamespace.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MurakumoNamespace extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MurakumoNamespace';
  primaryKeyApiName: 'namespaceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MurakumoNamespace.ObjectSet;
    props: MurakumoNamespace.Props;
    linksType: MurakumoNamespace.Links;
    strictProps: MurakumoNamespace.StrictProps;
    requiredProps: 'namespaceId';
    apiName: 'MurakumoNamespace';
    description: 'The pure Clojure namespace tenso.murakumo that encapsulates the planner logic with no I/O, crypto, or network dependencies.';
    displayName: 'Murakumo Namespace';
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
      producedPlans: $ObjectMetadata.Link<EffectPlan, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'namespaceId';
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
       *   display name: 'FullyQualifiedName'
       */
      fullyQualifiedName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasIo'
       */
      hasIo: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModified'
       */
      lastModified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NamespaceId'
       */
      namespaceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceLineCount'
       */
      sourceLineCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.MurakumoNamespace';
    status: 'ACTIVE';
    titleProperty: 'namespaceId';
    type: 'object';
    visibility: undefined;
  };
}

export const MurakumoNamespace = {
  type: 'object',
  apiName: 'MurakumoNamespace',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'namespaceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MurakumoNamespace',
  },
} satisfies MurakumoNamespace & { internalDoNotUseMetadata: { rid: string } } as MurakumoNamespace;
