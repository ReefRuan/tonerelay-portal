import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getCardPrompts } from "./cardPrompts";
import { EditorExamples } from "./EditorExamples";

describe("editor examples", () => {
  it("introduces the handoff with a PhotoCraft request above the editor rows", () => {
    const html = renderToStaticMarkup(<EditorExamples />);
    const heading = html.split('class="editor-line"')[0];
    expect(heading).toContain('aria-labelledby="workflow-04"');
    expect(heading).toContain('id="workflow-04">一句话串联 Lightroom 和其他修图工具');
    expect(heading).toContain("无需手动导出再导入");
    expect(heading).toContain("在 PhotoCraft 中打开当前照片。");
  });

  it("presents two independent copy actions, not launch links", () => {
    const html = renderToStaticMarkup(<EditorExamples onCopyPrompt={async () => true} />);
    expect(html).toContain("复制 PhotoCraft 提问");
    expect(html).toContain("复制 Photoshop 提问");
    expect(html).toContain("复制版本对比提问");
    expect(html.match(/class="editor-line"/g)).toHaveLength(2);
    expect(html).not.toContain("href=");
    expect(html).toContain("保留调色和裁切");
  });
  it.each(["zh", "en"] as const)("keeps each prompt distinct in %s", lang => {
    const prompts = getCardPrompts(lang);
    expect(prompts["04-A"]).toMatch(/PhotoCraft/);
    expect(prompts["04-A"]).toMatch(/16.*TIFF/);
    expect(prompts["04-B"]).toMatch(/RAW.*XMP/);
    expect(prompts["04-C"]).toMatch(/Photoshop/);
    expect(prompts["04-C"]).toMatch(/16.*TIFF/);
    expect(prompts["04-D"]).toMatch(/未保存|unsaved/);
    expect(prompts["05"]).toMatch(/A.*B.*C/);
    expect(prompts["03-C"]).toMatch(/白裙|white dress/);
    expect(prompts["03-D"]).toMatch(/羽化|feather/);
    expect(new Set(Object.values(prompts)).size).toBe(11);
  });
});

it("uses the app names with no invented initials or large cards", () => {
  const html = renderToStaticMarkup(<EditorExamples />);
  expect(html).toContain("Lightroom → Photoshop");
  expect(html).toContain("Lightroom → PhotoCraft");
  expect(html).toContain("RAW 和 XMP");
  expect(html).not.toContain("editor-monogram");
  expect(html).not.toContain("handoff-case");
});
