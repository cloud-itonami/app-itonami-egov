import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createMatsuriHandoffPacket {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    candidateId: {
      displayName: 'CandidateId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentItems: {
      displayName: 'ConsentItems';
      multiplicity: false;
      nullable: false;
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
    intakeChecklistStatus: {
      displayName: 'IntakeChecklistStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isConsentVerified: {
      displayName: 'IsConsentVerified';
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
    packetId: {
      displayName: 'PacketId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    preparedAt: {
      displayName: 'PreparedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    recipientAgency: {
      displayName: 'RecipientAgency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recipientRole: {
      displayName: 'RecipientRole';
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
   * Creates a handoff packet from a procedure filing candidate, including only consented items and preparing the intake checklist for government reviewer transfer.
   */
  export interface Params {
    readonly candidateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentItems: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeChecklistStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly isConsentVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly packetId: ActionParam.PrimitiveType<'string'>;

    readonly preparedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly recipientAgency: ActionParam.PrimitiveType<'string'>;

    readonly recipientRole: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a handoff packet from a procedure filing candidate, including only consented items and preparing the intake checklist for government reviewer transfer.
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
 * Creates a handoff packet from a procedure filing candidate, including only consented items and preparing the intake checklist for government reviewer transfer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [candidateId]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} consentItems
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [intakeChecklistStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsentVerified]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} packetId
 * @param {ActionParam.PrimitiveType<"timestamp">} [preparedAt]
 * @param {ActionParam.PrimitiveType<"string">} recipientAgency
 * @param {ActionParam.PrimitiveType<"string">} recipientRole
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createMatsuriHandoffPacket extends ActionDefinition<createMatsuriHandoffPacket.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createMatsuriHandoffPacket';
    description: 'Creates a handoff packet from a procedure filing candidate, including only consented items and preparing the intake checklist for government reviewer transfer.';
    displayName: 'Create Matsuri Handoff Packet';
    modifiedEntities: {
      MatsuriHandoffPacket: {
        created: true;
        modified: false;
      };
    };
    parameters: createMatsuriHandoffPacket.ParamsDefinition;
    rid: 'ri.action.create-matsuri-handoff-packet';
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
