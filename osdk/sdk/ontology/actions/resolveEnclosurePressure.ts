import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveEnclosurePressure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pressureMagnitude: {
      displayName: 'PressureMagnitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pressureSource: {
      displayName: 'PressureSource';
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
   * Mark an enclosure pressure signal as resolved after mapping it toward opening.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pressureMagnitude: ActionParam.PrimitiveType<'double'>;

    readonly pressureSource: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an enclosure pressure signal as resolved after mapping it toward opening.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveEnclosurePressure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveEnclosurePressure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an enclosure pressure signal as resolved after mapping it toward opening.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"double">} pressureMagnitude
 * @param {ActionParam.PrimitiveType<"string">} pressureSource
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveEnclosurePressure extends ActionDefinition<resolveEnclosurePressure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveEnclosurePressure';
    description: 'Mark an enclosure pressure signal as resolved after mapping it toward opening.';
    displayName: 'Resolve Enclosure Pressure';
    modifiedEntities: {
      EnclosurePressure: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveEnclosurePressure.ParamsDefinition;
    rid: 'ri.action.resolve-enclosure-pressure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-enclosure-pressure';

    signatures: resolveEnclosurePressure.Signatures;
  };
  apiName: 'resolveEnclosurePressure';
  type: 'action';
  unsanitizedApiName: 'resolve-enclosure-pressure';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveEnclosurePressure: resolveEnclosurePressure = {
  apiName: 'resolveEnclosurePressure',
  type: 'action',
  unsanitizedApiName: 'resolve-enclosure-pressure',
  osdkMetadata: $osdkMetadata,
};
