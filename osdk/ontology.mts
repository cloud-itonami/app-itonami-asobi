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

export const objAsobiExpression = defineObject({
  apiName: "AsobiExpression",
  displayName: "Asobi Expression",
  pluralDisplayName: "Asobi Expressions",
  description: "A bounded cultural-expression artifact proposed by the asobi actor under manifest.edn gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    expressionKind: str(),
    expressionDigest: str(),
    openingPriority: dbl(),
    isBounded: bool(),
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

export const objBoundedObservation = defineObject({
  apiName: "BoundedObservation",
  displayName: "Bounded Observation",
  pluralDisplayName: "Bounded Observations",
  description: "A bounded observation emitted by the asobi actor under the gates defined in manifest.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationDigest: str(),
    sourceActorId: str(),
    isEgressPermitted: bool(),
    emittedAt: ts(),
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

export const objEnclosurePressure = defineObject({
  apiName: "EnclosurePressure",
  displayName: "Enclosure Pressure",
  pluralDisplayName: "Enclosure Pressures",
  description: "A measured pressure signal indicating enclosure conditions that must be resolved toward opening.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pressureMagnitude: dbl(),
    pressureSource: str(),
    isResolved: bool(),
    detectedAt: ts(),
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

export const objParticipationAccess = defineObject({
  apiName: "ParticipationAccess",
  displayName: "Participation Access",
  pluralDisplayName: "Participation Accesses",
  description: "A governed access grant enabling participation in asobi cultural-expression activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accessScope: str(),
    accessDigest: str(),
    isActive: bool(),
    grantedAt: ts(),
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

export const objSourceRecord = defineObject({
  apiName: "SourceRecord",
  displayName: "Source Record",
  pluralDisplayName: "Source Records",
  description: "A source record owned by a sibling actor, ingested into the asobi organ for bounded observation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordDigest: str(),
    ownerActorId: str(),
    ingestionCount: int(),
    ingestedAt: ts(),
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

export const objTamakiAuthority = defineObject({
  apiName: "TamakiAuthority",
  displayName: "Tamaki Authority",
  pluralDisplayName: "Tamaki Authoritys",
  description: "Organism-level authority retained by Tamaki, governing actor boundaries and egress posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorityScope: str(),
    authorityDigest: str(),
    isRevoked: bool(),
    revokedAt: ts(),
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

export const linkExpressionObservation = defineLink({
  apiName: "expressionObservation",
  one: {
    object: objAsobiExpression,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoundedObservation,
    metadata: {
      apiName: "expression",
      displayName: "expression",
      pluralDisplayName: "expression",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPressureAccessResolution = defineLink({
  apiName: "pressureAccessResolution",
  one: {
    object: objEnclosurePressure,
    metadata: {
      apiName: "accessGrants",
      displayName: "accessGrants",
      pluralDisplayName: "accessGrants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParticipationAccess,
    metadata: {
      apiName: "pressureRecord",
      displayName: "pressureRecord",
      pluralDisplayName: "pressureRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceRecordObservation = defineLink({
  apiName: "sourceRecordObservation",
  one: {
    object: objSourceRecord,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoundedObservation,
    metadata: {
      apiName: "sourceRecord",
      displayName: "sourceRecord",
      pluralDisplayName: "sourceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthorityExpression = defineLink({
  apiName: "authorityExpression",
  one: {
    object: objTamakiAuthority,
    metadata: {
      apiName: "expressions",
      displayName: "expressions",
      pluralDisplayName: "expressions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAsobiExpression,
    metadata: {
      apiName: "authorityRecord",
      displayName: "authorityRecord",
      pluralDisplayName: "authorityRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthorityPressure = defineLink({
  apiName: "authorityPressure",
  one: {
    object: objTamakiAuthority,
    metadata: {
      apiName: "pressureRecords",
      displayName: "pressureRecords",
      pluralDisplayName: "pressureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnclosurePressure,
    metadata: {
      apiName: "authorityRecord",
      displayName: "authorityRecord",
      pluralDisplayName: "authorityRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "asobiPlayAccessToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "asobiPlayAccessGovernedRecords",
      displayName: "asobiPlayAccessGovernedRecords",
      pluralDisplayName: "asobiPlayAccessGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAsobiExpression,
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
  apiName: "asobiPlayAccessToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "asobiPlayAccessDomainItems",
      displayName: "asobiPlayAccessDomainItems",
      pluralDisplayName: "asobiPlayAccessDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAsobiExpression,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionEmitBoundedObservation = defineCreateObjectAction({
  objectType: objBoundedObservation,
  apiName: "emit-bounded-observation",
  displayName: "Emit Bounded Observation",
  description: "Emits a new bounded observation from the asobi actor under manifest.edn gates, binding the observation digest and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationDigest: reqStr(),
    sourceActorId: reqStr(),
    isEgressPermitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestSourceRecord = defineCreateObjectAction({
  objectType: objSourceRecord,
  apiName: "ingest-source-record",
  displayName: "Ingest Source Record",
  description: "Ingests a source record owned by a sibling actor into the asobi organ, computing the record digest and incrementing the ingestion count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordDigest: reqStr(),
    ownerActorId: reqStr(),
    ingestionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOpenParticipationAccess = defineCreateObjectAction({
  objectType: objParticipationAccess,
  apiName: "open-participation-access",
  displayName: "Open Participation Access",
  description: "Grants participation access by resolving enclosure pressure toward opening, binding the access digest and scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accessScope: reqStr(),
    accessDigest: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveEnclosurePressure = defineCreateObjectAction({
  objectType: objEnclosurePressure,
  apiName: "resolve-enclosure-pressure",
  displayName: "Resolve Enclosure Pressure",
  description: "Marks an enclosure pressure record as resolved toward opening, recording the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pressureMagnitude: reqDbl(),
    pressureSource: reqStr(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeTamakiAuthority = defineCreateObjectAction({
  objectType: objTamakiAuthority,
  apiName: "revoke-tamaki-authority",
  displayName: "Revoke Tamaki Authority",
  description: "Revokes organism-level Tamaki authority for a given scope, recording the revocation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorityScope: reqStr(),
    authorityDigest: reqStr(),
    isRevoked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
