import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CrossMinisterialProgram } from './CrossMinisterialProgram.js';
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

export namespace MinistryJurisdiction {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'jurisdictionScope'
    | 'lastScopeUpdate'
    | 'ministryCode'
    | 'ministryNameEn'
    | 'ministryNameJa'
    | 'programCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly programs: CrossMinisterialProgram.ObjectSet;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'JurisdictionScope'
     */
    readonly jurisdictionScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastScopeUpdate'
     */
    readonly lastScopeUpdate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinistryCode'
     */
    readonly ministryCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinistryNameEn'
     */
    readonly ministryNameEn: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinistryNameJa'
     */
    readonly ministryNameJa: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProgramCount'
     */
    readonly programCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MinistryJurisdiction, MinistryJurisdiction.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MinistryJurisdiction.Props = keyof MinistryJurisdiction.Props,
  > = $Osdk.Instance<MinistryJurisdiction, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MinistryJurisdiction.Props = keyof MinistryJurisdiction.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MinistryJurisdiction extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MinistryJurisdiction';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MinistryJurisdiction.ObjectSet;
    props: MinistryJurisdiction.Props;
    linksType: MinistryJurisdiction.Links;
    strictProps: MinistryJurisdiction.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MinistryJurisdiction';
    description: "A record defining a Japanese ministry's jurisdictional scope and its participation in cross-ministerial programs coordinated by the Cabinet Office.";
    displayName: 'Ministry Jurisdiction';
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
      programs: $ObjectMetadata.Link<CrossMinisterialProgram, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'JurisdictionScope'
       */
      jurisdictionScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastScopeUpdate'
       */
      lastScopeUpdate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinistryCode'
       */
      ministryCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinistryNameEn'
       */
      ministryNameEn: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinistryNameJa'
       */
      ministryNameJa: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProgramCount'
       */
      programCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.MinistryJurisdiction';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MinistryJurisdiction = {
  type: 'object',
  apiName: 'MinistryJurisdiction',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MinistryJurisdiction',
  },
} satisfies MinistryJurisdiction & { internalDoNotUseMetadata: { rid: string } } as MinistryJurisdiction;
