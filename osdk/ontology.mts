import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-abuse under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "A collected piece of public infrastructure evidence used to substantiate a phishing or impersonation claim.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    collectedAt: ts(),
    artifactType: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTakedownDraft = defineObject({
  apiName: "TakedownDraft",
  displayName: "Takedown Draft",
  pluralDisplayName: "Takedown Drafts",
  description: "A proposal-only draft document prepared for a phishing or impersonation takedown request.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    draftText: str(),
    status: str(),
    dispatchedAt: ts(),
    isAuthorized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImpersonationTarget = defineObject({
  apiName: "ImpersonationTarget",
  displayName: "Impersonation Target",
  pluralDisplayName: "Impersonation Targets",
  description: "An entity or brand identified as being impersonated in phishing campaigns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetName: str(),
    jurisdictionCode: str(),
    firstObservedAt: ts(),
    severityScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApprovalRecord = defineObject({
  apiName: "ApprovalRecord",
  displayName: "Approval Record",
  pluralDisplayName: "Approval Records",
  description: "An append-only audit record of an explicit authorization decision for an outward dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approverId: str(),
    approvedAt: ts(),
    isApproved: bool(),
    auditHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRateLimitPolicy = defineObject({
  apiName: "RateLimitPolicy",
  displayName: "Rate Limit Policy",
  pluralDisplayName: "Rate Limit Policys",
  description: "A governance policy defining rate limits and constraints on outward dispatches.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    maxDispatchesPerHour: int(),
    cooldownMinutes: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The canonical manifest defining the Abuse actor's identity, governance boundary, and operational constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    governanceBoundary: str(),
    manifestVersion: str(),
    lastUpdatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSubstantiatesTakedown = defineLink({
  apiName: "substantiatesTakedown",
  one: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "takedownDrafts",
      displayName: "takedownDrafts",
      pluralDisplayName: "takedownDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTakedownDraft,
    metadata: {
      apiName: "supportingEvidence",
      displayName: "supportingEvidence",
      pluralDisplayName: "supportingEvidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTargetsImpersonation = defineLink({
  apiName: "targetsImpersonation",
  one: {
    object: objTakedownDraft,
    metadata: {
      apiName: "impersonationTargets",
      displayName: "impersonationTargets",
      pluralDisplayName: "impersonationTargets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImpersonationTarget,
    metadata: {
      apiName: "takedownDrafts",
      displayName: "takedownDrafts",
      pluralDisplayName: "takedownDrafts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRequiresApproval = defineLink({
  apiName: "requiresApproval",
  one: {
    object: objTakedownDraft,
    metadata: {
      apiName: "approvalRecords",
      displayName: "approvalRecords",
      pluralDisplayName: "approvalRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApprovalRecord,
    metadata: {
      apiName: "takedownDraft",
      displayName: "takedownDraft",
      pluralDisplayName: "takedownDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByRateLimit = defineLink({
  apiName: "governedByRateLimit",
  one: {
    object: objTakedownDraft,
    metadata: {
      apiName: "rateLimitPolicies",
      displayName: "rateLimitPolicies",
      pluralDisplayName: "rateLimitPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRateLimitPolicy,
    metadata: {
      apiName: "takedownDraft",
      displayName: "takedownDraft",
      pluralDisplayName: "takedownDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConstrainedByManifest = defineLink({
  apiName: "constrainedByManifest",
  one: {
    object: objApprovalRecord,
    metadata: {
      apiName: "actorManifests",
      displayName: "actorManifests",
      pluralDisplayName: "actorManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "approvalRecords",
      displayName: "approvalRecords",
      pluralDisplayName: "approvalRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCollectEvidence = defineCreateObjectAction({
  objectType: objEvidenceArtifact,
  apiName: "collect-evidence",
  displayName: "Collect Evidence",
  description: "Gather a new piece of public infrastructure evidence and record it as an EvidenceArtifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    collectedAt: reqTs(),
    artifactType: reqStr(),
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
  description: "Create a new proposal-only takedown draft linked to supporting evidence and an impersonation target.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftText: reqStr(),
    status: reqStr(),
    dispatchedAt: reqTs(),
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
  description: "Record an explicit authorization decision for an outward dispatch, enforcing the approval gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approverId: reqStr(),
    approvedAt: reqTs(),
    isApproved: reqBool(),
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
  description: "Mark a previously authorized takedown draft as dispatched, subject to rate-limit and audit checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    draftText: reqStr(),
    status: reqStr(),
    dispatchedAt: reqTs(),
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
  description: "Modify the rate limit parameters on an active RateLimitPolicy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    maxDispatchesPerHour: reqInt(),
    cooldownMinutes: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
