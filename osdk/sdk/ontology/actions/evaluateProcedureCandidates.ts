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
    autoSubmitAllowed: {
      displayName: 'RequiresSubdivision';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    candidateId: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deadlineDue: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventKind: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handoffConsentExpires: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handoffRecipient: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionId: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    packId: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    principalRef: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procedureId: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procedureTitle: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewStatus: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourcesJson: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    standing: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionProposal: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submitToSummary: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unknownsJson: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Produces candidate-only administrative procedure proposals with deadlines, citations, unknowns, and regulated-profession boundary warnings. Never proposes or performs auto-submission.
   */
  export interface Params {
    readonly autoSubmitAllowed: ActionParam.PrimitiveType<'boolean'>;

    readonly candidateId: ActionParam.PrimitiveType<'string'>;

    readonly deadlineDue: ActionParam.PrimitiveType<'string'>;

    readonly eventKind: ActionParam.PrimitiveType<'string'>;

    readonly handoffConsentExpires: ActionParam.PrimitiveType<'string'>;

    readonly handoffRecipient: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionId: ActionParam.PrimitiveType<'string'>;

    readonly packId: ActionParam.PrimitiveType<'string'>;

    readonly principalRef: ActionParam.PrimitiveType<'string'>;

    readonly procedureId: ActionParam.PrimitiveType<'string'>;

    readonly procedureTitle: ActionParam.PrimitiveType<'string'>;

    readonly reviewStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourcesJson: ActionParam.PrimitiveType<'string'>;

    readonly standing: ActionParam.PrimitiveType<'string'>;

    readonly submissionProposal: ActionParam.PrimitiveType<'string'>;

    readonly submitToSummary: ActionParam.PrimitiveType<'string'>;

    readonly unknownsJson: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces candidate-only administrative procedure proposals with deadlines, citations, unknowns, and regulated-profession boundary warnings. Never proposes or performs auto-submission.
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
 * Produces candidate-only administrative procedure proposals with deadlines, citations, unknowns, and regulated-profession boundary warnings. Never proposes or performs auto-submission.
 * @param {ActionParam.PrimitiveType<"boolean">} autoSubmitAllowed
 * @param {ActionParam.PrimitiveType<"string">} candidateId
 * @param {ActionParam.PrimitiveType<"string">} deadlineDue
 * @param {ActionParam.PrimitiveType<"string">} eventKind
 * @param {ActionParam.PrimitiveType<"string">} handoffConsentExpires
 * @param {ActionParam.PrimitiveType<"string">} handoffRecipient
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionId
 * @param {ActionParam.PrimitiveType<"string">} packId
 * @param {ActionParam.PrimitiveType<"string">} principalRef
 * @param {ActionParam.PrimitiveType<"string">} procedureId
 * @param {ActionParam.PrimitiveType<"string">} procedureTitle
 * @param {ActionParam.PrimitiveType<"string">} reviewStatus
 * @param {ActionParam.PrimitiveType<"string">} sourcesJson
 * @param {ActionParam.PrimitiveType<"string">} standing
 * @param {ActionParam.PrimitiveType<"string">} submissionProposal
 * @param {ActionParam.PrimitiveType<"string">} submitToSummary
 * @param {ActionParam.PrimitiveType<"string">} unknownsJson
 */
export interface evaluateProcedureCandidates extends ActionDefinition<evaluateProcedureCandidates.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateProcedureCandidates';
    description: 'Produces candidate-only administrative procedure proposals with deadlines, citations, unknowns, and regulated-profession boundary warnings. Never proposes or performs auto-submission.';
    displayName: 'Evaluate Procedure Candidates';
    modifiedEntities: {
      ProcedureFilingCandidate: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateProcedureCandidates.ParamsDefinition;
    rid: 'ri.ontology.main.action-type.evaluate-procedure-candidates';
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
