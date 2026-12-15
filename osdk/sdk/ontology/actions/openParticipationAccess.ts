import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openParticipationAccess {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessMode: {
      displayName: 'AccessMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    accessPressure: {
      displayName: 'AccessPressure';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
      nullable: true;
      type: 'boolean';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Map enclosure pressure toward opening by granting or extending participation access.
   */
  export interface Params {
    readonly accessMode: ActionParam.PrimitiveType<'string'>;

    readonly accessPressure: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly openedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Map enclosure pressure toward opening by granting or extending participation access.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openParticipationAccess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openParticipationAccess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Map enclosure pressure toward opening by granting or extending participation access.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} accessMode
 * @param {ActionParam.PrimitiveType<"double">} accessPressure
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} openedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openParticipationAccess extends ActionDefinition<openParticipationAccess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openParticipationAccess';
    description: 'Map enclosure pressure toward opening by granting or extending participation access.';
    displayName: 'Open Participation Access';
    modifiedEntities: {
      ParticipationAccess: {
        created: true;
        modified: false;
      };
    };
    parameters: openParticipationAccess.ParamsDefinition;
    rid: 'ri.action.open-participation-access';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-participation-access';

    signatures: openParticipationAccess.Signatures;
  };
  apiName: 'openParticipationAccess';
  type: 'action';
  unsanitizedApiName: 'open-participation-access';
  osdkMetadata: typeof $osdkMetadata;
}

export const openParticipationAccess: openParticipationAccess = {
  apiName: 'openParticipationAccess',
  type: 'action',
  unsanitizedApiName: 'open-participation-access',
  osdkMetadata: $osdkMetadata,
};
