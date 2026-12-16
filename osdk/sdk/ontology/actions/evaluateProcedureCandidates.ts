import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateProcedureCandidates {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    candidateId: {
      displayName: 'CandidateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    candidateStatus: {
      displayName: 'CandidateStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    deadlineWarning: {
      displayName: 'DeadlineWarning';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    identifiedAt: {
      displayName: 'IdentifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isDrafted: {
      displayName: 'IsDrafted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceCitations: {
      displayName: 'SourceCitations';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    uncertaintyFlags: {
      displayName: 'UncertaintyFlags';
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
   * Evaluates a set of procedure filing candidates against jurisdiction rules, updating their status and flagging any deadline warnings or uncertainty items.
   */
  export interface Params {
    readonly candidateId: ActionParam.PrimitiveType<'string'>;

    readonly candidateStatus: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineWarning: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isDrafted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly procedureId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceCitations: ActionParam.PrimitiveType<'string'>;

    readonly uncertaintyFlags?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates a set of procedure filing candidates against jurisdiction rules, updating their status and flagging any deadline warnings or uncertainty items.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateProcedureCandidates.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateProcedureCandidates.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates a set of procedure filing candidates against jurisdiction rules, updating their status and flagging any deadline warnings or uncertainty items.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} candidateId
 * @param {ActionParam.PrimitiveType<"string">} candidateStatus
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deadlineWarning
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [identifiedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isDrafted]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [procedureId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceCitations
 * @param {ActionParam.PrimitiveType<"string">} [uncertaintyFlags]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateProcedureCandidates extends ActionDefinition<evaluateProcedureCandidates.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateProcedureCandidates';
    description: 'Evaluates a set of procedure filing candidates against jurisdiction rules, updating their status and flagging any deadline warnings or uncertainty items.';
    displayName: 'Evaluate Procedure Candidates';
    modifiedEntities: {
      ProcedureFilingCandidate: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateProcedureCandidates.ParamsDefinition;
    rid: 'ri.action.evaluate-procedure-candidates';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-procedure-candidates';

    signatures: evaluateProcedureCandidates.Signatures;
  };
  apiName: 'evaluateProcedureCandidates';
  type: 'action';
  unsanitizedApiName: 'evaluate-procedure-candidates';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateProcedureCandidates: evaluateProcedureCandidates = {
  apiName: 'evaluateProcedureCandidates',
  type: 'action',
  unsanitizedApiName: 'evaluate-procedure-candidates',
  osdkMetadata: $osdkMetadata,
};
