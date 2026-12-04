# Project Documentation Hub

A centralized React web application for documenting personal and professional software projects—focusing on architecture, technical decisions, tech stack, and measurable outcomes—without exposing sensitive or confidential information.

## Core Principles

- **Sanitized by default**: Document problems, architectures, trade-offs, and results using anonymized or generalized descriptions for professional work.
- **No confidential data**: Never store client names (unless explicitly public), proprietary code snippets, internal URLs, API keys, credentials, or private metrics.
- **Structured & searchable**: Filter projects by category (`Personal` / `Professional`), status, or technology stack, and inspect each project's full technical breakdown.

## Tech Stack

- React 19 + TypeScript
- Vite
- Oxlint

## Project Structure

```text
src/
├── components/       # UI components (Sidebar, ProjectCard, ProjectDetail, etc.)
├── data/             # Sanitized project documentation entries
├── types/            # TypeScript interfaces for project documentation
├── App.tsx           # Main application layout and filtering state
└── index.css         # Design tokens and global styles
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Run linter
npm run lint
```

## Adding a New Project

Add a new entry in `src/data/projects.ts` following the `ProjectDoc` interface, and verify before committing:

1. No real client/company names if under NDA (use role/domain labels such as `"Enterprise Fintech Platform"`).
2. No credentials, tokens, `.env` values, or internal hostnames.
3. No proprietary business logic or private repository links.
