// Generates the typed Palantir OSDK v2 SDK into osdk/sdk/ from osdk/domain-ontology.json
// using @osdk/generator (generateClientSdkVersionTwoPointZero). Zero .sh / zero .mjs.
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  generateClientSdkVersionTwoPointZero,
  type MinimalFs,
  type WireOntologyDefinition,
} from "@osdk/generator";

const OSDK_DIR = dirname(fileURLToPath(import.meta.url));
const DOMAIN_IR_PATH = join(OSDK_DIR, "domain-ontology.json");
const SDK_OUT_DIR = join(OSDK_DIR, "sdk");

interface MakerPropertyIr {
  apiName: string;
  displayMetadata?: { displayName?: string; description?: string };
  type: { type: string };
}

interface MakerObjectIr {
  objectType: {
    displayMetadata?: { displayName?: string; pluralDisplayName?: string; description?: string };
    primaryKeys: string[];
    titlePropertyTypeRid?: string;
    propertyTypes: Record<string, MakerPropertyIr>;
  };
}

interface MakerLinkIr {
  linkType: {
    id: string;
    definition: {
      type: string;
      oneToMany?: {
        objectTypeRidOneSide: string;
        objectTypeRidManySide: string;
        oneToManyLinkMetadata: { apiName: string };
        manyToOneLinkMetadata: { apiName: string };
      };
    };
  };
}

interface MakerActionIr {
  actionType: {
    metadata: {
      apiName: string;
      displayMetadata?: { displayName?: string; description?: string };
      parameters: Record<
        string,
        {
          id: string;
          type: { type: string; objectReference?: { objectTypeId: string } };
          displayMetadata?: { displayName?: string; description?: string };
          required?: boolean;
        }
      >;
    };
    actionTypeLogic?: {
      logic?: {
        rules?: Array<{
          type: string;
          addObjectRule?: { objectTypeId: string };
          modifyObjectRule?: { objectToModify: string };
        }>;
      };
    };
  };
}

function mapPropertyType(irType: string): { type: "string" } | { type: "integer" } | { type: "boolean" } | { type: "double" } {
  switch (irType) {
    case "integer":
      return { type: "integer" };
    case "boolean":
      return { type: "boolean" };
    case "double":
      return { type: "double" };
    default:
      return { type: "string" };
  }
}

function mapActionParamType(param: {
  type: { type: string; objectReference?: { objectTypeId: string } };
}): Record<string, unknown> {
  if (param.type.type === "objectReference" && param.type.objectReference?.objectTypeId) {
    return {
      type: "object",
      objectApiName: param.type.objectReference.objectTypeId,
      objectTypeApiName: param.type.objectReference.objectTypeId,
    };
  }
  return mapPropertyType(param.type.type);
}

function irToWireOntology(ir: {
  ontology: {
    objectTypes: Record<string, MakerObjectIr>;
    linkTypes?: Record<string, MakerLinkIr>;
    actionTypes?: Record<string, MakerActionIr>;
  };
}): WireOntologyDefinition {
  const ont = ir.ontology;
  const linkTypesByObject = new Map<string, Array<{
    apiName: string;
    status: "ACTIVE";
    objectTypeApiName: string;
    cardinality: "ONE" | "MANY";
    linkTypeRid: string;
  }>>();

  for (const apiName of Object.keys(ont.objectTypes)) {
    linkTypesByObject.set(apiName, []);
  }

  for (const [linkId, linkWrap] of Object.entries(ont.linkTypes ?? {})) {
    const o2m = linkWrap.linkType.definition.oneToMany;
    if (!o2m) continue;
    linkTypesByObject.get(o2m.objectTypeRidOneSide)?.push({
      apiName: o2m.oneToManyLinkMetadata.apiName,
      status: "ACTIVE",
      objectTypeApiName: o2m.objectTypeRidManySide,
      cardinality: "MANY",
      linkTypeRid: `ri.ontology.main.relation.${linkId}.one-to-many`,
    });
    linkTypesByObject.get(o2m.objectTypeRidManySide)?.push({
      apiName: o2m.manyToOneLinkMetadata.apiName,
      status: "ACTIVE",
      objectTypeApiName: o2m.objectTypeRidOneSide,
      cardinality: "ONE",
      linkTypeRid: `ri.ontology.main.relation.${linkId}.many-to-one`,
    });
  }

  const objectTypes: Record<string, unknown> = {};
  for (const [apiName, objWrap] of Object.entries(ont.objectTypes)) {
    const obj = objWrap.objectType;
    const properties: Record<string, unknown> = {};
    for (const [propKey, propIr] of Object.entries(obj.propertyTypes)) {
      properties[propKey] = {
        dataType: mapPropertyType(propIr.type.type),
        rid: `ri.ontology.main.property.${apiName}.${propKey}`,
        displayName: propIr.displayMetadata?.displayName ?? propKey,
        description: propIr.displayMetadata?.description ?? "",
        status: "ACTIVE",
      };
    }
    const primaryKey = obj.primaryKeys[0] ?? Object.keys(properties)[0];
    const titleProperty =
      obj.titlePropertyTypeRid && obj.titlePropertyTypeRid in properties
        ? obj.titlePropertyTypeRid
        : primaryKey;
    objectTypes[apiName] = {
      objectType: {
        apiName,
        displayName: obj.displayMetadata?.displayName ?? apiName,
        pluralDisplayName: obj.displayMetadata?.pluralDisplayName ?? `${apiName}s`,
        description: obj.displayMetadata?.description ?? "",
        status: "ACTIVE",
        primaryKey,
        titleProperty,
        properties,
        rid: `ri.ontology.main.object-type.${apiName}`,
        visibility: "NORMAL",
        icon: {
          type: "blueprint",
          name: "cube",
          color: "#2D72D2",
        },
      },
      linkTypes: linkTypesByObject.get(apiName) ?? [],
      implementsInterfaces: [],
      implementsInterfaces2: {},
      sharedPropertyTypeMapping: {},
    };
  }

  const actionTypes: Record<string, unknown> = {};
  for (const [actionApiName, actionWrap] of Object.entries(ont.actionTypes ?? {})) {
    const meta = actionWrap.actionType.metadata;
    const parameters: Record<string, unknown> = {};
    for (const [paramId, paramIr] of Object.entries(meta.parameters ?? {})) {
      parameters[paramId] = {
        displayName: paramIr.displayMetadata?.displayName ?? paramId,
        description: paramIr.displayMetadata?.description ?? "",
        dataType: mapActionParamType(paramIr),
        required: paramIr.required !== false,
      };
    }
    const operations: Array<Record<string, unknown>> = [];
    for (const rule of actionWrap.actionType.actionTypeLogic?.logic?.rules ?? []) {
      if (rule.type === "addObjectRule" && rule.addObjectRule) {
        operations.push({
          type: "createObject",
          objectTypeApiName: rule.addObjectRule.objectTypeId,
        });
      } else if (rule.type === "modifyObjectRule" && rule.modifyObjectRule) {
        const targetParam = meta.parameters?.[rule.modifyObjectRule.objectToModify];
        const targetObj = targetParam?.type.objectReference?.objectTypeId;
        if (targetObj) {
          operations.push({
            type: "modifyObject",
            objectTypeApiName: targetObj,
          });
        }
      }
    }
    actionTypes[actionApiName] = {
      apiName: actionApiName,
      displayName: meta.displayMetadata?.displayName ?? actionApiName,
      description: meta.displayMetadata?.description ?? "",
      status: "ACTIVE",
      rid: `ri.ontology.main.action-type.${actionApiName}`,
      parameters,
      operations,
    };
  }

  return {
    ontology: {
      apiName: "itonami-egov-7jurisdictions",
      displayName: "Itonami eGov 7-Jurisdiction Administrative Procedures",
      description: "Canonical Palantir OSDK Ontology for JP, US, GB, EE, CA, CN, TW + SE, DE, AT (AWAI-4437)",
      rid: "ri.ontology.main.ontology.itonami-egov-7jurisdictions",
    },
    objectTypes,
    actionTypes,
    queryTypes: {},
    interfaceTypes: {},
    sharedPropertyTypes: {},
  } as unknown as WireOntologyDefinition;
}

export async function generateDomainSdk(): Promise<{ outDir: string; fileCount: number }> {
  const irRaw = await readFile(DOMAIN_IR_PATH, "utf8");
  const ir = JSON.parse(irRaw);
  const wireOntology = irToWireOntology(ir);

  await rm(SDK_OUT_DIR, { recursive: true, force: true });
  await mkdir(SDK_OUT_DIR, { recursive: true });

  let writtenFiles = 0;
  const fsAdapter: MinimalFs = {
    mkdir: async (p, options) => {
      await mkdir(p, { recursive: options?.recursive ?? true });
    },
    writeFile: async (p, contents) => {
      await mkdir(dirname(p), { recursive: true });
      await writeFile(p, contents, "utf8");
      writtenFiles += 1;
    },
    writeAsset: async (p, contents) => {
      await mkdir(dirname(p), { recursive: true });
      await writeFile(p, contents, "utf8");
      writtenFiles += 1;
    },
    readdir: async (p) => readdir(p),
  };

  await generateClientSdkVersionTwoPointZero(
    wireOntology,
    "app-itonami-egov-osdk/1.0.0",
    fsAdapter,
    SDK_OUT_DIR,
    "module",
  );

  return { outDir: SDK_OUT_DIR, fileCount: writtenFiles };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const result = await generateDomainSdk();
  console.log(`[osdk:domain:generate] generated ${result.fileCount} files into osdk/sdk/`);
}
