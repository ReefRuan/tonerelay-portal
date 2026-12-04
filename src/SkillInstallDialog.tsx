import { useEffect, useRef } from "react";
import { useLanguage } from "./i18n";

export function SkillInstallDialog({ onClose, skillName }: { onClose: () => void; skillName?: string }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    return () => { dialog?.close(); previous?.focus(); };
  }, []);
  return <dialog ref={ref} className="skill-install-dialog" aria-labelledby="skill-install-title" onCancel={onClose}>
    <div className="skill-install-kicker"><span className="skill-install-check" aria-hidden="true">✓</span> {t("已复制", "COPIED")}</div>
    <h2 id="skill-install-title">{skillName ? t("下载链接已复制", "Download link copied") : t("安装提示已复制", "Installation prompt copied")}</h2>
    <p className="skill-install-lead">{skillName ? t(`粘贴到 AI Agent 的对话框，请它帮你下载并安装「${skillName}」Skill。`, `Paste it into your AI agent chat and ask it to download and install ${skillName}.`) : t("粘贴到 AI Agent 的对话框，让它帮你安装全部六个修图 Skill。", "Paste it into your AI agent chat to install all six photo editing Skills.")}</p>
    <div className="skill-install-note"><span>{t("使用前", "BEFORE YOU BEGIN")}</span><p>{t("在 Agent 中启用 ToneRelay Lightroom MCP，并打开 Lightroom Classic。", "Enable ToneRelay Lightroom MCP in your agent and open Lightroom Classic.")}</p></div>
    <p className="skill-install-star">{t("喜欢这个项目？欢迎给 ToneRelay 点个 Star。", "Enjoying ToneRelay? Give the project a Star.")}</p>
    <div className="skill-install-actions">
      <a href="https://github.com/ReefRuan/tonerelay-lightroom-mcp" target="_blank" rel="noreferrer">{t("去 GitHub 点 Star", "Star on GitHub")} ↗</a>
      <button type="button" onClick={onClose}>{t("知道了", "Got it")}</button>
    </div>
  </dialog>;
}
