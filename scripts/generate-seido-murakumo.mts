// Zero-.sh / zero-.mjs live Murakumo 7-jurisdiction seido pack generator (AWAI-4437).
// Connects ONLY to reviewed loopback Murakumo (http://127.0.0.1:18236/v1/chat/completions)
// under Green-Cross (ADR-2608130100) and Credential Cards (ADR-0093).
//
// Usage:
//   node scripts/generate-seido-murakumo.mts --jurisdictions jp,us,gb,ee,ca,cn,tw --mode validate-only
//   node scripts/generate-seido-murakumo.mts --jurisdictions jp,us,gb,ee,ca,cn,tw --mode validate-and-execute
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  ednKeyToString,
  formatEdnKeyword,
  isEdnNode,
  parseEdn,
  parseEdnAll,
  type EdnMap,
  type EdnValue,
} from "../osdk/tools/edn-parser.mts";
import { syncAllOsdkEdn } from "./sync-osdk-edn.mts";

const SCRIPTS_DIR = dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = resolve(SCRIPTS_DIR, "..");

export const DEFAULT_MURAKUMO_ENDPOINT = "http://127.0.0.1:18236/v1/chat/completions";
export const DEFAULT_MURAKUMO_MODEL = "qwen4-35b-a3b";
export const DEFAULT_RECEIPT_PATH = "docs/evidence/murakumo-7jurisdictions-20261215.json";
export const TARGET_JURISDICTIONS = ["jp", "us", "gb", "ee", "ca", "cn", "tw"] as const;
export type TargetJurisdiction = (typeof TARGET_JURISDICTIONS)[number];
export type ExecutionMode = "validate-only" | "validate-and-execute";

// Reviewed loopback endpoints allowed by Green-Cross (ADR-2608130100).
const REVIEWED_LOOPBACK_ORIGINS = new Set([
  "http://127.0.0.1:18236",
  "http://localhost:18236",
  "http://[::1]:18236",
]);

const SECRET_OR_FORBIDDEN_PATTERNS: ReadonlyArray<{ name: string; re: RegExp }> = [
  { name: "private-key-header", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { name: "openai-key", re: /\bsk-[A-Za-z0-9]{20,}\b/ },
  { name: "github-token", re: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/ },
  { name: "aws-key", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "bearer-token", re: /Bearer\s+[A-Za-z0-9._-]{24,}/i },
  { name: "forbidden-org", re: /\b(gftd|mithril)\b/i },
  { name: "host-local-path", re: /\/Users\/|\/Volumes\/|\/home\/[a-z]/ },
];

export function assertGreenCrossEndpoint(
  endpointUrl: string,
  reviewedAllowlist: ReadonlyMap<string, string> = new Map(),
  reviewId?: string,
): URL {
  let parsed: URL;
  try {
    parsed = new URL(endpointUrl);
  } catch {
    throw new Error(`[green-cross] FAIL-CLOSED: invalid endpoint URL "${endpointUrl}"`);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`[green-cross] FAIL-CLOSED: unsupported protocol "${parsed.protocol}"`);
  }
  const isReviewedLoopback =
    REVIEWED_LOOPBACK_ORIGINS.has(parsed.origin) && parsed.pathname === "/v1/chat/completions";
  if (isReviewedLoopback) {
    return parsed;
  }
  const allowlistedReview = reviewedAllowlist.get(parsed.href);
  if (allowlistedReview && reviewId && allowlistedReview === reviewId) {
    return parsed;
  }
  throw new Error(
    `[green-cross] FAIL-CLOSED: non-loopback or unreviewed Murakumo endpoint rejected ("${endpointUrl}"). ` +
      `Only reviewed loopback ${DEFAULT_MURAKUMO_ENDPOINT} is permitted without an explicit review record.`,
  );
}

export function assertNoSecretsOrForbiddenContent(text: string, label: string): void {
  for (const { name, re } of SECRET_OR_FORBIDDEN_PATTERNS) {
    if (re.test(text)) {
      throw new Error(`[adr-0093/public-guard] FAIL-CLOSED: "${label}" matched forbidden pattern "${name}"`);
    }
  }
}

export function sha256Hex(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

// ---------------------------------------------------------------------------
// Jurisdiction specifications & strict schema

export interface SubdivisionSpec {
  readonly id: string; // e.g. "us.state/us-ca"
  readonly name: string;
  readonly fixture: boolean;
}

export interface JurisdictionSpec {
  readonly code: Exclude<TargetJurisdiction, "jp">;
  readonly packId: string;
  readonly language: string;
  readonly requiresSubdivision: boolean;
  readonly scrutiny?: string;
  readonly requiredSubdivisions: readonly SubdivisionSpec[];
  readonly domainPromptNotes: string;
}

export const JURISDICTION_SPECS: Record<Exclude<TargetJurisdiction, "jp">, JurisdictionSpec> = {
  us: {
    code: "us",
    packId: "us/federal-and-initial-states",
    language: "en",
    requiresSubdivision: true,
    requiredSubdivisions: [
      { id: "us.state/us-ca", name: "California (us-ca)", fixture: false },
      { id: "us.state/us-ny", name: "New York (us-ny)", fixture: false },
      { id: "us.state/us-de", name: "Delaware (us-de)", fixture: false },
    ],
    domainPromptNotes: [
      "United States (Federal + initial states California us-ca, New York us-ny, Delaware us-de).",
      "MUST preserve requiresSubdivision=true fail-closed when state is omitted.",
      "Cover: (1) individual address change (USPS Change of Address, State DMV address update, IRS Form 8822),",
      "(2) corporate registered-agent / principal office change & annual report / franchise tax filing (subject: 'corporation', appliesWhen: ['head-office-move', 'corporate-change']),",
      "(3) federal/state individual income tax filing (IRS Form 1040, subject: 'person', appliesWhen: ['tax-return']),",
      "(4) explicit UPL (Unauthorized Practice of Law) and IRS Circular 230 / CPA / EA tax representation monopoly boundaries in regulatedProfessions.",
    ].join(" "),
  },
  gb: {
    code: "gb",
    packId: "gb/uk-administrative-procedures",
    language: "en",
    requiresSubdivision: false,
    requiredSubdivisions: [
      { id: "gb.nation/england-wales", name: "England and Wales", fixture: false },
      { id: "gb.nation/scotland", name: "Scotland", fixture: false },
      { id: "gb.nation/northern-ireland", name: "Northern Ireland", fixture: false },
    ],
    domainPromptNotes: [
      "United Kingdom with England & Wales, Scotland, and Northern Ireland subdivision awareness.",
      "Cover: (1) individual move notifications: Council Tax change of address (local council), Electoral Register update, DVLA driving licence / V5C address change (note DVA in Northern Ireland in unknowns/knownGaps),",
      "(2) corporate registered office change & confirmation statement at Companies House (Forms AD01 / CS01, subject: 'corporation', appliesWhen: ['head-office-move', 'corporate-change']),",
      "(3) HMRC Self Assessment tax return (subject: 'person', appliesWhen: ['tax-return']),",
      "(4) Legal Services Act 2007 reserved legal activities boundary in regulatedProfessions.",
    ].join(" "),
  },
  ee: {
    code: "ee",
    packId: "ee/estonia-administrative-procedures",
    language: "et",
    requiresSubdivision: false,
    requiredSubdivisions: [
      { id: "ee.municipality/tallinn", name: "Tallinn", fixture: false },
      { id: "ee.municipality/tartu", name: "Tartu", fixture: false },
      { id: "ee.fixture/vald-a", name: "Fictional Vald A (test fixture)", fixture: true },
    ],
    domainPromptNotes: [
      "Republic of Estonia.",
      "Cover: (1) Population Register (Rahvastikuregister) residence notice (elukohateade, within 14 days of moving),",
      "(2) e-Business Register (Äriregister) corporate registered address / board change (subject: 'corporation', appliesWhen: ['head-office-move', 'corporate-change']),",
      "(3) Estonian Tax and Customs Board (EMTA / Maksu- ja Tolliamet) annual income tax return (subject: 'person', appliesWhen: ['tax-return']),",
      "(4) explicit e-ID / Smart-ID / Mobile-ID qualified electronic signature boundary (no automated signing by agent) and Estonian Bar Association Act (Advokatuuriseadus) / Notary Act regulated profession boundary.",
    ].join(" "),
  },
  ca: {
    code: "ca",
    packId: "ca/federal-and-initial-provinces",
    language: "en",
    requiresSubdivision: true,
    requiredSubdivisions: [
      { id: "ca.province/ca-on", name: "Ontario (ca-on)", fixture: false },
      { id: "ca.province/ca-bc", name: "British Columbia (ca-bc)", fixture: false },
      { id: "ca.province/ca-qc", name: "Quebec (ca-qc)", fixture: false },
    ],
    domainPromptNotes: [
      "Canada (Federal + initial provinces Ontario ca-on, British Columbia ca-bc, Quebec ca-qc).",
      "MUST preserve requiresSubdivision=true fail-closed when province is omitted.",
      "Cover: (1) CRA address update & provincial health card / driver's licence move notice (OHIP/ServiceOntario, MSP/ICBC, RAMQ/SAAQ noted as subdivision unknowns),",
      "(2) Corporations Canada (CBCA) / provincial corporate registry registered office change (subject: 'corporation', appliesWhen: ['head-office-move', 'corporate-change']),",
      "(3) CRA T1 individual income tax & T2 corporate tax filing (subject: 'person' for T1 with appliesWhen ['tax-return'], plus note on T2/Revenu Quebec TP-1 in unknowns),",
      "(4) Provincial Law Society Unauthorized Practice of Law (UPL) and CPA Canada / Quebec notary boundaries in regulatedProfessions.",
    ].join(" "),
  },
  cn: {
    code: "cn",
    packId: "cn/national-and-municipalities",
    language: "zh-Hans",
    requiresSubdivision: true,
    scrutiny: "charter-rider-2g",
    requiredSubdivisions: [
      { id: "cn.division/cn-bj", name: "Beijing Municipality (北京市 / cn-bj)", fixture: false },
      { id: "cn.division/cn-sh", name: "Shanghai Municipality (上海市 / cn-sh)", fixture: false },
    ],
    domainPromptNotes: [
      "People's Republic of China (National + Beijing cn-bj, Shanghai cn-sh; requiresSubdivision=true; charter-rider-2g heightened scrutiny).",
      "Cover: (1) Hukou / Residence Permit (居住证) & Public Security Bureau (PSB 公安机关) residence/temporary accommodation address registration,",
      "(2) SAMR (市场监督管理总局 / 国家企业信用信息公示系统) corporate domicile change registration (subject: 'corporation', appliesWhen: ['head-office-move', 'corporate-change']),",
      "(3) State Taxation Administration (STA 国家税务总局) Individual Income Tax annual settlement (个人所得税综合所得汇算清缴, subject: 'person', appliesWhen: ['tax-return']),",
      "(4) PRC Lawyers Law (律师法) and Certified Public Accountants / Tax Agent regulated profession boundaries in regulatedProfessions.",
    ].join(" "),
  },
  tw: {
    code: "tw",
    packId: "tw/taiwan-administrative-procedures",
    language: "zh-Hant",
    requiresSubdivision: false,
    requiredSubdivisions: [
      { id: "tw.municipality/tw-tpe", name: "Taipei City (臺北市 / tw-tpe)", fixture: false },
      { id: "tw.municipality/tw-ntpc", name: "New Taipei City (新北市 / tw-ntpc)", fixture: false },
      { id: "tw.fixture/district-a", name: "Fictional District A (測試用)", fixture: true },
    ],
    domainPromptNotes: [
      "Taiwan (Republic of China).",
      "Cover: (1) Household Registration move-in/address change (戶籍遷徙登記, Household Registration Act 30-day rule, within-days 30),",
      "(2) MOEA (經濟部商工登記) corporate domicile / registration change (subject: 'corporation', appliesWhen: ['head-office-move', 'corporate-change'], within 15 days),",
      "(3) MOF e-Tax (財政部電子申報繳稅服務網) Individual Income Tax (綜合所得稅) and Profit-Seeking Enterprise Income Tax (營利事業所得稅) filing (subject: 'person', appliesWhen: ['tax-return']),",
      "(4) explicit MOICA Citizen Digital Certificate (自然人憑證) / MOEACA signing boundary (no automated signing by agent) and Attorney Regulation Act (律師法) & CPA Act (會計師法) regulated profession boundaries.",
    ].join(" "),
  },
};

export interface MurakumoSourceInput {
  id: string;
  title: string;
  issuer: string;
  url: string;
  citation: string;
  sha256?: null;
}

export interface MurakumoDeadlineInput {
  kind: "within-days" | "before" | "statutory-period" | "statutory-deadline" | "promptly";
  days?: number;
  anchor?: string;
  startMonthDay?: string;
  dueMonthDay?: string;
  note?: string;
}

export interface MurakumoProcedureInput {
  id: string;
  title: string;
  subject: "person" | "corporation";
  appliesWhen: string[];
  deadline: MurakumoDeadlineInput;
  submitTo: string | { agency: string; name: string };
  forms?: string[];
  unknowns: string[];
  sources: string[];
}

export interface MurakumoRegulatedProfessionInput {
  id: string;
  title: string;
  statuteCitation: string;
  monopolyScope: string[];
  policy: string;
}

export interface MurakumoPackPayload {
  packSummary: string;
  regulatedProfessions: MurakumoRegulatedProfessionInput[];
  knownGaps: string[];
  sources: MurakumoSourceInput[];
  procedures: MurakumoProcedureInput[];
}

const VALID_DEADLINE_KINDS = new Set([
  "within-days",
  "before",
  "statutory-period",
  "statutory-deadline",
  "promptly",
]);

const KEYWORD_ID_RE = /^[a-z][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/;
const SIMPLE_KW_RE = /^[a-z][a-z0-9_-]*$/;
const MONTH_DAY_RE = /^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/;

function sanitizeKeywordSegment(raw: string): string {
  const s = raw
    .trim()
    .replace(/^:+/, "")
    .toLowerCase()
    .replace(/[^a-z0-9._/-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return s || "unknown";
}

function normalizeNamespacedId(raw: string, fallbackNs: string): string {
  const cleaned = sanitizeKeywordSegment(raw);
  if (KEYWORD_ID_RE.test(cleaned)) return cleaned;
  const local = cleaned.replace(/\//g, "-").replace(/^\.+/, "") || "item";
  return `${fallbackNs}/${local}`;
}

function normalizeSimpleKeyword(raw: string): string {
  const cleaned = sanitizeKeywordSegment(raw).replace(/[./]/g, "-").replace(/^-|-$/g, "");
  return SIMPLE_KW_RE.test(cleaned) ? cleaned : "unspecified";
}

export function validateMurakumoPackPayload(
  raw: unknown,
  spec: JurisdictionSpec,
): MurakumoPackPayload {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    throw new Error(`[schema:${spec.code}] payload must be a JSON object`);
  }
  const obj = raw as Record<string, unknown>;

  if (typeof obj.packSummary !== "string" || obj.packSummary.trim().length < 10) {
    throw new Error(`[schema:${spec.code}] packSummary must be a non-empty string`);
  }

  if (!Array.isArray(obj.regulatedProfessions) || obj.regulatedProfessions.length === 0) {
    throw new Error(`[schema:${spec.code}] regulatedProfessions must be a non-empty array`);
  }
  const regulatedProfessions: MurakumoRegulatedProfessionInput[] = obj.regulatedProfessions.map((item, idx) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new Error(`[schema:${spec.code}] regulatedProfessions[${idx}] must be an object`);
    }
    const r = item as Record<string, unknown>;
    if (typeof r.id !== "string" || typeof r.title !== "string" || typeof r.policy !== "string") {
      throw new Error(`[schema:${spec.code}] regulatedProfessions[${idx}] missing id/title/policy`);
    }
    if (!Array.isArray(r.monopolyScope) || r.monopolyScope.length === 0) {
      throw new Error(`[schema:${spec.code}] regulatedProfessions[${idx}] monopolyScope must be non-empty`);
    }
    return {
      id: normalizeNamespacedId(r.id, `${spec.code}.profession`),
      title: r.title.trim(),
      statuteCitation: typeof r.statuteCitation === "string" && r.statuteCitation.trim() ? r.statuteCitation.trim() : "unverified-citation",
      monopolyScope: r.monopolyScope.map((s) => normalizeSimpleKeyword(String(s))),
      policy: r.policy.trim(),
    };
  });

  if (!Array.isArray(obj.knownGaps) || obj.knownGaps.length === 0) {
    throw new Error(`[schema:${spec.code}] knownGaps must be a non-empty array`);
  }
  const knownGaps = obj.knownGaps
    .map((g) => (typeof g === "string" ? g.trim() : ""))
    .filter((g) => g.length > 0);
  if (knownGaps.length === 0) {
    throw new Error(`[schema:${spec.code}] knownGaps cannot be empty`);
  }

  if (!Array.isArray(obj.sources) || obj.sources.length === 0) {
    throw new Error(`[schema:${spec.code}] sources must be a non-empty array`);
  }
  const sourceIds = new Set<string>();
  const sources: MurakumoSourceInput[] = obj.sources.map((item, idx) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new Error(`[schema:${spec.code}] sources[${idx}] must be an object`);
    }
    const s = item as Record<string, unknown>;
    if ("sha256" in s && s.sha256 !== null && s.sha256 !== undefined && s.sha256 !== "") {
      throw new Error(
        `[schema:${spec.code}] FAIL-CLOSED: sources[${idx}] contains fabricated sha256 ("${String(s.sha256)}")`,
      );
    }
    if (typeof s.id !== "string" || typeof s.title !== "string" || typeof s.issuer !== "string" || typeof s.url !== "string") {
      throw new Error(`[schema:${spec.code}] sources[${idx}] missing id/title/issuer/url`);
    }
    if (!/^https?:\/\//.test(s.url.trim())) {
      throw new Error(`[schema:${spec.code}] sources[${idx}].url must be http(s) URL`);
    }
    const id = normalizeNamespacedId(s.id, `${spec.code}.law`);
    sourceIds.add(id);
    return {
      id,
      title: s.title.trim(),
      issuer: s.issuer.trim(),
      url: s.url.trim(),
      citation: typeof s.citation === "string" && s.citation.trim() ? s.citation.trim() : s.title.trim(),
      sha256: null,
    };
  });

  if (!Array.isArray(obj.procedures) || obj.procedures.length < 3) {
    throw new Error(`[schema:${spec.code}] procedures must contain at least 3 procedures (move, corporate, tax)`);
  }

  const procedures: MurakumoProcedureInput[] = obj.procedures.map((item, idx) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new Error(`[schema:${spec.code}] procedures[${idx}] must be an object`);
    }
    const p = item as Record<string, unknown>;
    if (typeof p.id !== "string" || typeof p.title !== "string") {
      throw new Error(`[schema:${spec.code}] procedures[${idx}] missing id/title`);
    }
    const subject = p.subject === "corporation" ? "corporation" : "person";
    if (!Array.isArray(p.appliesWhen) || p.appliesWhen.length === 0) {
      throw new Error(`[schema:${spec.code}] procedures[${idx}] appliesWhen must be non-empty`);
    }
    const appliesWhen = [...new Set(p.appliesWhen.map((a) => normalizeSimpleKeyword(String(a))))];

    if (!p.deadline || typeof p.deadline !== "object" || Array.isArray(p.deadline)) {
      throw new Error(`[schema:${spec.code}] procedures[${idx}] missing deadline`);
    }
    const dl = p.deadline as Record<string, unknown>;
    const dlKind = String(dl.kind ?? "promptly");
    if (!VALID_DEADLINE_KINDS.has(dlKind)) {
      throw new Error(`[schema:${spec.code}] procedures[${idx}] invalid deadline.kind "${dlKind}"`);
    }
    const deadline: MurakumoDeadlineInput = {
      kind: dlKind as MurakumoDeadlineInput["kind"],
    };
    if (dlKind === "within-days") {
      const days = Number(dl.days);
      if (!Number.isInteger(days) || days <= 0 || days > 366) {
        throw new Error(`[schema:${spec.code}] procedures[${idx}] within-days requires integer 1..366`);
      }
      deadline.days = days;
      deadline.anchor = normalizeSimpleKeyword(String(dl.anchor ?? "moved-on"));
    } else if (dlKind === "before") {
      deadline.anchor = normalizeSimpleKeyword(String(dl.anchor ?? "moved-on"));
    } else if (dlKind === "statutory-period" || dlKind === "statutory-deadline") {
      deadline.anchor = normalizeSimpleKeyword(String(dl.anchor ?? "tax-year"));
      if (typeof dl.startMonthDay === "string" && MONTH_DAY_RE.test(dl.startMonthDay)) {
        deadline.startMonthDay = dl.startMonthDay;
      }
      if (typeof dl.dueMonthDay === "string" && MONTH_DAY_RE.test(dl.dueMonthDay)) {
        deadline.dueMonthDay = dl.dueMonthDay;
      } else {
        deadline.dueMonthDay = "04-15";
      }
    }
    if (typeof dl.note === "string" && dl.note.trim()) {
      deadline.note = dl.note.trim();
    }

    let submitTo: string | { agency: string; name: string };
    if (typeof p.submitTo === "string") {
      const kw = normalizeSimpleKeyword(p.submitTo);
      submitTo =
        kw === "to-municipality" || kw === "from-municipality" || kw === "registry-office"
          ? kw
          : { agency: normalizeNamespacedId(`${spec.code}/${kw}`, spec.code), name: p.submitTo.trim() };
    } else if (p.submitTo && typeof p.submitTo === "object" && !Array.isArray(p.submitTo)) {
      const st = p.submitTo as Record<string, unknown>;
      if (typeof st.agency !== "string" || typeof st.name !== "string") {
        throw new Error(`[schema:${spec.code}] procedures[${idx}].submitTo object needs agency and name`);
      }
      submitTo = {
        agency: normalizeNamespacedId(st.agency, spec.code),
        name: st.name.trim(),
      };
    } else {
      throw new Error(`[schema:${spec.code}] procedures[${idx}] missing submitTo`);
    }

    const rawSources = Array.isArray(p.sources) ? p.sources : [];
    const procSources = rawSources
      .map((s) => normalizeNamespacedId(String(s), `${spec.code}.law`))
      .filter((sid) => sourceIds.has(sid));
    if (procSources.length === 0) {
      throw new Error(`[schema:${spec.code}] procedures[${idx}] must reference at least one declared source ID`);
    }

    const rawUnknowns = Array.isArray(p.unknowns) ? p.unknowns : [];
    const unknowns = [...new Set(rawUnknowns.map((u) => normalizeNamespacedId(String(u), spec.code)))];
    if (!unknowns.some((u) => u.includes("primary-statute-unverified"))) {
      unknowns.push(`${spec.code}/primary-statute-unverified`);
    }

    const forms = Array.isArray(p.forms)
      ? p.forms.map((f) => String(f).trim()).filter(Boolean)
      : undefined;

    return {
      id: normalizeNamespacedId(p.id, spec.code),
      title: p.title.trim(),
      subject,
      appliesWhen,
      deadline,
      submitTo,
      ...(forms && forms.length > 0 ? { forms } : {}),
      unknowns,
      sources: procSources,
    };
  });

  const hasMove = procedures.some(
    (p) =>
      p.subject === "person" &&
      (p.appliesWhen.includes("move-between-municipalities") || p.appliesWhen.includes("move-within-municipality")),
  );
  const hasCorp = procedures.some(
    (p) => p.subject === "corporation" && p.appliesWhen.includes("head-office-move"),
  );
  const hasTax = procedures.some((p) => p.subject === "person" && p.appliesWhen.includes("tax-return"));
  if (!hasMove || !hasCorp || !hasTax) {
    throw new Error(
      `[schema:${spec.code}] procedures must cover move (${hasMove}), corporation head-office-move (${hasCorp}), and tax-return (${hasTax})`,
    );
  }

  const normalized: MurakumoPackPayload = {
    packSummary: obj.packSummary.trim(),
    regulatedProfessions,
    knownGaps,
    sources,
    procedures,
  };
  assertNoSecretsOrForbiddenContent(JSON.stringify(normalized), `payload:${spec.code}`);
  return normalized;
}

// ---------------------------------------------------------------------------
// Deterministic EDN renderer

function ednStr(s: string): string {
  return JSON.stringify(s);
}

function ednKw(k: string): string {
  return k.startsWith(":") ? k : `:${k}`;
}

export function renderMurakumoPackEdn(args: {
  spec: JurisdictionSpec;
  payload: MurakumoPackPayload;
  generatedAt: string;
  checkedOn: string;
  reviewBy: string;
  promptSha256: string;
  responseSha256: string;
}): string {
  const { spec, payload, generatedAt, checkedOn, reviewBy, promptSha256, responseSha256 } = args;
  const lines: string[] = [
    `;; 制度パック: ${spec.code.toUpperCase()}（Murakumo qwen4-35b-a3b 未検証ドラフト / AWAI-4437）`,
    `;; ${payload.packSummary.replace(/\r?\n/g, " ")}`,
    `;; FAIL-CLOSED: :review/status :unreviewed / :retrieval/status :murakumo-draft-unverified / :pack/auto-submit-allowed false`,
    `;; 一次法令テキストは未取得のため :sha256 は nil（捏造禁止）。候補提示のみで自動提出・代理判断は不可。`,
    "{",
    ` :pack/id ${ednKw(spec.packId)}`,
    ` :pack/version "${checkedOn.replace(/-/g, ".")}-1"`,
    ` :pack/jurisdiction [${ednKw(spec.code)}]`,
    ` :pack/language ${ednKw(spec.language)}`,
    ` :pack/requires-subdivision ${spec.requiresSubdivision}`,
    ` :pack/auto-submit-allowed false`,
  ];

  if (spec.scrutiny) {
    lines.push(` :pack/scrutiny ${ednKw(spec.scrutiny)}`);
  }

  lines.push(" :pack/subdivisions");
  lines.push(" {");
  for (const sub of spec.requiredSubdivisions) {
    lines.push(`  ${ednKw(sub.id)} {:name ${ednStr(sub.name)} :fixture ${sub.fixture}}`);
  }
  lines.push(" }");

  lines.push(` :pack/checked-on ${ednStr(checkedOn)}`);
  lines.push(` :pack/review-by ${ednStr(reviewBy)}`);
  lines.push(" :review/status :unreviewed");
  lines.push(" :review/reviewer nil");
  lines.push(" :review/reviewed-on nil");
  lines.push(" :retrieval/status :murakumo-draft-unverified");
  lines.push(" :generation/engine :murakumo/qwen4-35b-a3b");
  lines.push(` :generation/generated-at ${ednStr(generatedAt)}`);
  lines.push(` :generation/prompt-sha256 ${ednStr(promptSha256)}`);
  lines.push(` :generation/response-sha256 ${ednStr(responseSha256)}`);

  lines.push(" :pack/regulated-professions");
  lines.push(" {");
  for (const rp of payload.regulatedProfessions) {
    const scope = rp.monopolyScope.map(ednKw).join(" ");
    lines.push(`  ${ednKw(rp.id)}`);
    lines.push(`  {:title ${ednStr(rp.title)}`);
    lines.push(`   :statute-citation ${ednStr(rp.statuteCitation)}`);
    lines.push(`   :monopoly-scope #{${scope}}`);
    lines.push(`   :policy ${ednStr(rp.policy)}}`);
  }
  lines.push(" }");

  lines.push(" :pack/known-gaps");
  lines.push(" [");
  for (const gap of payload.knownGaps) {
    lines.push(`  ${ednStr(gap)}`);
  }
  lines.push(" ]");

  lines.push(" :pack/sources");
  lines.push(" {");
  for (const src of payload.sources) {
    lines.push(`  ${ednKw(src.id)}`);
    lines.push(`  {:title ${ednStr(src.title)}`);
    lines.push(`   :issuer ${ednStr(src.issuer)}`);
    lines.push(`   :url ${ednStr(src.url)}`);
    lines.push(`   :citation ${ednStr(src.citation)}`);
    lines.push("   :retrieval/status :murakumo-draft-unverified");
    lines.push("   :retrieved-on nil");
    lines.push("   :sha256 nil}");
  }
  lines.push(" }");

  lines.push(" :pack/procedures");
  lines.push(" [");
  for (const proc of payload.procedures) {
    lines.push(`  {:procedure/id ${ednKw(proc.id)}`);
    lines.push(`   :procedure/title ${ednStr(proc.title)}`);
    lines.push(`   :subject ${ednKw(proc.subject)}`);
    const appliesStr =
      proc.appliesWhen.length === 1
        ? ednKw(proc.appliesWhen[0])
        : `#{${proc.appliesWhen.map(ednKw).join(" ")}}`;
    lines.push(`   :applies-when ${appliesStr}`);

    const dlParts: string[] = [`:kind ${ednKw(proc.deadline.kind)}`];
    if (proc.deadline.days !== undefined) dlParts.push(`:days ${proc.deadline.days}`);
    if (proc.deadline.anchor) dlParts.push(`:anchor ${ednKw(proc.deadline.anchor)}`);
    if (proc.deadline.startMonthDay) dlParts.push(`:start-month-day ${ednStr(proc.deadline.startMonthDay)}`);
    if (proc.deadline.dueMonthDay) dlParts.push(`:due-month-day ${ednStr(proc.deadline.dueMonthDay)}`);
    if (proc.deadline.note) dlParts.push(`:note ${ednStr(proc.deadline.note)}`);
    lines.push(`   :deadline {${dlParts.join(" ")}}`);

    const submitStr =
      typeof proc.submitTo === "string"
        ? ednKw(proc.submitTo)
        : `{:agency ${ednKw(proc.submitTo.agency)} :name ${ednStr(proc.submitTo.name)}}`;
    lines.push(`   :submit-to ${submitStr}`);

    if (proc.forms && proc.forms.length > 0) {
      lines.push(`   :forms [${proc.forms.map(ednStr).join(" ")}]`);
    }
    lines.push(`   :unknowns [${proc.unknowns.map(ednKw).join(" ")}]`);
    lines.push(`   :sources [${proc.sources.map(ednKw).join(" ")}]}`);
  }
  lines.push(" ]");
  lines.push("}");
  lines.push("");

  const ednText = lines.join("\n");
  // Verify rendered EDN parses losslessly before returning
  parseEdnAll(ednText);
  assertNoSecretsOrForbiddenContent(ednText, `edn:${spec.code}`);
  return ednText;
}

// ---------------------------------------------------------------------------
// Live Murakumo HTTP invocation

function buildSystemPrompt(): string {
  return [
    "You are an administrative law procedure schema generator for Itonami Gyosei (cloud-itonami/app-itonami-egov).",
    "Return ONLY valid JSON matching the exact requested schema with NO markdown prose outside JSON.",
    "STRICT SAFETY RULES:",
    "1. NEVER invent or include any SHA-256 hash. Omit sha256 or set it to null.",
    "2. Use official government portal URLs only (e.g., irs.gov, gov.uk, eesti.ee, canada.ca, gov.cn, gov.tw).",
    "3. Every procedure is a candidate-only draft; include realistic unknowns including '<cc>/primary-statute-unverified'.",
    "4. Always include regulatedProfessions (unauthorized practice of law / reserved legal / tax / notary monopoly boundaries) and knownGaps.",
    "5. Zero real person PII, zero credentials/secrets, zero automatic submission claims.",
  ].join("\n");
}

function buildUserPrompt(spec: JurisdictionSpec): string {
  return JSON.stringify(
    {
      task: `Generate a structured administrative procedure pack draft for jurisdiction "${spec.code.toUpperCase()}"`,
      requirements: spec.domainPromptNotes,
      requiredSchema: {
        packSummary: "One concise sentence summarizing scope and unverified draft status.",
        regulatedProfessions: [
          {
            id: `${spec.code}.profession/<slug>`,
            title: "Regulated profession monopoly title",
            statuteCitation: "Statute name and section",
            monopolyScope: ["legal-representation", "tax-representation"],
            policy: "Candidate-only boundary statement; no legal/tax advice or proxy filing.",
          },
        ],
        knownGaps: [
          "Explicit description of missing primary statutory retrieval/SHA-256 verification and uncovered subdivisions.",
        ],
        sources: [
          {
            id: `${spec.code}.law/<slug>`,
            title: "Statute or official portal guidance title",
            issuer: "Official issuing agency",
            url: "https://official.gov/...",
            citation: "Law / Act / Form citation",
            sha256: null,
          },
        ],
        procedures: [
          {
            id: `${spec.code}/<procedure-slug>`,
            title: "Human-readable procedure title",
            subject: "person | corporation",
            appliesWhen: [
              "For person address change MUST include BOTH 'move-within-municipality' and 'move-between-municipalities'.",
              "For corporation domicile/registered-agent change MUST include 'head-office-move' and 'corporate-change'.",
              "For individual tax filing MUST include 'tax-return'.",
            ],
            deadline: {
              kind: "within-days | before | statutory-period | statutory-deadline | promptly",
              days: "integer 1..366 ONLY when kind is within-days",
              anchor: "moved-on | tax-year | event-date",
              startMonthDay: "MM-DD optional for statutory-period",
              dueMonthDay: "MM-DD for statutory-period or statutory-deadline",
              note: "Concise deadline note",
            },
            submitTo: {
              agency: `${spec.code}/<agency-slug>`,
              name: "Official receiving agency name",
            },
            forms: ["Optional official form names/numbers"],
            unknowns: [`${spec.code}/primary-statute-unverified`],
            sources: [`${spec.code}.law/<slug> (must exist in sources array)`],
          },
        ],
      },
      constraints: {
        minProcedures: 4,
        mustIncludePersonMove: true,
        mustIncludeCorporationHeadOfficeMove: true,
        mustIncludePersonTaxReturn: true,
        sha256MustBeNull: true,
      },
    },
    null,
    2,
  );
}

interface MurakumoCallResult {
  payload: MurakumoPackPayload;
  promptSha256: string;
  responseSha256: string;
  latencyMs: number;
  usage: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
  model: string;
}

function extractJsonObjectText(content: string): string {
  const trimmed = content.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  const firstBrace = candidate.indexOf("{");
  const lastBrace = candidate.lastIndexOf("}");
  if (firstBrace === -1 || lastBrace === -1 || lastBrace <= firstBrace) {
    throw new Error("Murakumo response did not contain a JSON object");
  }
  return candidate.slice(firstBrace, lastBrace + 1);
}

async function callMurakumoForJurisdiction(
  endpoint: URL,
  spec: JurisdictionSpec,
  maxAttempts = 3,
): Promise<MurakumoCallResult> {
  const systemPrompt = buildSystemPrompt();
  const userPrompt = buildUserPrompt(spec);
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      const requestBody = {
        model: DEFAULT_MURAKUMO_MODEL,
        temperature: 0,
        reasoning_effort: "none",
        max_tokens: 8192,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      };

      const requestStr = JSON.stringify(requestBody);
      const promptSha256 = sha256Hex(requestStr);
      const t0 = Date.now();

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: requestStr,
      });
      const latencyMs = Date.now() - t0;
      const rawBody = await res.text();
      if (!res.ok) {
        throw new Error(`[murakumo:${spec.code}] HTTP ${res.status}: ${rawBody.slice(0, 300)}`);
      }

      assertNoSecretsOrForbiddenContent(rawBody, `murakumo-response:${spec.code}`);
      const responseSha256 = sha256Hex(rawBody);
      const parsedResp = JSON.parse(rawBody) as {
        model?: string;
        usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number };
        choices?: Array<{ message?: { content?: string } }>;
      };

      const content = parsedResp.choices?.[0]?.message?.content;
      if (typeof content !== "string" || !content.trim()) {
        throw new Error(`[murakumo:${spec.code}] empty choice content`);
      }

      const jsonText = extractJsonObjectText(content);
      const parsedJson = JSON.parse(jsonText) as unknown;
      const payload = validateMurakumoPackPayload(parsedJson, spec);

      return {
        payload,
        promptSha256,
        responseSha256,
        latencyMs,
        usage: parsedResp.usage ?? {},
        model: parsedResp.model ?? DEFAULT_MURAKUMO_MODEL,
      };
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts) {
        console.warn(
          `[murakumo:${spec.code}] attempt ${attempt}/${maxAttempts} failed (${(err as Error).message}); retrying...`,
        );
      }
    }
  }
  throw lastError;
}

// ---------------------------------------------------------------------------
// JP preservation verifier + non-destructive metadata enrichment

function getEdnMapEntry(map: EdnMap, targetKey: string): EdnValue | undefined {
  for (const [k, v] of map.entries) {
    if (ednKeyToString(k) === targetKey) return v;
  }
  return undefined;
}

export interface JpPreservationSnapshot {
  procedureIds: string[];
  verifiedSourceSha256s: Record<string, string>;
}

export function extractJpPreservationSnapshot(ednText: string): JpPreservationSnapshot {
  const root = parseEdn(ednText);
  if (!isEdnNode(root) || root.$edn !== "map") {
    throw new Error("[jp-preserve] seido/jp.edn root must be an EDN map");
  }
  const procs = getEdnMapEntry(root, ":pack/procedures");
  if (!procs || !isEdnNode(procs) || procs.$edn !== "vec") {
    throw new Error("[jp-preserve] seido/jp.edn missing :pack/procedures vector");
  }
  const procedureIds: string[] = [];
  for (const item of procs.items) {
    if (!isEdnNode(item) || item.$edn !== "map") continue;
    const pid = getEdnMapEntry(item, ":procedure/id");
    if (pid && isEdnNode(pid) && pid.$edn === "kw") {
      procedureIds.push(formatEdnKeyword(pid));
    }
  }

  const sources = getEdnMapEntry(root, ":pack/sources");
  if (!sources || !isEdnNode(sources) || sources.$edn !== "map") {
    throw new Error("[jp-preserve] seido/jp.edn missing :pack/sources map");
  }
  const verifiedSourceSha256s: Record<string, string> = {};
  for (const [sk, sv] of sources.entries) {
    if (!isEdnNode(sv) || sv.$edn !== "map") continue;
    const sha = getEdnMapEntry(sv, ":sha256");
    if (typeof sha === "string" && sha.length === 64) {
      verifiedSourceSha256s[ednKeyToString(sk)] = sha;
    }
  }

  return { procedureIds, verifiedSourceSha256s };
}

function enrichJpEdnNonDestructively(rawJp: string): { updated: string; changed: boolean } {
  const before = extractJpPreservationSnapshot(rawJp);
  if (before.procedureIds.length !== 12) {
    throw new Error(`[jp-preserve] expected 12 JP procedures, found ${before.procedureIds.length}`);
  }
  if (Object.keys(before.verifiedSourceSha256s).length < 15) {
    throw new Error(
      `[jp-preserve] expected >= 15 verified JP SHA-256 sources, found ${Object.keys(before.verifiedSourceSha256s).length}`,
    );
  }

  if (rawJp.includes(":pack/related-apps") && rawJp.includes("cloud-itonami/app-itonami-touki")) {
    return { updated: rawJp, changed: false };
  }

  const anchor = " :review/reviewed-on nil";
  const idx = rawJp.indexOf(anchor);
  if (idx === -1) {
    throw new Error("[jp-preserve] could not find :review/reviewed-on nil anchor in seido/jp.edn");
  }

  const metadataBlock = [
    "",
    " :pack/auto-submit-allowed false",
    " ;; AWAI-4437 / AWAI-4436: 法務省商業登記電子証明書・商業登記オンライン申請の詳細は Touki へ委譲（重複実装しない）",
    " :pack/related-apps",
    ' {:moj-commercial-registry-ecert {:repo "cloud-itonami/app-itonami-touki"',
    '                                  :issue "AWAI-4436"',
    '                                  :scope "MOJ commercial registry electronic certificates & corporate registry filing"}}',
    " :pack/known-gaps",
    ' ["実在市区町村ごとの窓口・独自様式は未収録（架空市A/Bのみ）"',
    '  "会社法第916条（管轄外本店移転）と法務省商業登記電子証明書は cloud-itonami/app-itonami-touki (AWAI-4436) を参照"]',
  ].join("\n");

  const updated =
    rawJp.slice(0, idx + anchor.length) + metadataBlock + rawJp.slice(idx + anchor.length);

  // Verify 100% preservation after non-destructive metadata enrichment
  const after = extractJpPreservationSnapshot(updated);
  if (JSON.stringify(before.procedureIds) !== JSON.stringify(after.procedureIds)) {
    throw new Error("[jp-preserve] FAIL-CLOSED: JP procedure list changed during enrichment");
  }
  if (JSON.stringify(before.verifiedSourceSha256s) !== JSON.stringify(after.verifiedSourceSha256s)) {
    throw new Error("[jp-preserve] FAIL-CLOSED: JP verified source SHA-256 digests changed during enrichment");
  }
  return { updated, changed: true };
}

// ---------------------------------------------------------------------------
// CLI entry

function parseArgs(argv: string[]): {
  jurisdictions: TargetJurisdiction[];
  mode: ExecutionMode;
  endpoint: string;
  receiptOut: string;
  reviewId?: string;
} {
  let jurisdictions: TargetJurisdiction[] = [...TARGET_JURISDICTIONS];
  let mode: ExecutionMode = "validate-only";
  let endpoint = DEFAULT_MURAKUMO_ENDPOINT;
  let receiptOut = DEFAULT_RECEIPT_PATH;
  let reviewId: string | undefined;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--jurisdictions") {
      const val = argv[++i];
      if (!val) throw new Error("--jurisdictions requires a comma-separated value");
      if (val === "all") {
        jurisdictions = [...TARGET_JURISDICTIONS];
      } else {
        const list = val.split(",").map((x) => x.trim().toLowerCase());
        for (const cc of list) {
          if (!(TARGET_JURISDICTIONS as readonly string[]).includes(cc)) {
            throw new Error(`Unsupported jurisdiction "${cc}". Allowed: ${TARGET_JURISDICTIONS.join(",")}`);
          }
        }
        jurisdictions = list as TargetJurisdiction[];
      }
    } else if (arg === "--mode") {
      const val = argv[++i];
      if (val !== "validate-only" && val !== "validate-and-execute") {
        throw new Error(`--mode must be validate-only or validate-and-execute (got "${val}")`);
      }
      mode = val;
    } else if (arg === "--endpoint") {
      endpoint = argv[++i] ?? "";
    } else if (arg === "--receipt-out") {
      receiptOut = argv[++i] ?? DEFAULT_RECEIPT_PATH;
    } else if (arg === "--allowlisted-review-id") {
      reviewId = argv[++i];
    } else {
      throw new Error(`Unknown argument "${arg}"`);
    }
  }
  return { jurisdictions, mode, endpoint, receiptOut, reviewId };
}

export async function runMurakumoGeneration(options: {
  jurisdictions: TargetJurisdiction[];
  mode: ExecutionMode;
  endpoint?: string;
  receiptOut?: string;
  reviewId?: string;
}): Promise<{
  mode: ExecutionMode;
  endpoint: string;
  generatedAt: string;
  receiptSha256?: string;
  jurisdictions: Record<string, unknown>;
}> {
  const endpointUrl = assertGreenCrossEndpoint(
    options.endpoint ?? DEFAULT_MURAKUMO_ENDPOINT,
    new Map(),
    options.reviewId,
  );
  const generatedAt = new Date().toISOString();
  const checkedOn = generatedAt.slice(0, 10);
  // 90-day freshness window from checkedOn
  const reviewByDate = new Date(Date.parse(`${checkedOn}T00:00:00Z`) + 90 * 24 * 60 * 60 * 1000);
  const reviewBy = reviewByDate.toISOString().slice(0, 10);

  const jurisdictionReceipts: Record<string, unknown> = {};
  const pendingWrites: Array<{ relPath: string; content: string }> = [];

  // Run up to 3 live Murakumo requests concurrently (matching the 3-node Mac mini pool)
  // while preserving deterministic jurisdiction ordering in outputs and receipts.
  const resultsByCode = new Map<
    TargetJurisdiction,
    { receipt: unknown; write?: { relPath: string; content: string } }
  >();
  const concurrency = 3;
  let nextIdx = 0;

  async function worker(): Promise<void> {
    while (nextIdx < options.jurisdictions.length) {
      const idx = nextIdx++;
      const cc = options.jurisdictions[idx];
      if (cc === "jp") {
        const jpPath = join(REPO_ROOT, "seido/jp.edn");
        const rawJp = await readFile(jpPath, "utf8");
        const snapBefore = extractJpPreservationSnapshot(rawJp);
        const { updated, changed } = enrichJpEdnNonDestructively(rawJp);
        const snapAfter = extractJpPreservationSnapshot(updated);
        resultsByCode.set(cc, {
          receipt: {
            jurisdiction: "jp",
            strategy: "preserve-verified-egov-api-v2-non-destructive",
            procedureCount: snapAfter.procedureIds.length,
            verifiedSourceSha256Count: Object.keys(snapAfter.verifiedSourceSha256s).length,
            preservedIntact:
              JSON.stringify(snapBefore.procedureIds) === JSON.stringify(snapAfter.procedureIds) &&
              JSON.stringify(snapBefore.verifiedSourceSha256s) === JSON.stringify(snapAfter.verifiedSourceSha256s),
            toukiReference: "cloud-itonami/app-itonami-touki (AWAI-4436)",
            ednSha256: sha256Hex(updated),
            reviewStatus: "unreviewed",
            autoSubmitAllowed: false,
          },
          ...(changed ? { write: { relPath: "seido/jp.edn", content: updated } } : {}),
        });
        console.log(
          `[murakumo:${options.mode}] VALIDATED jp (preserved ${snapAfter.procedureIds.length} procedures, ${Object.keys(snapAfter.verifiedSourceSha256s).length} verified e-Gov/NTA SHA-256 digests)`,
        );
        continue;
      }

      const spec = JURISDICTION_SPECS[cc];
      const callRes = await callMurakumoForJurisdiction(endpointUrl, spec);
      const ednText = renderMurakumoPackEdn({
        spec,
        payload: callRes.payload,
        generatedAt,
        checkedOn,
        reviewBy,
        promptSha256: callRes.promptSha256,
        responseSha256: callRes.responseSha256,
      });
      const ednSha256 = sha256Hex(ednText);

      resultsByCode.set(cc, {
        receipt: {
          jurisdiction: cc,
          packId: `:${spec.packId}`,
          strategy: "live-murakumo-structured-generation",
          model: callRes.model,
          endpoint: endpointUrl.href,
          latencyMs: callRes.latencyMs,
          usage: callRes.usage,
          promptSha256: callRes.promptSha256,
          responseSha256: callRes.responseSha256,
          ednPath: `seido/${cc}.edn`,
          ednSha256,
          reviewStatus: "unreviewed",
          retrievalStatus: "murakumo-draft-unverified",
          autoSubmitAllowed: false,
          requiresSubdivision: spec.requiresSubdivision,
          ...(spec.scrutiny ? { scrutiny: spec.scrutiny } : {}),
          subdivisionCount: spec.requiredSubdivisions.length,
          sourceCount: callRes.payload.sources.length,
          procedureCount: callRes.payload.procedures.length,
          regulatedProfessionCount: callRes.payload.regulatedProfessions.length,
          knownGapCount: callRes.payload.knownGaps.length,
        },
        write: { relPath: `seido/${cc}.edn`, content: ednText },
      });
      console.log(
        `[murakumo:${options.mode}] VALIDATED ${cc} (procs=${callRes.payload.procedures.length}, sources=${callRes.payload.sources.length}, latency=${callRes.latencyMs}ms, tokens=${callRes.usage.total_tokens ?? "n/a"})`,
      );
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, options.jurisdictions.length) }, () => worker()),
  );

  for (const cc of options.jurisdictions) {
    const entry = resultsByCode.get(cc);
    if (!entry) throw new Error(`Missing generation result for ${cc}`);
    jurisdictionReceipts[cc] = entry.receipt;
    if (entry.write) pendingWrites.push(entry.write);
  }

  const receiptDoc = {
    schema: "itonami.egov.murakumo-generation-receipt.v1",
    issue: "AWAI-4437",
    parentIssue: "AWAI-155",
    mode: options.mode,
    generatedAt,
    checkedOn,
    reviewBy,
    endpoint: endpointUrl.href,
    model: DEFAULT_MURAKUMO_MODEL,
    greenCrossPolicy: "ADR-2608130100-loopback-only-fail-closed",
    credentialCardsPolicy: "ADR-0093-zero-secrets",
    invariants: {
      reviewStatus: "unreviewed",
      retrievalStatus: "murakumo-draft-unverified",
      autoSubmitAllowed: false,
      fabricatedStatuteSha256Count: 0,
    },
    jurisdictions: jurisdictionReceipts,
  };

  if (options.mode === "validate-only") {
    console.log(
      `[murakumo:validate-only] PASS: validated ${options.jurisdictions.length} jurisdiction(s); 0 files written.`,
    );
    return {
      mode: options.mode,
      endpoint: endpointUrl.href,
      generatedAt,
      jurisdictions: jurisdictionReceipts,
    };
  }

  for (const w of pendingWrites) {
    await writeFile(join(REPO_ROOT, w.relPath), w.content, "utf8");
    console.log(`[murakumo:validate-and-execute] WROTE ${w.relPath}`);
  }

  const syncResult = await syncAllOsdkEdn(generatedAt);
  console.log(
    `[murakumo:validate-and-execute] OSDK synced modules=${syncResult.moduleCount} objects=${syncResult.objectCount} links=${syncResult.linkCount}`,
  );

  const receiptPath = join(REPO_ROOT, options.receiptOut ?? DEFAULT_RECEIPT_PATH);
  await mkdir(dirname(receiptPath), { recursive: true });
  const receiptJson = JSON.stringify(
    {
      ...receiptDoc,
      osdkSync: syncResult,
    },
    null,
    2,
  ) + "\n";
  assertNoSecretsOrForbiddenContent(receiptJson, "murakumo-receipt");
  await writeFile(receiptPath, receiptJson, "utf8");
  const receiptSha256 = sha256Hex(receiptJson);
  console.log(
    `[murakumo:validate-and-execute] WROTE ${options.receiptOut ?? DEFAULT_RECEIPT_PATH} (sha256=${receiptSha256})`,
  );

  return {
    mode: options.mode,
    endpoint: endpointUrl.href,
    generatedAt,
    receiptSha256,
    jurisdictions: jurisdictionReceipts,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = parseArgs(process.argv.slice(2));
  await runMurakumoGeneration(args);
}
