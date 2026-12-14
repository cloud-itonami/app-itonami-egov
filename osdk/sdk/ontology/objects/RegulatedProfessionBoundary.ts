import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AdministrativeJurisdiction } from './AdministrativeJurisdiction.js';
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

export namespace RegulatedProfessionBoundary {
  export type PropertyKeys =
    'boundaryId' | 'jurisdictionId' | 'monopolyScopeJson' | 'packId' | 'policyText' | 'statuteCitation' | 'title';

  export interface Links {
    readonly jurisdiction: $SingleLinkAccessor<AdministrativeJurisdiction>;
  }

  export interface Props {
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly boundaryId: $PropType['string'];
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
    readonly monopolyScopeJson: $PropType['string'] | undefined;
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
    readonly policyText: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly statuteCitation: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly title: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RegulatedProfessionBoundary, RegulatedProfessionBoundary.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatedProfessionBoundary.Props = keyof RegulatedProfessionBoundary.Props,
  > = $Osdk.Instance<RegulatedProfessionBoundary, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatedProfessionBoundary.Props = keyof RegulatedProfessionBoundary.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatedProfessionBoundary extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatedProfessionBoundary';
  primaryKeyApiName: 'boundaryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatedProfessionBoundary.ObjectSet;
    props: RegulatedProfessionBoundary.Props;
    linksType: RegulatedProfessionBoundary.Links;
    strictProps: RegulatedProfessionBoundary.StrictProps;
    requiredProps: 'boundaryId';
    apiName: 'RegulatedProfessionBoundary';
    description: '';
    displayName: 'Regulated Profession Boundary';
    icon: {
      type: 'blueprint';
      name: 'cube';
      color: '#2D72D2';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      jurisdiction: $ObjectMetadata.Link<AdministrativeJurisdiction, false>;
    };
    pluralDisplayName: 'Regulated Profession Boundaries';
    primaryKeyApiName: 'boundaryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      boundaryId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
      monopolyScopeJson: $PropertyDef<'string', 'nullable', 'single'>;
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
      policyText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      statuteCitation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ontology.main.object-type.RegulatedProfessionBoundary';
    status: 'ACTIVE';
    titleProperty: 'title';
    type: 'object';
    visibility: 'NORMAL';
  };
}

export const RegulatedProfessionBoundary = {
  type: 'object',
  apiName: 'RegulatedProfessionBoundary',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'boundaryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ontology.main.object-type.RegulatedProfessionBoundary',
  },
} satisfies RegulatedProfessionBoundary & { internalDoNotUseMetadata: { rid: string } } as RegulatedProfessionBoundary;
