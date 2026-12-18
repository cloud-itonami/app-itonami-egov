import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateJurisdictionPackViaMurakumo {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    autoSubmitAllowed: {
      displayName: 'RequiresSubdivision';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    completionTokens: {
      displayName: 'SubdivisionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ednSha256: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    endpointUrl: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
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
    latencyMs: {
      displayName: 'SubdivisionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    mode: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelId: {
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
    promptSha256: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    promptTokens: {
      displayName: 'SubdivisionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    responseSha256: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievalStatus: {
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
    runId: {
      displayName: 'JurisdictionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalTokens: {
      displayName: 'SubdivisionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Fail-closed Murakumo loopback pack generation action. Stamps reviewStatus=unreviewed, retrievalStatus=murakumo-draft-unverified, autoSubmitAllowed=false, and blocks non-loopback endpoints unless reviewed.
   */
  export interface Params {
    readonly autoSubmitAllowed: ActionParam.PrimitiveType<'boolean'>;

    readonly completionTokens: ActionParam.PrimitiveType<'integer'>;

    readonly ednSha256: ActionParam.PrimitiveType<'string'>;

    readonly endpointUrl: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionId: ActionParam.PrimitiveType<'string'>;

    readonly latencyMs: ActionParam.PrimitiveType<'integer'>;

    readonly mode: ActionParam.PrimitiveType<'string'>;

    readonly modelId: ActionParam.PrimitiveType<'string'>;

    readonly packId: ActionParam.PrimitiveType<'string'>;

    readonly promptSha256: ActionParam.PrimitiveType<'string'>;

    readonly promptTokens: ActionParam.PrimitiveType<'integer'>;

    readonly responseSha256: ActionParam.PrimitiveType<'string'>;

    readonly retrievalStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewStatus: ActionParam.PrimitiveType<'string'>;

    readonly runId: ActionParam.PrimitiveType<'string'>;

    readonly totalTokens: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Fail-closed Murakumo loopback pack generation action. Stamps reviewStatus=unreviewed, retrievalStatus=murakumo-draft-unverified, autoSubmitAllowed=false, and blocks non-loopback endpoints unless reviewed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateJurisdictionPackViaMurakumo.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateJurisdictionPackViaMurakumo.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Fail-closed Murakumo loopback pack generation action. Stamps reviewStatus=unreviewed, retrievalStatus=murakumo-draft-unverified, autoSubmitAllowed=false, and blocks non-loopback endpoints unless reviewed.
 * @param {ActionParam.PrimitiveType<"boolean">} autoSubmitAllowed
 * @param {ActionParam.PrimitiveType<"integer">} completionTokens
 * @param {ActionParam.PrimitiveType<"string">} ednSha256
 * @param {ActionParam.PrimitiveType<"string">} endpointUrl
 * @param {ActionParam.PrimitiveType<"string">} generatedAt
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionId
 * @param {ActionParam.PrimitiveType<"integer">} latencyMs
 * @param {ActionParam.PrimitiveType<"string">} mode
 * @param {ActionParam.PrimitiveType<"string">} modelId
 * @param {ActionParam.PrimitiveType<"string">} packId
 * @param {ActionParam.PrimitiveType<"string">} promptSha256
 * @param {ActionParam.PrimitiveType<"integer">} promptTokens
 * @param {ActionParam.PrimitiveType<"string">} responseSha256
 * @param {ActionParam.PrimitiveType<"string">} retrievalStatus
 * @param {ActionParam.PrimitiveType<"string">} reviewStatus
 * @param {ActionParam.PrimitiveType<"string">} runId
 * @param {ActionParam.PrimitiveType<"integer">} totalTokens
 */
export interface generateJurisdictionPackViaMurakumo extends ActionDefinition<generateJurisdictionPackViaMurakumo.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateJurisdictionPackViaMurakumo';
    description: 'Fail-closed Murakumo loopback pack generation action. Stamps reviewStatus=unreviewed, retrievalStatus=murakumo-draft-unverified, autoSubmitAllowed=false, and blocks non-loopback endpoints unless reviewed.';
    displayName: 'Generate Jurisdiction Pack via Murakumo';
    modifiedEntities: {
      MurakumoPackGenerationRun: {
        created: true;
        modified: false;
      };
    };
    parameters: generateJurisdictionPackViaMurakumo.ParamsDefinition;
    rid: 'ri.ontology.main.action-type.generate-jurisdiction-pack-via-murakumo';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-jurisdiction-pack-via-murakumo';

    signatures: generateJurisdictionPackViaMurakumo.Signatures;
  };
  apiName: 'generateJurisdictionPackViaMurakumo';
  type: 'action';
  unsanitizedApiName: 'generate-jurisdiction-pack-via-murakumo';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateJurisdictionPackViaMurakumo: generateJurisdictionPackViaMurakumo = {
  apiName: 'generateJurisdictionPackViaMurakumo',
  type: 'action',
  unsanitizedApiName: 'generate-jurisdiction-pack-via-murakumo',
  osdkMetadata: $osdkMetadata,
};
