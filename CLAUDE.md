# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

云顶之弈智能助手 — Electron 桌面悬浮窗应用（Windows 10/11），为玩家提供装备合成建议、阵容推荐、符文选择、经济运营指引。目标用户为新手～大师段位，要求界面轻量、对游戏帧率影响 < 5%。

## 技术栈

- **Electron** (透明无边框悬浮窗，始终置顶) + **React 18** + **TypeScript**
- **Vite 4** + `vite-plugin-electron` (主进程/渲染进程统一构建)
- **Ant Design 5** (UI 组件库)
- **Zustand** (状态管理)
- **electron-builder** (Windows NSIS 打包)

## 开发命令

```bash
npm run dev            # 启动 Vite + Electron 开发环境 (热更新)
npm run build          # 生产构建 (tsc → vite → electron-builder)，输出到 release/
npm run preview        # 预览生产构建
npm run electron:build # 仅 Electron 打包 (Windows NSIS)
```

> `npm run dev` 和 `npm run electron:dev` 功能等价（均通过 vite.config.ts 启动 Electron + Vite）。

## 项目结构

```
electron/          # Electron 主进程 & preload
  main.ts          # 窗口管理 (悬浮/展开切换)、全局快捷键 (F2 截图)、IPC
  preload.ts       # 通过 contextBridge 暴露 electronAPI 到渲染进程
src/
  types/           # 所有 TypeScript 类型定义
  components/      # React UI 组件 (按功能面板划分)
  services/        # 业务逻辑层 (推荐算法、数据计算)
  stores/          # Zustand 状态管理
  utils/           # 工具函数
data/              # 静态游戏数据 (equipment.json, teams.json, runes.json) — 需随版本更新
```

## 核心架构

- **双窗口模式**：悬浮窗 (320x420, 屏幕右上角, 置顶无边框, 可拖动/最小化/调透明度) ↔ 展开面板 (860x640, 居中) 双击或 IPC `toggle-expand` 切换。
- **IPC 通信**：渲染进程通过 `window.electronAPI` 调用主进程功能（toggle/最小化/关闭/拖窗）；主进程通过 `webContents.send` 推送事件（F2 截图触发、展开状态变化）。
- **数据流**：`data/*.json` → services 层推荐算法 → Zustand stores → Ant Design React 组件。截图识别结果直接写入 store 触发推荐刷新。
- **`@/` 路径别名** 映射到 `src/`，tsconfig 和 vite.config 均已配置。
- **截图识别**：F2 全局快捷键触发，主进程发 `trigger-screenshot` 到渲染进程。识别目标：英雄及星级、装备栏散件与成装、当前等级与经验。准确率要求：英雄 ≥ 95%，装备图标 ≥ 98%，耗时 ≤ 1.5s。

## 功能模块（按 PRD V1.0）

| 模块 | 核心职责 | 关键数据结构 |
|------|---------|------------|
| **装备推荐** | 根据已有散件计算所有成装合成路径，按胜率/前四率/均排排序；支持手动锁定和攻击/防御倾向配置 | `BaseEquipment`, `CompletedEquipment`, `EquipmentRecommendation` |
| **阵容推荐** | 内置版本前10高胜率阵容；根据玩家已有英雄/装备动态匹配 1~3 套成型阵容，输出缺英雄(含优先级)、缺装备、是否建议转型 | `Team`, `TeamMatchResult`, `Champion`, `Position` |
| **符文推荐** | 展示局内可选符文，显示均排/选取率/高分段胜率；根据当前羁绊做智能排序与协同说明 | `Rune`, `RuneRecommendation`, `RuneStats` |
| **经济决策** | 基于金币、血量、等级、连败/连胜次数给出建议：升人口/D牌/存钱吃利息/All-in | `EconomyState`, `EconomyAdvice` |
| **截图识别** | F2 框选游戏区域 → 模型识别英雄/装备/等级 → 自动填充推荐模块 | integrated into all modules |

## 类型体系

- `src/types/game.ts` — `GameState`, `EconomyState`, `EconomyAdvice`, `GameStage` ('early' | 'mid' | 'late')
- `src/types/equipment.ts` — `BaseEquipment`, `CompletedEquipment`, `EquipmentStats`, `EquipmentRecommendation`
- `src/types/team.ts` — `Champion` (1-5费), `Trait`, `Position` (row 0-3, col 0-6), `Team`, `TeamMatchResult`
- `src/types/rune.ts` — `Rune` (tier 1|2|3), `RuneStats`, `RuneRecommendation`

## 性能要求

- 内存 ≤ 200MB (悬浮窗模式)，CPU ≤ 5% (i5-8400)，游戏帧率下降 ≤ 3%
- 截图识别耗时 ≤ 1.5s
- 支持分辨率：1920x1080、2560x1440，其他分辨率需缩放适配
- 兼容无边框窗口/全屏模式 (DXGI Overlay)

## 数据源

- 静态数据（装备/英雄基础属性）：Riot Data Dragon / 每周
- 胜率数据（装备/阵容/符文）：MetaTFT + Tactics.tools 聚合 / 每日更新
- 版本更新适配窗口：24小时内
