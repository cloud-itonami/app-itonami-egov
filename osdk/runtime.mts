// Canonical Multi-Jurisdiction Palantir OSDK Runtime (AWAI-4437).
// Enforces fail-closed VALIDATE_ONLY -> VALIDATE_AND_EXECUTE action semantics,
// Green-Cross loopback policy (ADR-2608130100), Credential Cards zero-secret guard (ADR-0093),
// and candidate-only / human-review invariants across all 10 jurisdiction packs.
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ednKeyToString,
  formatEdnKeyword,
  isEdnNode,
  parseEdn,
  type EdnMap,
  type EdnValue,
} from "./tools/edn-parser.mts";
import {
  assertGreenCrossEndpoint,
  assertNoSecretsOrForbiddenContent,
  DEFAULT_MURAKUMO_ENDPOINT,
  DEFAULT_MURAKUMO_MODEL,
} from "../scripts/generate-seido-murakumo.mts";

const OSDK_DIR = dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = resolve(OSDK_DIR, "..");

export type OsdkActionMode = "VALIDATE_ONLY" | "VALIDATE_AND_EXECUTE";

export interface AdministrativeJurisdictionObject {
  jurisdictionId: string;
  countryCode: string;
  displayName: string;
  language: string;
  requiresSubdivision: boolean;
  scrutinyLevel: string;
  subdivisionCount: number;
  subdivisions: Record<string, { name: string; fixture: boolean }>;
  reviewStatus: string;
  autoSubmitAllowed: false;
}

export interface AdministrativeProcedurePackObject {
  packId: string;
  jurisdictionId: string;
  version: string;
  language: string;
  requiresSubdivision: boolean;
  checkedOn: string;
  reviewBy: string;
  reviewStatus: "unreviewed" | "reviewed";
  reviewer: string;
  reviewedOn: string;
  retrievalStatus: string;
  autoSubmitAllowed: false;
  scrutinyLevel: string;
  generationEngine: string;
  generationPromptSha256: string;
  generationResponseSha256: string;
  sourceSha256: string;
  knownGaps: string[];
  relatedApps: Record<string, unknown>;
}

export interface AdministrativeProcedureObject {
  procedureId: string;
  packId: string;
  jurisdictionId: string;
  procedureTitle: string;
  subject: string;
  appliesWhen: string[];
  deadlineKind: string;
  deadlineDays: number;
  deadlineAnchor: string;
  submitTo: unknown;
  forms: string[];
  unknowns: string[];
  sources: string[];
  retrievalStatus: string;
}

export interface ProcedureFilingCandidateObject {
  candidateId: string;
  procedureId: string;
  packId: string;
  jurisdictionId: string;
  principalRef: string;
  eventKind: string;
  procedureTitle: string;
  standing: "candidate";
  deadlineDue: string;
  submitToSummary: string;
  submissionProposal: "withheld-unreviewed-pack" | "allowed-after-user-check";
  autoSubmitAllowed: false;
  reviewStatus: string;
  handoffRecipient: string;
  handoffConsentExpires: string;
  decision: null;
  unknowns: string[];
  sources: string[];
}

export interface MurakumoPackGenerationRunObject {
  runId: string;
  packId: string;
  jurisdictionId: string;
  mode: string;
  endpointUrl: string;
  modelId: string;
  generatedAt: string;
  latencyMs: number;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  promptSha256: string;
  responseSha256: string;
  ednSha256: string;
  reviewStatus: "unreviewed";
  retrievalStatus: "murakumo-draft-unverified";
  autoSubmitAllowed: false;
}

export interface RegulatedProfessionBoundaryObject {
  boundaryId: string;
  jurisdictionId: string;
  packId: string;
  title: string;
  statuteCitation: string;
  monopolyScope: string[];
  policyText: string;
}

export interface OsdkActionResult<T = unknown> {
  readonly actionApiName: string;
  readonly mode: OsdkActionMode;
  readonly valid: boolean;
  readonly applied: boolean;
  readonly violations: readonly string[];
  readonly receiptSha256: string;
  readonly result?: T;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SHA256_HEX_RE = /^[0-9a-f]{64}$/;
const BOT_REVIEWER_RE = /^(bot|agent|murakumo|qwen|llm|ai|auto|system)[:/_-]?/i;

const COUNTRY_DISPLAY_NAMES: Record<string, string> = {
  jp: "Japan",
  us: "United States",
  gb: "United Kingdom",
  ee: "Estonia",
  ca: "Canada",
  cn: "China",
  tw: "Taiwan",
  se: "Sweden",
  de: "Germany",
  at: "Austria",
};

function sha256Hex(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function getMapField(map: EdnMap, key: string): EdnValue | undefined {
  for (const [k, v] of map.entries) {
    if (ednKeyToString(k) === key) return v;
  }
  return undefined;
}

function asString(v: EdnValue | undefined, fallback = ""): string {
  if (v === null || v === undefined) return fallback;
  if (typeof v === "string") return v;
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (isEdnNode(v) && v.$edn === "kw") return formatEdnKeyword(v);
  return fallback;
}

function stripLeadingColon(s: string): string {
  return s.replace(/^:+/, "");
}

function ednToJson(v: EdnValue | undefined): unknown {
  if (v === undefined || v === null) return null;
  if (typeof v === "boolean" || typeof v === "number" || typeof v === "string") return v;
  if (!isEdnNode(v)) return v;
  switch (v.$edn) {
    case "kw":
      return formatEdnKeyword(v);
    case "sym":
      return v.ns ? `${v.ns}/${v.name}` : v.name;
    case "vec":
    case "list":
    case "set":
      return v.items.map((x) => ednToJson(x));
    case "map": {
      const out: Record<string, unknown> = {};
      for (const [mk, mv] of v.entries) out[ednKeyToString(mk)] = ednToJson(mv);
      return out;
    }
    default:
      return String(v.$edn);
  }
}

function addDaysIso(isoDate: string, days: number): string {
  const ms = Date.parse(`${isoDate}T00:00:00Z`);
  if (!Number.isFinite(ms)) return "";
  return new Date(ms + days * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export class EgovOsdkRuntime {
  readonly jurisdictions = new Map<string, AdministrativeJurisdictionObject>();
  readonly packs = new Map<string, AdministrativeProcedurePackObject>();
  readonly procedures = new Map<string, AdministrativeProcedureObject>();
  readonly candidates = new Map<string, ProcedureFilingCandidateObject>();
  readonly generationRuns = new Map<string, MurakumoPackGenerationRunObject>();
  readonly professionBoundaries = new Map<string, RegulatedProfessionBoundaryObject>();
  private readonly reviewedEndpointAllowlist = new Map<string, string>();

  static async loadFromRepo(repoRoot = REPO_ROOT): Promise<EgovOsdkRuntime> {
    const rt = new EgovOsdkRuntime();
    const seidoDir = join(repoRoot, "seido");
    const files = (await readdir(seidoDir)).filter((f) => f.endsWith(".edn")).sort();

    for (const file of files) {
      const raw = await readFile(join(seidoDir, file), "utf8");
      const root = parseEdn(raw);
      if (!isEdnNode(root) || root.$edn !== "map") continue;

      const jurVec = getMapField(root, ":pack/jurisdiction");
      const ccRaw =
        jurVec && isEdnNode(jurVec) && jurVec.$edn === "vec" && jurVec.items[0]
          ? stripLeadingColon(asString(jurVec.items[0]))
          : file.replace(/\.edn$/, "");
      const jurisdictionId = `jurisdiction:${ccRaw}`;
      const packId = asString(getMapField(root, ":pack/id"), `:${ccRaw}/pack`);
      const language = stripLeadingColon(asString(getMapField(root, ":pack/language"), "en"));
      const requiresSubdivision = getMapField(root, ":pack/requires-subdivision") === true;
      const scrutinyLevel = stripLeadingColon(asString(getMapField(root, ":pack/scrutiny"), "standard"));
      const reviewStatusRaw = stripLeadingColon(asString(getMapField(root, ":review/status"), "unreviewed"));
      const reviewStatus = reviewStatusRaw === "reviewed" ? "reviewed" : "unreviewed";
      const retrievalStatus = stripLeadingColon(
        asString(getMapField(root, ":retrieval/status"), "primary-source-recorded"),
      );

      const subdivisions: Record<string, { name: string; fixture: boolean }> = {};
      const subsNode = getMapField(root, ":pack/subdivisions");
      if (subsNode && isEdnNode(subsNode) && subsNode.$edn === "map") {
        for (const [sk, sv] of subsNode.entries) {
          const sid = ednKeyToString(sk);
          if (isEdnNode(sv) && sv.$edn === "map") {
            subdivisions[sid] = {
              name: asString(getMapField(sv, ":name"), sid),
              fixture: getMapField(sv, ":fixture") === true,
            };
          }
        }
      }

      const knownGapsNode = getMapField(root, ":pack/known-gaps");
      const knownGaps =
        knownGapsNode && isEdnNode(knownGapsNode) && knownGapsNode.$edn === "vec"
          ? knownGapsNode.items.map((x) => asString(x)).filter(Boolean)
          : [];

      const relatedAppsNode = getMapField(root, ":pack/related-apps");
      const relatedApps =
        relatedAppsNode && isEdnNode(relatedAppsNode) && relatedAppsNode.$edn === "map"
          ? (ednToJson(relatedAppsNode) as Record<string, unknown>)
          : {};

      rt.jurisdictions.set(jurisdictionId, {
        jurisdictionId,
        countryCode: ccRaw,
        displayName: COUNTRY_DISPLAY_NAMES[ccRaw] ?? ccRaw.toUpperCase(),
        language,
        requiresSubdivision,
        scrutinyLevel,
        subdivisionCount: Object.keys(subdivisions).length,
        subdivisions,
        reviewStatus,
        autoSubmitAllowed: false,
      });

      rt.packs.set(packId, {
        packId,
        jurisdictionId,
        version: asString(getMapField(root, ":pack/version")),
        language,
        requiresSubdivision,
        checkedOn: asString(getMapField(root, ":pack/checked-on")),
        reviewBy: asString(getMapField(root, ":pack/review-by")),
        reviewStatus,
        reviewer: asString(getMapField(root, ":review/reviewer")),
        reviewedOn: asString(getMapField(root, ":review/reviewed-on")),
        retrievalStatus,
        autoSubmitAllowed: false,
        scrutinyLevel,
        generationEngine: stripLeadingColon(asString(getMapField(root, ":generation/engine"), "manual-primary")),
        generationPromptSha256: asString(getMapField(root, ":generation/prompt-sha256")),
        generationResponseSha256: asString(getMapField(root, ":generation/response-sha256")),
        sourceSha256: sha256Hex(raw),
        knownGaps,
        relatedApps,
      });

      const rpNode = getMapField(root, ":pack/regulated-professions");
      if (rpNode && isEdnNode(rpNode) && rpNode.$edn === "map") {
        for (const [rk, rv] of rpNode.entries) {
          if (!isEdnNode(rv) || rv.$edn !== "map") continue;
          const boundaryId = ednKeyToString(rk);
          const scopeNode = getMapField(rv, ":monopoly-scope");
          const monopolyScope =
            scopeNode && isEdnNode(scopeNode) && (scopeNode.$edn === "set" || scopeNode.$edn === "vec")
              ? scopeNode.items.map((x) => stripLeadingColon(asString(x)))
              : [];
          rt.professionBoundaries.set(boundaryId, {
            boundaryId,
            jurisdictionId,
            packId,
            title: asString(getMapField(rv, ":title"), boundaryId),
            statuteCitation: asString(
              getMapField(rv, ":statute-citation") ?? getMapField(rv, ":statute"),
              "unspecified",
            ),
            monopolyScope,
            policyText: asString(getMapField(rv, ":policy")),
          });
        }
      }

      const procsNode = getMapField(root, ":pack/procedures");
      if (procsNode && isEdnNode(procsNode) && procsNode.$edn === "vec") {
        for (const pItem of procsNode.items) {
          if (!isEdnNode(pItem) || pItem.$edn !== "map") continue;
          const procedureId = asString(getMapField(pItem, ":procedure/id"));
          if (!procedureId) continue;
          const awNode = getMapField(pItem, ":applies-when");
          const appliesWhen =
            awNode && isEdnNode(awNode) && (awNode.$edn === "set" || awNode.$edn === "vec")
              ? awNode.items.map((x) => stripLeadingColon(asString(x)))
              : [stripLeadingColon(asString(awNode))];
          const dlNode = getMapField(pItem, ":deadline");
          const dlMap = dlNode && isEdnNode(dlNode) && dlNode.$edn === "map" ? dlNode : undefined;
          const formsNode = getMapField(pItem, ":forms");
          const unknownsNode = getMapField(pItem, ":unknowns");
          const sourcesNode = getMapField(pItem, ":sources");

          rt.procedures.set(procedureId, {
            procedureId,
            packId,
            jurisdictionId,
            procedureTitle: asString(getMapField(pItem, ":procedure/title"), procedureId),
            subject: stripLeadingColon(asString(getMapField(pItem, ":subject"), "person")),
            appliesWhen,
            deadlineKind: dlMap ? stripLeadingColon(asString(getMapField(dlMap, ":kind"), "unknown")) : "unknown",
            deadlineDays:
              dlMap && typeof getMapField(dlMap, ":days") === "number"
                ? (getMapField(dlMap, ":days") as number)
                : 0,
            deadlineAnchor: dlMap ? stripLeadingColon(asString(getMapField(dlMap, ":anchor"))) : "",
            submitTo: ednToJson(getMapField(pItem, ":submit-to")),
            forms:
              formsNode && isEdnNode(formsNode) && formsNode.$edn === "vec"
                ? formsNode.items.map((x) => asString(x))
                : [],
            unknowns:
              unknownsNode && isEdnNode(unknownsNode) && unknownsNode.$edn === "vec"
                ? unknownsNode.items.map((x) => asString(x))
                : [],
            sources:
              sourcesNode && isEdnNode(sourcesNode) && sourcesNode.$edn === "vec"
                ? sourcesNode.items.map((x) => asString(x))
                : [],
            retrievalStatus,
          });
        }
      }
    }

    return rt;
  }

  // Link traversal helpers
  getPacksForJurisdiction(jurisdictionId: string): AdministrativeProcedurePackObject[] {
    return [...this.packs.values()].filter((p) => p.jurisdictionId === jurisdictionId);
  }

  getProceduresForPack(packId: string): AdministrativeProcedureObject[] {
    return [...this.procedures.values()].filter((p) => p.packId === packId);
  }

  getProfessionBoundariesForJurisdiction(jurisdictionId: string): RegulatedProfessionBoundaryObject[] {
    return [...this.professionBoundaries.values()].filter((b) => b.jurisdictionId === jurisdictionId);
  }

  // Action 1: generate-jurisdiction-pack-via-murakumo
  generateJurisdictionPackViaMurakumo(
    params: {
      runId: string;
      packId: string;
      countryCode: string;
      endpointUrl?: string;
      reviewId?: string;
      modelId?: string;
      promptSha256: string;
      responseSha256: string;
      ednSha256: string;
      latencyMs: number;
      promptTokens?: number;
      completionTokens?: number;
      totalTokens?: number;
      autoSubmitAllowed?: boolean;
      reviewStatus?: string;
      retrievalStatus?: string;
      fabricatedStatuteSha256?: string | null;
    },
    mode: OsdkActionMode,
  ): OsdkActionResult<MurakumoPackGenerationRunObject> {
    const actionApiName = "generate-jurisdiction-pack-via-murakumo";
    const violations: string[] = [];

    try {
      assertNoSecretsOrForbiddenContent(JSON.stringify(params), actionApiName);
    } catch (e) {
      violations.push((e as Error).message);
    }

    const endpoint = params.endpointUrl ?? DEFAULT_MURAKUMO_ENDPOINT;
    try {
      assertGreenCrossEndpoint(endpoint, this.reviewedEndpointAllowlist, params.reviewId);
    } catch (e) {
      violations.push((e as Error).message);
    }

    if (params.autoSubmitAllowed === true) {
      violations.push("autoSubmitAllowed MUST be false (candidate-only invariant)");
    }
    if (params.reviewStatus && params.reviewStatus !== "unreviewed") {
      violations.push(`Murakumo generation must stamp reviewStatus="unreviewed", got "${params.reviewStatus}"`);
    }
    if (params.retrievalStatus && params.retrievalStatus !== "murakumo-draft-unverified") {
      violations.push(
        `Murakumo generation must stamp retrievalStatus="murakumo-draft-unverified", got "${params.retrievalStatus}"`,
      );
    }
    if (params.fabricatedStatuteSha256) {
      violations.push("Fabricated primary statute SHA-256 is forbidden on Murakumo-generated packs");
    }
    if (!SHA256_HEX_RE.test(params.promptSha256)) violations.push("promptSha256 must be 64 lowercase hex chars");
    if (!SHA256_HEX_RE.test(params.responseSha256)) violations.push("responseSha256 must be 64 lowercase hex chars");
    if (!SHA256_HEX_RE.test(params.ednSha256)) violations.push("ednSha256 must be 64 lowercase hex chars");

    const runObj: MurakumoPackGenerationRunObject = {
      runId: params.runId,
      packId: params.packId,
      jurisdictionId: `jurisdiction:${params.countryCode.toLowerCase()}`,
      mode,
      endpointUrl: endpoint,
      modelId: params.modelId ?? DEFAULT_MURAKUMO_MODEL,
      generatedAt: new Date().toISOString(),
      latencyMs: params.latencyMs,
      promptTokens: params.promptTokens ?? 0,
      completionTokens: params.completionTokens ?? 0,
      totalTokens: params.totalTokens ?? 0,
      promptSha256: params.promptSha256,
      responseSha256: params.responseSha256,
      ednSha256: params.ednSha256,
      reviewStatus: "unreviewed",
      retrievalStatus: "murakumo-draft-unverified",
      autoSubmitAllowed: false,
    };

    const valid = violations.length === 0;
    const applied = valid && mode === "VALIDATE_AND_EXECUTE";
    if (applied) {
      this.generationRuns.set(runObj.runId, runObj);
    }

    const receiptSha256 = sha256Hex(JSON.stringify({ actionApiName, mode, valid, applied, violations, runId: runObj.runId }));
    return { actionApiName, mode, valid, applied, violations, receiptSha256, ...(valid ? { result: runObj } : {}) };
  }

  // Action 2: evaluate-procedure-candidates
  evaluateProcedureCandidates(
    params: {
      countryCode: string;
      subdivision?: string;
      eventKind: "move-between-municipalities" | "move-within-municipality" | "head-office-move" | "tax-return";
      subject: "person" | "corporation" | "kabushiki-kaisha";
      principalRef: string;
      today: string;
      anchorDate?: string;
      autoSubmitAllowed?: boolean;
    },
    mode: OsdkActionMode,
  ): OsdkActionResult<{
    candidates: ProcedureFilingCandidateObject[];
    regulatedProfessionBoundaries: RegulatedProfessionBoundaryObject[];
    knownGaps: string[];
  }> {
    const actionApiName = "evaluate-procedure-candidates";
    const violations: string[] = [];

    try {
      assertNoSecretsOrForbiddenContent(JSON.stringify(params), actionApiName);
    } catch (e) {
      violations.push((e as Error).message);
    }
    if (params.autoSubmitAllowed === true) {
      violations.push("autoSubmitAllowed MUST be false");
    }
    if (!ISO_DATE_RE.test(params.today)) {
      violations.push(`Invalid ISO date for today: "${params.today}"`);
    }

    const jurId = `jurisdiction:${params.countryCode.toLowerCase()}`;
    const jur = this.jurisdictions.get(jurId);
    if (!jur) {
      violations.push(`Unsupported jurisdiction: "${params.countryCode}"`);
    } else {
      if (jur.requiresSubdivision && !params.subdivision) {
        violations.push(`Subdivision required for jurisdiction "${params.countryCode}"`);
      }
      if (params.subdivision && !(params.subdivision in jur.subdivisions)) {
        violations.push(`Unknown subdivision "${params.subdivision}" for jurisdiction "${params.countryCode}"`);
      }
    }

    const pack = jur ? this.getPacksForJurisdiction(jur.jurisdictionId)[0] : undefined;
    if (!pack) {
      violations.push(`No AdministrativeProcedurePack found for "${params.countryCode}"`);
    } else if (ISO_DATE_RE.test(params.today)) {
      if (params.today < pack.checkedOn) {
        violations.push(`Pack "${pack.packId}" not yet checked on ${params.today} (checkedOn=${pack.checkedOn})`);
      }
      if (params.today > pack.reviewBy) {
        violations.push(`Pack "${pack.packId}" is stale on ${params.today} (reviewBy=${pack.reviewBy})`);
      }
    }

    const matchingProcs = pack
      ? this.getProceduresForPack(pack.packId).filter(
          (p) => p.subject === params.subject && p.appliesWhen.includes(params.eventKind),
        )
      : [];
    if (pack && violations.length === 0 && matchingProcs.length === 0) {
      violations.push(`No procedure in pack "${pack.packId}" matches subject="${params.subject}" event="${params.eventKind}"`);
    }

    const candidates: ProcedureFilingCandidateObject[] =
      pack && violations.length === 0
        ? matchingProcs.map((proc) => {
            const deadlineDue =
              proc.deadlineKind === "within-days" && params.anchorDate && proc.deadlineDays > 0
                ? addDaysIso(params.anchorDate, proc.deadlineDays)
                : proc.deadlineKind === "before" && params.anchorDate
                  ? `before ${params.anchorDate}`
                  : proc.deadlineKind;
            const candidateId = `cand:${params.countryCode}:${proc.procedureId}:${params.principalRef}:${params.today}`;
            return {
              candidateId,
              procedureId: proc.procedureId,
              packId: pack.packId,
              jurisdictionId: pack.jurisdictionId,
              principalRef: params.principalRef,
              eventKind: params.eventKind,
              procedureTitle: proc.procedureTitle,
              standing: "candidate",
              deadlineDue,
              submitToSummary: typeof proc.submitTo === "string" ? proc.submitTo : JSON.stringify(proc.submitTo),
              submissionProposal:
                pack.reviewStatus === "reviewed" ? "allowed-after-user-check" : "withheld-unreviewed-pack",
              autoSubmitAllowed: false,
              reviewStatus: pack.reviewStatus,
              handoffRecipient: "",
              handoffConsentExpires: "",
              decision: null,
              unknowns: proc.unknowns,
              sources: proc.sources,
            };
          })
        : [];

    const valid = violations.length === 0;
    const applied = valid && mode === "VALIDATE_AND_EXECUTE";
    if (applied) {
      for (const c of candidates) this.candidates.set(c.candidateId, c);
    }

    const regulatedProfessionBoundaries = jur ? this.getProfessionBoundariesForJurisdiction(jur.jurisdictionId) : [];
    const knownGaps = pack?.knownGaps ?? [];
    const receiptSha256 = sha256Hex(
      JSON.stringify({ actionApiName, mode, valid, applied, violations, candidateIds: candidates.map((c) => c.candidateId) }),
    );
    return {
      actionApiName,
      mode,
      valid,
      applied,
      violations,
      receiptSha256,
      ...(valid ? { result: { candidates, regulatedProfessionBoundaries, knownGaps } } : {}),
    };
  }

  // Action 3: create-matsuri-handoff-packet
  createMatsuriHandoffPacket(
    params: {
      candidateId: string;
      consentDecision: "approved" | "denied";
      recipient: string;
      consentExpires: string;
      today: string;
      autoSubmitAllowed?: boolean;
    },
    mode: OsdkActionMode,
  ): OsdkActionResult<ProcedureFilingCandidateObject> {
    const actionApiName = "create-matsuri-handoff-packet";
    const violations: string[] = [];

    try {
      assertNoSecretsOrForbiddenContent(JSON.stringify(params), actionApiName);
    } catch (e) {
      violations.push((e as Error).message);
    }
    if (params.autoSubmitAllowed === true) {
      violations.push("autoSubmitAllowed MUST be false (Matsuri handoff prepares human review only)");
    }
    const existing = this.candidates.get(params.candidateId);
    if (!existing) {
      violations.push(`Candidate not found: "${params.candidateId}"`);
    }
    if (params.consentDecision !== "approved") {
      violations.push("Consent decision must be approved to create a Matsuri handoff packet");
    }
    if (!params.recipient || !params.recipient.trim()) {
      violations.push("Handoff recipient is required");
    }
    if (!ISO_DATE_RE.test(params.consentExpires) || !ISO_DATE_RE.test(params.today)) {
      violations.push("Valid ISO dates required for consentExpires and today");
    } else if (params.today > params.consentExpires) {
      violations.push(`Consent expired (today=${params.today} > expires=${params.consentExpires})`);
    }

    const updated: ProcedureFilingCandidateObject | undefined = existing
      ? {
          ...existing,
          handoffRecipient: params.recipient.trim(),
          handoffConsentExpires: params.consentExpires,
          autoSubmitAllowed: false,
          decision: null,
        }
      : undefined;

    const valid = violations.length === 0 && updated !== undefined;
    const applied = valid && mode === "VALIDATE_AND_EXECUTE";
    if (applied && updated) {
      this.candidates.set(updated.candidateId, updated);
    }

    const receiptSha256 = sha256Hex(
      JSON.stringify({ actionApiName, mode, valid, applied, violations, candidateId: params.candidateId }),
    );
    return {
      actionApiName,
      mode,
      valid,
      applied,
      violations,
      receiptSha256,
      ...(valid && updated ? { result: updated } : {}),
    };
  }

  // Action 4: record-primary-source-verification
  recordPrimarySourceVerification(
    params: {
      packId: string;
      reviewStatus: "unreviewed" | "reviewed";
      verifiedPrimarySourceSha256?: string | null;
      humanReviewer?: string | null;
      reviewedOn?: string | null;
      autoSubmitAllowed?: boolean;
    },
    mode: OsdkActionMode,
  ): OsdkActionResult<AdministrativeProcedurePackObject> {
    const actionApiName = "record-primary-source-verification";
    const violations: string[] = [];

    try {
      assertNoSecretsOrForbiddenContent(JSON.stringify(params), actionApiName);
    } catch (e) {
      violations.push((e as Error).message);
    }
    if (params.autoSubmitAllowed === true) {
      violations.push("autoSubmitAllowed MUST remain false even after primary source verification");
    }

    const pack = this.packs.get(params.packId);
    if (!pack) {
      violations.push(`Pack not found: "${params.packId}"`);
    }

    if (params.reviewStatus === "reviewed") {
      if (!params.verifiedPrimarySourceSha256 || !SHA256_HEX_RE.test(params.verifiedPrimarySourceSha256)) {
        violations.push("Cannot set reviewStatus=\"reviewed\" without a verified 64-hex primary source SHA-256");
      }
      if (!params.humanReviewer || params.humanReviewer.trim().length < 2) {
        violations.push("Cannot set reviewStatus=\"reviewed\" without an explicit humanReviewer");
      } else if (BOT_REVIEWER_RE.test(params.humanReviewer.trim())) {
        violations.push(`Automated/bot reviewer "${params.humanReviewer}" cannot approve reviewStatus="reviewed"`);
      }
      if (!params.reviewedOn || !ISO_DATE_RE.test(params.reviewedOn)) {
        violations.push("Cannot set reviewStatus=\"reviewed\" without a valid ISO reviewedOn date");
      }
    }

    const updated: AdministrativeProcedurePackObject | undefined = pack
      ? {
          ...pack,
          reviewStatus: params.reviewStatus,
          reviewer: params.humanReviewer?.trim() ?? pack.reviewer,
          reviewedOn: params.reviewedOn ?? pack.reviewedOn,
          retrievalStatus:
            params.verifiedPrimarySourceSha256 && SHA256_HEX_RE.test(params.verifiedPrimarySourceSha256)
              ? "primary-source-verified"
              : pack.retrievalStatus,
          sourceSha256: params.verifiedPrimarySourceSha256 ?? pack.sourceSha256,
          autoSubmitAllowed: false,
        }
      : undefined;

    const valid = violations.length === 0 && updated !== undefined;
    const applied = valid && mode === "VALIDATE_AND_EXECUTE";
    if (applied && updated) {
      this.packs.set(updated.packId, updated);
    }

    const receiptSha256 = sha256Hex(
      JSON.stringify({ actionApiName, mode, valid, applied, violations, packId: params.packId }),
    );
    return {
      actionApiName,
      mode,
      valid,
      applied,
      violations,
      receiptSha256,
      ...(valid && updated ? { result: updated } : {}),
    };
  }
}
