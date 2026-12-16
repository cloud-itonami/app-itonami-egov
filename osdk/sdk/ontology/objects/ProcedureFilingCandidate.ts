import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AdministrativeProcedure } from './AdministrativeProcedure.js';
import type { MatsuriHandoffPacket } from './MatsuriHandoffPacket.js';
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
    | 'candidateId'
    | 'candidateStatus'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'deadlineWarning'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'identifiedAt'
    | 'isDrafted'
    | 'ontologyVerificationState'
    | 'procedureId'
    | 'repositoryAnchorId'
    | 'sourceCitations'
    | 'uncertaintyFlags'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly handoffPackets: MatsuriHandoffPacket.ObjectSet;
    readonly sourceProcedure: $SingleLinkAccessor<AdministrativeProcedure>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CandidateId'
     */
    readonly candidateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CandidateStatus'
     */
    readonly candidateStatus: $PropType['string'] | undefined;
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
     *   display name: 'DeadlineWarning'
     */
    readonly deadlineWarning: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'IdentifiedAt'
     */
    readonly identifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDrafted'
     */
    readonly isDrafted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcedureId'
     */
    readonly procedureId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceCitations'
     */
    readonly sourceCitations: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UncertaintyFlags'
     */
    readonly uncertaintyFlags: $PropType['string'] | undefined;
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
    description: 'A candidate procedure identified for a citizen or entity based on their situation, with source citations and uncertainty flags.';
    displayName: 'Procedure Filing Candidate';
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
      handoffPackets: $ObjectMetadata.Link<MatsuriHandoffPacket, true>;
      sourceProcedure: $ObjectMetadata.Link<AdministrativeProcedure, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'candidateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CandidateId'
       */
      candidateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CandidateStatus'
       */
      candidateStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'DeadlineWarning'
       */
      deadlineWarning: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IdentifiedAt'
       */
      identifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDrafted'
       */
      isDrafted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcedureId'
       */
      procedureId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceCitations'
       */
      sourceCitations: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UncertaintyFlags'
       */
      uncertaintyFlags: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ProcedureFilingCandidate';
    status: 'ACTIVE';
    titleProperty: 'candidateId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcedureFilingCandidate = {
  type: 'object',
  apiName: 'ProcedureFilingCandidate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'candidateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcedureFilingCandidate',
  },
} satisfies ProcedureFilingCandidate & { internalDoNotUseMetadata: { rid: string } } as ProcedureFilingCandidate;
