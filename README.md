# Preact 2048

*Read this in other languages: [English](README_EN.md)*

一个基于 Preact 和 TypeScript 构建的经典 2048 游戏。

## 🎮 游戏简介

2048 是一款简单易上手但极具挑战性的数字拼图游戏。玩家需要通过滑动操作合并相同数字的方块，最终目标是创造出数字为 2048 的方块。

## ✨ 特性

- 🚀 使用 Preact 构建，轻量高效
- 📱 响应式设计，支持桌面和移动设备
- 🎯 完整的游戏逻辑实现
- 💾 本地存储最高分记录
- ⌨️ 键盘控制支持（方向键）
- 🎨 现代化的 UI 设计

## 🕹️ 游戏规则

1. 使用方向键（↑↓←→）移动方块
2. 当两个相同数字的方块相撞时，它们会合并成一个更大的数字
3. 每次移动后会随机在空白位置生成一个新方块（2 或 4）
4. 当创造出 2048 方块时获胜
5. 当棋盘填满且无法移动时游戏结束

## 🛠️ 技术栈

- **框架**: [Preact](https://preactjs.com/) - 轻量级 React 替代方案
- **语言**: TypeScript
- **构建工具**: Vite
- **样式**: CSS

## 📦 安装与运行

### 前置要求

- Node.js (推荐 16.0 或更高版本)
- pnpm / npm / yarn

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
pnpm dev
```

访问 `http://localhost:5173` 查看游戏

### 构建生产版本

```bash
pnpm build
```

### 预览生产版本

```bash
pnpm preview
```

## 📁 项目结构

```
src/
├── components/          # 游戏组件
│   ├── GameBoard.tsx   # 游戏棋盘
│   ├── GameOver.tsx    # 游戏结束界面
│   ├── ScoreBoard.tsx  # 分数显示
│   └── Tile.tsx        # 单个方块
├── game/               # 游戏逻辑
│   ├── gameLogic.ts    # 核心游戏逻辑
│   └── types.ts        # TypeScript 类型定义
├── app.tsx             # 主应用组件
├── main.tsx            # 应用入口点
└── *.css               # 样式文件
```

## 🎯 核心功能

### 游戏逻辑

- **棋盘初始化**: 4x4 网格，初始包含两个随机方块
- **移动算法**: 实现方块的移动和合并逻辑
- **随机生成**: 每次移动后在空位置生成新方块
- **胜负判断**: 检测游戏胜利（达到 2048）和失败（无法移动）条件

### 用户交互

- **键盘控制**: 支持方向键操作
- **触摸支持**: 移动设备滑动操作
- **游戏重置**: 随时开始新游戏
- **分数记录**: 实时显示当前分数和历史最高分

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

- 原版 2048 游戏由 [Gabriele Cirulli](https://github.com/gabrielecirulli) 创作
- 感谢 Preact 团队提供优秀的框架