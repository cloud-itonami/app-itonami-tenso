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

export namespace ManifestCell {
  export type PropertyKeys =
    | 'cellId'
    | 'cellKey'
    | 'createdAt'
    | 'declaredGates'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateId'
    | 'governanceStatus'
    | 'inputDigest'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly declaredGatesViaDeclaresGate: GateDeclaration.ObjectSet;
    readonly gatingDeclaration: $SingleLinkAccessor<GateDeclaration>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CellId'
     */
    readonly cellId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CellKey'
     */
    readonly cellKey: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeclaredGates'
     */
    readonly declaredGates: $PropType['string'] | undefined;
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
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InputDigest'
     */
    readonly inputDigest: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ManifestCell, ManifestCell.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManifestCell.Props = keyof ManifestCell.Props,
  > = $Osdk.Instance<ManifestCell, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ManifestCell.Props = keyof ManifestCell.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ManifestCell extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ManifestCell';
  primaryKeyApiName: 'cellId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ManifestCell.ObjectSet;
    props: ManifestCell.Props;
    linksType: ManifestCell.Links;
    strictProps: ManifestCell.StrictProps;
    requiredProps: 'cellId';
    apiName: 'ManifestCell';
    description: 'A single cell within a manifest that declares the expected content and gate requirements for a transfer unit.';
    displayName: 'Manifest Cell';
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
      declaredGatesViaDeclaresGate: $ObjectMetadata.Link<GateDeclaration, true>;
      gatingDeclaration: $ObjectMetadata.Link<GateDeclaration, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cellId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CellId'
       */
      cellId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CellKey'
       */
      cellKey: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeclaredGates'
       */
      declaredGates: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InputDigest'
       */
      inputDigest: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ManifestCell';
    status: 'ACTIVE';
    titleProperty: 'cellId';
    type: 'object';
    visibility: undefined;
  };
}

export const ManifestCell = {
  type: 'object',
  apiName: 'ManifestCell',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cellId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ManifestCell',
  },
} satisfies ManifestCell & { internalDoNotUseMetadata: { rid: string } } as ManifestCell;
