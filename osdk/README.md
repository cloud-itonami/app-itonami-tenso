<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tenso — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tenso-v1`
- **Display Name**: Tenso Murakumo Manifest Planner
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tensoMurakumoPlannerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tensoMurakumoPlannerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ManifestCell` (PK: `entityId`) — A single cell within a Murakumo manifest that declares the intended MST put-record operation and its required gates.
- `AttestationSet` (PK: `entityId`) — A collection of cryptographic attestations that must satisfy all declared gates before effects are produced.
- `GateDeclaration` (PK: `entityId`) — A declared gate that must be satisfied by attestations before the planner emits any effects.
- `EffectPlan` (PK: `entityId`) — The output of the planner: a plan of MST put-record effects produced when all gates are satisfied, or an empty plan when blocked.
- `MstPutRecordEffect` (PK: `entityId`) — A single MST put-record effect within an effect plan, representing one file transfer operation.
- `MurakumoNamespace` (PK: `entityId`) — A logical namespace within the Murakumo system that scopes manifest cells and effects.
