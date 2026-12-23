import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { WorkflowComparisons } from "./WorkflowComparisons";
import { cardPrompts } from "./cardPrompts";

describe("workflow examples", () => {
  it("keeps each feature short and the full prompts available on demand", () => {
    const html = renderToStaticMarkup(<WorkflowComparisons onCopyPrompt={async () => true} />);
    const descriptions = [...html.matchAll(/class="workflow-description-row"><p>([^<]+)<\/p>/g)];
    expect(descriptions).toHaveLength(4);
    for (const [, line] of descriptions) {
      expect(line.length).toBeLessThanOrEqual(46);
      expect(line.split("。").filter(Boolean).length).toBeLessThanOrEqual(2);
    }
    expect(html).toContain("虚拟副本");
    expect(html).toContain("复制版本对比提问");
    expect(html).not.toContain(cardPrompts["05"]);
    expect(html).not.toMatch(/workflow-summary|workflow-path|workflow-next/);
  });

  it("keeps three short sample prompts after the first example", () => {
    const html = renderToStaticMarkup(<WorkflowComparisons />);
    expect(html.indexOf("试着这样说")).toBeGreaterThan(html.indexOf("workflow-figure "));
    expect(html.match(/class="scene-entry"/g)).toHaveLength(3);
    expect(html).toContain("看看我选中了哪张照片");
    expect(html).toContain("按构图打星，保留已有标记");
    expect(html).toContain("参考这张图调色，肤色保持自然");
  });

  it("shows conversational editing with real Lightroom and conversation screenshots", () => {
    const html = renderToStaticMarkup(<WorkflowComparisons />);
    const first = html.match(/workflow-figure "[\s\S]*?workflow-figure-batch/)?.[0];

    expect(first).toContain("experience/lr-develop-mountain.webp");
    expect(first).toContain("experience/lr-develop-masks.webp");
    expect(first).toContain("experience/lr-develop-landscape.webp");
    expect(first).toContain("experience/conversation-refine-tight.webp");
    expect(first).toContain("显影参数");
    expect(first).toContain("第二轮调整");
    expect(first).not.toContain("study-message");
  });

  it("offers compact copy controls with separate prompts for the two tasks in card 03", () => {
    const html = renderToStaticMarkup(<WorkflowComparisons onCopyPrompt={async () => true} />);
    expect(html.match(/class="workflow-prompt-trigger"/g)).toHaveLength(6);
    expect(html).toContain("复制对话修图提问");
    expect(html).toContain("复制批量选片提问");
    expect(html).toContain("<summary class=\"workflow-prompt-trigger\">复制提问</summary>");
    expect(html).toMatch(/<div class="workflow-description-row"><p>告诉 Agent 想怎么调。它会在虚拟副本上修改，原片保持不变。<\/p><button class="workflow-prompt-trigger"/);
    expect(html).not.toContain("workflow-caption-top");
    expect(html).toContain("主体蒙版细调");
    expect(html).toContain("参考图调色");
    expect(cardPrompts["01"]).toContain("我看图后");
    expect(cardPrompts["02"]).toContain("不要覆盖已有标记");
    expect(cardPrompts["03-A"]).toContain("主体蒙版");
    expect(cardPrompts["03-B"]).toContain("不要把一套参数直接套给所有照片");
    for (const prompt of Object.values(cardPrompts)) {
      expect(prompt.startsWith("请") || prompt.startsWith("我会")).toBe(true);
      expect(prompt).not.toContain("## ");
    }
  });

  it("shows batch work with real browsing and rating screenshots", () => {
    const html = renderToStaticMarkup(<WorkflowComparisons />);
    const batch = html.match(/workflow-figure-batch[\s\S]*?workflow-figure-computer/)?.[0];

    expect(batch).toBeDefined();
    expect(batch).toContain("experience/lr-library-grid.webp");
    expect(batch).toContain("experience/lr-library-compare.webp");
    expect(batch).toContain("experience/lr-library-loupe.webp");
    expect(batch).toContain("experience/conversation-rating-tight.webp");
    expect(batch).toContain("放大检查细节");
    expect(batch).toContain("查看评分结果");
    expect(batch).toContain("把星级和旗标写回 Lightroom");
    expect(batch).toContain("按你的标准打星、标旗");
    expect(batch).not.toContain("batch-thumb");
  });

  it("keeps the technical directory closed after the examples", () => {
    const html = renderToStaticMarkup(<WorkflowComparisons onCopyPrompt={async () => true} />);
    const batch = html.match(/workflow-figure-batch[\s\S]*?workflow-figure-computer/)?.[0];

    expect(html.match(/class="workflow-tools-overview"/g)).toHaveLength(1);
    expect(html).toContain('<details class="workflow-tools-overview"><summary class="workflow-tools-toggle">MCP 工具一览');
    const overview = html.indexOf('class="workflow-tools-overview"');
    expect(overview).toBeGreaterThan(html.indexOf('class="workflow-scene-entries"'));
    expect(overview).toBeGreaterThan(html.indexOf('id="workflow-05"'));
    expect(batch).not.toContain("workflow-tools-overview");
    expect(batch).not.toContain("tools-list.zh.html");
    expect(batch).not.toContain("<iframe");
    expect(batch).toContain("复制批量选片提问");
  });

  it("shows mask repair and reference matching with real captures", () => {
    const html = renderToStaticMarkup(<WorkflowComparisons />);
    const computer = html.match(/workflow-figure-computer[\s\S]*?workflow-source/)?.[0];

    expect(computer).toBeDefined();
    expect(computer).toContain("让 Agent 直接在 Lightroom 里画蒙版");
    expect(computer).toContain("沿发束和肩线补一点光");
    expect(computer).toContain("主体蒙版");
    expect(computer).toContain("experience/conversation-mask.webp");
    expect(computer).toContain("人物补光前后");
    expect(computer).toContain("单独提亮人物，保留背景层次");
    expect(computer).toContain("参考图仿色");
    expect(computer).toContain("experience/conversation-color-match.webp");
    expect(computer).toContain("9 张参考图，14 张成片");
    expect(computer).toContain("按每张照片的光线挑选参考图");
    expect(computer).not.toContain("workflow-board-solo");
    expect(computer).not.toContain("workflow-contrast");
    expect(computer).not.toContain("实录截图整理中");
    expect(computer).not.toContain("match-round-image");
    expect(computer).not.toContain("screen-loop");
  });
});

it("keeps the original conversation and removes the duplicate portrait panel", () => {
  const html = renderToStaticMarkup(<WorkflowComparisons onCopyPrompt={async () => true} />);
  expect(html).toContain('id="masks"');
  expect(html).toContain('id="editors"');
  expect(html).toContain("手绘局部光影");
  expect(html).toContain("逆光人像补光");
  expect(html.match(/src="[^"]*conversation-mask.webp"/g)).toHaveLength(1);
  expect(html).not.toContain("workflow-transcript");
  expect(html).toContain("支持绘制高精度蒙版");
  expect(html).toContain("画笔大小、羽化和流量都能调");
  expect(html.match(/class="brush-method"/g)).toHaveLength(1);
  expect(html).toContain("TRLR 沿路径自动补点，画出 Lightroom 原生蒙版");
  expect(html.match(/src="[^"]*experience\/brush-mask.svg"/g)).toHaveLength(1);
  expect(html).not.toContain("0.9 预览");
  expect(html).not.toContain("mask-pair");
  expect(html).not.toContain("画笔叠加示意");
});
