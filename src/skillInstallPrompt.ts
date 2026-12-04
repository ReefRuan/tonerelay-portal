import type { Preset } from "./catalog";
import type { Language } from "./i18n";

export function buildSkillInstallPrompt(skills: Preset[], language: Language): string {
  const packages = skills.map(({ id, downloadUrl }) => {
    if (!downloadUrl) throw new Error(`Missing download URL for ${id}`);
    return `- ${id}: ${downloadUrl}`;
  }).join("\n");
  if (language === "en") return `Install the following six ToneRelay photo editing Skills for the current agent client:\n\n${packages}\n\nDownload and unpack each complete ZIP into its own Skill directory recognized by this client. Keep SKILL.md, REFERENCE.md, and the refs directory together; preserve existing unrelated Skills. Detect the client's documented Skill location rather than assuming every client uses the same path. For example, Codex commonly uses ~/.agents/skills/ and Claude Code ~/.claude/skills/; verify what this client actually loads. Report the installed directories and confirm the Skills can be discovered; if a refresh or new session is needed, explain it.\n\nTo use a Skill for editing, enable ToneRelay Lightroom MCP in the agent, open Lightroom Classic, and check the connection before editing. If the MCP is unavailable, explain what is needed to enable it. Do not modify photos without an editing request.`;
  return `请为当前 Agent 客户端安装以下六个 ToneRelay 修图 Skill：\n\n${packages}\n\n请下载并解压每个完整 ZIP，将各自目录安装到当前客户端实际识别的 Skill 目录；保留 SKILL.md、REFERENCE.md 和 refs 的相对结构，不覆盖其他无关 Skill。先确认当前客户端支持的目录，不要假定所有客户端路径相同。例如 Codex 常用 ~/.agents/skills/，Claude Code 常用 ~/.claude/skills/；以本机客户端实际配置为准。报告每个 Skill 的安装目录并检查是否能被发现；如需刷新或开启新会话，请说明。\n\n使用 Skill 修图时，在 Agent 中启用 ToneRelay Lightroom MCP，打开 Lightroom Classic，并在修图前检查连接。如 MCP 不可用，说明如何启用。没有收到修图要求时不要修改照片。`;
}
