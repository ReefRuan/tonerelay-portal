import { describe, expect, it } from "vitest";
import { visiblePresets } from "./catalog";
import { buildSkillInstallPrompt } from "./skillInstallPrompt";

describe("install all photo Skills prompt", () => {
  it("includes each full archive and preserves each Skill's files", () => {
    for (const language of ["zh", "en"] as const) {
      const prompt = buildSkillInstallPrompt(visiblePresets, language);
      for (const skill of visiblePresets) {
        expect(prompt).toContain(skill.id);
        expect(prompt).toContain(skill.downloadUrl);
      }
      expect(prompt).toContain("SKILL.md");
      expect(prompt).toContain("REFERENCE.md");
      expect(prompt).toContain("refs");
      expect(prompt).toContain("ToneRelay Lightroom MCP");
      expect(prompt).toContain("~/.agents/skills/");
      expect(prompt).toContain("~/.claude/skills/");
    }
  });
});
