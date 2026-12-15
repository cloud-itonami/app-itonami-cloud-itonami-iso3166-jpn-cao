import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateMinistryJurisdictionScope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    jurisdictionScope: {
      displayName: 'JurisdictionScope';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastScopeUpdate: {
      displayName: 'LastScopeUpdate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ministryCode: {
      displayName: 'MinistryCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ministryNameEn: {
      displayName: 'MinistryNameEn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ministryNameJa: {
      displayName: 'MinistryNameJa';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    programCount: {
      displayName: 'ProgramCount';
      multiplicity: false;
      nullable: true;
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
   * Revise the jurisdictional scope description and program participation count for a ministry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastScopeUpdate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ministryCode: ActionParam.PrimitiveType<'string'>;

    readonly ministryNameEn: ActionParam.PrimitiveType<'string'>;

    readonly ministryNameJa: ActionParam.PrimitiveType<'string'>;

    readonly programCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revise the jurisdictional scope description and program participation count for a ministry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateMinistryJurisdictionScope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateMinistryJurisdictionScope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revise the jurisdictional scope description and program participation count for a ministry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [jurisdictionScope]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastScopeUpdate]
 * @param {ActionParam.PrimitiveType<"string">} ministryCode
 * @param {ActionParam.PrimitiveType<"string">} ministryNameEn
 * @param {ActionParam.PrimitiveType<"string">} ministryNameJa
 * @param {ActionParam.PrimitiveType<"integer">} [programCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateMinistryJurisdictionScope extends ActionDefinition<updateMinistryJurisdictionScope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMinistryJurisdictionScope';
    description: 'Revise the jurisdictional scope description and program participation count for a ministry.';
    displayName: 'Update Ministry Jurisdiction Scope';
    modifiedEntities: {
      MinistryJurisdiction: {
        created: true;
        modified: false;
      };
    };
    parameters: updateMinistryJurisdictionScope.ParamsDefinition;
    rid: 'ri.action.update-ministry-jurisdiction-scope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-ministry-jurisdiction-scope';

    signatures: updateMinistryJurisdictionScope.Signatures;
  };
  apiName: 'updateMinistryJurisdictionScope';
  type: 'action';
  unsanitizedApiName: 'update-ministry-jurisdiction-scope';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateMinistryJurisdictionScope: updateMinistryJurisdictionScope = {
  apiName: 'updateMinistryJurisdictionScope',
  type: 'action',
  unsanitizedApiName: 'update-ministry-jurisdiction-scope',
  osdkMetadata: $osdkMetadata,
};
