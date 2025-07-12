# Preact 2048

*Read this in other languages: [中文](README.md)*

A classic 2048 game built with Preact and TypeScript.

## 🎮 Game Introduction

2048 is a simple yet challenging number puzzle game. Players need to merge tiles with the same numbers by sliding operations, with the ultimate goal of creating a tile with the number 2048.

## ✨ Features

- 🚀 Built with Preact for lightweight and efficient performance
- 📱 Responsive design supporting desktop and mobile devices
- 🎯 Complete game logic implementation
- 💾 Local storage for high score records
- ⌨️ Keyboard control support (arrow keys)
- 🎨 Modern UI design

## 🕹️ Game Rules

1. Use arrow keys (↑↓←→) to move tiles
2. When two tiles with the same number collide, they merge into a larger number
3. After each move, a new tile (2 or 4) randomly appears in an empty position
4. Win when you create a 2048 tile
5. Game over when the board is full and no moves are possible

## 🛠️ Tech Stack

- **Framework**: [Preact](https://preactjs.com/) - Lightweight React alternative
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: CSS

## 📦 Installation & Running

### Prerequisites

- Node.js (recommended 16.0 or higher)
- pnpm / npm / yarn

### Install Dependencies

```bash
pnpm install
```

### Development Mode

```bash
pnpm dev
```

Visit `http://localhost:5173` to view the game

### Build for Production

```bash
pnpm build
```

### Preview Production Build

```bash
pnpm preview
```

## 📁 Project Structure

```
src/
├── components/          # Game components
│   ├── GameBoard.tsx   # Game board
│   ├── GameOver.tsx    # Game over screen
│   ├── ScoreBoard.tsx  # Score display
│   └── Tile.tsx        # Individual tile
├── game/               # Game logic
│   ├── gameLogic.ts    # Core game logic
│   └── types.ts        # TypeScript type definitions
├── app.tsx             # Main app component
├── main.tsx            # Application entry point
└── *.css               # Style files
```

## 🎯 Core Features

### Game Logic

- **Board Initialization**: 4x4 grid with two initial random tiles
- **Movement Algorithm**: Implements tile movement and merging logic
- **Random Generation**: Generates new tiles in empty positions after each move
- **Win/Lose Detection**: Checks for game victory (reaching 2048) and defeat (no possible moves)

### User Interaction

- **Keyboard Control**: Arrow key support
- **Touch Support**: Swipe operations for mobile devices
- **Game Reset**: Start a new game at any time
- **Score Tracking**: Real-time display of current score and historical best score

## 🤝 Contributing

Issues and Pull Requests are welcome!

## 📄 License

MIT License

## 🙏 Acknowledgments

- Original 2048 game created by [Gabriele Cirulli](https://github.com/gabrielecirulli)
- Thanks to the Preact team for providing an excellent framework