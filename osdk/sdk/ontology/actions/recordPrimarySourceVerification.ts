import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { AdministrativeProcedurePack } from '../objects/AdministrativeProcedurePack.js';

export namespace recordPrimarySourceVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    autoSubmitAllowed: {
      displayName: 'RequiresSubdivision';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    checkedOn: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generationEngine: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generationPromptSha256: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generationResponseSha256: {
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
    knownGapsJson: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    language: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<AdministrativeProcedurePack>;
    };
    relatedAppsJson: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresSubdivision: {
      displayName: 'RequiresSubdivision';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    retrievalStatus: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewBy: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewedOn: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewer: {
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
    scrutinyLevel: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceSha256: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    version: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records verified primary statute SHA-256 and human reviewer sign-off. Fails closed if reviewStatus=reviewed is requested without verified primary source SHA-256 and a human reviewer.
   */
  export interface Params {
    readonly autoSubmitAllowed: ActionParam.PrimitiveType<'boolean'>;

    readonly checkedOn: ActionParam.PrimitiveType<'string'>;

    readonly generationEngine: ActionParam.PrimitiveType<'string'>;

    readonly generationPromptSha256: ActionParam.PrimitiveType<'string'>;

    readonly generationResponseSha256: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionId: ActionParam.PrimitiveType<'string'>;

    readonly knownGapsJson: ActionParam.PrimitiveType<'string'>;

    readonly language: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<AdministrativeProcedurePack>;

    readonly relatedAppsJson: ActionParam.PrimitiveType<'string'>;

    readonly requiresSubdivision: ActionParam.PrimitiveType<'boolean'>;

    readonly retrievalStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewBy: ActionParam.PrimitiveType<'string'>;

    readonly reviewedOn: ActionParam.PrimitiveType<'string'>;

    readonly reviewer: ActionParam.PrimitiveType<'string'>;

    readonly reviewStatus: ActionParam.PrimitiveType<'string'>;

    readonly scrutinyLevel: ActionParam.PrimitiveType<'string'>;

    readonly sourceSha256: ActionParam.PrimitiveType<'string'>;

    readonly version: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records verified primary statute SHA-256 and human reviewer sign-off. Fails closed if reviewStatus=reviewed is requested without verified primary source SHA-256 and a human reviewer.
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
 * Records verified primary statute SHA-256 and human reviewer sign-off. Fails closed if reviewStatus=reviewed is requested without verified primary source SHA-256 and a human reviewer.
 * @param {ActionParam.PrimitiveType<"boolean">} autoSubmitAllowed
 * @param {ActionParam.PrimitiveType<"string">} checkedOn
 * @param {ActionParam.PrimitiveType<"string">} generationEngine
 * @param {ActionParam.PrimitiveType<"string">} generationPromptSha256
 * @param {ActionParam.PrimitiveType<"string">} generationResponseSha256
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionId
 * @param {ActionParam.PrimitiveType<"string">} knownGapsJson
 * @param {ActionParam.PrimitiveType<"string">} language
 * @param {ActionParam.ObjectType<AdministrativeProcedurePack>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} relatedAppsJson
 * @param {ActionParam.PrimitiveType<"boolean">} requiresSubdivision
 * @param {ActionParam.PrimitiveType<"string">} retrievalStatus
 * @param {ActionParam.PrimitiveType<"string">} reviewBy
 * @param {ActionParam.PrimitiveType<"string">} reviewedOn
 * @param {ActionParam.PrimitiveType<"string">} reviewer
 * @param {ActionParam.PrimitiveType<"string">} reviewStatus
 * @param {ActionParam.PrimitiveType<"string">} scrutinyLevel
 * @param {ActionParam.PrimitiveType<"string">} sourceSha256
 * @param {ActionParam.PrimitiveType<"string">} version
 */
export interface recordPrimarySourceVerification extends ActionDefinition<recordPrimarySourceVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPrimarySourceVerification';
    description: 'Records verified primary statute SHA-256 and human reviewer sign-off. Fails closed if reviewStatus=reviewed is requested without verified primary source SHA-256 and a human reviewer.';
    displayName: 'Record Primary Source Verification';
    modifiedEntities: {
      AdministrativeProcedurePack: {
        created: false;
        modified: true;
      };
    };
    parameters: recordPrimarySourceVerification.ParamsDefinition;
    rid: 'ri.ontology.main.action-type.record-primary-source-verification';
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
