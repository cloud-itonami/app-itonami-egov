import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AdministrativeJurisdiction } from './AdministrativeJurisdiction.js';
import type { AdministrativeProcedure } from './AdministrativeProcedure.js';
import type { MurakumoPackGenerationRun } from './MurakumoPackGenerationRun.js';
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

export namespace AdministrativeProcedurePack {
  export type PropertyKeys =
    | 'autoSubmitAllowed'
    | 'checkedOn'
    | 'generationEngine'
    | 'generationPromptSha256'
    | 'generationResponseSha256'
    | 'jurisdictionId'
    | 'knownGapsJson'
    | 'language'
    | 'packId'
    | 'relatedAppsJson'
    | 'requiresSubdivision'
    | 'retrievalStatus'
    | 'reviewBy'
    | 'reviewedOn'
    | 'reviewer'
    | 'reviewStatus'
    | 'scrutinyLevel'
    | 'sourceSha256'
    | 'version';

  export interface Links {
    readonly generationRuns: MurakumoPackGenerationRun.ObjectSet;
    readonly jurisdiction: $SingleLinkAccessor<AdministrativeJurisdiction>;
    readonly procedures: AdministrativeProcedure.ObjectSet;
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
     *   display name: 'JurisdictionId'
     */
    readonly checkedOn: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly generationEngine: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly generationPromptSha256: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly generationResponseSha256: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly jurisdictionId: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly knownGapsJson: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly language: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly packId: $PropType['string'];
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly relatedAppsJson: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'RequiresSubdivision'
     */
    readonly requiresSubdivision: $PropType['boolean'] | undefined;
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
    readonly reviewBy: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly reviewedOn: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly reviewer: $PropType['string'] | undefined;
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
    readonly scrutinyLevel: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly sourceSha256: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly version: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AdministrativeProcedurePack, AdministrativeProcedurePack.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdministrativeProcedurePack.Props = keyof AdministrativeProcedurePack.Props,
  > = $Osdk.Instance<AdministrativeProcedurePack, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdministrativeProcedurePack.Props = keyof AdministrativeProcedurePack.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AdministrativeProcedurePack extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AdministrativeProcedurePack';
  primaryKeyApiName: 'packId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AdministrativeProcedurePack.ObjectSet;
    props: AdministrativeProcedurePack.Props;
    linksType: AdministrativeProcedurePack.Links;
    strictProps: AdministrativeProcedurePack.StrictProps;
    requiredProps: 'packId';
    apiName: 'AdministrativeProcedurePack';
    description: '';
    displayName: 'Administrative Procedure Pack';
    icon: {
      type: 'blueprint';
      name: 'cube';
      color: '#2D72D2';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      generationRuns: $ObjectMetadata.Link<MurakumoPackGenerationRun, true>;
      jurisdiction: $ObjectMetadata.Link<AdministrativeJurisdiction, false>;
      procedures: $ObjectMetadata.Link<AdministrativeProcedure, true>;
    };
    pluralDisplayName: 'Administrative Procedure Packs';
    primaryKeyApiName: 'packId';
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
       *   display name: 'JurisdictionId'
       */
      checkedOn: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      generationEngine: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      generationPromptSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      generationResponseSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      jurisdictionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      knownGapsJson: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      language: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      packId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      relatedAppsJson: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'RequiresSubdivision'
       */
      requiresSubdivision: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      reviewBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      reviewedOn: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      reviewer: $PropertyDef<'string', 'nullable', 'single'>;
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
      scrutinyLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      sourceSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      version: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ontology.main.object-type.AdministrativeProcedurePack';
    status: 'ACTIVE';
    titleProperty: 'packId';
    type: 'object';
    visibility: 'NORMAL';
  };
}

export const AdministrativeProcedurePack = {
  type: 'object',
  apiName: 'AdministrativeProcedurePack',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'packId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ontology.main.object-type.AdministrativeProcedurePack',
  },
} satisfies AdministrativeProcedurePack & { internalDoNotUseMetadata: { rid: string } } as AdministrativeProcedurePack;
