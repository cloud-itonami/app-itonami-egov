import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AdministrativeProcedurePack } from './AdministrativeProcedurePack.js';
import type { ProcedureFilingCandidate } from './ProcedureFilingCandidate.js';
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

export namespace AdministrativeProcedure {
  export type PropertyKeys =
    | 'appliesWhenJson'
    | 'deadlineAnchor'
    | 'deadlineDays'
    | 'deadlineKind'
    | 'formsJson'
    | 'jurisdictionId'
    | 'packId'
    | 'procedureId'
    | 'procedureTitle'
    | 'retrievalStatus'
    | 'sourcesJson'
    | 'subject'
    | 'submitToJson'
    | 'unknownsJson';

  export interface Links {
    readonly filingCandidates: ProcedureFilingCandidate.ObjectSet;
    readonly procedurePack: $SingleLinkAccessor<AdministrativeProcedurePack>;
  }

  export interface Props {
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly appliesWhenJson: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly deadlineAnchor: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'SubdivisionCount'
     */
    readonly deadlineDays: $PropType['integer'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly deadlineKind: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly formsJson: $PropType['string'] | undefined;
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
    readonly packId: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly procedureId: $PropType['string'];
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly procedureTitle: $PropType['string'] | undefined;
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
    readonly sourcesJson: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly subject: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly submitToJson: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly unknownsJson: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AdministrativeProcedure, AdministrativeProcedure.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdministrativeProcedure.Props = keyof AdministrativeProcedure.Props,
  > = $Osdk.Instance<AdministrativeProcedure, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdministrativeProcedure.Props = keyof AdministrativeProcedure.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AdministrativeProcedure extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AdministrativeProcedure';
  primaryKeyApiName: 'procedureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AdministrativeProcedure.ObjectSet;
    props: AdministrativeProcedure.Props;
    linksType: AdministrativeProcedure.Links;
    strictProps: AdministrativeProcedure.StrictProps;
    requiredProps: 'procedureId';
    apiName: 'AdministrativeProcedure';
    description: '';
    displayName: 'Administrative Procedure';
    icon: {
      type: 'blueprint';
      name: 'cube';
      color: '#2D72D2';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      filingCandidates: $ObjectMetadata.Link<ProcedureFilingCandidate, true>;
      procedurePack: $ObjectMetadata.Link<AdministrativeProcedurePack, false>;
    };
    pluralDisplayName: 'Administrative Procedures';
    primaryKeyApiName: 'procedureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      appliesWhenJson: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      deadlineAnchor: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'SubdivisionCount'
       */
      deadlineDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      deadlineKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      formsJson: $PropertyDef<'string', 'nullable', 'single'>;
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
      packId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      procedureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      procedureTitle: $PropertyDef<'string', 'nullable', 'single'>;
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
      sourcesJson: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      subject: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      submitToJson: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      unknownsJson: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ontology.main.object-type.AdministrativeProcedure';
    status: 'ACTIVE';
    titleProperty: 'procedureTitle';
    type: 'object';
    visibility: 'NORMAL';
  };
}

export const AdministrativeProcedure = {
  type: 'object',
  apiName: 'AdministrativeProcedure',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'procedureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ontology.main.object-type.AdministrativeProcedure',
  },
} satisfies AdministrativeProcedure & { internalDoNotUseMetadata: { rid: string } } as AdministrativeProcedure;
