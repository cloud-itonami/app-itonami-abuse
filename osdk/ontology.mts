import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "Immutable identity and governance declaration for the abuse actor organ, binding DID identity to operational scope and authority limits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentity: str(),
    governanceBoundary: str(),
    manifestVersion: int(),
    isRegistered: bool(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "Collected public infrastructure evidence supporting a phishing or impersonation takedown claim.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    evidenceType: str(),
    contentDigest: str(),
    collectedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTakedownDraft = defineObject({
  apiName: "TakedownDraft",
  displayName: "Takedown Draft",
  pluralDisplayName: "Takedown Drafts",
  description: "Proposal-only draft of a takedown request against a phishing or impersonation target, pending explicit authorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetDomain: str(),
    draftStatus: str(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovalRecord = defineObject({
  apiName: "ApprovalRecord",
  displayName: "Approval Record",
  pluralDisplayName: "Approval Records",
  description: "Append-only audit record of explicit human or scoped-caller authorization for a takedown dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approverIdentity: str(),
    approvedAt: ts(),
    isEgressPermitted: bool(),
    approvalDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRateLimitPolicy = defineObject({
  apiName: "RateLimitPolicy",
  displayName: "Rate Limit Policy",
  pluralDisplayName: "Rate Limit Policys",
  description: "Configured rate-limiting policy governing outbound dispatch frequency for the abuse actor organ.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    maxDispatchesPerHour: int(),
    currentUsageCount: int(),
    windowStart: ts(),
    isEnforced: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImpersonationTarget = defineObject({
  apiName: "ImpersonationTarget",
  displayName: "Impersonation Target",
  pluralDisplayName: "Impersonation Targets",
  description: "Entity or domain identified as being impersonated by phishing infrastructure under investigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetName: str(),
    targetDomain: str(),
    riskScore: dbl(),
    firstDetectedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEvidenceSupportsDraft = defineLink({
  apiName: "evidenceSupportsDraft",
  one: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "supportingEvidence",
      displayName: "supportingEvidence",
      pluralDisplayName: "supportingEvidence",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTakedownDraft,
    metadata: {
      apiName: "supportedDrafts",
      displayName: "supportedDrafts",
      pluralDisplayName: "supportedDrafts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApprovalAuthorizesDraft = defineLink({
  apiName: "approvalAuthorizesDraft",
  one: {
    object: objApprovalRecord,
    metadata: {
      apiName: "authorizingApproval",
      displayName: "authorizingApproval",
      pluralDisplayName: "authorizingApproval",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTakedownDraft,
    metadata: {
      apiName: "authorizedDrafts",
      displayName: "authorizedDrafts",
      pluralDisplayName: "authorizedDrafts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGovernsActor = defineLink({
  apiName: "policyGovernsActor",
  one: {
    object: objRateLimitPolicy,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "governedActor",
      displayName: "governedActor",
      pluralDisplayName: "governedActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTargetIdentifiedByDraft = defineLink({
  apiName: "targetIdentifiedByDraft",
  one: {
    object: objTakedownDraft,
    metadata: {
      apiName: "targetImpersonation",
      displayName: "targetImpersonation",
      pluralDisplayName: "targetImpersonation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImpersonationTarget,
    metadata: {
      apiName: "targetingDrafts",
      displayName: "targetingDrafts",
      pluralDisplayName: "targetingDrafts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestDeclaresPolicy = defineLink({
  apiName: "manifestDeclaresPolicy",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "declaredPolicies",
      displayName: "declaredPolicies",
      pluralDisplayName: "declaredPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRateLimitPolicy,
    metadata: {
      apiName: "declaringManifest",
      displayName: "declaringManifest",
      pluralDisplayName: "declaringManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "phishingTakedownCoordinatorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "phishingTakedownCoordinatorGovernedRecords",
      displayName: "phishingTakedownCoordinatorGovernedRecords",
      pluralDisplayName: "phishingTakedownCoordinatorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "phishingTakedownCoordinatorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "phishingTakedownCoordinatorDomainItems",
      displayName: "phishingTakedownCoordinatorDomainItems",
      pluralDisplayName: "phishingTakedownCoordinatorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCollectEvidence = defineCreateObjectAction({
  objectType: objEvidenceArtifact,
  apiName: "collect-evidence",
  displayName: "Collect Evidence",
  description: "Gather public infrastructure evidence (DNS, SSL, WHOIS, content hash) and create a new EvidenceArtifact record bound to the actor's governance scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    evidenceType: reqStr(),
    contentDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftTakedown = defineCreateObjectAction({
  objectType: objTakedownDraft,
  apiName: "draft-takedown",
  displayName: "Draft Takedown",
  description: "Create a proposal-only TakedownDraft in DRAFT status, linking collected EvidenceArtifacts and the identified ImpersonationTarget.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetDomain: reqStr(),
    draftStatus: reqStr(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeDispatch = defineCreateObjectAction({
  objectType: objApprovalRecord,
  apiName: "authorize-dispatch",
  displayName: "Authorize Dispatch",
  description: "Record an explicit human or scoped-caller authorization, creating an append-only ApprovalRecord that transitions the linked TakedownDraft from PENDING_APPROVAL to AUTHORIZED.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approverIdentity: reqStr(),
    approvedAt: reqTs(),
    isEgressPermitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchTakedown = defineCreateObjectAction({
  objectType: objTakedownDraft,
  apiName: "dispatch-takedown",
  displayName: "Dispatch Takedown",
  description: "Execute an authorized takedown dispatch, transitioning the TakedownDraft to DISPATCHED status while enforcing rate-limit and egress-permitted checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetDomain: reqStr(),
    draftStatus: reqStr(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateRateLimit = defineCreateObjectAction({
  objectType: objRateLimitPolicy,
  apiName: "update-rate-limit",
  displayName: "Update Rate Limit",
  description: "Modify the maxDispatchesPerHour threshold or toggle enforcement on an existing RateLimitPolicy record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    maxDispatchesPerHour: reqInt(),
    currentUsageCount: reqInt(),
    windowStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
