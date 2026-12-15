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
  description: "Common governed interface for cloud-itonami/app-itonami-tenso under ADR-2608130100 and ADR-0093.",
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

export const objManifestCell = defineObject({
  apiName: "ManifestCell",
  displayName: "Manifest Cell",
  pluralDisplayName: "Manifest Cells",
  description: "A single cell within a manifest that declares the expected content and gate requirements for a transfer unit.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellKey: str(),
    declaredGates: str(),
    inputDigest: str(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationSet = defineObject({
  apiName: "AttestationSet",
  displayName: "Attestation Set",
  pluralDisplayName: "Attestation Sets",
  description: "A collection of attestations that must satisfy all declared gates before the planner emits effects.",
  primaryKeyPropertyApiName: "attestationSetId",
  titlePropertyApiName: "attestationSetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationSetId: str(),
    gateCount: int(),
    satisfiedGateCount: int(),
    isComplete: bool(),
    collectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGateDeclaration = defineObject({
  apiName: "GateDeclaration",
  displayName: "Gate Declaration",
  pluralDisplayName: "Gate Declarations",
  description: "An individual gate requirement declared by a manifest cell that must be attested.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateType: str(),
    requiredAttestations: int(),
    isSatisfied: bool(),
    declaredAt: ts(),
    cellId: str(),
    attestationSetId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMstPutRecordEffect = defineObject({
  apiName: "MstPutRecordEffect",
  displayName: "MST Put-Record Effect",
  pluralDisplayName: "MST Put-Record Effects",
  description: "A single planned effect representing a put-record operation on the Merkle Sparse Tree (MST).",
  primaryKeyPropertyApiName: "effectId",
  titlePropertyApiName: "effectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    effectId: str(),
    recordKey: str(),
    recordValue: str(),
    sequenceIndex: int(),
    isEmitted: bool(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEffectPlan = defineObject({
  apiName: "EffectPlan",
  displayName: "Effect Plan",
  pluralDisplayName: "Effect Plans",
  description: "The output of the Murakumo planner: either blocked (gates unsatisfied) or ready (all gates attested, effects enumerated).",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    status: str(),
    effectCount: int(),
    blockingGateIds: str(),
    plannedAt: ts(),
    namespaceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoNamespace = defineObject({
  apiName: "MurakumoNamespace",
  displayName: "Murakumo Namespace",
  pluralDisplayName: "Murakumo Namespaces",
  description: "The pure Clojure namespace tenso.murakumo that encapsulates the planner logic with no I/O, crypto, or network dependencies.",
  primaryKeyPropertyApiName: "namespaceId",
  titlePropertyApiName: "namespaceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    namespaceId: str(),
    fullyQualifiedName: str(),
    sourceLineCount: int(),
    hasIo: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeclaresGate = defineLink({
  apiName: "declaresGate",
  one: {
    object: objManifestCell,
    metadata: {
      apiName: "declaredGatesViaDeclaresGate",
      displayName: "declaredGatesViaDeclaresGate",
      pluralDisplayName: "declaredGatesViaDeclaresGate",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGateDeclaration,
    metadata: {
      apiName: "declaringCells",
      displayName: "declaringCells",
      pluralDisplayName: "declaringCells",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkSatisfiesGate = defineLink({
  apiName: "satisfiesGate",
  one: {
    object: objAttestationSet,
    metadata: {
      apiName: "satisfiedGates",
      displayName: "satisfiedGates",
      pluralDisplayName: "satisfiedGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGateDeclaration,
    metadata: {
      apiName: "satisfyingAttestationSets",
      displayName: "satisfyingAttestationSets",
      pluralDisplayName: "satisfyingAttestationSets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "attestationSetId",
});

export const linkProducesEffectPlan = defineLink({
  apiName: "producesEffectPlan",
  one: {
    object: objMurakumoNamespace,
    metadata: {
      apiName: "producedPlans",
      displayName: "producedPlans",
      pluralDisplayName: "producedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEffectPlan,
    metadata: {
      apiName: "producingNamespace",
      displayName: "producingNamespace",
      pluralDisplayName: "producingNamespace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "namespaceId",
});

export const linkContainsEffect = defineLink({
  apiName: "containsEffect",
  one: {
    object: objEffectPlan,
    metadata: {
      apiName: "effects",
      displayName: "effects",
      pluralDisplayName: "effects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMstPutRecordEffect,
    metadata: {
      apiName: "containingPlan",
      displayName: "containingPlan",
      pluralDisplayName: "containingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkGatesManifestCell = defineLink({
  apiName: "gatesManifestCell",
  one: {
    object: objGateDeclaration,
    metadata: {
      apiName: "gatedCells",
      displayName: "gatedCells",
      pluralDisplayName: "gatedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objManifestCell,
    metadata: {
      apiName: "gatingDeclaration",
      displayName: "gatingDeclaration",
      pluralDisplayName: "gatingDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const actionRegisterManifestCell = defineCreateObjectAction({
  objectType: objManifestCell,
  apiName: "register-manifest-cell",
  displayName: "Register Manifest Cell",
  description: "Registers a new manifest cell with its cell key, declared gates, and input digest into the ontology.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    cellKey: reqStr(),
    declaredGates: reqStr(),
    inputDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCollectAttestation = defineCreateObjectAction({
  objectType: objAttestationSet,
  apiName: "collect-attestation",
  displayName: "Collect Attestation",
  description: "Adds an attestation to the set and re-evaluates whether all declared gates are now satisfied.",
  status: "active",
  parameterConfiguration: {
    attestationSetId: reqStr(),
    gateCount: reqInt(),
    satisfiedGateCount: reqInt(),
    isComplete: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGateSatisfaction = defineCreateObjectAction({
  objectType: objGateDeclaration,
  apiName: "evaluate-gate-satisfaction",
  displayName: "Evaluate Gate Satisfaction",
  description: "Re-checks whether a gate declaration has sufficient attestations and updates the isSatisfied flag.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateType: reqStr(),
    requiredAttestations: reqInt(),
    isSatisfied: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProduceEffectPlan = defineCreateObjectAction({
  objectType: objEffectPlan,
  apiName: "produce-effect-plan",
  displayName: "Produce Effect Plan",
  description: "Invokes the Murakumo planner to produce a plan: blocked if any gate is unsatisfied, ready with effects if all gates are attested.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    status: reqStr(),
    effectCount: reqInt(),
    blockingGateIds: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitReadyEffects = defineCreateObjectAction({
  objectType: objMstPutRecordEffect,
  apiName: "emit-ready-effects",
  displayName: "Emit Ready Effects",
  description: "Marks all effects in a ready plan as emitted, transitioning them from planned to dispatched state.",
  status: "active",
  parameterConfiguration: {
    effectId: reqStr(),
    recordKey: reqStr(),
    recordValue: reqStr(),
    sequenceIndex: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
