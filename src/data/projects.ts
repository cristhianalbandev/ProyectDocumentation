import type { ProjectDoc } from '../types/project';

/**
 * Centralized project documentation entries.
 *
 * Professional entries are intentionally sanitized:
 * - No client/company names under NDA
 * - No internal URLs, credentials, or proprietary business logic
 * - Focus on architecture, technical decisions, and generalized outcomes
 */
export const PROJECTS: ProjectDoc[] = [
  {
    id: 'enterprise-payment-gateway-bff',
    title: 'Multi-Region Payment Orchestration BFF',
    tagline:
      'Resilient Backend-for-Frontend unifying multiple regional payment providers behind a single idempotent API.',
    category: 'professional',
    status: 'production',
    confidentiality: 'sanitized',
    period: '2025 - Present',
    role: 'Senior Frontend & BFF Architect',
    domain: 'Fintech (Anonymized)',
    summary:
      'Designed and delivered a typed orchestration layer and React checkout micro-frontend capable of routing transactions across regional providers with zero downtime during provider failovers.',
    problem:
      'Client applications were tightly coupled to legacy provider-specific payloads, causing frequent regressions whenever a new payment method or regional rule was introduced.',
    solution:
      'Introduced a normalized domain contract at the BFF boundary using Hexagonal Architecture, isolating provider adapters behind strict port interfaces and idempotency keys.',
    stack: ['React', 'TypeScript', 'Node.js', 'Hexagonal Architecture', 'Vitest'],
    highlights: [
      'Reduced checkout integration time for new payment methods from weeks to days.',
      'Eliminated duplicate charge edge cases via deterministic idempotency middleware.',
      'Achieved 90%+ unit and contract test coverage on core domain ports.',
    ],
    decisions: [
      {
        title: 'Hexagonal Ports & Adapters for Payment Providers',
        context:
          'Each regional provider had different webhook signatures, retry semantics, and error codes.',
        decision:
          'Defined a single internal PaymentPort interface and mapped external payloads at the adapter boundary.',
        outcome:
          'Core checkout flows remain untouched when adding or deprecating a provider.',
      },
      {
        title: 'Container-Presentational Split in Checkout UI',
        context:
          'Business validation rules were leaking into UI components, making visual testing brittle.',
        decision:
          'Isolated state orchestration in custom hooks/containers and kept UI components pure and stateless.',
        outcome:
          'Design system components became reusable across web and embedded views.',
      },
    ],
  },
  {
    id: 'logistics-realtime-telemetry',
    title: 'Fleet Telemetry & Dispatch Dashboard',
    tagline:
      'Real-time operational dashboard for monitoring distributed logistics events without overwhelming browser memory.',
    category: 'professional',
    status: 'production',
    confidentiality: 'sanitized',
    period: '2024 - 2025',
    role: 'Lead Frontend Engineer',
    domain: 'Logistics & Supply Chain (Anonymized)',
    summary:
      'Built an operational control tower handling high-frequency WebSocket telemetry updates with virtualized tables and bounded client-side ring buffers.',
    problem:
      'Operators experienced browser freezes after 2 hours of continuous monitoring due to unbounded state accumulation and full-table re-renders.',
    solution:
      'Implemented batched WebSocket ingestion, a fixed-capacity ring buffer for live events, and row virtualization for large fleet views.',
    stack: ['React', 'TypeScript', 'WebSockets', 'TanStack Virtual', 'CSS Modules'],
    highlights: [
      'Stabilized memory footprint over 8+ hour operator shifts.',
      'Cut frame drops during peak event bursts by batching state updates per animation frame.',
    ],
    decisions: [
      {
        title: 'Frame-Batched Event Ingestion',
        context:
          'Incoming telemetry bursts of 200+ events/sec triggered cascading React renders.',
        decision:
          'Buffered incoming socket messages in a ref queue and flushed them on a 250ms cadence.',
        outcome:
          'UI remained responsive at 60fps while preserving real-time operational visibility.',
      },
    ],
  },
  {
    id: 'project-documentation-hub',
    title: 'Project Documentation Hub',
    tagline:
      'Centralized personal knowledge base for documenting software architecture, trade-offs, and learnings.',
    category: 'personal',
    status: 'active',
    confidentiality: 'public',
    period: '2026 - Present',
    role: 'Creator & Maintainer',
    domain: 'Developer Tooling',
    summary:
      'A lightweight, static-friendly React documentation portal designed to keep a structured record of personal and sanitized professional projects.',
    problem:
      'Project learnings, architectural decisions, and post-mortems were scattered across notes, local repos, and private docs.',
    solution:
      'Created a single typed catalog with search, category/stack filtering, and built-in confidentiality indicators to keep public documentation safe.',
    stack: ['React', 'TypeScript', 'Vite'],
    highlights: [
      'Zero backend required—version-controlled directly in Git.',
      'Explicit confidentiality tagging distinguishes public repos from NDA-safe summaries.',
    ],
    decisions: [
      {
        title: 'Typed Static Data Over External CMS',
        context:
          'An external CMS adds hosting overhead and friction when updating technical notes.',
        decision:
          'Store documentation as strongly typed TypeScript modules validated at build time.',
        outcome:
          'Instant local previews, zero runtime dependencies, and full Git history.',
      },
    ],
  },
  {
    id: 'dotfiles-neovim-workspace',
    title: 'Terminal-First Dev Environment',
    tagline:
      'Reproducible LazyVim + Tmux/Zellij configuration tailored for TypeScript, React, and backend workflows.',
    category: 'personal',
    status: 'active',
    confidentiality: 'public',
    period: '2023 - Present',
    role: 'Author',
    domain: 'Developer Productivity',
    summary:
      'Modular terminal workspace setup focused on fast navigation, LSP diagnostics, and keyboard-driven multitasking across repositories.',
    problem:
      'Switching machines or onboarding new environments required hours of manual editor and shell reconfiguration.',
    solution:
      'Structured modular Lua configs for LazyVim alongside declarative multiplexer layouts.',
    stack: ['Lua', 'LazyVim', 'Tmux', 'Zellij', 'Shell'],
    highlights: [
      'Consistent keybindings across macOS, Linux, and Windows/WSL.',
      'Sub-second editor startup with lazy-loaded language plugins.',
    ],
    decisions: [
      {
        title: 'Lazy-Loaded Language Tooling',
        context:
          'Loading every LSP and formatter at startup slowed down quick file edits.',
        decision:
          'Scoped LSPs and linters strictly to filetype triggers.',
        outcome:
          'Fast startup without sacrificing full IDE diagnostics when editing.',
      },
    ],
  },
];
