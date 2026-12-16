<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-asobi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-asobi-v1`
- **Display Name**: Asobi Play & Cultural-Expression Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `asobiPlayAccessToRepositoryAnchor` -> `gov.RepositoryAnchor`, `asobiPlayAccessToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AsobiExpression` (PK: `entityId`) — A bounded cultural-expression artifact proposed by the asobi actor under manifest.edn gates.
- `BoundedObservation` (PK: `entityId`) — A bounded observation emitted by the asobi actor under the gates defined in manifest.edn.
- `EnclosurePressure` (PK: `entityId`) — A measured pressure signal indicating enclosure conditions that must be resolved toward opening.
- `ParticipationAccess` (PK: `entityId`) — A governed access grant enabling participation in asobi cultural-expression activities.
- `SourceRecord` (PK: `entityId`) — A source record owned by a sibling actor, ingested into the asobi organ for bounded observation.
- `TamakiAuthority` (PK: `entityId`) — Organism-level authority retained by Tamaki, governing actor boundaries and egress posture.
