import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPrimarySourceVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    deadlineDays: {
      displayName: 'DeadlineDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    jurisdictionId: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    legalBasis: {
      displayName: 'LegalBasis';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    procedureId: {
      displayName: 'ProcedureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procedureName: {
      displayName: 'ProcedureName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresExpertise: {
      displayName: 'RequiresExpertise';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceRetrievedAt: {
      displayName: 'SourceRetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceSha256: {
      displayName: 'SourceSha256';
      multiplicity: false;
      nullable: true;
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
   * Records a verification event for an administrative procedure's primary source, updating the source SHA-256 hash and retrieval timestamp.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDays: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly legalBasis: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly procedureId: ActionParam.PrimitiveType<'string'>;

    readonly procedureName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresExpertise?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceRetrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceSha256?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a verification event for an administrative procedure's primary source, updating the source SHA-256 hash and retrieval timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPrimarySourceVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPrimarySourceVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a verification event for an administrative procedure's primary source, updating the source SHA-256 hash and retrieval timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} deadlineDays
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [jurisdictionId]
 * @param {ActionParam.PrimitiveType<"string">} legalBasis
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} procedureId
 * @param {ActionParam.PrimitiveType<"string">} procedureName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresExpertise]
 * @param {ActionParam.PrimitiveType<"timestamp">} [sourceRetrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} [sourceSha256]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPrimarySourceVerification extends ActionDefinition<recordPrimarySourceVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPrimarySourceVerification';
    description: "Records a verification event for an administrative procedure's primary source, updating the source SHA-256 hash and retrieval timestamp.";
    displayName: 'Record Primary Source Verification';
    modifiedEntities: {
      AdministrativeProcedure: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPrimarySourceVerification.ParamsDefinition;
    rid: 'ri.action.record-primary-source-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-primary-source-verification';

    signatures: recordPrimarySourceVerification.Signatures;
  };
  apiName: 'recordPrimarySourceVerification';
  type: 'action';
  unsanitizedApiName: 'record-primary-source-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPrimarySourceVerification: recordPrimarySourceVerification = {
  apiName: 'recordPrimarySourceVerification',
  type: 'action',
  unsanitizedApiName: 'record-primary-source-verification',
  osdkMetadata: $osdkMetadata,
};
