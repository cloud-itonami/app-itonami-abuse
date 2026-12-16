export const REPO_FULL_NAME = "cloud-itonami/app-itonami-abuse" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-abuse-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.phishingtakedowncoordinator" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAbuse" as const;
export const ONTOLOGY_DISPLAY_NAME = "Abuse Takedown Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for phishing and impersonation takedown coordination, covering evidence collection, draft preparation, approval, and rate-limited dispatch within the Tamaki organism boundary." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "phishingTakedownCoordinatorToRepositoryAnchor",
    "fromObject": "ActorManifest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "phishingTakedownCoordinatorToCanonicalParent",
    "fromObject": "ActorManifest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/phishing-takedown-coordinator-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorManifest": "entityId",
  "EvidenceArtifact": "entityId",
  "TakedownDraft": "entityId",
  "ApprovalRecord": "entityId",
  "RateLimitPolicy": "entityId",
  "ImpersonationTarget": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "collect-evidence": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "entityId"
  },
  "draft-takedown": {
    "objectType": "TakedownDraft",
    "primaryKey": "entityId"
  },
  "authorize-dispatch": {
    "objectType": "ApprovalRecord",
    "primaryKey": "entityId"
  },
  "dispatch-takedown": {
    "objectType": "TakedownDraft",
    "primaryKey": "entityId"
  },
  "update-rate-limit": {
    "objectType": "RateLimitPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
