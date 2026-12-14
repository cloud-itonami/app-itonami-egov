import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { initializeOntologyState } from "@osdk/maker";
import { describe, expect, it } from "vitest";
import { inspectEdnStructure, parseEdnAll } from "./tools/edn-parser.mts";
import { EgovOsdkRuntime } from "./runtime.mts";
import * as GeneratedSdk from "./sdk/index.ts";
import {
  assertGreenCrossEndpoint,
  DEFAULT_MURAKUMO_ENDPOINT,
  extractJpPreservationSnapshot,
} from "../scripts/generate-seido-murakumo.mts";

initializeOntologyState("");
const {
  DOMAIN_ACTION_API_NAMES,
  DOMAIN_LINK_API_NAMES,
  DOMAIN_OBJECT_API_NAMES,
} = await import("./domain-ontology.mts");

const OSDK_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(OSDK_DIR, "..");

const VALID_HEX_64 = "a".repeat(64);
const TODAY_7JUR = "2026-12-15";

describe("Canonical 7-Jurisdiction Palantir OSDK + kotoba/oac/v1 Parity (AWAI-4437)", () => {
  it("loads all 10 jurisdiction packs (jp, us, gb, ee, ca, cn, tw, se, de, at) with autoSubmitAllowed=false", async () => {
    const rt = await EgovOsdkRuntime.loadFromRepo(REPO_ROOT);
    const loadedCodes = [...rt.jurisdictions.values()].map((j) => j.countryCode).sort();
    expect(loadedCodes).toEqual(["at", "ca", "cn", "de", "ee", "gb", "jp", "se", "tw", "us"]);

    for (const jur of rt.jurisdictions.values()) {
      expect(jur.autoSubmitAllowed).toBe(false);
    }
    for (const pack of rt.packs.values()) {
      expect(pack.autoSubmitAllowed).toBe(false);
      expect(pack.reviewStatus).toBe("unreviewed");
    }

    // Verify CN explicit charter-rider-2g scrutiny and federal/subdivision fail-closed flags
    expect(rt.jurisdictions.get("jurisdiction:us")?.requiresSubdivision).toBe(true);
    expect(rt.jurisdictions.get("jurisdiction:ca")?.requiresSubdivision).toBe(true);
    expect(rt.jurisdictions.get("jurisdiction:cn")?.requiresSubdivision).toBe(true);
    expect(rt.jurisdictions.get("jurisdiction:cn")?.scrutinyLevel).toBe("charter-rider-2g");
  });

  it("exposes all 6 ObjectTypes and 4 Actions in @osdk/generator output osdk/sdk/", () => {
    for (const objName of DOMAIN_OBJECT_API_NAMES) {
      expect(GeneratedSdk.$Objects).toHaveProperty(objName);
    }
    expect(Object.keys(GeneratedSdk.$Actions).sort()).toEqual([
      "createMatsuriHandoffPacket",
      "evaluateProcedureCandidates",
      "generateJurisdictionPackViaMurakumo",
      "recordPrimarySourceVerification",
    ]);
  });

  it("maintains 1-to-1 parity between osdk/domain-ontology.mts and osdk/egov-7jurisdictions.oac.kotoba (kotoba/oac/v1)", async () => {
    const kotobaPath = join(OSDK_DIR, "egov-7jurisdictions.oac.kotoba");
    const text = await readFile(kotobaPath, "utf8");

    expect(text).toContain('(:schema-version "kotoba/oac/v1")');
    // Parse S-forms and prove zero forbidden EDN reader tags (#inst, #uuid, #js, #regex, etc.)
    const forms = parseEdnAll(text);
    const stats = inspectEdnStructure(forms);
    expect(stats.formCount).toBe(1);
    expect(stats.taggedLiteralCount).toBe(0);
    expect(stats.taggedValues).toEqual([]);

    const strippedComments = text
      .split("\n")
      .filter((line) => !line.trimStart().startsWith(";"))
      .join("\n");

    for (const objName of DOMAIN_OBJECT_API_NAMES) {
      expect(strippedComments).toContain(`(class :egov/${objName}`);
    }
    for (const linkName of DOMAIN_LINK_API_NAMES) {
      expect(strippedComments).toContain(`(relation :egov/${linkName}`);
    }
    for (const actionName of DOMAIN_ACTION_API_NAMES) {
      expect(strippedComments).toContain(`(action :egov/${actionName}`);
    }
  });

  it("preserves verified JP e-Gov API v2 SHA-256 sources, 12 procedures, and Touki AWAI-4436 reference", async () => {
    const jpRaw = await readFile(join(REPO_ROOT, "seido/jp.edn"), "utf8");
    const snap = extractJpPreservationSnapshot(jpRaw);
    expect(snap.procedureIds).toHaveLength(12);
    expect(Object.keys(snap.verifiedSourceSha256s).length).toBeGreaterThanOrEqual(20);
    expect(snap.verifiedSourceSha256s[":jp.law/jumin-22"]).toBe(
      "4fcd8ce5cb628859634e33ac4c64fe14c2a9f768caf7a72d4395ed83d21ccd2b",
    );
    expect(jpRaw).toContain("cloud-itonami/app-itonami-touki");
    expect(jpRaw).toContain("AWAI-4436");
  });

  it("enforces Green-Cross loopback-only Murakumo policy (ADR-2608130100) and ADR-0093 zero-secret guard", async () => {
    expect(assertGreenCrossEndpoint(DEFAULT_MURAKUMO_ENDPOINT).href).toBe(DEFAULT_MURAKUMO_ENDPOINT);
    expect(() => assertGreenCrossEndpoint("https://api.openai.com/v1/chat/completions")).toThrow(
      /FAIL-CLOSED/,
    );

    const rt = await EgovOsdkRuntime.loadFromRepo(REPO_ROOT);

    // Non-loopback endpoint must fail closed
    const badEndpoint = rt.generateJurisdictionPackViaMurakumo(
      {
        runId: "run-bad-endpoint",
        packId: ":us/federal-and-initial-states",
        countryCode: "us",
        endpointUrl: "https://unreviewed.example.com/v1/chat/completions",
        promptSha256: VALID_HEX_64,
        responseSha256: VALID_HEX_64,
        ednSha256: VALID_HEX_64,
        latencyMs: 1200,
      },
      "VALIDATE_AND_EXECUTE",
    );
    expect(badEndpoint.valid).toBe(false);
    expect(badEndpoint.applied).toBe(false);

    // Fabricated statute SHA-256 and autoSubmitAllowed=true must fail closed
    const fabricated = rt.generateJurisdictionPackViaMurakumo(
      {
        runId: "run-fabricated",
        packId: ":gb/uk-administrative-procedures",
        countryCode: "gb",
        promptSha256: VALID_HEX_64,
        responseSha256: VALID_HEX_64,
        ednSha256: VALID_HEX_64,
        latencyMs: 1500,
        autoSubmitAllowed: true,
        fabricatedStatuteSha256: VALID_HEX_64,
      },
      "VALIDATE_ONLY",
    );
    expect(fabricated.valid).toBe(false);
    expect(fabricated.violations.length).toBeGreaterThanOrEqual(2);

    // Secret leak must fail closed (ADR-0093)
    const secretLeak = rt.generateJurisdictionPackViaMurakumo(
      {
        runId: "run-sk-1234567890abcdefghij12345",
        packId: ":ee/estonia-administrative-procedures",
        countryCode: "ee",
        promptSha256: VALID_HEX_64,
        responseSha256: VALID_HEX_64,
        ednSha256: VALID_HEX_64,
        latencyMs: 900,
      },
      "VALIDATE_ONLY",
    );
    expect(secretLeak.valid).toBe(false);

    // Valid loopback VALIDATE_ONLY -> VALIDATE_AND_EXECUTE succeeds
    const valOnly = rt.generateJurisdictionPackViaMurakumo(
      {
        runId: "run-valid-us",
        packId: ":us/federal-and-initial-states",
        countryCode: "us",
        promptSha256: VALID_HEX_64,
        responseSha256: VALID_HEX_64,
        ednSha256: VALID_HEX_64,
        latencyMs: 2500,
        totalTokens: 1800,
      },
      "VALIDATE_ONLY",
    );
    expect(valOnly.valid).toBe(true);
    expect(valOnly.applied).toBe(false);
    expect(rt.generationRuns.has("run-valid-us")).toBe(false);

    const exec = rt.generateJurisdictionPackViaMurakumo(
      {
        runId: "run-valid-us",
        packId: ":us/federal-and-initial-states",
        countryCode: "us",
        promptSha256: VALID_HEX_64,
        responseSha256: VALID_HEX_64,
        ednSha256: VALID_HEX_64,
        latencyMs: 2500,
        totalTokens: 1800,
      },
      "VALIDATE_AND_EXECUTE",
    );
    expect(exec.valid).toBe(true);
    expect(exec.applied).toBe(true);
    expect(exec.result?.autoSubmitAllowed).toBe(false);
    expect(exec.result?.reviewStatus).toBe("unreviewed");
    expect(exec.result?.retrievalStatus).toBe("murakumo-draft-unverified");
  });

  it("evaluates candidates across all 7 target jurisdictions and fails closed when required subdivision is omitted", async () => {
    const rt = await EgovOsdkRuntime.loadFromRepo(REPO_ROOT);

    // Missing subdivision must fail closed for US, CA, CN
    for (const cc of ["us", "ca", "cn"]) {
      const missingSub = rt.evaluateProcedureCandidates(
        {
          countryCode: cc,
          eventKind: "move-between-municipalities",
          subject: "person",
          principalRef: "fixture-person-1",
          today: TODAY_7JUR,
          anchorDate: "2026-12-10",
        },
        "VALIDATE_ONLY",
      );
      expect(missingSub.valid).toBe(false);
      expect(missingSub.violations.join(" ")).toMatch(/Subdivision required/i);
    }

    // Valid evaluations for all 7 target jurisdictions
    const cases: Array<{ cc: string; sub: string }> = [
      { cc: "jp", sub: ":jp.fixture/city-b" },
      { cc: "us", sub: ":us.state/us-ca" },
      { cc: "gb", sub: ":gb.nation/england-wales" },
      { cc: "ee", sub: ":ee.municipality/tallinn" },
      { cc: "ca", sub: ":ca.province/ca-on" },
      { cc: "cn", sub: ":cn.division/cn-bj" },
      { cc: "tw", sub: ":tw.municipality/tw-tpe" },
    ];

    for (const tc of cases) {
      const res = rt.evaluateProcedureCandidates(
        {
          countryCode: tc.cc,
          subdivision: tc.sub,
          eventKind: "move-between-municipalities",
          subject: "person",
          principalRef: "fixture-person-1",
          today: TODAY_7JUR,
          anchorDate: "2026-12-10",
        },
        "VALIDATE_AND_EXECUTE",
      );
      expect(res.valid, `expected valid candidates for ${tc.cc}: ${res.violations.join("; ")}`).toBe(true);
      expect(res.applied).toBe(true);
      expect(res.result!.candidates.length).toBeGreaterThanOrEqual(1);
      expect(res.result!.regulatedProfessionBoundaries.length).toBeGreaterThanOrEqual(1);
      for (const c of res.result!.candidates) {
        expect(c.standing).toBe("candidate");
        expect(c.autoSubmitAllowed).toBe(false);
        expect(c.submissionProposal).toBe("withheld-unreviewed-pack");
        expect(c.decision).toBeNull();
      }
    }

    // Matsuri handoff packet requires approved consent and preserves decision=null
    const firstCandidateId = [...rt.candidates.keys()][0];
    const deniedHandoff = rt.createMatsuriHandoffPacket(
      {
        candidateId: firstCandidateId,
        consentDecision: "denied",
        recipient: "fixture-office",
        consentExpires: "2027-01-15",
        today: TODAY_7JUR,
      },
      "VALIDATE_AND_EXECUTE",
    );
    expect(deniedHandoff.valid).toBe(false);

    const okHandoff = rt.createMatsuriHandoffPacket(
      {
        candidateId: firstCandidateId,
        consentDecision: "approved",
        recipient: "fixture-office",
        consentExpires: "2027-01-15",
        today: TODAY_7JUR,
      },
      "VALIDATE_AND_EXECUTE",
    );
    expect(okHandoff.valid).toBe(true);
    expect(okHandoff.applied).toBe(true);
    expect(okHandoff.result?.decision).toBeNull();
    expect(okHandoff.result?.autoSubmitAllowed).toBe(false);
  });

  it("blocks reviewStatus=reviewed without verified primary source SHA-256 and human reviewer", async () => {
    const rt = await EgovOsdkRuntime.loadFromRepo(REPO_ROOT);
    const packId = ":us/federal-and-initial-states";

    // Missing SHA-256 and reviewer
    const noProof = rt.recordPrimarySourceVerification(
      { packId, reviewStatus: "reviewed" },
      "VALIDATE_AND_EXECUTE",
    );
    expect(noProof.valid).toBe(false);
    expect(noProof.applied).toBe(false);

    // Bot reviewer rejected
    const botReviewer = rt.recordPrimarySourceVerification(
      {
        packId,
        reviewStatus: "reviewed",
        verifiedPrimarySourceSha256: VALID_HEX_64,
        humanReviewer: "murakumo-bot",
        reviewedOn: TODAY_7JUR,
      },
      "VALIDATE_AND_EXECUTE",
    );
    expect(botReviewer.valid).toBe(false);

    // Valid human reviewer + verified SHA-256 succeeds while keeping autoSubmitAllowed=false
    const validVerify = rt.recordPrimarySourceVerification(
      {
        packId,
        reviewStatus: "reviewed",
        verifiedPrimarySourceSha256: VALID_HEX_64,
        humanReviewer: "fixture-human-legal-reviewer",
        reviewedOn: TODAY_7JUR,
      },
      "VALIDATE_AND_EXECUTE",
    );
    expect(validVerify.valid).toBe(true);
    expect(validVerify.applied).toBe(true);
    expect(validVerify.result?.reviewStatus).toBe("reviewed");
    expect(validVerify.result?.autoSubmitAllowed).toBe(false);
  });
});
