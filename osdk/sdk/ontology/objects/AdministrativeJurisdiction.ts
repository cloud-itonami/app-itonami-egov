import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AdministrativeProcedurePack } from './AdministrativeProcedurePack.js';
import type { RegulatedProfessionBoundary } from './RegulatedProfessionBoundary.js';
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

export namespace AdministrativeJurisdiction {
  export type PropertyKeys =
    | 'autoSubmitAllowed'
    | 'countryCode'
    | 'displayName'
    | 'jurisdictionId'
    | 'language'
    | 'requiresSubdivision'
    | 'reviewStatus'
    | 'scrutinyLevel'
    | 'subdivisionCount';

  export interface Links {
    readonly procedurePacks: AdministrativeProcedurePack.ObjectSet;
    readonly regulatedProfessionBoundaries: RegulatedProfessionBoundary.ObjectSet;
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
    readonly countryCode: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly displayName: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly jurisdictionId: $PropType['string'];
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly language: $PropType['string'] | undefined;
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
     *   display name: 'SubdivisionCount'
     */
    readonly subdivisionCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AdministrativeJurisdiction, AdministrativeJurisdiction.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdministrativeJurisdiction.Props = keyof AdministrativeJurisdiction.Props,
  > = $Osdk.Instance<AdministrativeJurisdiction, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdministrativeJurisdiction.Props = keyof AdministrativeJurisdiction.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AdministrativeJurisdiction extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AdministrativeJurisdiction';
  primaryKeyApiName: 'jurisdictionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AdministrativeJurisdiction.ObjectSet;
    props: AdministrativeJurisdiction.Props;
    linksType: AdministrativeJurisdiction.Links;
    strictProps: AdministrativeJurisdiction.StrictProps;
    requiredProps: 'jurisdictionId';
    apiName: 'AdministrativeJurisdiction';
    description: '';
    displayName: 'Administrative Jurisdiction';
    icon: {
      type: 'blueprint';
      name: 'cube';
      color: '#2D72D2';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      procedurePacks: $ObjectMetadata.Link<AdministrativeProcedurePack, true>;
      regulatedProfessionBoundaries: $ObjectMetadata.Link<RegulatedProfessionBoundary, true>;
    };
    pluralDisplayName: 'Administrative Jurisdictions';
    primaryKeyApiName: 'jurisdictionId';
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
      countryCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      displayName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      jurisdictionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      language: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'SubdivisionCount'
       */
      subdivisionCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.ontology.main.object-type.AdministrativeJurisdiction';
    status: 'ACTIVE';
    titleProperty: 'displayName';
    type: 'object';
    visibility: 'NORMAL';
  };
}

export const AdministrativeJurisdiction = {
  type: 'object',
  apiName: 'AdministrativeJurisdiction',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'jurisdictionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ontology.main.object-type.AdministrativeJurisdiction',
  },
} satisfies AdministrativeJurisdiction & { internalDoNotUseMetadata: { rid: string } } as AdministrativeJurisdiction;
