# Indolens Tourism Platform

Indolens is a tourism platform designed to help users explore tourism destinations in Indonesia.

## Overview

Indolens provides a website interface for discovering and exploring Indonesian tourism destinations through a digital platform.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- pnpm

## Requirements

- [Node.js](https://nodejs.org/) (LTS version recommended)
- [pnpm](https://pnpm.io/installation)

Check the installed versions:

```bash
node -v
pnpm -v
```

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Navigate to the project directory:

```bash
cd frontend
```

3. Install pnpm:

```bash
npm install -g pnpm
```

If the installation fails, use npx:

```bash
npx pnpm@latest install
```

4. Install dependencies:

```bash
pnpm install
```

If pnpm is not installed, install it using npm:

```bash
npm install -g pnpm
```

If the global installation fails, use npx:

```bash
npx pnpm@latest install
```

## Running Locally

Start the development server:

```bash
pnpm dev
```

Open the local URL displayed in the terminal.

## Build for Production

```bash
pnpm build
```

The production files will be generated in the `dist/` directory.

## Preview Production Build

```bash
pnpm preview
```

## Project Structure

```text
indolens-tourism-platform/
├── public/
│   ├── assets/
│   └── indolens-logo.png
├── src/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Directory Description

| Directory / File | Description |
|---|---|
| `public/` | Static assets |
| `public/assets/` | Website images and assets |
| `src/` | Application source code |
| `src/App.tsx` | Main React component |
| `src/index.css` | Global styles |
| `src/main.tsx` | Application entry point |
| `index.html` | Main HTML document |
| `package.json` | Dependencies and scripts |
| `pnpm-lock.yaml` | Dependency lockfile |
| `vite.config.ts` | Vite configuration |
| `tsconfig.json` | TypeScript configuration |

## License

This project is developed for educational and project purposes.
