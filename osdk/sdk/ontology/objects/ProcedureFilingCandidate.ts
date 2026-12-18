import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AdministrativeProcedure } from './AdministrativeProcedure.js';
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

export namespace ProcedureFilingCandidate {
  export type PropertyKeys =
    | 'autoSubmitAllowed'
    | 'candidateId'
    | 'deadlineDue'
    | 'eventKind'
    | 'handoffConsentExpires'
    | 'handoffRecipient'
    | 'jurisdictionId'
    | 'packId'
    | 'principalRef'
    | 'procedureId'
    | 'procedureTitle'
    | 'reviewStatus'
    | 'sourcesJson'
    | 'standing'
    | 'submissionProposal'
    | 'submitToSummary'
    | 'unknownsJson';

  export interface Links {
    readonly procedure: $SingleLinkAccessor<AdministrativeProcedure>;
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
    readonly candidateId: $PropType['string'];
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly deadlineDue: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly eventKind: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly handoffConsentExpires: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly handoffRecipient: $PropType['string'] | undefined;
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
    readonly principalRef: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly procedureId: $PropType['string'] | undefined;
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
    readonly reviewStatus: $PropType['string'] | undefined;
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
    readonly standing: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly submissionProposal: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly submitToSummary: $PropType['string'] | undefined;
    /**
     *   property status: undefined
     *
     *   display name: 'JurisdictionId'
     */
    readonly unknownsJson: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProcedureFilingCandidate, ProcedureFilingCandidate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcedureFilingCandidate.Props = keyof ProcedureFilingCandidate.Props,
  > = $Osdk.Instance<ProcedureFilingCandidate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcedureFilingCandidate.Props = keyof ProcedureFilingCandidate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcedureFilingCandidate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcedureFilingCandidate';
  primaryKeyApiName: 'candidateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcedureFilingCandidate.ObjectSet;
    props: ProcedureFilingCandidate.Props;
    linksType: ProcedureFilingCandidate.Links;
    strictProps: ProcedureFilingCandidate.StrictProps;
    requiredProps: 'candidateId';
    apiName: 'ProcedureFilingCandidate';
    description: '';
    displayName: 'Procedure Filing Candidate';
    icon: {
      type: 'blueprint';
      name: 'cube';
      color: '#2D72D2';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      procedure: $ObjectMetadata.Link<AdministrativeProcedure, false>;
    };
    pluralDisplayName: 'Procedure Filing Candidates';
    primaryKeyApiName: 'candidateId';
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
      candidateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      deadlineDue: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      eventKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      handoffConsentExpires: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      handoffRecipient: $PropertyDef<'string', 'nullable', 'single'>;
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
      principalRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      procedureId: $PropertyDef<'string', 'nullable', 'single'>;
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
      reviewStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
      standing: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      submissionProposal: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      submitToSummary: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: undefined
       *
       *   display name: 'JurisdictionId'
       */
      unknownsJson: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ontology.main.object-type.ProcedureFilingCandidate';
    status: 'ACTIVE';
    titleProperty: 'procedureTitle';
    type: 'object';
    visibility: 'NORMAL';
  };
}

export const ProcedureFilingCandidate = {
  type: 'object',
  apiName: 'ProcedureFilingCandidate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'candidateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ontology.main.object-type.ProcedureFilingCandidate',
  },
} satisfies ProcedureFilingCandidate & { internalDoNotUseMetadata: { rid: string } } as ProcedureFilingCandidate;
