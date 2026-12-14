import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { ProcedureFilingCandidate } from '../objects/ProcedureFilingCandidate.js';

export namespace createMatsuriHandoffPacket {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    autoSubmitAllowed: {
      displayName: 'RequiresSubdivision';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<ProcedureFilingCandidate>;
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
   * Records consent-scoped minimal disclosure handoff metadata for Matsuri human-reviewer intake preparation; decision remains strictly human.
   */
  export interface Params {
    readonly autoSubmitAllowed: ActionParam.PrimitiveType<'boolean'>;

    readonly deadlineDue: ActionParam.PrimitiveType<'string'>;

    readonly eventKind: ActionParam.PrimitiveType<'string'>;

    readonly handoffConsentExpires: ActionParam.PrimitiveType<'string'>;

    readonly handoffRecipient: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionId: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<ProcedureFilingCandidate>;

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
     * Records consent-scoped minimal disclosure handoff metadata for Matsuri human-reviewer intake preparation; decision remains strictly human.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createMatsuriHandoffPacket.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createMatsuriHandoffPacket.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records consent-scoped minimal disclosure handoff metadata for Matsuri human-reviewer intake preparation; decision remains strictly human.
 * @param {ActionParam.PrimitiveType<"boolean">} autoSubmitAllowed
 * @param {ActionParam.PrimitiveType<"string">} deadlineDue
 * @param {ActionParam.PrimitiveType<"string">} eventKind
 * @param {ActionParam.PrimitiveType<"string">} handoffConsentExpires
 * @param {ActionParam.PrimitiveType<"string">} handoffRecipient
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionId
 * @param {ActionParam.ObjectType<ProcedureFilingCandidate>} objectToModifyParameter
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
export interface createMatsuriHandoffPacket extends ActionDefinition<createMatsuriHandoffPacket.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createMatsuriHandoffPacket';
    description: 'Records consent-scoped minimal disclosure handoff metadata for Matsuri human-reviewer intake preparation; decision remains strictly human.';
    displayName: 'Create Matsuri Handoff Packet';
    modifiedEntities: {
      ProcedureFilingCandidate: {
        created: false;
        modified: true;
      };
    };
    parameters: createMatsuriHandoffPacket.ParamsDefinition;
    rid: 'ri.ontology.main.action-type.create-matsuri-handoff-packet';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-matsuri-handoff-packet';

    signatures: createMatsuriHandoffPacket.Signatures;
  };
  apiName: 'createMatsuriHandoffPacket';
  type: 'action';
  unsanitizedApiName: 'create-matsuri-handoff-packet';
  osdkMetadata: typeof $osdkMetadata;
}

export const createMatsuriHandoffPacket: createMatsuriHandoffPacket = {
  apiName: 'createMatsuriHandoffPacket',
  type: 'action',
  unsanitizedApiName: 'create-matsuri-handoff-packet',
  osdkMetadata: $osdkMetadata,
};
