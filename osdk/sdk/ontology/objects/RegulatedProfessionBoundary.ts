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
    | 'appliesToJurisdictions'
    | 'boundaryId'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'enforcementLevel'
    | 'exclusiveScope'
    | 'executionMode'
    | 'governanceStatus'
    | 'jurisdictionId'
    | 'legalBasis'
    | 'ontologyVerificationState'
    | 'professionName'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly jurisdiction: $SingleLinkAccessor<AdministrativeJurisdiction>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppliesToJurisdictions'
     */
    readonly appliesToJurisdictions: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BoundaryId'
     */
    readonly boundaryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnforcementLevel'
     */
    readonly enforcementLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExclusiveScope'
     */
    readonly exclusiveScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionId'
     */
    readonly jurisdictionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegalBasis'
     */
    readonly legalBasis: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProfessionName'
     */
    readonly professionName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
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
    description: 'A boundary definition for a regulated profession (e.g. tax accountant under 税理士法第52条) that constrains what the system may and may not do.';
    displayName: 'Regulated Profession Boundary';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      jurisdiction: $ObjectMetadata.Link<AdministrativeJurisdiction, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'boundaryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppliesToJurisdictions'
       */
      appliesToJurisdictions: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BoundaryId'
       */
      boundaryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnforcementLevel'
       */
      enforcementLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExclusiveScope'
       */
      exclusiveScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionId'
       */
      jurisdictionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegalBasis'
       */
      legalBasis: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProfessionName'
       */
      professionName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RegulatedProfessionBoundary';
    status: 'ACTIVE';
    titleProperty: 'boundaryId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatedProfessionBoundary = {
  type: 'object',
  apiName: 'RegulatedProfessionBoundary',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'boundaryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatedProfessionBoundary',
  },
} satisfies RegulatedProfessionBoundary & { internalDoNotUseMetadata: { rid: string } } as RegulatedProfessionBoundary;
