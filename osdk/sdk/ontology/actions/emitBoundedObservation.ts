import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitBoundedObservation {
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
    emittedAt: {
      displayName: 'EmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    gateCompliance: {
      displayName: 'GateCompliance';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationContent: {
      displayName: 'ObservationContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationIndex: {
      displayName: 'ObservationIndex';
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
   * Propose a new bounded observation under manifest.edn gates and emit it to the KSE topic etzhayyim/actor/asobi.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateCompliance: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly observationContent: ActionParam.PrimitiveType<'string'>;

    readonly observationIndex?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a new bounded observation under manifest.edn gates and emit it to the KSE topic etzhayyim/actor/asobi.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitBoundedObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitBoundedObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a new bounded observation under manifest.edn gates and emit it to the KSE topic etzhayyim/actor/asobi.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} emittedAt
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} gateCompliance
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} observationContent
 * @param {ActionParam.PrimitiveType<"integer">} [observationIndex]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitBoundedObservation extends ActionDefinition<emitBoundedObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitBoundedObservation';
    description: 'Propose a new bounded observation under manifest.edn gates and emit it to the KSE topic etzhayyim/actor/asobi.';
    displayName: 'Emit Bounded Observation';
    modifiedEntities: {
      BoundedObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: emitBoundedObservation.ParamsDefinition;
    rid: 'ri.action.emit-bounded-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-bounded-observation';

    signatures: emitBoundedObservation.Signatures;
  };
  apiName: 'emitBoundedObservation';
  type: 'action';
  unsanitizedApiName: 'emit-bounded-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitBoundedObservation: emitBoundedObservation = {
  apiName: 'emitBoundedObservation',
  type: 'action',
  unsanitizedApiName: 'emit-bounded-observation',
  osdkMetadata: $osdkMetadata,
};
