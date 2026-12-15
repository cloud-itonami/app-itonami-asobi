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
  description: "Common governed interface for cloud-itonami/app-itonami-asobi under ADR-2608130100 and ADR-0093.",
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

export const objAsobiExpression = defineObject({
  apiName: "AsobiExpression",
  displayName: "Cultural Expression",
  pluralDisplayName: "Cultural Expressions",
  description: "A bounded cultural or play expression proposed by the actor-asobi organ under manifest.edn gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    expressionTitle: str(),
    expressionKind: str(),
    proposedAt: ts(),
    isBounded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objParticipationAccess = defineObject({
  apiName: "ParticipationAccess",
  displayName: "Participation Access",
  pluralDisplayName: "Participation Accesses",
  description: "A record of participation access granted or requested within the asobi organ, mapped toward opening.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accessMode: str(),
    accessPressure: dbl(),
    openedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnclosurePressure = defineObject({
  apiName: "EnclosurePressure",
  displayName: "Enclosure Pressure",
  pluralDisplayName: "Enclosure Pressures",
  description: "A measured signal of enclosure pressure that the asobi organ maps toward opening.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pressureSource: str(),
    pressureMagnitude: dbl(),
    detectedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBoundedObservation = defineObject({
  apiName: "BoundedObservation",
  displayName: "Bounded Observation",
  pluralDisplayName: "Bounded Observations",
  description: "An observation proposed by the actor-asobi organ under the gates defined in manifest.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationContent: str(),
    gateCompliance: bool(),
    emittedAt: ts(),
    observationIndex: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTamakiAuthority = defineObject({
  apiName: "TamakiAuthority",
  displayName: "Tamaki Authority",
  pluralDisplayName: "Tamaki Authoritys",
  description: "Organism-level authority record retained by Tamaki over the asobi organ.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorityScope: str(),
    delegatedTo: str(),
    grantedAt: ts(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceRecord = defineObject({
  apiName: "SourceRecord",
  displayName: "Source Record",
  pluralDisplayName: "Source Records",
  description: "A source record owned by a sibling actor within the Etzhayyim artificial organism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ownerActor: str(),
    recordKind: str(),
    ingestedAt: ts(),
    isReferenced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkExpressionHasAccess = defineLink({
  apiName: "expressionHasAccess",
  one: {
    object: objAsobiExpression,
    metadata: {
      apiName: "accessRecords",
      displayName: "accessRecords",
      pluralDisplayName: "accessRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParticipationAccess,
    metadata: {
      apiName: "expression",
      displayName: "expression",
      pluralDisplayName: "expression",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAccessDrivenByPressure = defineLink({
  apiName: "accessDrivenByPressure",
  one: {
    object: objParticipationAccess,
    metadata: {
      apiName: "pressureSignals",
      displayName: "pressureSignals",
      pluralDisplayName: "pressureSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnclosurePressure,
    metadata: {
      apiName: "accessRecord",
      displayName: "accessRecord",
      pluralDisplayName: "accessRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservationReferencesRecord = defineLink({
  apiName: "observationReferencesRecord",
  one: {
    object: objBoundedObservation,
    metadata: {
      apiName: "referencedRecords",
      displayName: "referencedRecords",
      pluralDisplayName: "referencedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceRecord,
    metadata: {
      apiName: "observation",
      displayName: "observation",
      pluralDisplayName: "observation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthorityGovernsObservation = defineLink({
  apiName: "authorityGovernsObservation",
  one: {
    object: objTamakiAuthority,
    metadata: {
      apiName: "governedObservations",
      displayName: "governedObservations",
      pluralDisplayName: "governedObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBoundedObservation,
    metadata: {
      apiName: "authorityRecord",
      displayName: "authorityRecord",
      pluralDisplayName: "authorityRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPressureMappedToAccess = defineLink({
  apiName: "pressureMappedToAccess",
  one: {
    object: objEnclosurePressure,
    metadata: {
      apiName: "mappedAccesses",
      displayName: "mappedAccesses",
      pluralDisplayName: "mappedAccesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objParticipationAccess,
    metadata: {
      apiName: "pressureSignal",
      displayName: "pressureSignal",
      pluralDisplayName: "pressureSignal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEmitBoundedObservation = defineCreateObjectAction({
  objectType: objBoundedObservation,
  apiName: "emit-bounded-observation",
  displayName: "Emit Bounded Observation",
  description: "Propose a new bounded observation under manifest.edn gates and emit it to the KSE topic etzhayyim/actor/asobi.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationContent: reqStr(),
    gateCompliance: reqBool(),
    emittedAt: reqTs(),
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
  description: "Map enclosure pressure toward opening by granting or extending participation access.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accessMode: reqStr(),
    accessPressure: reqDbl(),
    openedAt: reqTs(),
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
  description: "Mark an enclosure pressure signal as resolved after mapping it toward opening.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pressureSource: reqStr(),
    pressureMagnitude: reqDbl(),
    detectedAt: reqTs(),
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
  description: "Revoke organism-level authority previously granted to a sibling actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorityScope: reqStr(),
    delegatedTo: reqStr(),
    grantedAt: reqTs(),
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
  description: "Ingest a new source record from a sibling actor into the asobi organ graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ownerActor: reqStr(),
    recordKind: reqStr(),
    ingestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
