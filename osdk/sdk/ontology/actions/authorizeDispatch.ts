import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeDispatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    approverId: {
      displayName: 'ApproverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditHash: {
      displayName: 'AuditHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Record an explicit authorization decision for an outward dispatch, enforcing the approval gate.
   */
  export interface Params {
    readonly approvedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly approverId: ActionParam.PrimitiveType<'string'>;

    readonly auditHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record an explicit authorization decision for an outward dispatch, enforcing the approval gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeDispatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeDispatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record an explicit authorization decision for an outward dispatch, enforcing the approval gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} approvedAt
 * @param {ActionParam.PrimitiveType<"string">} approverId
 * @param {ActionParam.PrimitiveType<"string">} [auditHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isApproved
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeDispatch extends ActionDefinition<authorizeDispatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeDispatch';
    description: 'Record an explicit authorization decision for an outward dispatch, enforcing the approval gate.';
    displayName: 'Authorize Dispatch';
    modifiedEntities: {
      ApprovalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeDispatch.ParamsDefinition;
    rid: 'ri.action.authorize-dispatch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-dispatch';

    signatures: authorizeDispatch.Signatures;
  };
  apiName: 'authorizeDispatch';
  type: 'action';
  unsanitizedApiName: 'authorize-dispatch';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeDispatch: authorizeDispatch = {
  apiName: 'authorizeDispatch',
  type: 'action',
  unsanitizedApiName: 'authorize-dispatch',
  osdkMetadata: $osdkMetadata,
};
