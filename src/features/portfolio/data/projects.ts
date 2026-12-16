import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "book-distiller",
    title: "book-distiller（书籍榨干器）",
    period: {
      start: "2026.07",
    },
    link: "https://github.com/Heybinshao/book-distiller",
    skills: ["AI Skill", "知识整合", "开源"],
    description:
      "AI 拆书与知识整合 Skill：通读 epub/pdf/md 提炼概念、金句、案例与行动清单，支持批量拆解并整合成主题知识手册。",
    isExpanded: true,
  },
  {
    id: "bzbs-ppt-plugin",
    title: "✦BZBS PPT 插件",
    period: {
      start: "2026.06",
    },
    link: "/blog/bzbs-ppt-plugin",
    skills: ["C#", "VSTO", "PowerPoint", "效率工具"],
    description:
      "面向 Windows 版 PowerPoint 的效率插件，把做完 PPT 之后的导出、整理、素材提取等重复收尾工作自动化。",
  },
  {
    id: "path-simulation",
    title: "path-simulation（路径模拟自检）",
    period: {
      start: "2026.08",
    },
    link: "https://github.com/Heybinshao/path-simulation",
    skills: ["AI Skill", "流程自检", "开源"],
    description:
      "流程与方案路径模拟自检 Skill：让 AI 模拟真实用户从头走查方案与提示词，提前踩出卡点、漏步和断链。",
  },
  {
    id: "hermes-appearance-hub",
    title: "hermes-appearance-hub（外观浮窗）",
    period: {
      start: "2026.08",
    },
    link: "https://github.com/Heybinshao/hermes-appearance-hub",
    skills: ["Hermes 插件", "主题设计", "开源"],
    description:
      "Hermes 桌面端外观整合浮窗：多套主题、霞鹜文楷、纸纹、窗口透明与对话开关，一屏随手调、即时生效。",
  },
  {
    id: "prompt-enhancer",
    title: "prompt-enhancer（提示词增强）",
    period: {
      start: "2026.09",
    },
    link: "https://github.com/Heybinshao/prompt-enhancer",
    skills: ["Hermes 插件", "提示词工作流", "开源"],
    description:
      "Hermes 提示词一键修复与增强插件：先修语音错字再整理结构，支持一键还原，桌面端与移动端共用模板。",
  },
  {
    id: "prompt-snippets",
    title: "prompt-snippets（自定义提示词）",
    period: {
      start: "2026.09",
    },
    link: "https://github.com/Heybinshao/prompt-snippets",
    skills: ["Hermes 插件", "提示词模板", "开源"],
    description:
      "Hermes 桌面端自定义提示词片段插件：把常用提示词存成活模板，快捷键呼出填空即发，支持变量、标签与拖拽排序。",
  },
  {
    id: "obsidian-export-image",
    title: "obsidian-export-image",
    period: {
      start: "2026.10",
    },
    link: "https://github.com/Heybinshao/obsidian-export-image",
    skills: ["Obsidian 插件", "TypeScript", "开源"],
    description:
      "基于 zhouhua/obsidian-export-image 适配新版 Obsidian，重写长图导出管线并补齐移动端与设置持久化。",
  },
]
