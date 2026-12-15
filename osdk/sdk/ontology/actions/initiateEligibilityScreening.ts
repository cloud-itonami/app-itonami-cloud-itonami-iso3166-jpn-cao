import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateEligibilityScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    criteriaMetCount: {
      displayName: 'CriteriaMetCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    criteriaTotalCount: {
      displayName: 'CriteriaTotalCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isConditional: {
      displayName: 'IsConditional';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningResult: {
      displayName: 'ScreeningResult';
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
   * Create a new eligibility screening record for an operator entity against a specific cross-ministerial program.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly criteriaMetCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly criteriaTotalCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConditional?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly screeningResult: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new eligibility screening record for an operator entity against a specific cross-ministerial program.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateEligibilityScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateEligibilityScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new eligibility screening record for an operator entity against a specific cross-ministerial program.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [criteriaMetCount]
 * @param {ActionParam.PrimitiveType<"integer">} [criteriaTotalCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConditional]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"string">} screeningResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateEligibilityScreening extends ActionDefinition<initiateEligibilityScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateEligibilityScreening';
    description: 'Create a new eligibility screening record for an operator entity against a specific cross-ministerial program.';
    displayName: 'Initiate Eligibility Screening';
    modifiedEntities: {
      EligibilityScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateEligibilityScreening.ParamsDefinition;
    rid: 'ri.action.initiate-eligibility-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-eligibility-screening';

    signatures: initiateEligibilityScreening.Signatures;
  };
  apiName: 'initiateEligibilityScreening';
  type: 'action';
  unsanitizedApiName: 'initiate-eligibility-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateEligibilityScreening: initiateEligibilityScreening = {
  apiName: 'initiateEligibilityScreening',
  type: 'action',
  unsanitizedApiName: 'initiate-eligibility-screening',
  osdkMetadata: $osdkMetadata,
};
