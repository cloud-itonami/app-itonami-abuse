<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-abuse — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-abuse-v1`
- **Display Name**: Abuse Takedown Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `phishingTakedownCoordinatorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `phishingTakedownCoordinatorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorManifest` (PK: `entityId`) — Immutable identity and governance declaration for the abuse actor organ, binding DID identity to operational scope and authority limits.
- `EvidenceArtifact` (PK: `entityId`) — Collected public infrastructure evidence supporting a phishing or impersonation takedown claim.
- `TakedownDraft` (PK: `entityId`) — Proposal-only draft of a takedown request against a phishing or impersonation target, pending explicit authorization.
- `ApprovalRecord` (PK: `entityId`) — Append-only audit record of explicit human or scoped-caller authorization for a takedown dispatch.
- `RateLimitPolicy` (PK: `entityId`) — Configured rate-limiting policy governing outbound dispatch frequency for the abuse actor organ.
- `ImpersonationTarget` (PK: `entityId`) — Entity or domain identified as being impersonated by phishing infrastructure under investigation.
