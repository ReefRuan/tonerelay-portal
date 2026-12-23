// SPDX-License-Identifier: AGPL-3.0-only
import { getCardPrompts, type CardPromptId } from "./cardPrompts";
import { useLanguage } from "./i18n";
import "./editor-examples.css";

type CopyPrompt = (value: string, message: string) => Promise<boolean>;
type EditorAction = [Extract<CardPromptId, `04-${string}`>, string];

export function EditorExamples({ onCopyPrompt }: { onCopyPrompt?: CopyPrompt }) {
  const { language, t } = useLanguage();
  const prompts = getCardPrompts(language);
  const copy = (id: CardPromptId) => {
    void onCopyPrompt?.(prompts[id], t("提问已复制，发给你的 Agent 即可。", "Prompt copied. Send it to your agent."));
  };
  const editors: { name: string; summary: string; actions: EditorAction[] }[] = [
    {
      name: "Photoshop",
      summary: t("保留调色和裁切，以 16 位 TIFF 打开。", "Open a 16-bit TIFF with your edits and crop."),
      actions: [["04-C", t("打开 TIFF", "Open TIFF")], ["04-D", t("继续原工程", "Resume project")]],
    },
    {
      name: "PhotoCraft",
      summary: t("打开调好的 TIFF，或传入 RAW 和 XMP。", "Open the edited TIFF or send RAW and XMP."),
      actions: [["04-A", t("打开 TIFF", "Open TIFF")], ["04-B", "RAW + XMP"]],
    },
  ];
  return <>
    <section id="editors" className="workflow-anchor editor-lines" tabIndex={-1}
      aria-labelledby="workflow-04">
      <header className="workflow-caption">
        <div className="workflow-index"><span>04</span>{t("外部编辑器", "External editors")}</div>
        <h3 id="workflow-04">{t("一句话串联 Lightroom 和其他修图工具", "Connect Lightroom to other editors with one request")}</h3>
        <p className="editor-example">
          {t("无需手动导出再导入，直接告诉 Agent", "Skip the manual export and import. Just ask your agent ")}
          <strong>{t("「在 PhotoCraft 中打开当前照片。」", "“Open the current photo in PhotoCraft.”")}</strong>
        </p>
      </header>
      {editors.map(({ name, summary, actions }) =>
        <div className="editor-line" key={name}>
          <strong>Lightroom → {name}</strong>
          <span>{summary}</span>
          {onCopyPrompt && <details name="editor-actions" className="workflow-prompt-picker">
            <summary className="workflow-prompt-trigger" aria-label={t(`复制 ${name} 提问`, `Copy ${name} prompt`)}>
              {t("复制提问", "Copy prompt")} ▾
            </summary>
            <div className="workflow-prompt-menu">
              {actions.map(([id, label]) => <button type="button" key={id} onClick={event => {
                const menu = event.currentTarget.closest("details");
                if (menu) {
                  menu.open = false;
                  menu.querySelector("summary")?.focus();
                }
                copy(id);
              }}>{label}</button>)}
            </div>
          </details>}
        </div>
      )}
    </section>
    <section className="handoff-review" aria-labelledby="workflow-05">
      <header className="workflow-caption">
        <div className="workflow-index"><span>05</span>{t("版本对比", "Compare versions")}</div>
        <h3 id="workflow-05">{t("并排看修图前后", "Compare edits side by side")}</h3>
        <div className="workflow-description-row">
          <p>{t("在对话里对比原图和不同轮次的修图结果，最多可看 9 张已保存的 Lightroom 预览。", "Compare the original and later edits in chat with up to nine saved Lightroom previews.")}</p>
          {onCopyPrompt && <button type="button" className="workflow-prompt-trigger" onClick={() => copy("05")}
            aria-label={t("复制版本对比提问", "Copy version comparison prompt")}>{t("复制提问", "Copy prompt")}</button>}
        </div>
      </header>
    </section>
  </>;
}
