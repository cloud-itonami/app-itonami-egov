import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace MatsuriHandoffPacket {
  export type PropertyKeys =
    | 'candidateId'
    | 'canonicalTargetId'
    | 'consentItems'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeChecklistStatus'
    | 'isConsentVerified'
    | 'ontologyVerificationState'
    | 'packetId'
    | 'preparedAt'
    | 'recipientAgency'
    | 'recipientRole'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourceCandidate: $SingleLinkAccessor<ProcedureFilingCandidate>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CandidateId'
     */
    readonly candidateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentItems'
     */
    readonly consentItems: $PropType['string'] | undefined;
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
     *   display name: 'IntakeChecklistStatus'
     */
    readonly intakeChecklistStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConsentVerified'
     */
    readonly isConsentVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PacketId'
     */
    readonly packetId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PreparedAt'
     */
    readonly preparedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecipientAgency'
     */
    readonly recipientAgency: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecipientRole'
     */
    readonly recipientRole: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MatsuriHandoffPacket, MatsuriHandoffPacket.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MatsuriHandoffPacket.Props = keyof MatsuriHandoffPacket.Props,
  > = $Osdk.Instance<MatsuriHandoffPacket, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MatsuriHandoffPacket.Props = keyof MatsuriHandoffPacket.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MatsuriHandoffPacket extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MatsuriHandoffPacket';
  primaryKeyApiName: 'packetId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MatsuriHandoffPacket.ObjectSet;
    props: MatsuriHandoffPacket.Props;
    linksType: MatsuriHandoffPacket.Links;
    strictProps: MatsuriHandoffPacket.StrictProps;
    requiredProps: 'packetId';
    apiName: 'MatsuriHandoffPacket';
    description: 'A handoff packet prepared by the matsuri profile for transfer to a human government reviewer, containing only consented items.';
    displayName: 'Matsuri Handoff Packet';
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
      sourceCandidate: $ObjectMetadata.Link<ProcedureFilingCandidate, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'packetId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CandidateId'
       */
      candidateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentItems'
       */
      consentItems: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IntakeChecklistStatus'
       */
      intakeChecklistStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConsentVerified'
       */
      isConsentVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PacketId'
       */
      packetId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PreparedAt'
       */
      preparedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecipientAgency'
       */
      recipientAgency: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecipientRole'
       */
      recipientRole: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MatsuriHandoffPacket';
    status: 'ACTIVE';
    titleProperty: 'packetId';
    type: 'object';
    visibility: undefined;
  };
}

export const MatsuriHandoffPacket = {
  type: 'object',
  apiName: 'MatsuriHandoffPacket',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'packetId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MatsuriHandoffPacket',
  },
} satisfies MatsuriHandoffPacket & { internalDoNotUseMetadata: { rid: string } } as MatsuriHandoffPacket;
