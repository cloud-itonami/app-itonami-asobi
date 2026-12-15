import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestSourceRecord {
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
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isReferenced: {
      displayName: 'IsReferenced';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ownerActor: {
      displayName: 'OwnerActor';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordKind: {
      displayName: 'RecordKind';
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
   * Ingest a new source record from a sibling actor into the asobi organ graph.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isReferenced?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ownerActor: ActionParam.PrimitiveType<'string'>;

    readonly recordKind: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new source record from a sibling actor into the asobi organ graph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestSourceRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestSourceRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new source record from a sibling actor into the asobi organ graph.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} ingestedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isReferenced]
 * @param {ActionParam.PrimitiveType<"string">} ownerActor
 * @param {ActionParam.PrimitiveType<"string">} recordKind
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestSourceRecord extends ActionDefinition<ingestSourceRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestSourceRecord';
    description: 'Ingest a new source record from a sibling actor into the asobi organ graph.';
    displayName: 'Ingest Source Record';
    modifiedEntities: {
      SourceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestSourceRecord.ParamsDefinition;
    rid: 'ri.action.ingest-source-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-source-record';

    signatures: ingestSourceRecord.Signatures;
  };
  apiName: 'ingestSourceRecord';
  type: 'action';
  unsanitizedApiName: 'ingest-source-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestSourceRecord: ingestSourceRecord = {
  apiName: 'ingestSourceRecord',
  type: 'action',
  unsanitizedApiName: 'ingest-source-record',
  osdkMetadata: $osdkMetadata,
};
