import { useEffect, useRef } from "react";
import { useLanguage } from "./i18n";

export function SkillInstallDialog({ onClose }: { onClose: () => void }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    return () => { dialog?.close(); previous?.focus(); };
  }, []);
  return <dialog ref={ref} className="skill-install-dialog" aria-labelledby="skill-install-title" onCancel={onClose}>
    <h2 id="skill-install-title">{t("安装提示已复制", "Installation prompt copied")}</h2>
    <p>{t("粘贴到 AI Agent 对话框，让 Agent 安装全部六个修图 Skill。", "Paste it into your AI agent chat to install all six photo editing Skills.")}</p>
    <p>{t("使用时，在 Agent 中启用 ToneRelay Lightroom MCP，并打开 Lightroom Classic。", "To use the Skills, enable ToneRelay Lightroom MCP in your agent and open Lightroom Classic.")}</p>
    <p>{t("如果觉得好用，欢迎给项目点个 Star！", "Enjoying ToneRelay? Give the project a Star!")}</p>
    <div className="skill-install-actions">
      <a href="https://github.com/ReefRuan/tonerelay-lightroom-mcp" target="_blank" rel="noreferrer">{t("去 GitHub 点 Star", "Star on GitHub")} ↗</a>
      <button type="button" onClick={onClose}>{t("知道了", "Got it")}</button>
    </div>
  </dialog>;
}
