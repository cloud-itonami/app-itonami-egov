import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AdministrativeProcedurePack } from './AdministrativeProcedurePack.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MurakumoPackGenerationRun {
  export type PropertyKeys =
    | 'autoSubmitAllowed'
    | 'completionTokens'
    | 'ednSha256'
    | 'endpointUrl'
    | 'generatedAt'
    | 'jurisdictionId'
    | 'latencyMs'
    | 'mode'
    | 'modelId'
    | 'packId'
    | 'promptSha256'
    | 'promptTokens'
    | 'responseSha256'
    | 'retrievalStatus'
    | 'reviewStatus'
    | 'runId'
    | 'totalTokens';

  export interface Links {
    readonly targetPack: $SingleLinkAccessor<AdministrativeProcedurePack>;
  }

  export interface Props {
    /**
     *   property status: undefined
     *
     *   display name: 'RequiresSubdivision'
     */
    readonly autoSubmitAllowed: $PropType['boolean'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'SubdivisionCount'
     */
    readonly completionTokens: $PropType['integer'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly ednSha256: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly endpointUrl: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly generatedAt: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly jurisdictionId: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'SubdivisionCount'
     */
    readonly latencyMs: $PropType['integer'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly mode: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly modelId: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly packId: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly promptSha256: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'SubdivisionCount'
     */
    readonly promptTokens: $PropType['integer'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly responseSha256: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly retrievalStatus: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly reviewStatus: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly runId: $PropType['string'];
    /**
     *   property status: undefined
     *
     *   display name: 'SubdivisionCount'
     */
    readonly totalTokens: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MurakumoPackGenerationRun, MurakumoPackGenerationRun.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MurakumoPackGenerationRun.Props = keyof MurakumoPackGenerationRun.Props,
  > = $Osdk.Instance<MurakumoPackGenerationRun, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MurakumoPackGenerationRun.Props = keyof MurakumoPackGenerationRun.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MurakumoPackGenerationRun extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MurakumoPackGenerationRun';
  primaryKeyApiName: 'runId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MurakumoPackGenerationRun.ObjectSet;
    props: MurakumoPackGenerationRun.Props;
    linksType: MurakumoPackGenerationRun.Links;
    strictProps: MurakumoPackGenerationRun.StrictProps;
    requiredProps: 'runId';
    apiName: 'MurakumoPackGenerationRun';
    description: '';
    displayName: 'Murakumo Pack Generation Run';
    icon: {
      type: 'blueprint';
      name: 'cube';
      color: '#2D72D2';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      targetPack: $ObjectMetadata.Link<AdministrativeProcedurePack, false>;
    };
    pluralDisplayName: 'Murakumo Pack Generation Runs';
    primaryKeyApiName: 'runId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: undefined
       *
       *   display name: 'RequiresSubdivision'
       */
      autoSubmitAllowed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'SubdivisionCount'
       */
      completionTokens: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      ednSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      endpointUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      generatedAt: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      jurisdictionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'SubdivisionCount'
       */
      latencyMs: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      mode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      modelId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      packId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      promptSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'SubdivisionCount'
       */
      promptTokens: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      responseSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      retrievalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      reviewStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      runId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'SubdivisionCount'
       */
      totalTokens: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.ontology.main.object-type.MurakumoPackGenerationRun';
    status: 'ACTIVE';
    titleProperty: 'runId';
    type: 'object';
    visibility: 'NORMAL';
  };
}

export const MurakumoPackGenerationRun = {
  type: 'object',
  apiName: 'MurakumoPackGenerationRun',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'runId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ontology.main.object-type.MurakumoPackGenerationRun',
  },
} satisfies MurakumoPackGenerationRun & { internalDoNotUseMetadata: { rid: string } } as MurakumoPackGenerationRun;
