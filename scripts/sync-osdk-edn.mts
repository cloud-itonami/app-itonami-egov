// Synchronize tracked + seido/*.edn data files to osdk/data/*.osdk.mts, osdk/ontology.mts, and osdk/index.mts.
// Zero .sh / zero .mjs; runs natively on Node >= 22.18.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  ednKeyToString,
  formatEdnKeyword,
  formatEdnSymbol,
  inspectEdnStructure,
  isEdnNode,
  parseEdnAll,
  toCamelCaseProperty,
  toPascalCaseApiName,
  type EdnMap,
  type EdnValue,
} from "../osdk/tools/edn-parser.mts";

const SCRIPTS_DIR = dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = resolve(SCRIPTS_DIR, "..");
const OSDK_DIR = join(REPO_ROOT, "osdk");
const DATA_DIR = join(OSDK_DIR, "data");
const REPO_ID = "cloud-itonami/app-itonami-egov";

const TOOLCHAIN_EDN = new Set([
  "deps.edn", "nbb.edn", "bb.edn", "shadow-cljs.edn", "shadow-tests.edn", "shadow-release.edn",
  "squint.edn", "cljk-origin.edn", "deps-lock.edn", "amu-deps-lock.edn", "kotoba.lock.edn",
  "sources.lock.edn", "compiler-pin.edn", "kotoba-harness.pin.edn", "kotoba-lang.pin.edn",
]);
const SENSITIVE_RE =
  /(^|[._-])(secrets?|credentials?|apikey|api-key|private-key|keystore|passwd|tokens?)\.edn$|^secrets?\.edn$/i;
const SENSITIVE_DIR_RE = /^(secrets|\.secrets|credentials|private-keys)$/i;
const FORBIDDEN_RE = /gftd|mithril/i;
const EXCLUDED_DIRS = new Set([
  ".git", "node_modules", ".worktrees", "target", "dist", "build", ".nbb", ".cpcache", ".shadow-cljs",
  ".clj-kondo", ".lsp", ".calva",
]);

function isExcludedEdn(rel: string): boolean {
  if (FORBIDDEN_RE.test(rel)) return true;
  if (rel.split("/").slice(0, -1).some((p) => FORBIDDEN_RE.test(p) || EXCLUDED_DIRS.has(p))) return true;
  if (SENSITIVE_RE.test(basename(rel)) || rel.split("/").some((p) => SENSITIVE_DIR_RE.test(p))) return true;
  if (TOOLCHAIN_EDN.has(basename(rel))) return true;
  return false;
}

function sha256Hex(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function ednValueToPlainJson(val: EdnValue): unknown {
  if (val === null || typeof val === "boolean" || typeof val === "number" || typeof val === "string") {
    return val;
  }
  if (!isEdnNode(val)) return val;
  switch (val.$edn) {
    case "kw":
      return formatEdnKeyword(val);
    case "sym":
      return formatEdnSymbol(val);
    case "char":
      return val.value;
    case "bigint":
    case "decimal":
      return val.value;
    case "ratio":
      return `${val.numerator}/${val.denominator}`;
    case "special-number":
      return val.value;
    case "vec":
    case "list":
    case "set":
      return val.items.map(ednValueToPlainJson);
    case "map": {
      const obj: Record<string, unknown> = {};
      for (const [k, v] of val.entries) {
        obj[ednKeyToString(k)] = ednValueToPlainJson(v);
      }
      return obj;
    }
    case "tagged":
      return { $tag: val.tag, value: ednValueToPlainJson(val.value) };
  }
}

type PropScalarType = "string" | "boolean" | "integer" | "double";

function inferScalarValue(val: EdnValue): { type: PropScalarType; value: string | boolean | number } {
  if (val === null) return { type: "string", value: "" };
  if (typeof val === "boolean") return { type: "boolean", value: val };
  if (typeof val === "number") {
    return Number.isInteger(val) ? { type: "integer", value: val } : { type: "double", value: val };
  }
  if (typeof val === "string") return { type: "string", value: val };
  if (val.$edn === "kw") return { type: "string", value: formatEdnKeyword(val) };
  if (val.$edn === "sym") return { type: "string", value: formatEdnSymbol(val) };
  return { type: "string", value: JSON.stringify(ednValueToPlainJson(val)) };
}

function moduleBaseName(rel: string): string {
  return rel.replace(/\.edn$/, "").replace(/\//g, "_");
}

function deriveRootPrefix(rel: string): string {
  const parts = rel.replace(/\.edn$/, "").split("/");
  if (parts[0] === "hermes" && parts[1] === "profiles") {
    return toPascalCaseApiName(parts.slice(2).join(" "));
  }
  if (parts[0] === "docs") {
    return toPascalCaseApiName(parts.slice(1).join(" "));
  }
  return toPascalCaseApiName(parts.join(" "));
}

function toKebabCase(pascal: string): string {
  return pascal
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toLowerCase();
}

interface ObjectSpec {
  apiName: string;
  varName: string;
  displayName: string;
  pluralDisplayName: string;
  sourceRel: string;
  sourceNote: string;
  properties: Map<string, { type: PropScalarType; ednKey: string }>;
}

interface SeedRecord {
  objectApiName: string;
  record: Record<string, string | boolean | number>;
}

function isVectorOfMaps(val: EdnValue): val is { $edn: "vec"; items: readonly EdnMap[] } {
  return (
    isEdnNode(val) &&
    val.$edn === "vec" &&
    val.items.length > 0 &&
    val.items.every((it) => isEdnNode(it) && it.$edn === "map")
  );
}

function mergePropType(a: PropScalarType | undefined, b: PropScalarType): PropScalarType {
  if (!a) return b;
  if (a === b) return a;
  if ((a === "integer" && b === "double") || (a === "double" && b === "integer")) return "double";
  return "string";
}

function extractRecordsAndSpecs(rel: string, forms: EdnValue[]): {
  objectSpecs: ObjectSpec[];
  seedRecords: SeedRecord[];
  schemaKind: string;
} {
  const rootPrefix = deriveRootPrefix(rel);
  const artifactId = `${REPO_ID}::${rel}`;
  const objectSpecs: ObjectSpec[] = [];
  const seedRecords: SeedRecord[] = [];

  const rootApiName = `${rootPrefix}Record`;
  const rootProps = new Map<string, { type: PropScalarType; ednKey: string }>([
    ["recordId", { type: "string", ednKey: ":osdk/record-id" }],
    ["artifactId", { type: "string", ednKey: ":osdk/artifact-id" }],
    ["title", { type: "string", ednKey: ":osdk/title" }],
  ]);

  const firstForm = forms[0];
  if (firstForm && isEdnNode(firstForm) && firstForm.$edn === "map") {
    const rootRecord: Record<string, string | boolean | number> = {
      recordId: `${artifactId}#root`,
      artifactId,
      title: `${artifactId}#root`,
    };
    const childSpecs: Array<{ ednKey: string; propName: string; items: readonly EdnMap[] }> = [];

    for (const [k, v] of firstForm.entries) {
      const ednKey = ednKeyToString(k);
      const propName = toCamelCaseProperty(ednKey);
      const scalar = inferScalarValue(v);
      rootProps.set(propName, { type: mergePropType(rootProps.get(propName)?.type, scalar.type), ednKey });
      rootRecord[propName] = scalar.value;

      if (isVectorOfMaps(v)) {
        childSpecs.push({ ednKey, propName, items: v.items });
      }
    }

    objectSpecs.push({
      apiName: rootApiName,
      varName: `obj${rootApiName}`,
      displayName: `${rootPrefix} Record`,
      pluralDisplayName: `${rootPrefix} Records`,
      sourceRel: rel,
      sourceNote: "root",
      properties: rootProps,
    });
    seedRecords.push({ objectApiName: rootApiName, record: rootRecord });

    for (const child of childSpecs) {
      const childSuffix = toPascalCaseApiName(child.ednKey);
      const childApiName = `${rootPrefix}${childSuffix}Item`;
      const childProps = new Map<string, { type: PropScalarType; ednKey: string }>([
        ["recordId", { type: "string", ednKey: ":osdk/record-id" }],
        ["artifactId", { type: "string", ednKey: ":osdk/artifact-id" }],
        ["title", { type: "string", ednKey: ":osdk/title" }],
      ]);

      const rawRecords: Array<Record<string, { type: PropScalarType; value: string | boolean | number }>> = [];
      for (const itemMap of child.items) {
        const rec: Record<string, { type: PropScalarType; value: string | boolean | number }> = {};
        for (const [ck, cv] of itemMap.entries) {
          const cEdnKey = ednKeyToString(ck);
          const cProp = toCamelCaseProperty(cEdnKey);
          const scalar = inferScalarValue(cv);
          childProps.set(cProp, { type: mergePropType(childProps.get(cProp)?.type, scalar.type), ednKey: cEdnKey });
          rec[cProp] = scalar;
        }
        rawRecords.push(rec);
      }

      objectSpecs.push({
        apiName: childApiName,
        varName: `obj${childApiName}`,
        displayName: `${rootPrefix} ${child.ednKey} Item`,
        pluralDisplayName: `${rootPrefix} ${child.ednKey} Items`,
        sourceRel: rel,
        sourceNote: child.ednKey,
        properties: childProps,
      });

      rawRecords.forEach((rawRec, idx) => {
        const record: Record<string, string | boolean | number> = {
          recordId: `${artifactId}#${child.ednKey}[${idx}]`,
          artifactId,
          title: `${artifactId}#${child.ednKey}[${idx}]`,
        };
        for (const [propName, propMeta] of childProps.entries()) {
          if (propName === "recordId" || propName === "artifactId" || propName === "title") continue;
          const entry = rawRec[propName];
          if (!entry) continue;
          record[propName] = propMeta.type === "string" ? String(entry.value) : entry.value;
        }
        seedRecords.push({ objectApiName: childApiName, record });
      });
    }

    return { objectSpecs, seedRecords, schemaKind: "record-map" };
  }

  objectSpecs.push({
    apiName: rootApiName,
    varName: `obj${rootApiName}`,
    displayName: `${rootPrefix} Record`,
    pluralDisplayName: `${rootPrefix} Records`,
    sourceRel: rel,
    sourceNote: "forms",
    properties: rootProps,
  });
  seedRecords.push({
    objectApiName: rootApiName,
    record: {
      recordId: `${artifactId}#root`,
      artifactId,
      title: `${artifactId}#root`,
    },
  });
  return { objectSpecs, seedRecords, schemaKind: "forms" };
}

async function discoverEdnFiles(): Promise<string[]> {
  const tracked = execFileSync("git", ["-C", REPO_ROOT, "ls-files", "-z", "--", "*.edn"], { encoding: "utf8" })
    .split("\0")
    .filter(Boolean);
  const seidoFiles = (await readdir(join(REPO_ROOT, "seido")))
    .filter((f) => f.endsWith(".edn"))
    .map((f) => `seido/${f}`);

  const all = new Set<string>([...tracked, ...seidoFiles]);
  return [...all].filter((rel) => !isExcludedEdn(rel)).sort();
}

export async function syncAllOsdkEdn(generatedAt = new Date().toISOString()): Promise<{
  filesSynced: string[];
  moduleCount: number;
  objectCount: number;
  linkCount: number;
}> {
  const ednFiles = await discoverEdnFiles();
  const allObjects: ObjectSpec[] = [];
  const generatedModulePaths: string[] = [];

  for (const rel of ednFiles) {
    const absPath = join(REPO_ROOT, rel);
    const raw = await readFile(absPath, "utf8");
    const forms = parseEdnAll(raw);
    const stats = inspectEdnStructure(forms);
    const sourceSha256 = sha256Hex(raw);
    const { objectSpecs, seedRecords, schemaKind } = extractRecordsAndSpecs(rel, forms);
    allObjects.push(...objectSpecs);

    const modFile = `${moduleBaseName(rel)}.osdk.mts`;
    generatedModulePaths.push(`data/${modFile}`);

    const sourceMetadata = {
      repoId: REPO_ID,
      relativePath: rel,
      sourceSha256,
      artifactKind: "data-record",
      schemaKind,
      formCount: forms.length,
      dualMaintenanceMode: "mts-canonical-edn-retained",
      generatedAt,
    };

    const objectApiNames = objectSpecs.map((o) => o.apiName);
    const content = [
      "// Auto-generated typed OSDK data definition module (.osdk.mts)",
      `// Source EDN: ${REPO_ID} :: ${rel}`,
      "// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification",
      "",
      `export const SOURCE_METADATA = ${JSON.stringify(sourceMetadata, null, 2)} as const;`,
      "",
      `export const OSDK_OBJECT_API_NAMES = ${JSON.stringify(objectApiNames, null, 2)} as const;`,
      "",
      `export const EDN_KEY_MAPPING = ${JSON.stringify(stats.keys, null, 2)} as const;`,
      "",
      `export const EDN_TAGGED_VALUES = ${JSON.stringify(stats.taggedValues, null, 2)} as const;`,
      "",
      `export const OSDK_SEED_RECORDS = ${JSON.stringify(seedRecords, null, 2)} as const;`,
      "",
      `export const CANONICAL_EDN_FORMS = ${JSON.stringify(forms, null, 2)} as const;`,
      "",
    ].join("\n");

    await writeFile(join(DATA_DIR, modFile), content, "utf8");
  }

  // Generate osdk/index.mts
  const indexMetadata = {
    repoId: REPO_ID,
    scopeGroup: "cloud-itonami",
    generatedAt,
    moduleCount: generatedModulePaths.length,
    objectCount: allObjects.length,
    linkCount: allObjects.length,
    dualMaintenanceMode: "mts-canonical-edn-retained",
  };
  const indexContent = [
    `// Generated pilot OSDK barrel for ${REPO_ID}`,
    `export const PILOT_PACKAGE_METADATA = ${JSON.stringify(indexMetadata, null, 2)} as const;`,
    `export const GENERATED_MODULE_PATHS = ${JSON.stringify(generatedModulePaths, null, 2)} as const;`,
    "",
  ].join("\n");
  await writeFile(join(OSDK_DIR, "index.mts"), indexContent, "utf8");

  // Generate osdk/ontology.mts
  const ontLines: string[] = [
    `// Auto-generated Palantir OSDK (@osdk/maker) ontology for ${REPO_ID}`,
    "// Source: EDN-to-Palantir-OSDK (.mts) converter (Kanji Item #655 + AWAI-4437 7-jurisdiction sync)",
    "// Dual-maintenance mode: .mts is canonical; original .edn retained until repo cutover",
    "import {",
    "  defineCreateObjectAction,",
    "  defineLink,",
    "  defineModifyObjectAction,",
    "  defineObject,",
    '} from "@osdk/maker";',
    "",
    'const string = { type: "string" } as const;',
    'const integer = { type: "integer" } as const;',
    'const double = { type: "double" } as const;',
    'const boolean = { type: "boolean" } as const;',
    "",
    "export const ednArtifactIndex = defineObject({",
    '  apiName: "EdnArtifactIndex",',
    '  displayName: "EDN Artifact Index",',
    '  pluralDisplayName: "EDN Artifact Indices",',
    '  primaryKeyPropertyApiName: "artifactId",',
    '  titlePropertyApiName: "relativePath",',
    "  properties: {",
    "    artifactId: string,",
    "    repoId: string,",
    "    relativePath: string,",
    "    sourceSha256: string,",
    "    schemaKind: string,",
    "    dualMaintenanceMode: string,",
    "  },",
    "});",
    "",
  ];

  for (const obj of allObjects) {
    ontLines.push(`// Source: ${obj.sourceRel} (${obj.sourceNote})`);
    ontLines.push(`export const ${obj.varName} = defineObject({`);
    ontLines.push(`  apiName: ${JSON.stringify(obj.apiName)},`);
    ontLines.push(`  displayName: ${JSON.stringify(obj.displayName)},`);
    ontLines.push(`  pluralDisplayName: ${JSON.stringify(obj.pluralDisplayName)},`);
    ontLines.push('  primaryKeyPropertyApiName: "recordId",');
    ontLines.push('  titlePropertyApiName: "title",');
    ontLines.push("  properties: {");
    for (const [propName, propMeta] of obj.properties.entries()) {
      ontLines.push(`    ${propName}: ${propMeta.type}, // ${propMeta.ednKey}`);
    }
    ontLines.push("  },");
    ontLines.push("});");
    ontLines.push("");
  }

  ontLines.push(`// ── Directed Links (${allObjects.length}) ─────────────────────────────────`);
  allObjects.forEach((obj, idx) => {
    const n = idx + 1;
    const kebab = toKebabCase(obj.apiName);
    ontLines.push(`export const link${n} = defineLink({`);
    ontLines.push(`  apiName: ${JSON.stringify(`artifact-to-${kebab}-${n}`)},`);
    ontLines.push(`  one: { object: ednArtifactIndex, metadata: { apiName: ${JSON.stringify(`items${obj.apiName}`)} } },`);
    ontLines.push(`  toMany: { object: ${obj.varName}, metadata: { apiName: "sourceArtifact" } },`);
    ontLines.push('  manyForeignKeyProperty: "artifactId",');
    ontLines.push("});");
  });

  ontLines.push("");
  ontLines.push(`// ── Actions (${allObjects.length * 2}) ─────────────────────────────────`);
  for (const obj of allObjects) {
    const kebab = toKebabCase(obj.apiName);
    ontLines.push(`export const create${obj.apiName} = defineCreateObjectAction({`);
    ontLines.push(`  objectType: ${obj.varName},`);
    ontLines.push(`  apiName: ${JSON.stringify(`create-${kebab}`)},`);
    ontLines.push(`  displayName: ${JSON.stringify(`Create ${obj.displayName}`)},`);
    ontLines.push('  primaryKeyOption: "userInput",');
    ontLines.push("});");
    ontLines.push(`export const modify${obj.apiName} = defineModifyObjectAction({`);
    ontLines.push(`  objectType: ${obj.varName},`);
    ontLines.push(`  apiName: ${JSON.stringify(`modify-${kebab}`)},`);
    ontLines.push(`  displayName: ${JSON.stringify(`Modify ${obj.displayName}`)},`);
    ontLines.push("});");
  }

  ontLines.push("");
  await writeFile(join(OSDK_DIR, "ontology.mts"), ontLines.join("\n"), "utf8");

  return {
    filesSynced: ednFiles,
    moduleCount: generatedModulePaths.length,
    objectCount: allObjects.length,
    linkCount: allObjects.length,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const result = await syncAllOsdkEdn();
  console.log(
    `[osdk:sync] synced=${result.filesSynced.length} modules=${result.moduleCount} objects=${result.objectCount} links=${result.linkCount}`,
  );
}
