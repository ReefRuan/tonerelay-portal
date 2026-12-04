import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { SkillInstallDialog } from "./SkillInstallDialog";

describe("Skill installation guidance", () => {
  it("distinguishes a single download from the all-skills prompt", () => {
    const single = renderToStaticMarkup(<SkillInstallDialog skillName="400H" onClose={() => {}} />);
    const all = renderToStaticMarkup(<SkillInstallDialog onClose={() => {}} />);
    expect(single).toContain("下载链接已复制");
    expect(single).toContain("400H");
    expect(single).not.toContain("全部六个");
    expect(all).toContain("安装提示已复制");
    expect(all).toContain("全部六个");
    for (const result of [single, all]) {
      expect(result).toContain("AI Agent 的对话框");
      expect(result).toContain("ToneRelay Lightroom MCP");
      expect(result).toContain("Lightroom Classic");
      expect(result).toContain("github.com/ReefRuan/tonerelay-lightroom-mcp");
    }
  });
});
