import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateRateLimit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cooldownMinutes: {
      displayName: 'CooldownMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    maxDispatchesPerHour: {
      displayName: 'MaxDispatchesPerHour';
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
   * Modify the rate limit parameters on an active RateLimitPolicy.
   */
  export interface Params {
    readonly cooldownMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly maxDispatchesPerHour: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modify the rate limit parameters on an active RateLimitPolicy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateRateLimit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateRateLimit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modify the rate limit parameters on an active RateLimitPolicy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} cooldownMinutes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"integer">} maxDispatchesPerHour
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateRateLimit extends ActionDefinition<updateRateLimit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateRateLimit';
    description: 'Modify the rate limit parameters on an active RateLimitPolicy.';
    displayName: 'Update Rate Limit';
    modifiedEntities: {
      RateLimitPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: updateRateLimit.ParamsDefinition;
    rid: 'ri.action.update-rate-limit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-rate-limit';

    signatures: updateRateLimit.Signatures;
  };
  apiName: 'updateRateLimit';
  type: 'action';
  unsanitizedApiName: 'update-rate-limit';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateRateLimit: updateRateLimit = {
  apiName: 'updateRateLimit',
  type: 'action',
  unsanitizedApiName: 'update-rate-limit',
  osdkMetadata: $osdkMetadata,
};
