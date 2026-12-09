# CorpVerse — Architecture Decision Records (ADRs)

This document tracks all foundational architectural and technical decisions made in CorpVerse. All decisions recorded here are accepted and locked.

---

## Index of Decisions

- [ADR-001: Locked Core Technology Stack](#adr-001-locked-core-technology-stack)
- [ADR-002: Authoritative Backend & Advisory AI Model](#adr-002-authoritative-backend--advisory-ai-model)
- [ADR-003: AI Gateway, Provider Router, and Provider Adapters](#adr-003-ai-gateway-provider-router-and-provider-adapters)
- [ADR-004: Dual-Role Hierarchy Model](#adr-004-dual-role-hierarchy-model)
- [ADR-005: Double-Entry Immutable Ledger System for EXP and CorpCoin](#adr-005-double-entry-immutable-ledger-system-for-exp-and-corpcoin)
- [ADR-006: Centralized PlatformConfig (Zero Magic Numbers)](#adr-006-centralized-platformconfig-zero-magic-numbers)
- [ADR-007: MongoDB-Backed Asynchronous AI Job Queue](#adr-007-mongodb-backed-asynchronous-ai-job-queue)
- [ADR-008: GridFS Resume File Storage with Decoupled Analysis Records](#adr-008-gridfs-resume-file-storage-with-decoupled-analysis-records)
- [ADR-009: Unified Engine for Production Hiring and Admin Demo Mode](#adr-009-unified-engine-for-production-hiring-and-admin-demo-mode)
- [ADR-010: AI Provider Pool Isolation (DEMO Pool vs PIPELINE Pool)](#adr-010-ai-provider-pool-isolation-demo-pool-vs-pipeline-pool)
- [ADR-011: Strict TypeScript Across Monorepo](#adr-011-strict-typescript-across-monorepo)
- [ADR-012: npm Workspaces Monorepo Layout](#adr-012-npm-workspaces-monorepo-layout)
- [ADR-013: Vanilla CSS Design Tokens and CSS Modules](#adr-013-vanilla-css-design-tokens-and-css-modules)
- [ADR-014: React Context and Custom Hooks for Client State](#adr-014-react-context-and-custom-hooks-for-client-state)
- [ADR-015: Protected Routing via React Router](#adr-015-protected-routing-via-react-router)
- [ADR-016: In-Process MongoDB Worker Polling at 2-Second Cadence](#adr-016-in-process-mongodb-worker-polling-at-2-second-cadence)
- [ADR-017: Configurable Provider Model IDs in PlatformConfig](#adr-017-configurable-provider-model-ids-in-platformconfig)
- [ADR-018: ATS Evaluation Formula & Weights](#adr-018-ats-evaluation-formula--weights)
- [ADR-019: REST Architecture for Interview Communication](#adr-019-rest-architecture-for-interview-communication)
- [ADR-020: On-Demand Task Issuance and Deterministic Company Simulation](#adr-020-on-demand-task-issuance-and-deterministic-company-simulation)
- [ADR-021: Standardized Server Core Architecture and Uniform Error Format](#adr-021-standardized-server-core-architecture-and-uniform-error-format)
- [ADR-022: Versioned PlatformConfig Architecture and In-Memory Caching](#adr-022-versioned-platformconfig-architecture-and-in-memory-caching)
- [ADR-023: AI Provider Substitution — Groq API Replacing Grok API](#adr-023-ai-provider-substitution--groq-api-replacing-grok-api)
- [ADR-024: Append-Only Audit Logging and Double-Entry Economic Ledgers](#adr-024-append-only-audit-logging-and-double-entry-economic-ledgers)
- [ADR-025: Client Design System, Responsive App Shell, and Normalized API Client](#adr-025-client-design-system-responsive-app-shell-and-normalized-api-client)
- [ADR-026: User Registration, Argon2id Password Security, and Anti-Enumeration Verification Protocol](#adr-026-user-registration-argon2id-password-security-and-anti-enumeration-verification-protocol)
- [ADR-027: Session Management, Token Rotation, Reuse Detection, Brute-Force Lockout, and Authoritative Auth Middleware](#adr-027-session-management-token-rotation-reuse-detection-brute-force-lockout-and-authoritative-auth-middleware)
- [ADR-028: Candidate Profile Schema, Career Domain Selection, and Authoritative Role Activation](#adr-028-candidate-profile-schema-career-domain-selection-and-authoritative-role-activation)
- [ADR-029: AI Gateway Core Architecture, Normalized Types, Pool Isolation, and Zero Direct SDK Usage](#adr-029-ai-gateway-core-architecture-normalized-types-pool-isolation-and-zero-direct-sdk-usage)
- [ADR-030: Google Gemini Provider Adapter REST Protocol, Header Authentication, and Error Normalization](#adr-030-google-gemini-provider-adapter-rest-protocol-header-authentication-and-error-normalization)
- [ADR-031: OpenAI Provider Adapter Chat Completions Protocol, Bearer Authentication, and Structured Outputs](#adr-031-openai-provider-adapter-chat-completions-protocol-bearer-authentication-and-structured-outputs)
- [ADR-032: Groq Provider Adapter Chat Completions Protocol, Bearer Authentication, and Error Normalization](#adr-032-groq-provider-adapter-chat-completions-protocol-bearer-authentication-and-error-normalization)
- [ADR-033: AI Reliability Layer, Queue Model, Worker Atomic Claiming, and Provider Health Lifecycle](#adr-033-ai-reliability-layer-queue-model-worker-atomic-claiming-and-provider-health-lifecycle)
- [ADR-034: AI Manager Backend, Key Vault (AES-256-GCM), Two-Pool Configuration, and RBAC Separation](#adr-034-ai-manager-backend-key-vault-aes-256-gcm-two-pool-configuration-and-rbac-separation)
- [ADR-035: AI Operations Frontend Architecture, AI Manager Console, and Admin Health Telemetry](#adr-035-ai-operations-frontend-architecture-ai-manager-console-and-admin-health-telemetry)
- [ADR-037: Domains and Skills Catalogs, Admin Domain Management, Case-Insensitive Display Names, and Authoritative Onboarding State Transitions](#adr-037-domains-and-skills-catalogs-admin-domain-management-case-insensitive-display-names-and-authoritative-onboarding-state-transitions)
- [ADR-038: Gamified Learning Color System & Apple-Level Polish Tokens (Dark & Light)](#adr-038-gamified-learning-color-system--apple-level-polish-tokens-dark--light)
- [ADR-039: Native Vector Iconography, Illustrations & Apple Fluid Spring Animations](#adr-039-native-vector-iconography-illustrations--apple-fluid-spring-animations)
- [ADR-040: Resume Binary Storage in MongoDB GridFS, Magic-Byte Integrity Verification, and Archive & Preserve Lifecycle Policy](#adr-040-resume-binary-storage-in-mongodb-gridfs-magic-byte-integrity-verification-and-archive--preserve-lifecycle-policy)
- [ADR-041: Server-Side Text Extraction, AI Resume Parsing Pipeline, Zero-Fabrication Guardrails & Output Validation](#adr-041-server-side-text-extraction-ai-resume-parsing-pipeline-zero-fabrication-guardrails--output-validation)
- [ADR-042: Guided Candidate Profile Setup Flow, Resume Dropzone Ingestion, Polling Telemetry & Side-by-Side Review Screen](#adr-042-guided-candidate-profile-setup-flow-resume-dropzone-ingestion-polling-telemetry--side-by-side-review-screen)
- [ADR-043: Companies, Job Postings and Employee Roster Data Models, Startup Seeding and REST Operations](#adr-043-companies-job-postings-and-employee-roster-data-models-startup-seeding-and-rest-operations)
- [ADR-044: Enterprise Directory and Job Board Presentation Architecture, Domain & Seniority Filters, and Apply Quota UX](#adr-044-enterprise-directory-and-job-board-presentation-architecture-domain--seniority-filters-and-apply-quota-ux)
- [ADR-045: Job Application Data Model, Authoritative 8-Stage Pipeline State Machine, and Lifecycle REST APIs](#adr-045-job-application-data-model-authoritative-8-stage-pipeline-state-machine-and-lifecycle-rest-apis)
- [ADR-046: ATS Screening Evaluation Engine, Output Schema Enforcement & Authoritative Backend Decisions](#adr-046-ats-screening-evaluation-engine-output-schema-enforcement--authoritative-backend-decisions)
- [ADR-047: Dedicated Groq Resume Parsing Pipeline, Task-Specific Quota Isolation & Strict Schema Compliance](#adr-047-dedicated-groq-resume-parsing-pipeline-task-specific-quota-isolation--strict-schema-compliance)
- [ADR-048: Reusable Multi-Stage Chat Engine (SCREENING, ASSESSMENT, INTERVIEW)](#adr-048-reusable-multi-stage-chat-engine-screening-assessment-interview)
- [ADR-049: Final Review Multi-Stage Synthesis, Offer Negotiation Chat with Authoritative Clamping, and Atomic Acceptance Lifecycle](#adr-049-final-review-multi-stage-synthesis-offer-negotiation-chat-with-authoritative-clamping-and-atomic-acceptance-lifecycle)
- [ADR-050: Design Token Canonical Spacing Scale and CSS Variable Backward-Compatibility Aliasing](#adr-050-design-token-canonical-spacing-scale-and-css-variable-backward-compatibility-aliasing)
- [ADR-051: In-App Notification Foundation and Hiring Lifecycle Events Integration](#adr-051-in-app-notification-foundation-and-hiring-lifecycle-events-integration)
- [ADR-052: Admin Demo Hiring Simulator and Production State Isolation](#adr-052-admin-demo-hiring-simulator-and-production-state-isolation)
- [ADR-053: Hiring Journey Candidate Experience and Interactive Chat Interface](#adr-053-hiring-journey-candidate-experience-and-interactive-chat-interface)
- [ADR-054: Admin Demo Hiring Console Architecture](#adr-054-admin-demo-hiring-console-architecture)
- [ADR-055: Pure Level & EXP Engine, Strict Clamping, and Ledger Service Integration (TASK P7.1)](#adr-055-pure-level--exp-engine-strict-clamping-and-ledger-service-integration-task-p71)
- [ADR-056: Daily Tasks Data Model, Option A Difficulty Mapping, Lazy Idempotent Issuance, and WAITING_FOR_PROVIDER Fallback (TASK P7.2)](#adr-056-daily-tasks-data-model-option-a-difficulty-mapping-lazy-idempotent-issuance-and-waiting_for_provider-fallback-task-p72)
- [ADR-057: Google Gemini JSON Schema Sanitization, Model Synchronization, and Provider Health Auto-Recovery](#adr-057-google-gemini-json-schema-sanitization-model-synchronization-and-provider-health-auto-recovery)
- [ADR-058: Task Submissions, Strict AI Evaluation Protocol, Authoritative EXP Engine Awarding, and Idempotent Performance Aggregations (TASK P7.3)](#adr-058-task-submissions-strict-ai-evaluation-protocol-authoritative-exp-engine-awarding-and-idempotent-performance-aggregations-task-p73)
- [ADR-059: Discipline System, Cron-Free Warning Decay, Employment Reviews (Demotion vs Termination), Admin Force-Termination, and Permanent EXP Immobility (TASK P7.4)](#adr-059-discipline-system-cron-free-warning-decay-employment-reviews-demotion-vs-termination-admin-force-termination-and-permanent-exp-immobility-task-p74)
- [ADR-060: Deterministic Level Promotion Engine, Multi-Criteria Rules Matrix, Advisory AI Non-Deciding Boundary, and Real-Time Progression Progress Telemetry (TASK P7.5)](#adr-060-deterministic-level-promotion-engine-multi-criteria-rules-matrix-advisory-ai-non-deciding-boundary-and-real-time-progression-progress-telemetry-task-p75)
- [ADR-061: Employee Workplace Frontend Architecture, Task Execution Interface, Rubric Evaluation Breakdown, Promotion Telemetry & Immutable EXP Ledger (TASK P7.6)](#adr-061-employee-workplace-frontend-architecture-task-execution-interface-rubric-evaluation-breakdown-promotion-telemetry--immutable-exp-ledger-task-p76)
- [ADR-062: Founder Mode Unlock, Atomic Transaction Lifecycle, One-Time Starter Capital Grant, and Prior Employment Termination (TASK P8.1)](#adr-062-founder-mode-unlock-atomic-transaction-lifecycle-one-time-starter-capital-grant-and-prior-employment-termination-task-p81)
- [ADR-063: Founder Company Creation, AI Bot Store, and State Machine Transition to OPEN FOR HIRING (TASK P8.2)](#adr-063-founder-company-creation-ai-bot-store-and-state-machine-transition-to-open-for-hiring-task-p82)
- [ADR-073: Frontend Implementation of Leaderboards Position Highlight, Dedicated Notifications Center, Comprehensive Admin Console, and Typed Challenge Confirmations (TASK P9.5)](#adr-073-frontend-implementation-of-leaderboards-position-highlight-dedicated-notifications-center-comprehensive-admin-console-and-typed-challenge-confirmations-task-p95)
- [ADR-074: Security Hardening, NoSQL Injection Sanitization, CSRF Origin Verification, and Route Parameter Validation (TASK P10.1)](#adr-074-security-hardening-nosql-injection-sanitization-csrf-origin-verification-and-route-parameter-validation-task-p101)
- [ADR-075: End-to-End Testing Framework Selection (Playwright) and Full Lifecycle Integration Suite (TASK P10.2)](#adr-075-end-to-end-testing-framework-selection-playwright-and-full-lifecycle-integration-suite-task-p102)
- [ADR-084: Root Route Landing Navigation Overhaul & CSS Modules Animation Engine Hardening (TASK UI-ANIM.1)](#adr-084-root-route-landing-navigation-overhaul--css-modules-animation-engine-hardening-task-ui-anim1)
- [ADR-085: Multi-Instance AI Provider Architecture, Key Pooling & Zero-Downtime Failover](#adr-085-multi-instance-ai-provider-architecture-key-pooling--zero-downtime-failover)
- [ADR-086: Active-Active Load Balancing, Model Compatibility & Automated Self-Healing (TASK AI-OPS.2)](#adr-086-active-active-load-balancing-model-compatibility--automated-self-healing-task-ai-ops2)
- [ADR-087: Removal of Platform Overview and Role-Based Post-Login Navigation](#adr-087-removal-of-platform-overview-and-role-based-post-login-navigation)
- [ADR-096: Design System Cleanup, Fontsource Inter, and Strict Aesthetic Restraint (TASK PHASE 1)](#adr-096-design-system-cleanup-fontsource-inter-and-strict-aesthetic-restraint-task-phase-1)
- [ADR-097: Root Routing Architecture, Marketing Layout Separation, and Split-Screen Auth Experience (TASK PHASE 2)](#adr-097-root-routing-architecture-marketing-layout-separation-and-split-screen-auth-experience-task-phase-2)
- [ADR-098: Restrained Linear/Vercel Marketing Landing Page & Interactive Kernel Simulation Preview (TASK PHASE 3)](#adr-098-restrained-linearvercel-marketing-landing-page--interactive-kernel-simulation-preview-task-phase-3)
- [ADR-099: Motion Design System, Spring Transitions, and Universal Reduced-Motion Accessibility (TASK PHASE 4)](#adr-099-motion-design-system-spring-transitions-and-universal-reduced-motion-accessibility-task-phase-4)
- [ADR-100: WebGL Dynamic ASCII Background Integration for Marketing Landing Page (TASK PHASE 5)](#adr-100-webgl-dynamic-ascii-background-integration-for-marketing-landing-page-task-phase-5)
- [ADR-101: Comprehensive Product Polish Pass, Screen-by-Screen Aesthetic Audit, Emoji Elimination, and Tabular Numerics (TASK PHASE 5)](#adr-101-comprehensive-product-polish-pass-screen-by-screen-aesthetic-audit-emoji-elimination-and-tabular-numerics-task-phase-5)
- [ADR-111: Canonical React Bits <GradientASCII /> Defaults & Showcase Integration](#adr-111-canonical-react-bits-gradientascii--defaults--showcase-integration)
- [ADR-112: Marketing Navigation Simplification & Minimalist Topbar Layout](#adr-112-marketing-navigation-simplification--minimalist-topbar-layout)
- [ADR-113: Light (White) Theme Overhaul, Theme-Adaptive Hero Contrast, and ASCII Palettes](#adr-113-light-white-theme-overhaul-theme-adaptive-hero-contrast-and-ascii-palettes)
- [ADR-114: Multi-Port Localhost CORS & CSRF Origin Resolution](#adr-114-multi-port-localhost-cors--csrf-origin-resolution)
- [ADR-115: MengTo/Skills-Derived UI Polish, Operational AI Proof, ThinkingIndicator, Line Illustrations, and Offscreen Animation Pausing](#adr-115-mengtoskills-derived-ui-polish-operational-ai-proof-thinkingindicator-line-illustrations-and-offscreen-animation-pausing)
- [ADR-116: Production Deployment Hardening, Multi-Origin CORS/CSRF, Proxy-Safe ApiClient & Deployment Guide](#adr-116-production-deployment-hardening-multi-origin-corscsrf-proxy-safe-apiclient--deployment-guide)
- [ADR-117: Railway Deployment Configuration & Automatic Keep-Alive Architecture](#adr-117-railway-deployment-configuration--automatic-keep-alive-architecture)
- [ADR-118: Transparent Architectural Glass Landing Navbar & Section Compass](#adr-118-transparent-architectural-glass-landing-navbar--section-compass)

---

### ADR-001: Locked Core Technology Stack

- **Status:** ACCEPTED
- **Decision:** React (Vite) + Node.js (Express) + MongoDB (Mongoose) + GridFS + Zod + Argon2id.

### ADR-002: Authoritative Backend & Advisory AI Model

- **Status:** ACCEPTED
- **Decision:** Server is authoritative. AI recommends (0–100 scores); backend calculates, clamps, and mutates persistent state.

### ADR-003: AI Gateway, Provider Router, and Provider Adapters

- **Status:** ACCEPTED
- **Decision:** Three-tier AI Gateway pattern. Business logic never calls external vendor APIs directly.

### ADR-004: Dual-Role Hierarchy Model

- **Status:** ACCEPTED
- **Decision:** `careerRole` (`JOB_SEEKER`, `EMPLOYEE`, `FOUNDER`, `NONE`) and `platformRole` (`NONE`, `ADMIN`, `AI_MANAGER`) stored separately.

### ADR-005: Double-Entry Immutable Ledger System for EXP and CorpCoin

- **Status:** ACCEPTED
- **Decision:** Zero mutations without ledger records in `expTransactions` or `corpCoinTransactions`.

### ADR-006: Centralized PlatformConfig (Zero Magic Numbers)

- **Status:** ACCEPTED
- **Decision:** All gameplay values, thresholds, and limits reside in `PlatformConfig`.

### ADR-007: MongoDB-Backed Asynchronous AI Job Queue

- **Status:** ACCEPTED
- **Decision:** In-database `aiJobs` collection manages asynchronous and buffered operations without Redis.

### ADR-008: GridFS Resume File Storage with Decoupled Analysis Records

- **Status:** ACCEPTED
- **Decision:** Binary uploads streamed into GridFS. Separate documents: `resumes`, `resumeAnalyses`, `profiles`.

### ADR-009: Unified Engine for Production Hiring and Admin Demo Mode

- **Status:** ACCEPTED
- **Decision:** Admin Demo uses the identical production Hiring Engine pipeline.

### ADR-010: AI Provider Pool Isolation (DEMO Pool vs PIPELINE Pool)

- **Status:** ACCEPTED
- **Decision:** AI Gateway maintains separate provider pools with independent keys, quotas, and queues for `DEMO` vs `PIPELINE`.

### ADR-011: Strict TypeScript Across Monorepo

- **Status:** ACCEPTED (Decision D1)
- **Decision:** Enforce TypeScript with `"strict": true` across both frontend (`React + Vite`) and backend (`Node.js + Express`). No unnecessary `any`.

### ADR-012: npm Workspaces Monorepo Layout

- **Status:** ACCEPTED (Decision D2)
- **Decision:** Structure project as an npm workspaces monorepo with root workspaces `/server` (Node + Express) and `/client` (React + Vite). Shared definitions can be integrated either via workspace packages or direct internal imports.

### ADR-013: Vanilla CSS Design Tokens and CSS Modules

- **Status:** ACCEPTED (Decision D3)
- **Decision:** Global design tokens (`styles/tokens.css`, `styles/globals.css`, `styles/themes.css`) paired with component-scoped CSS Modules (`[Component].module.css`). No Tailwind in v1.

### ADR-014: React Context and Custom Hooks for Client State

- **Status:** ACCEPTED (Decision D4)
- **Decision:** Use React Context and custom hooks strictly for Auth, Session, Current user, and Theme. Server data remains server-controlled in MongoDB. No Redux.

### ADR-015: Protected Routing via React Router

- **Status:** ACCEPTED (Decision D5)
- **Decision:** Enforce React Router route guards based on dual permissions (`careerRole` and `platformRole`).

### ADR-016: In-Process MongoDB Worker Polling at 2-Second Cadence

- **Status:** ACCEPTED (Decision D6)
- **Decision:** Background queue runner polls MongoDB every 2 seconds with atomic job claiming (`findOneAndUpdate` on `PENDING`).

### ADR-017: Configurable Provider Model IDs in PlatformConfig

- **Status:** ACCEPTED (Decision D7)
- **Decision:** Do not freeze static model IDs into code. Model IDs for Gemini, OpenAI, and Groq are stored in `PlatformConfig` and configurable at runtime. Default provider priority: Gemini $\rightarrow$ OpenAI $\rightarrow$ Groq (max 3 retries per provider).

### ADR-018: ATS Evaluation Formula & Weights

- **Status:** ACCEPTED (Decision D8)
- **Decision:** ATS score range 0–100, passing threshold 70. Weights: Domain Relevance 40%, Technical Skill Match 35%, Projects/Experience 15%, Resume Clarity/Formatting 10%.

### ADR-019: REST Architecture for Interview Communication

- **Status:** ACCEPTED (Decision D9)
- **Decision:** Chat interview communication uses REST (`POST /applications/:id/interview/messages`). No WebSockets or streaming in v1 to ensure auditability and persistence.

### ADR-020: On-Demand Task Issuance and Deterministic Company Simulation

- **Status:** ACCEPTED (Decisions D10, D12, D17, D19)
- **Decision:**
  - Tasks generated on-demand when employee requests `GET /employee/tasks/today` (1 primary + 1 bonus).
  - Promotion requires EXP + completed task count + average score $\ge 70$ + active warnings $\le 1$.
  - Company simulation uses deterministic formulas:
    - $\text{dailyRevenue} = 100 + (\text{employeeCount} \times \text{averageProductivity} \times 5) + (\text{companyRating} \times 2)$
    - $\text{dailyExpenses} = 50 + (\text{employeeCount} \times 10) + (\text{botCount} \times 10)$
    - $\text{profit} = \text{revenue} - \text{expenses}$
  - Founder daily scenarios stored in dedicated `companyScenarios` collection (`ACTIVE`, `DECIDED`, `EXPIRED`).

### ADR-021: Standardized Server Core Architecture and Uniform Error Format

- **Status:** ACCEPTED
- **Decision:**
  - Express app factory (`createApp`) decoupled from HTTP listener (`server.ts`).
  - Strict Zod environment loading with fail-fast validation (`config/env.ts`).
  - Mongoose connection lifecycle with graceful process shutdown signals (`SIGINT`, `SIGTERM`).
  - Structured JSON logger with automated redaction of sensitive credentials (passwords, tokens, cookies, API keys).
  - Standardized JSON error response shape strictly matching Specification Section 31 (`{ success: false, error: { code, message, details } }`).
  - Generic Zod request validation middleware supporting async schemas across `body`, `query`, and `params`.
  - Security hardening with Helmet, CORS, JSON payload caps, IP rate limiting, and unique `x-request-id` tracking.
  - Health check endpoint at `GET /api/health` exposing service uptime and real-time database connection state.

### ADR-022: Versioned PlatformConfig Architecture and In-Memory Caching

- **Status:** ACCEPTED
- **Decision:**
  - `PlatformConfig` entity enforces zero magic numbers by serving all gameplay parameters, economic limits, ATS weights, provider models, and timeouts from a single authoritative source matching Specification Section 30 and 38.
  - Database schema (`platformConfigs` collection) enforces a single active configuration document using a MongoDB partial unique index on `{ isActive: 1 }` where `{ isActive: true }`.
  - Config updates archive previous records with `isActive: false`, increment `version`, insert a new document with `isActive: true`, and write an immutable audit log record via `IAuditService`.
  - `ConfigService` maintains an in-memory cached copy of the parsed configuration, providing zero-latency reads for business services with atomic invalidation on update.
  - Zod validation enforces boundary conditions: positive EXP/currency, positive task limits, `warningThreshold >= 1`, ATS weights summing to exactly 100, valid AI provider priorities, and security token expiration limits.

### ADR-023: AI Provider Substitution — Groq API Replacing Grok API

- **Status:** ACCEPTED
- **Decision:**
  - Replace xAI Grok with **Groq API** (Groq LPU Cloud) as the third supported AI provider alongside Google Gemini and OpenAI.
  - Server enum `AIProvider` is typed as `'gemini' | 'openai' | 'groq'`.
  - PlatformConfig schema and models track `groqModel` with default fallback `'configured-demo-groq-model'` and `'configured-pipeline-groq-model'`.
  - Server environment specifies `GROQ_API_KEY` with sensitive key logger redaction (`groq_api_key`).
  - Architecture specifications, priority lists (`['gemini', 'openai', 'groq']`), and future Phase 2 AI Gateway adapters align with Groq Cloud.

### ADR-024: Append-Only Audit Logging and Double-Entry Economic Ledgers

- **Status:** ACCEPTED
- **Decision:**
  - `AuditLog` model (`auditLogs` collection) is strictly append-only. Mongoose middleware pre-hooks reject `updateOne`, `updateMany`, `findOneAndUpdate`, `replaceOne`, `deleteOne`, `deleteMany`, `findOneAndDelete`, and mutating `save()` calls.
  - `AuditService.record()` provides the single entry point for recording audit events without any update or delete methods.
  - `ExpTransaction` (`expTransactions` collection) and `CorpCoinTransaction` (`corpCoinTransactions` collection) serve as immutable double-entry ledgers. Both models enforce Mongoose pre-hooks blocking update and delete operations.
  - `ExpService` executes atomic `$inc` updates on `users.totalExpCached` accompanied by an `expTransactions` entry. EXP is permanent career capital and can never decrease below zero.
  - `CorpCoinService` guarantees zero overdrawing by applying atomic conditional updates: `UserModel.findOneAndUpdate({ _id, corpCoinBalanceCached: { $gte: amount } }, { $inc: { corpCoinBalanceCached: -amount } })`. Race-condition concurrent debits are rejected with `BUSINESS_RULE_VIOLATION` (409) if the balance is insufficient.
  - Verification functions (`recomputeTotalExp`, `recomputeCorpCoinBalance`) aggregate historical ledger transactions via MongoDB aggregation pipelines (`$match`, `$group: { _id: null, total: { $sum: '$amount' } }`) and assert exact equality with the cached user balances.
  - Real `AuditService` is wired into `ConfigService` for production execution, while `IAuditService` interface permits lightweight stubs in unit tests.

### ADR-025: Client Design System, Responsive App Shell, and Normalized API Client

- **Status:** ACCEPTED
- **Decision:**
  - Client styling is implemented strictly with Vanilla CSS design tokens (`tokens.css`, `themes.css`, `globals.css`) and scoped CSS Modules (`[Component].module.css`) without external UI component libraries.
  - Dark theme is default with high-contrast cyber-corporate aesthetics (slate/indigo/cyan/emerald/gold/violet), toggleable to light theme via `ThemeContext` and persisted to `localStorage`.
  - Reusable UI component library created: `Button`, `Input`, `Card`, `Modal`, `Table`, `Badge`, `Toast` (with `ToastProvider`), `Spinner`, `EmptyState`, `ProgressBar`, `Tabs`.
  - Responsive `AppShell` combines sticky desktop Sidebar and collapsible mobile drawer (<1024px/768px/360px), Topbar with role switcher, balance pills, and theme toggle.
  - Route guards (`RoleRoute`, `ProtectedRoute`, `PublicOnlyRoute`) integrate with stub `AuthContext` supporting dual roles (`careerRole` and `platformRole`).
  - `ApiClient` wraps native `fetch` with base URL from environment and normalizes server responses and errors strictly according to Specification Section 31 into `ApiClientError`.

### ADR-026: User Registration, Argon2id Password Security, and Anti-Enumeration Verification Protocol

- **Status:** ACCEPTED
- **Decision:**
  - Password hashing is enforced using Argon2id (`argon2.argon2id`, memory cost 64 MB, time cost 3 iterations, 4 threads) via dedicated utility (`utils/password.ts`).
  - Input validation enforces password complexity: 8–128 characters, uppercase, lowercase, numeric, and special character required.
  - User model initializes uncompleted registrations with `careerRole: 'NONE'`, `platformRole: 'NONE'`, `status: 'ACTIVE'`, `emailVerified: false`, `onboardingStep: 'REGISTERED'`, and synchronized legacy fields (`totalExpCached`, `corpCoinBalanceCached`, `isEmailVerified`, `isSuspended`).
  - Single-use, expiring verification tokens (`EmailVerificationToken` model) store SHA-256 hashes of cryptographically random 32-byte hex strings with 24-hour expiration and `usedAt` replay protection.
  - Decoupled `IEmailService` provides `ConsoleEmailService` in dev/test (recording tokens in-memory and logging verification URLs) and `SmtpEmailService` via nodemailer in production.
  - Registration (`POST /api/auth/register`) and resend verification (`POST /api/auth/resend-verification`) enforce anti-enumeration per Spec Section 32: duplicate email registrations and resend requests for non-existent or verified emails return indistinguishable 200/201 success payloads, concealing account existence.
  - Endpoints are mounted at both `/api/auth` and `/api/v1/auth` with IP sliding-window rate limiters.

### ADR-027: Session Management, Token Rotation, Reuse Detection, Brute-Force Lockout, and Authoritative Auth Middleware

- **Status:** ACCEPTED
- **Decision:**
  - Short-lived Access JWTs (15 minutes, configurable via `PlatformConfig.security.accessTokenMinutes`) contain `{ userId, email, careerRole, platformRole }` signed with server `JWT_SECRET`.
  - Refresh tokens are cryptographically random 40-byte hex strings. Raw values exist only in client `httpOnly`, `Secure` (in prod), `SameSite: strict` (in prod) cookies; stored exclusively as SHA-256 hashes in MongoDB (`refreshTokens` collection) with `family` UUID tracking.
  - Token rotation: `POST /api/auth/refresh` marks the presented refresh token as `isRevoked: true` with `replacedByTokenHash` and issues a fresh rotated token in the same family with an updated cookie.
  - Replay / Reuse Detection: If a previously revoked refresh token is presented to `/refresh`, the entire session family is immediately revoked (`RefreshTokenModel.updateMany({ family }, { isRevoked: true })`), the cookie is cleared, and request rejected with 401.
  - Brute-Force Lockout: Failed login attempts increment `user.failedLoginAttempts`. After reaching `security.maxLoginAttempts` (default 5), `user.lockUntil` is set to `Date.now() + lockoutMinutes * 60 * 1000`. Login attempts during lockout are rejected with `423 ACCOUNT_LOCKED`. Generic error messages ("Invalid email or password") are returned on all failed password checks. Lockout counter resets to 0 upon successful authentication.
  - Authoritative `authenticateJwt` middleware validates Bearer token, fetches user document from MongoDB, and strictly rejects users with status `SUSPENDED` (403) or unverified email (403).
  - Client auth integration: `ApiClient` automatically injects `Authorization: Bearer <token>` when set; `AuthContext` provides real auth state, silent refresh on bootstrap, proactive token renewal, login, register, email verification, and cookie-clearing logout while preserving mock stubs for isolated component tests; dedicated responsive `LoginPage`, `RegisterPage`, and `VerifyEmailPage` replace P1.5 stubs.

### ADR-028: Candidate Profile Schema, Career Domain Selection, and Authoritative Role Activation

- **Status:** ACCEPTED
- **Decision:**
  - Profile entity (`profiles` collection) enforces unique 1-to-1 linkage with `users` collection via indexed `userId`.
  - Career domains locked to Specification Section 5 & 20: `'SOFTWARE_ENGINEERING' | 'CLOUD_ENGINEERING' | 'AI_ENGINEERING'`. Domain is selected during setup and immutable thereafter.
  - Mandatory fields: `displayName`, `domain`, and `skills` (non-empty array, 1-50 tags). Optional fields: `bio`, `githubUrl`, `linkedinUrl`, `portfolioUrl`, `projects`, `certifications`.
  - Endpoint `POST /api/profile/setup` executes authoritative state transition: upon successful profile insertion, user document is updated with `careerRole = 'JOB_SEEKER'` and `onboardingStep = 'PROFILE_COMPLETED'`.
  - Duplicate setup requests are rejected with `409 Conflict` (`BUSINESS_RULE_VIOLATION`).
  - Endpoint `GET /api/profile/domains` serves available domains and recommended skills metadata to power the client setup wizard.
  - Client wizard (`ProfileSetupPage.tsx`) provides 3-step guided flow: domain selector cards, dynamic skill tagger with suggested chips, and activation review. `RoleRoute` naturally redirects candidates with `careerRole: 'NONE'` accessing Job Seeker views to `/profile/setup`.

### ADR-029: AI Gateway Core Architecture, Normalized Types, Pool Isolation, and Zero Direct SDK Usage

- **Status:** ACCEPTED
- **Decision:**
  - Standardized internal AI data contracts: `AIRequest` (`taskType`, `systemInstruction`, `userInput`, `context`, `outputSchema`, `temperature`, `maxTokens`), `AIResponse` (`success`, `provider`, `model`, `requestId`, `content`, `structuredData`, `usage`, `latencyMs`), and `AIError` (`category`, `retryable`, `provider`, `details`).
  - Error normalization into 7 canonical categories: `TIMEOUT`, `RATE_LIMIT`, `PROVIDER_ERROR`, `UNAVAILABLE`, `NETWORK`, `AUTH_CONFIG`, and `INVALID_REQUEST`. Categories `TIMEOUT`, `RATE_LIMIT`, `PROVIDER_ERROR`, `UNAVAILABLE`, and `NETWORK` are marked retryable; `AUTH_CONFIG` and `INVALID_REQUEST` are non-retryable.
  - `IProviderAdapter` contract requiring `generate(request)` and `healthCheck()`.
  - `MockAdapter` provided for deterministic unit and integration testing with programmable errors, delays, structured responses, call histories, and health checks.
  - `ProviderRouter` maintains distinct priority queues and health states across isolated pools (`DEMO` and `PIPELINE`). Only providers in `DISABLED` state are skipped during selection.
  - `AIGateway` serves as the authoritative boundary: executes via highest-priority provider, times execution for `latencyMs`, generates gateway `requestId`, and validates structured output against JSON schema constraints using `validateAgainstSchema`.
  - Zero direct SDK rule enforced via automated architectural test (`Provider SDK Import Guard`), preventing direct imports of `@google/genai`, `openai`, or `groq-sdk` outside `server/src/ai/`.

### ADR-030: Google Gemini Provider Adapter REST Protocol, Header Authentication, and Error Normalization

- **Status:** ACCEPTED
- **Decision:**
  - Implemented `GeminiAdapter` implementing `ProviderAdapter` utilizing the Google Generative Language REST API (`v1beta/models/{model}:generateContent`) via native `fetch`, eliminating external SDK bundle dependencies and passing the SDK import guard.
  - Model ID is dynamically resolved via options/PlatformConfig (e.g., `gemini-2.5-flash`), never hardcoded.
  - API credentials are provided exclusively via the `x-goog-api-key` HTTP request header, completely preventing credential leakage in URL query parameters, proxy logs, and error strings.
  - Structured output is enforced via `generationConfig.responseMimeType = "application/json"` and `generationConfig.responseSchema = request.outputSchema`; responses are parsed into `structuredData`, and parse failures are mapped to `INVALID_REQUEST` AIError.
  - Token consumption is mapped from `usageMetadata` (`promptTokenCount`, `candidatesTokenCount`, `totalTokenCount`) into normalized `AIResponse.usage`.
  - Errors are normalized to canonical `AIErrorCategory` per Spec Section 21.1 / 33: 429 -> `RATE_LIMIT` (retryable), AbortError -> `TIMEOUT` (retryable), 500/502/504 -> `PROVIDER_ERROR` (retryable), 503 -> `UNAVAILABLE` (retryable), network drops -> `NETWORK` (retryable), 401/403 -> `AUTH_CONFIG` (non-retryable fast-fail), 400/404 -> `INVALID_REQUEST` (non-retryable fast-fail).
  - Lightweight `healthCheck()` verifies connectivity against `GET v1beta/models/{model}` without executing billable generation tokens.

### ADR-031: OpenAI Provider Adapter Chat Completions Protocol, Bearer Authentication, and Structured Outputs

- **Status:** ACCEPTED
- **Decision:**
  - Implemented `OpenAIAdapter` implementing `ProviderAdapter` using the OpenAI Chat Completions REST API (`POST https://api.openai.com/v1/chat/completions`) via native `fetch`, eliminating third-party SDK dependencies and passing the SDK import guard.
  - Model ID is dynamically resolved from configuration/options (e.g., `gpt-4o-mini`), never hardcoded.
  - API credentials are provided exclusively via standard `Authorization: Bearer <token>` HTTP header, never logged and never in URL query strings.
  - Structured output is enforced via `response_format: { type: "json_schema", json_schema: { name: "structured_response", strict: true, schema: outputSchema } }`; parsed into `structuredData`, with parse failures or empty content mapped to `INVALID_REQUEST` AIError.
  - Token consumption is mapped from `usage` (`prompt_tokens`, `completion_tokens`, `total_tokens`) into normalized `AIResponse.usage`.
  - Errors are normalized to canonical `AIErrorCategory` per Spec Section 21.1 / 33: 429 / `insufficient_quota` -> `RATE_LIMIT` (retryable), AbortError -> `TIMEOUT` (retryable), 500/502/504 -> `PROVIDER_ERROR` (retryable), 503 -> `UNAVAILABLE` (retryable), network drops -> `NETWORK` (retryable), 401/403 -> `AUTH_CONFIG` (non-retryable fast-fail), 400/404 -> `INVALID_REQUEST` (non-retryable fast-fail).
  - Lightweight `healthCheck()` verifies connectivity against `GET https://api.openai.com/v1/models/{model}` without consuming completion tokens.

### ADR-032: Groq Provider Adapter Chat Completions Protocol, Bearer Authentication, and Error Normalization

- **Status:** ACCEPTED
- **Decision:**
  - Implemented `GroqAdapter` implementing `ProviderAdapter` utilizing the Groq Chat Completions REST API (`POST https://api.groq.com/openai/v1/chat/completions`) via native `fetch`, eliminating third-party SDK dependencies (`groq-sdk`) and satisfying the automated architectural SDK import guard.
  - Model ID is dynamically configured via options/PlatformConfig (e.g., `llama-3.3-70b-versatile`), never hardcoded.
  - API credentials are provided exclusively via the `Authorization: Bearer <token>` HTTP header, never logged, and never included in URL query strings.
  - Structured output is enforced via `response_format: { type: "json_schema", json_schema: { name: "structured_response", strict: true, schema: outputSchema } }`; parsed into `structuredData`, with parse failures or empty content mapped to `INVALID_REQUEST` AIError.
  - Token consumption is mapped from `usage` (`prompt_tokens`, `completion_tokens`, `total_tokens`) into normalized `AIResponse.usage`.
  - Errors are normalized to canonical `AIErrorCategory` per Spec Section 21.1 / 33: 429 (`rate_limit_exceeded`) -> `RATE_LIMIT` (retryable), AbortError -> `TIMEOUT` (retryable), 500/502/504 -> `PROVIDER_ERROR` (retryable), 503 -> `UNAVAILABLE` (retryable), network drops -> `NETWORK` (retryable), 401/403 -> `AUTH_CONFIG` (non-retryable fast-fail), 400/404 -> `INVALID_REQUEST` (non-retryable fast-fail).
  - Lightweight `healthCheck()` verifies connectivity against `GET https://api.groq.com/openai/v1/models/{model}` without consuming completion tokens.

### ADR-033: AI Reliability Layer, Queue Model, Worker Atomic Claiming, and Provider Health Lifecycle

- **Status:** ACCEPTED
- **Decision:**
  - Standardized asynchronous AI job management in `aiJobs` collection (`AIJobModel`) with statuses `PENDING`, `PROCESSING`, `COMPLETED`, `FAILED`, `RETRYING`, `WAITING_FOR_PROVIDER`, and `CANCELLED`.
  - Added sparse unique index on `idempotencyKey` ensuring duplicate `AIGateway.submit()` calls return the existing `jobId` without creating duplicate queue documents.
  - Implemented in-process background `AIWorker` with atomic MongoDB claiming via `findOneAndUpdate` on `{ pool, $or: [{ status: 'PENDING' }, { status: 'RETRYING' }, { status: 'PROCESSING', lockedUntil: { $lt: now } }] }`, supporting crash recovery via leased worker locks (`lockedUntil`, `lockedBy`).
  - Enforced retry & fallback rules per Spec Section 21.1: up to 3 attempts per provider (from `PlatformConfig`), fallback to next priority provider on retryable transient errors (`TIMEOUT`, `RATE_LIMIT`, `PROVIDER_ERROR`, `UNAVAILABLE`, `NETWORK`).
  - Fast-fail non-retryable errors (`AUTH_CONFIG`, `INVALID_REQUEST`): immediately fails job (`FAILED`), sets provider to `DEGRADED`, and prevents cascading attempts to other providers.
  - Jobs in `WAITING_FOR_PROVIDER` hold safely when all providers fail; automatically resume without loss or duplication when any provider recovers (`checkAndResumeWaitingJobs`).
  - Implemented `HealthTracker` managing provider lifecycle states in `aiProviders` (`HEALTHY`, `DEGRADED`, `RATE_LIMITED`, `TEMPORARILY_FAILED`, `DISABLED`), logging telemetry to `aiRequests`, `aiResponses`, and `aiHealthLogs` with prompt truncation and strict credential protection.

### ADR-034: AI Manager Backend, Key Vault (AES-256-GCM), Two-Pool Configuration, and RBAC Separation

- **Status:** ACCEPTED
- **Decision:**
  - Role Separation: Implemented `requirePlatformRole` and `requireCareerRole` middleware. Provider mutation routes (`/api/ai-manager/providers/*`) are restricted strictly to `platformRole === 'AI_MANAGER'`. `ADMIN` is denied mutation access (403), but permitted read-only telemetry access (`/api/ai-manager/health`, `/api/ai-manager/usage`). Standard users (`NONE`) are rejected with 403 on all AI Manager endpoints. AI Managers cannot access Admin-only routes (`/api/admin/*` returns 403).
  - Key Vault & Secret Encryption: Provider API keys added or updated dynamically are encrypted using AES-256-GCM with a server-side master key (`AI_KEY_VAULT_SECRET`) before saving to `aiProviders.encryptedApiKey`. Decryption is performed strictly at runtime during provider adapter execution. Raw API keys are never returned by any endpoint and never logged; only masked strings preserving the last 4 characters (`sk-••••••••1234` or `••••••••1234`) are exposed via `maskedApiKey`. In Mongoose, `encryptedApiKey` is protected with `select: false` and explicitly deleted in `toJSON` transforms.
  - Two Pools (Decision D11): Segregated routing and configuration into `DEMO` pool (seeded from environment variables) and `PIPELINE` pool (managed dynamically in database by AI Manager).
  - Dynamic Routing & Provider Management: AI Manager can create, update, enable, disable, and delete providers, configure custom models, update rate and daily limits, trigger health test pings, and adjust priority orders. Updating priority immediately reorganizes routing order, and disabled providers are cleanly skipped during candidate selection.
  - Mandatory Audit Logging: Every provider mutation (creation, modification, enablement, disablement, deletion) mandates a `reason` parameter ($\ge 3$ characters) and records an immutable entry in `AuditLog` via `AuditService.record()` capturing actor, action, target entity, previous state, new state, and reason.

### ADR-035: AI Operations Frontend Architecture, AI Manager Console, and Admin Health Telemetry

- **Status:** ACCEPTED
- **Decision:**
  - Built dedicated AI Operations UI components and pages using Vanilla CSS design tokens (`AiOps.module.css`) matching the cyber-corporate aesthetic established in P1.5.
  - Implemented `AiManagerPage.tsx` mounted at `/ai-ops` strictly guarded for `platformRole === 'AI_MANAGER'`:
    - Pool switcher (`PIPELINE` vs `DEMO`).
    - Queue Depth meter and Waiting Jobs alert card displaying active asynchronous throughput (`depth`, `pending`, `processing`, `waitingForProvider`, `completed`, `failed`).
    - Dynamic priority reordering (Move Up / Move Down buttons) reflecting instant fallback precedence updates via `PATCH /api/ai-manager/providers/:id/priority`.
    - Modal workflows for Add Provider, Edit Configuration, Disable Provider, and Remove Provider with mandatory audit `reason` prompts.
    - Zero-token / low-cost test ping action (`POST /api/ai-manager/providers/:id/test`) with visual latency and status reporting.
    - Usage & failure telemetry bars with request volume, latency averages, and error counters.
    - Absolute credential masking: raw keys are never displayed or retrievable in the UI; form inputs use password masking, and backend responses only provide masked strings (`sk-••••••••1234`).
  - Implemented `AdminAiHealthPage.tsx` mounted at `/admin/ai-health` strictly guarded for `platformRole === 'ADMIN'`:
    - Read-only diagnostics dashboard with an amber Oversight Mode banner explaining AI Manager domain ownership.
    - Health and failure telemetry matrices across providers with real-time status badges (`HEALTHY`, `DEGRADED`, `RATE_LIMITED`, `TEMPORARILY_FAILED`, `DISABLED`).
    - Zero mutation actions or destructive controls exposed to Admin.
  - Built typed API client module `client/src/api/aiOps.ts` wrapping `/api/ai-manager/*` routes.
  - Updated App router (`App.tsx`) and Sidebar navigation (`Sidebar.tsx`) with proper role guards.
  - Enriched `GET /api/ai-manager/health-usage` with `queueStats` aggregated from `AIJobModel` to power real-time queue depth visualizations.

### ADR-036: Automated Seeding and Live Monitoring of DEMO Pool Providers from Environment Variables

- **Status:** ACCEPTED
- **Decision:**
  - Automated Startup Seeding: When the server boots and connects to MongoDB (`server/src/server.ts`), `AIManagerService.seedDemoPoolFromEnv()` inspects `GEMINI_API_KEY`, `OPENAI_API_KEY`, and `GROQ_API_KEY` defined in `server/.env`.
  - Idempotent Database Registration: For each present key, if no corresponding provider exists in the `aiProviders` collection for `pool: 'DEMO'`, a record is created with initial status `HEALTHY`, encrypted API key in the AES-256-GCM vault, masked API key (`sk-••••••••1234` or `••••••••1234`), default priorities (`gemini: 1`, `openai: 2`, `groq: 3`), and default model IDs (`gemini-2.5-flash`, `gpt-4o-mini`, `llama-3.3-70b-versatile`). Subsequent server restarts execute idempotently without duplicating entries.
  - Active Adapter Registration: Instantiates and registers corresponding provider adapters in `ProviderRouter` for the `DEMO` pool immediately upon boot and dynamically on-the-fly if missing during test pings, ensuring the AI Operations Console **Demo Pool (ENV)** tab provides immediate monitoring, live health status pills, test pings, and telemetry without requiring manual provider re-entry.

### ADR-037: Domains and Skills Catalogs, Admin Domain Management, Case-Insensitive Display Names, and Authoritative Onboarding State Transitions

- **Status:** ACCEPTED
- **Decision:**
  - **Domains & Skills Collections:** Stored in separate MongoDB collections `domains` (Spec Section 20, Collection 5) and `skills` (Collection 6). The `domains` collection is seeded on boot idempotently with exactly the 3 v1 domains (`SOFTWARE_ENGINEERING`, `CLOUD_ENGINEERING`, `AI_ENGINEERING`). Skills are seeded with domain associations and queryable via `GET /api/skills?domainCode=...`.
  - **Admin Domain CRUD:** Protected by `authenticateJwt` and `requirePlatformRole('ADMIN')`. Supports creation (`POST /api/admin/domains`), querying, updates (`PATCH /api/admin/domains/:id`), and deactivation (`DELETE /api/admin/domains/:id`). All administrative domain mutations write immutable records to `auditLogs` with mandatory justification reasons.
  - **Decoupled Profiles & Case-Insensitive Display Names:** The `profiles` collection (Collection 2) maintains a strict 1-to-1 linkage via indexed `userId`. Case-insensitive uniqueness for `displayName` is enforced via MongoDB collation index (`{ locale: 'en', strength: 2 }`) and regex validation in `ProfileService.isDisplayNameAvailable()`, rejecting collisions (e.g. "Elena Rostova" vs "elena rostova") with 409 Conflict.
  - **Onboarding Step Tracking:** Candidates advance through explicit sequential onboarding stages: `EMAIL_VERIFIED` $\rightarrow$ `NAME` $\rightarrow$ `DOMAIN` $\rightarrow$ `SKILLS` $\rightarrow$ `RESUME` $\rightarrow$ `REVIEW` $\rightarrow$ `COMPLETE` via `PATCH /api/profile/step`.
  - **Mandatory vs Optional Field Enforcement:** Per Spec Section 5.1, `displayName`, `domain`, and `skills` (at least 1) are mandatory. All links (`githubUrl`, `linkedinUrl`, `portfolioUrl`), `bio`, `projects`, `certifications`, and `resumeId` are strictly optional. Candidates can complete onboarding without supplying optional fields.
  - **Authoritative Single-Method Role Transition:** Promotion to `careerRole = 'JOB_SEEKER'` happens exclusively within the single backend service method `completeOnboarding()` upon validating mandatory fields. Any client request attempting to supply or mutate `careerRole` (via `POST /api/profile/setup`, `PUT /api/profile/me`, or `PATCH /api/profile/step`) is strictly stripped and ignored.

### ADR-038: Gamified Learning Color System & Apple-Level Polish Tokens (Dark & Light)

- **Status:** ACCEPTED
- **Context:** The frontend required an evolution toward a modern, unique gamified design language with Apple-level visual polishing, continuous squircle curvature, specular glass highlights, and fatigue-free contrast across both dark and light display modes.
- **Decision:**
  - Adopted the 6-swatch Gamified Learning canonical color palette:
    - `#EFF4F8` (_Child of Light_): Light mode canvas and dark mode primary text.
    - `#C5D0CF` (_Winter Garden_): Soft sage/frosted sea-glass for borders, badge highlights, and secondary text in dark mode.
    - `#A1A19C` (_Charon_): Mineral slate/neutral stone for dividers and muted elements.
    - `#706255` (_Smokehouse_): Warm roasted mocha for grounding brand accents, tags, and gamified badges.
    - `#273E41` (_Cascades_): Hero Nordic pine spruce teal anchor for primary brand ramps, high-contrast actions, and focus states.
    - `#020101` (_Vantablack_): Absolute obsidian black for crisp light mode text and deep dark mode foundation.
  - Implemented Apple-grade design system refinements in `client/src/styles/tokens.css` and `themes.css`:
    - SF Pro / Inter typography stack with tighter tracking (`-0.01em` to `-0.02em`) and enhanced font rendering.
    - Multi-stop diffused ambient + key shadows avoiding harsh single-drop shadows.
    - Specular glass top highlights (`inset 0 1px 0 rgba(255, 255, 255, ...)`) across cards, modals, and buttons.
    - Apple squircle corner radii (`--cv-radius-md: 10px`, `--cv-radius-lg: 16px`, `--cv-radius-xl: 22px`, `--cv-radius-2xl: 30px`).
    - Smooth Apple spring curve transitions (`cubic-bezier(0.16, 1, 0.3, 1)`).
    - Slim discrete scrollbars with smooth rounded thumbs and customized non-jarring text selection highlights.

### ADR-039: Native Vector Iconography, Illustrations & Apple Fluid Spring Animations

- **Status:** ACCEPTED
- **Context:** System emojis (`✨`, `🏆`, `💼`, `📋`, `🏢`, `⚡`, `🚀`, `🤖`, `🪙`, `☀️`, `🌙`, etc.) suffered from operating-system fragmentation, visual inconsistency, and lack of thematic harmony with the Gamified Learning palette. An Apple-grade vector icon and animation system was required to replace all emojis across navigation, economic pills, action buttons, onboarding wizards, and empty states.
- **Decision:**
  - Implemented a zero-dependency native SVG icon and vector illustration library (`client/src/components/ui/Icon/Icon.tsx`):
    - 24×24 pixel-grid vector symbols: `BriefcaseIcon`, `ClipboardListIcon`, `BuildingIcon`, `ZapIcon`, `TrophyIcon`, `SparklesIcon`, `RocketIcon`, `BotIcon`, `ShieldCheckIcon`, `BrainCircuitIcon`, `CoinIcon`, `SunIcon`, `MoonIcon`, `BarChartIcon`, `FolderEmptyIcon`, `MenuIcon`, `CloseIcon`, `CheckIcon`, `ActivityIcon`, `LaptopIcon`, and `CloudIcon`.
    - Dynamic sizing, theme-reactive `currentColor` binding, and smooth SVG hover micro-interactions.
    - Vector Illustrations: `EmptyApplicationIllustration` (layered frosted desk document with soft teal shadows) and `FounderBadgeIllustration` (3D squircle metallic badge with golden amber laurel and Cascades spruce sheen).
  - Implemented Apple Fluid Spring Animations in `client/src/styles/globals.css`:
    - `@keyframes cv-spring-press`: Tactile spring compression on button and control clicks (`scale(0.96) -> scale(1)`).
    - `@keyframes cv-float-ambient`: Gentle ambient floating animation (`.cv-float`).
    - `.cv-spring-interactive`: Interactive hover elevate and active scale spring transform utility.
  - Replaced all emojis in [Sidebar.tsx](file:///Users/trushargpatel/Downloads/IT/SEM%20-%207/SGP/CV/client/src/components/layout/Sidebar.tsx), [Topbar.tsx](file:///Users/trushargpatel/Downloads/IT/SEM%20-%207/SGP/CV/client/src/components/layout/Topbar.tsx), [EmptyState.tsx](file:///Users/trushargpatel/Downloads/IT/SEM%20-%207/SGP/CV/client/src/components/ui/EmptyState/EmptyState.tsx), [ProfileSetupPage.tsx](file:///Users/trushargpatel/Downloads/IT/SEM%20-%207/SGP/CV/client/src/pages/ProfileSetupPage.tsx), and [ShowcasePage.tsx](file:///Users/trushargpatel/Downloads/IT/SEM%20-%207/SGP/CV/client/src/pages/ShowcasePage.tsx).

### ADR-040: Resume Binary Storage in MongoDB GridFS, Magic-Byte Integrity Verification, and Archive & Preserve Lifecycle Policy

- **Status:** ACCEPTED
- **Context:** Candidate resume documents represent core simulation artifacts used for ATS screening, conversational AI interviews, and skill verification. Files must be verified at the binary level, stored in MongoDB GridFS, protected by strict download authorization, and governed by an explicit replace/delete policy.
- **Decision:**
  - **Storage Subsystem:** Raw binary files are stored in MongoDB GridFS using bucket `resumes` (`resumes.files` and `resumes.chunks`), with metadata stored in the `resumes` collection (`ResumeFile` model) referencing `gridFsFileId`, `userId`, `filename`, `mimeType`, `sizeBytes`, `sha256`, and `status`.
  - **Magic-Byte & Content Validation:** File extensions and client MIME headers are strictly untrusted. The backend inspects binary magic bytes (`%PDF-` for PDF, `PK\x03\x04` with OOXML parts for DOCX). Corrupted files missing end-of-file markers (`%%EOF` for PDF, EOCD `PK\x05\x06` for DOCX) are rejected with HTTP 400 (`CORRUPT_FILE`). Password-protected/encrypted files (PDF `/Encrypt` dictionaries, DOCX zip encryption flags or OLE `EncryptedPackage`) are rejected with HTTP 400 (`PASSWORD_PROTECTED_FILE`). Oversized files exceeding `PlatformConfig.security.resumeMaxSizeBytes` (default 10 MB) are rejected with HTTP 413.
  - **Filename Sanitization:** All incoming filenames are stripped of path traversal patterns (`..`, `/`, `\`), quotes, and special characters, retaining only `[a-zA-Z0-9_\-.]` and appending the verified canonical extension (`.pdf` or `.docx`).
  - **Archive & Preserve Lifecycle Policy:** When a candidate uploads a new resume, previous `ResumeFile` records for that user are marked `status: 'ARCHIVED'`. The underlying GridFS binary files are preserved to maintain an immutable audit trail and historical record for prior job applications. The active candidate profile (`profile.resumeId`) is updated to the newest resume ID.
  - **Streamed Download Authorization:** Streamed downloads (`GET /api/profile/resume/:id/download`) are restricted strictly to the document owner (`userId`) and users with `platformRole === 'ADMIN'`. Non-owners receive HTTP 403 `AUTHORIZATION_ERROR`, and unauthenticated requests receive HTTP 401 `AUTHENTICATION_ERROR`.

### ADR-041: Server-Side Text Extraction, AI Resume Parsing Pipeline, Zero-Fabrication Guardrails & Output Validation

- **Status:** ACCEPTED
- **Context:** Following binary resume upload and GridFS ingestion, raw candidate resumes must be transformed into structured profile data (contact, technical skills, employment history, education, certifications, and domain classification) to power automated ATS screening and dynamic AI interviews. Scanned image PDFs without text layers and LLM hallucination risks necessitate strict safeguards against data fabrication.
- **Decision:**
  - **Verified Extraction Engine:** Integrated verified npm packages `pdf-parse` (v2.4.5) for PDF text streams and `mammoth` (v1.13.0) for DOCX OpenXML payloads in `TextExtractionService`. Pagination artifacts (e.g., `-- 1 of 1 --`) and excess whitespace are normalized.
  - **Scanned PDF & Blank Detection:** Enforced an alphanumeric character threshold of 40 characters. Documents yielding fewer than 40 alphanumeric characters are immediately flagged as `status: 'SCANNED_UNREADABLE'` with `failureReason: 'SCANNED_PDF_NO_TEXT'`. The system strictly halts further pipeline execution, avoiding any AI calls and preventing synthetic or fabricated information from entering candidate records.
  - **Zero-Fabrication Prompting:** Engineered a strict system instruction explicitly forbidding the LLM from inventing, assuming, inferring, or extrapolating candidate details. Any attribute missing from the source text must be omitted or returned as null/empty.
  - **Strict Zod Output Validation:** Implemented canonical Zod schema `resumeAnalysisOutputSchema` validating all extracted attributes (name, contact, skills, education, experience, projects, certifications, domain classification clamped to `CAREER_DOMAINS`, and non-negative years of experience).
  - **Queue Retry Integration & Zero-Dirty-Data Guarantee:** Enhanced `AIWorker` with a task validator hook. If LLM output fails Zod validation, `AIWorker` throws a retryable `PROVIDER_ERROR`, incrementing attempts and triggering provider retries (up to 3 attempts) or fallback priority cascading. Unvalidated or malformed AI data is never written to `resumeAnalyses`.
  - **Decoupled Collection 4 Model:** Stored parsed results in `ResumeAnalysis` (`resumeAnalyses` collection) referencing `resumeId` and `userId`. Upon successful completion, the candidate's `Profile.resumeAnalysisId` is automatically linked.
  - **Secure Telemetry & Results Endpoints:** Exposed `GET /api/profile/resume/analysis` (caller's active resume analysis) and `GET /api/profile/resume/:id/analysis` (by resume ID). Restricted strictly to document owner and users with `platformRole === 'ADMIN'`. Returns clear status representations (`PENDING`, `PROCESSING`, `COMPLETED`, `FAILED`, `SCANNED_UNREADABLE`, and `WAITING_FOR_PROVIDER`).

### ADR-042: Guided Candidate Profile Setup Flow, Resume Dropzone Ingestion, Polling Telemetry & Side-by-Side Review Screen

- **Status:** ACCEPTED
- **Context:** Spec Sections 4, 5, 28 mandate a guided multi-step candidate onboarding flow in the React frontend. Candidates must verify their email, register a unique display name, select from the 3 canonical engineering tracks, tag technical competencies, drag-and-drop their resume for GridFS upload, observe AI Gateway analysis progress, compare their entered profile data against AI-extracted resume records in a side-by-side review screen, and complete profile activation. Page refresh must seamlessly resume from the saved backend step.
- **Decision:**
  - **Sequential Step Model with Backend Invariant Parity:** Configured 6 onboarding steps matching the authoritative backend progression (`NAME` -> `DOMAIN` -> `SKILLS` -> `RESUME` -> `ANALYSIS` -> `REVIEW` -> `COMPLETE` / Celebration). Backward navigation across reached steps is permitted, while forward jumps beyond the current step are strictly disabled.
  - **State Restoration on Mount:** On initial page load, `ProfileSetupPage` executes a single restoration lifecycle (`hasRestoredRef`) calling `onboardingApi.getProfile()` to prefill form fields and mapping `user.onboardingStep` to the appropriate active step (e.g., `DOMAIN` resumes at Skills, `RESUME` resumes at Analysis/Review).
  - **Unverified Email Notification:** Displayed an amber warning banner if `user.emailVerified === false`, providing a one-click resend trigger calling `POST /api/auth/resend-verification` and displaying simulation dev links.
  - **Client-Side File Validation & Progress Telemetry:** Implemented drag-and-drop and file-picker dropzone accepting only `.pdf` and `.docx` within the 10 MB limit. Streaming progress is visualized using `ProgressBar`.
  - **Asynchronous Analysis Polling & Queue State Handling:** While on Step 5, the client polls `GET /api/profile/resume/analysis` at a 2-second interval. It handles all states: `WAITING_FOR_PROVIDER` (informational queue banner), `SCANNED_UNREADABLE` (advisory warning with manual progression option), `FAILED` (retry or re-upload options), and `COMPLETED` (automatic progression to Review).
  - **Side-by-Side Review Comparison:** Rendered a two-column responsive grid contrasting candidate-entered profile data (left) with AI-extracted entities from `ResumeAnalysis` (right), including contact details, domain classification, experience years, skills, education, and work history. All optional fields (bio, GitHub, LinkedIn, portfolio) are explicitly marked with `(Optional)` tags.
  - **Authoritative Activation:** Clicking "Create Profile & Activate Role" calls `onboardingApi.updateStep({ step: 'REVIEW', ... })` followed by `onboardingApi.completeOnboarding()`, which authoritatively sets `careerRole: 'JOB_SEEKER'` and `onboardingStep: 'COMPLETE'`, followed by session refresh and celebratory activation view.

### ADR-043: Companies, Job Postings and Employee Roster Data Models, Startup Seeding and REST Operations

- **Status:** ACCEPTED
- **Context:** Spec Section 6 and Decision D13 require modelling `Company`, `CompanyJob`, and `CompanyEmployee` entities, startup seeding of 3 PLATFORM companies using the PIPELINE AI provider pool, public querying and filtering of companies and open jobs, and admin-only mutation endpoints with append-only audit logging. Applications and founder company lifecycles remain strictly out of scope for P5.1.
- **Decision:**
  - **Data Models:**
    - `Company` (`companies` collection): `type` ('PLATFORM' | 'FOUNDER'), `isPlatformCompany` (boolean synchronized pre-save), `ownerId` (nullable, null for PLATFORM, ObjectId for FOUNDER), `name` (unique index), `domainsHired` (array of `CareerDomain`), `status` ('ACTIVE' | 'BANKRUPT' | 'SUSPENDED'), `ratings` (`overall`, `culture`, `workLife`, `technicalExcellence`, `reviewCount`), `companyRating` (mirrored bidirectionally with `ratings.overall`), `employeeCount`, `maxEmployees` (seeded from `PlatformConfig.company.maxEmployees`), `financialHealth` (default 0 for platform companies), `aiProviderPool: 'PIPELINE'`.
    - `CompanyJob` (`companyJobs` collection): `companyId`, `domain` (`CareerDomain`), level range (`minLevel`, `maxLevel` clamped 1-10), `title`, `description`, `requiredSkills`, `openings`, `status` ('OPEN' | 'CLOSED'), `isOpen` (boolean synchronized pre-save). Compound indexes on `(companyId, status)`, `(domain, status)`, and `(minLevel, maxLevel)`.
    - `CompanyEmployee` (`companyEmployees` collection): `userId`, `companyId`, `domain`, `level`, `positionTitle` (synchronized with canonical career level title), `status` ('ACTIVE' | 'TERMINATED' | 'DEMOTED' | 'UNDER_REVIEW'), `history` array recording timestamps, previous/new status, and reason, `startedAt`, `endedAt`. Compound index on `(companyId, status)` and `(userId, status)`.
  - **Startup Seeding (D13 Approved Baseline):**
    - Idempotently configured and seeded 3 PLATFORM companies on server bootstrap via `CompanyService.seedPlatformCompanies()`:
      1. `Nexus Enterprise Systems`: High-throughput enterprise backends, cloud workflows, and automated reasoning pipelines (`SOFTWARE_ENGINEERING`, `CLOUD_ENGINEERING`, `AI_ENGINEERING`).
      2. `CloudScale Infrastructure`: Distributed multi-cloud orchestration, site reliability engineering, and MLOps platforms (`CLOUD_ENGINEERING`, `SOFTWARE_ENGINEERING`, `AI_ENGINEERING`).
      3. `Synthetix AI Labs`: Next-generation generative agents, deep learning pipelines, and autonomous tooling (`AI_ENGINEERING`, `SOFTWARE_ENGINEERING`, `CLOUD_ENGINEERING`).
    - Seeded at least 1 active job per hired domain for each platform company with level range, required skills, and openings.
    - Seeding is strictly idempotent: existing records are checked by company name and job title before insert.
  - **Public & Admin REST APIs:**
    - Public: `GET /api/companies`, `GET /api/companies/:id`, `GET /api/jobs` (with domain, minLevel, maxLevel, keyword search filters), `GET /api/jobs/:id`.
    - Admin mutations: `POST /api/admin/companies`, `PATCH /api/admin/companies/:id`, `POST /api/admin/jobs`, `PATCH /api/admin/jobs/:id`, `DELETE /api/admin/jobs/:id`.
    - Protected by `authenticateJwt` and `requirePlatformRole('ADMIN')`.
    - Every admin mutation requires an explicit `reason` string (min 10 characters) and creates an immutable audit record via `AuditService.record()` with action `ADMIN_MUTATION`.

### ADR-044: Enterprise Directory and Job Board Presentation Architecture, Domain & Seniority Filters, and Apply Quota UX

- **Status:** ACCEPTED
- **Context:** Following the implementation of backend company and job models and REST APIs in TASK P5.1, the frontend presentation layer requires polished, responsive views allowing candidates to explore enterprise organizations, review company profiles and culture ratings, filter job openings by engineering track and seniority level, inspect detailed position requirements, and view application quota states ahead of the full application engine in Phase 6.1.
- **Decision:**
  - **Client API Layer (`client/src/api/career.ts`):** Implemented strongly typed API client methods (`careerApi.getCompanies`, `careerApi.getCompany`, `careerApi.getJobs`, `careerApi.getJob`) wrapping public backend endpoints with query parameter serializations for search keywords, domain chips, and level ranges.
  - **Enterprise Directory (`/companies`):** Built `CompaniesPage.tsx` displaying cards with enterprise name, type badge (`Platform Enterprise` vs `Founder Startup`), domain tags (`Software`, `Cloud`, `AI & ML`), employee capacity (`employeeCount / maxEmployees`), overall rating (`★ 4.8 / 5.0`), and open positions badge. Includes responsive search and domain filter chips.
  - **Enterprise Profile Detail (`/companies/:id`):** Built `CompanyDetailPage.tsx` featuring an executive overview banner, multi-dimensional rating breakdown (Overall, Culture, Work-Life, Technical Excellence), employee count, and live list of open job requisitions linking directly to job details.
  - **Job Board & Filter Controls (`/jobs`):** Built `JobsPage.tsx` with keyword search, career domain filter chips, seniority level range dropdown (Junior L1-L3, Mid L4-L6, Senior & Lead L7-L10), and position cards displaying role title, employer name, level badge, openings count, and required skills chips.
  - **Position Detail & Application Quota UX (`/jobs/:id`):** Built `JobDetailPage.tsx` providing full role description, required technical competencies, progression and rewards summary, company profile card, and an **Apply Section**:
    - Displays active application quota indicator (`0 / 5 Active Applications`, conforming to `PlatformConfig.applications.maxActive`).
    - Prominent `Apply for Position` button explicitly set to `disabled={true}` with informational note stating application submission unlocks in Phase 6.1.
  - **Design System Polish & Responsive Behavior:** Utilized Gamified Learning design tokens, Apple squircle borders, native SVG icons (`SearchIcon`, `StarIcon`, `UsersIcon`, `ChevronRightIcon`), and responsive grid layouts tested across mobile, tablet, and desktop viewports.

### ADR-045: Job Applications Data Model, Single Authoritative State Machine & Lifecycle Endpoints

- **Status:** ACCEPTED
- **Context:** Spec Section 7, 26 Collection 11, and 27.4 define the 8-stage hiring pipeline, max 5 active applications per candidate, and terminal states. An authoritative state machine module was needed to ensure all transitions follow strict linear progression, forbid illegal state jumps, maintain immutable stage history records, and enforce mode-agnostic (`PRODUCTION` vs `DEMO`) and company-agnostic operations without separate code paths.
- **Decision:**
  - **Data Model (`ApplicationModel` in `applications` collection):**
    - Fields: `userId`, `jobId`, `companyId`, `mode` (`'PRODUCTION' | 'DEMO'`, default `'PRODUCTION'`), `currentStage` (`ApplicationStage`, default `'APPLIED'`), `status` (`ApplicationStatus`, default `'ACTIVE'`), `resumeAnalysisId`, `resumeAnalysisSnapshot` (immutable copy of skills, domain, education, projects, certifications at application time), `stageHistory` array (`stage`, `enteredAt`, `exitedAt`, `result`), `atsScore`, `atsBreakdown`, `atsFeedback`, `interviewScore`, `rejectionReason`, `withdrawalReason`, `expiryReason`, timestamps.
    - Compound indexes: `{ userId: 1, status: 1 }` (for fast quota counting), `{ userId: 1, jobId: 1, status: 1 }` (for uniqueness on active applications), `{ companyId: 1, currentStage: 1 }`, `{ jobId: 1, status: 1 }`.
  - **Single Authoritative State Machine (`ApplicationStateMachine`):**
    - Implemented `server/src/services/career/applicationStateMachine.ts` through which all stage and status changes must execute.
    - Allowed linear forward transitions: `APPLIED` -> `ATS_SCREENING` -> `SCREENING` -> `ASSESSMENT` -> `INTERVIEW` -> `FINAL_REVIEW` -> `OFFER` -> `ACCEPTED`.
    - Allowed terminal transitions:
      - `REJECTED`: permitted from any non-terminal stage.
      - `WITHDRAWN`: permitted from any non-terminal stage upon candidate action.
      - `EXPIRED`: permitted from any non-terminal stage upon staleness.
      - `ACCEPTED`: only permitted from `OFFER` stage upon candidate acceptance.
    - Strictly throws on: any transition from terminal status (`REJECTED`, `WITHDRAWN`, `EXPIRED`, `ACCEPTED`), stage skipping (e.g. `APPLIED` -> `SCREENING`), backward transitions, self-transitions without status change, and invalid stage/status inputs.
    - Authoritatively maintains `stageHistory`, timestamping `exitedAt` on preceding open entries and recording transition outcomes.
  - **Service & REST APIs:**
    - `POST /api/applications`: Requires `careerRole === 'JOB_SEEKER'`, completed profile, completed `ResumeAnalysis`, checks active applications $< 5$ (`PlatformConfig.applications.maxActive`), rejects duplicate active application for same job (409 Conflict), checks job is `OPEN` and company is `ACTIVE`.
    - `POST /api/applications/:id/withdraw`: Transitions active application to `WITHDRAWN`, releasing the candidate's active application quota.
    - `GET /api/applications` and `GET /api/applications/:id`: Query and retrieve application details with populated company and job references.
    - `runApplicationExpiryJob` / `expireStaleApplications(staleDays)`: Background job discovering stale active applications older than cutoff date and marking them `EXPIRED`.

### ADR-046: ATS Screening Evaluation Engine, Output Schema Enforcement & Authoritative Backend Decisions

- **Status:** ACCEPTED
- **Context:** Spec Sections 7, 8, 26 (Collections 15 & 16), and 27.4 mandate the ATS Screening stage. A dedicated AI job (`ATS_SCREEN` / `ATS_EVALUATION`) must be submitted with contextual grounding referencing the candidate's verified resume and profile. Crucially, per Architecture Principles, AI only recommends (PASS/FAIL) while backend authoritatively decides progression using `PlatformConfig.ats.passingScore` (default 70). Rejections must store actionable, grounded feedback in `feedbacks`, and all evaluations must be recorded in `evaluations`.
- **Decision:**
  - **AI Task Type & Strict Schema:** Added `ATS_SCREEN` to `AITaskType` and `AI_TASK_TYPES` in `server/src/ai/types.ts`. Created `atsScreeningOutputSchema` and `atsScreeningJsonSchema` enforcing strict fields: `matchScore` (0-100), `matchedSkills`, `missingSkills`, `strengths` (min 1, grounded in resume), `weaknesses`, `improvementSuggestions` (min 1), and `recommendation` (`PASS` | `FAIL`).
  - **Models (`evaluations` & `feedbacks`):**
    - `EvaluationModel` (`evaluations` collection per Spec 26.15): `applicationId`, `stage: 'ATS_SCREENING'`, `score` (0-100), `scoreBreakdown`, `summary`, indexed on `{ applicationId: 1, stage: 1 }`.
    - `FeedbackModel` (`feedbacks` collection per Spec 26.16): `applicationId`, `userId`, `rejectionStage: 'ATS_SCREENING'`, `strengths`, `weaknesses`, `actionableSuggestions`, indexed on `{ applicationId: 1 }`, `{ userId: 1 }`.
    - `ApplicationModel`: Added `aiJobId` reference to track the associated AIJob.
  - **Authoritative Backend Decision:**
    - Loads `passingScore` from `configService.getAtsConfig()` (default 70).
    - Clamps `matchScore` to `0..100`.
    - `isPassing = clampedScore >= passingScore`. The backend decision overrides the AI's `recommendation`.
    - If `isPassing`: advances stage to `SCREENING` via `ApplicationStateMachine.advanceStage`, sets `application.atsScore`, persists `Evaluation` record.
    - If `!isPassing`: transitions to `REJECTED` via `ApplicationStateMachine.reject`, sets `application.atsScore`, formats detailed feedback string in `application.atsFeedback`, persists `Evaluation` record, and creates `Feedback` record.
  - **Worker Hooks & Queue Resilience:**
    - Registered strict Zod validator on `AIWorker` for `ATS_SCREEN` and `ATS_EVALUATION`.
    - Registered completion handler on `AIWorker` triggering authoritative evaluation upon AI job success.
    - Registered state change handler: when jobs enter `WAITING_FOR_PROVIDER` during provider downtime, the application remains in `ATS_SCREENING` stage, status `ACTIVE`, waiting safely in queue without failing or rejecting.
  - **API Endpoints:**
### ADR-047: Dedicated Groq Resume Parsing Pipeline, Task-Specific Quota Isolation & Strict Schema Compliance

- **Status:** ACCEPTED
- **Context:** Resume parsing is a foundational onboarding utility that should not consume or risk exhausting the platform's primary AI tokens (reserved for multi-turn interview simulations, daily engineering tasks, and company simulation). A user can provide a dedicated `GROQ_RESUME_API_KEY` specifically for resume parsing to ensure zero quota depletion on primary keys, fast extraction (< 3s), and high accuracy.
- **Decision:**
  - **Environment & Key Isolation:** Added `GROQ_RESUME_API_KEY` to `server/src/config/env.ts` and `server/.env.example`. When present, `GroqAdapter` specifically uses `GROQ_RESUME_API_KEY` for `taskType === 'RESUME_ANALYSIS'`. All other platform tasks continue using primary provider keys.
  - **Gateway Preference Routing:** Added `preferredProvider?: AIProvider` to `AIGatewayExecuteOptions`, `AIGatewaySubmitOptions`, and `AIJobModel`. `ResumeAnalysisService` requests `preferredProvider: 'groq'` whenever `GROQ_RESUME_API_KEY` is configured.
  - **Startup Seeding in Both Pools:** Updated `seedDemoPoolFromEnv` in `aiManager.service.ts` to idempotently seed both `DEMO` and `PIPELINE` pools from environment variables at server bootstrap, ensuring pipeline jobs immediately find active adapters.
  - **Strict JSON Schema Compliance:** Updated `resumeAnalysisJsonSchema` in `resumeAnalysis.schema.ts` to strictly require `additionalProperties: false` across all objects, explicit `required` lists, and nullable types (`type: ['string', 'null']`) for optional properties, fulfilling strict OpenAI/Groq structured output constraints.
  - **Live Verification:** Verified with live Groq execution on model `openai/gpt-oss-120b` and `openai/gpt-oss-20b`, achieving full entity extraction and Zod schema compliance in ~2.5s.

### ADR-048: Reusable Multi-Stage Chat Engine (SCREENING, ASSESSMENT, INTERVIEW)

- **Status:** ACCEPTED
- **Context:** Specification Sections 7, 8, 26 (Collections 12-14), 27.5, and Decision D12 context dictate three multi-turn conversational stages: `SCREENING`, `ASSESSMENT`, and `INTERVIEW`. Rather than creating three disjointed systems, the platform requires one unified, reusable `StageEngine` configured per stage and per application mode (`PRODUCTION` vs `DEMO`), backed by authoritative backend scoring and AI-powered question synthesis, turn evaluation, and diagnostic feedback on rejection.
- **Decision:**
  - **PlatformConfig Extension:** Added `stageSettingsSchema` and `stagesConfigSchema` (`PlatformConfig.stages`) configuring `questionCount`, `difficulty` (`EASY` | `MEDIUM` | `HARD`), `passingScore` (0-100), `demoQuestionCount`, and `demoDifficulty` for each chat stage (`screening`: 3 Qs / MEDIUM / 70; `assessment`: 3 Qs / HARD / 70; `interview`: 5 Qs / HARD / 75; demo defaults: 1 Q / EASY).
  - **Mongoose Data Models:**
    - `InterviewModel` (`interviews` collection per Spec 26.12): tracks session metadata, stage, current question index, total questions, difficulty, passing score, status (`IN_PROGRESS`, `WAITING_AI`, `COMPLETED`, `ABANDONED`), and final overall score. Unique index on `{ applicationId: 1, stage: 1 }`.
    - `QuestionModel` (`questions` collection per Spec 26.13): records each dynamically synthesized question, sequence number, expected key points, and difficulty. Unique index on `{ interviewId: 1, sequenceNumber: 1 }`.
    - `AnswerModel` (`answers` collection per Spec 26.14): stores candidate responses alongside AI evaluations (clamped score 0-100, strengths, weaknesses, notes). Unique index on `{ questionId: 1 }`.
  - **AI Task Types & Strict Schemas (`stageChat.schema.ts`):**
    - `INTERVIEW_QUESTION`: forced output schema `{ question, type, difficulty, expectedPoints }`.
    - `INTERVIEW_EVALUATION`: forced output schema `{ score: number (0-100), strengths: string[], weaknesses: string[], notes: string }`.
    - `STAGE_FEEDBACK`: forced output schema `{ whatToImprove: string[], whatToAdd: string[], skillsToWorkOn: string[], summary: string }`.
  - **Contextual Grounding & Conversation Trimming:**
    - Questions are dynamically synthesized using candidate profile skills, resume summary, job title, and verified prior QA history.
    - History is trimmed to a strict token/character budget (`MAX_HISTORY_CHAR_BUDGET = 8000`), preserving the most recent Q&A turns to stay within provider context limits.
  - **Authoritative Backend Scoring & Progression:**
    - AI only provides recommendations (turn scores and critique).
    - Upon answering the final question, the backend calculates the arithmetic average of all stored turn scores.
    - If `averageScore >= stageSettings.passingScore`: advances stage via `ApplicationStateMachine.advanceStage` (`SCREENING` $\rightarrow$ `ASSESSMENT` $\rightarrow$ `INTERVIEW` $\rightarrow$ `FINAL_REVIEW`), records `Evaluation` document, and marks interview `COMPLETED`.
    - If `averageScore < stageSettings.passingScore`: transitions application to `REJECTED` via `ApplicationStateMachine.reject`, invokes AI for structured diagnostic feedback, persists `Feedback` and `Evaluation` documents, and marks interview `COMPLETED`.
  - **Sequence & Concurrency Guards:**
    - Strictly prevents duplicate answers for the same question (`409 Conflict`).
    - Strictly prevents out-of-order submissions or question skipping (`400 Business Rule Violation`).
    - Prevents answers on completed sessions or when an AI evaluation is currently processing (`WAITING_AI`).
  - **Chat-Shaped REST APIs:**
    - `GET /api/applications/:id/stage` (and alias `GET /api/applications/:id/interview`): returns current stage state, active question, and history.
    - `POST /api/applications/:id/stage/messages` (and alias `POST /api/applications/:id/interview/messages`): accepts `{ candidateResponse, questionSequence? }`, evaluates turn, and returns either `{ evaluation, nextQuestion }` or final completion outcome `{ evaluation, isCompleted: true, passed, overallScore, nextStage?, feedback? }`.

### ADR-049: Final Review Multi-Stage Synthesis, Offer Negotiation Chat with Authoritative Clamping, and Atomic Acceptance Lifecycle

- **Status:** ACCEPTED
- **Context:** Spec Section 7, Decision D12, and verified platform rules dictate the final hiring progression stages: `FINAL_REVIEW`, `OFFER`, and `ACCEPTED`. After completing chat stages, the pipeline must:
  1. Aggregate stage scores (`ATS_SCREENING`, `SCREENING`, `ASSESSMENT`, `INTERVIEW`) into an authoritative weighted final score using `PlatformConfig` weights, with advisory AI executive summary synthesis.
  2. Generate a formal employment offer using simulated salary bands for the job's level from `PlatformConfig.career.salaryBands`.
  3. Support a conversational negotiation chat where candidate requests adjustments, advisory AI responds, backend authoritatively clamps final salary to the level band, and limits rounds per config (`maxNegotiationRounds: 3`, demo: 1). EXP is non-negotiable.
  4. Perform atomic acceptance: checks company capacity (`< maxEmployees`), creates `CompanyEmployee` document, updates candidate `User.careerRole = 'EMPLOYEE'`, increments `Company.employeeCount`, sets application to `ACCEPTED`, and automatically withdraws competing active applications.
- **Decision:**
  - **PlatformConfig Extensions:**
    - `salaryBands` in `PlatformConfig.career`: array of 10 level bands (L1 $45k–$60k through L10 $340k–$420k).
    - `finalReview` in `PlatformConfig.stages`: `atsWeight: 15`, `screeningWeight: 20`, `assessmentWeight: 30`, `interviewWeight: 35`, `passingScore: 70`.
    - `offer` in `PlatformConfig.stages`: `maxNegotiationRounds: 3`, `demoMaxNegotiationRounds: 1`, `declineStatus: 'WITHDRAWN'`.
    - Typed getters added to `configService`: `getSalaryBands()`, `getSalaryBandForLevel(level)`, `getFinalReviewSettings()`, `getOfferSettings()`.
  - **AI Task Types & Schemas (`offer.schema.ts`):**
    - `FINAL_REVIEW_SUMMARY`: forced output schema `{ summary: string (min 10), recommendations: string[] }`.
    - `OFFER_NEGOTIATION`: forced output schema `{ aiResponse: string, counterOfferSalary?: number }`.
    - Endpoint request schemas: `negotiateOfferBodySchema` (`{ message, requestedSalary? }`) and `declineOfferBodySchema` (`{ reason? }`).
  - **Application Model Extensions (`Application.ts`):**
    - `finalReview` subdocument: stores stage scores, weights, finalScore, passingScore, isPassing, summary, recommendations, evaluatedAt.
    - `offer` subdocument: stores positionTitle, level, salarySimulated, salaryMin, salaryMax, negotiationRoundsLeft, maxNegotiationRounds, negotiationHistory (`[{ round, candidateMessage, requestedSalary?, aiResponse, counterOfferSalary?, timestamp }]`), status (`OFFERED`, `ACCEPTED`, `DECLINED`, `EXPIRED`), offeredAt, acceptedAt, declinedAt, declineReason.
  - **Authoritative Service (`FinalReviewOfferService`):**
    - `executeFinalReview`: aggregates stage scores from `EvaluationModel` / `InterviewModel` / `Application` via formula: `finalScore = round((ats*15 + scr*20 + ass*30 + int*35) / 100)`. Invokes AI for summary. If `finalScore >= 70`: advances stage to `OFFER`, generates initial offer at midpoint of salary band, initializes negotiation rounds from config. If `< 70`: rejects application (`REJECTED`) with diagnostic feedback stored in `feedbacks` and `evaluations`.
    - `getOffer`: returns active offer terms and remaining negotiation rounds.
    - `negotiateOffer`: checks rounds left $> 0$, executes AI turn, calculates counter-offer, strictly clamps to `[salaryMin, salaryMax]`, records round in negotiation history, decrements rounds remaining. EXP remains non-negotiable.
    - `acceptOffer`: runs within MongoDB session/transaction when replica sets are enabled (graceful fallback in test environments); checks company capacity (`employeeCount < maxEmployees`), fails with clear error `Company has reached its maximum employee capacity (20 employees)` if full; prevents double acceptance; creates `CompanyEmployee` with status `ACTIVE`; updates user `careerRole = 'EMPLOYEE'`; increments `company.employeeCount`; transitions application to `ACCEPTED`; and withdraws competing active applications with `WITHDRAWN_ACCEPTED_OTHER_OFFER`.
    - `declineOffer`: transitions application to `WITHDRAWN` (or `REJECTED` per config), freeing active application quota.
  - **REST API Endpoints:**
    - `POST /api/applications/:id/final-review`
    - `GET /api/applications/:id/offer`
    - `POST /api/applications/:id/offer/negotiate`
    - `POST /api/applications/:id/offer/accept`
    - `POST /api/applications/:id/offer/decline`

### ADR-050: Design Token Canonical Spacing Scale and CSS Variable Backward-Compatibility Aliasing

- **Status:** ACCEPTED
- **Context:** In `JobsPage` and `CompaniesPage`, filter controls and search inputs displayed overlapping content and collapsed padding. Investigation revealed that `Career.module.css` referenced `var(--cv-spacing-*)` while `tokens.css` defined the 4px-base spacing scale as `var(--cv-space-*)`. Under CSS specification rules for custom properties, declarations referencing undefined CSS variables are invalid at computed-value time and revert to initial values (`0`), which collapsed padding and gaps.
- **Decision:**
  - Enforce `--cv-space-*` as the canonical design token convention across all client CSS modules.
  - Corrected all 36 occurrences of `var(--cv-spacing-*)` in `Career.module.css` and `CompanyDetailPage.tsx` to `var(--cv-space-*)`.
  - Added backward-compatible CSS alias variables in `tokens.css` (`--cv-spacing-1: var(--cv-space-1);` through `--cv-spacing-16: var(--cv-space-16);`) to safeguard against naming drift and prevent regressions.
  - Enforced `min-height: 40px` and structured flex alignment on `.searchInput` and `.selectInput` in `Career.module.css` matching design system form standards.

### ADR-051: In-App Notification Foundation and Hiring Lifecycle Event Dispatch

- **Status:** ACCEPTED
- **Context:** Spec Section 24 and Section 26.36 dictate that in-app notification records are generated in `notifications` to alert users to critical game events across hiring updates, employee lifecycle, founder alerts, and system announcements. TASK P6.5 requires establishing the notification foundation model, service, and endpoints (`GET /notifications`, `PATCH /notifications/:id/read`, `PATCH /notifications/read-all`), and wiring automated event notifications for the 5 hiring events:
  1. `STAGE_ADVANCED`: emitted when application passes ATS screening or chat-based interview stages.
  2. `APPLICATION_REJECTED`: emitted when an application fails ATS, interview, or final review stages, containing a direct link to `/applications/:id/feedback`.
  3. `OFFER_RECEIVED`: emitted when an application passes final review and advances to the `OFFER` stage, containing a direct link to `/applications/:id/offer`.
  4. `HIRED`: emitted when a candidate accepts an employment offer and is created as a `CompanyEmployee`.
  5. `APPLICATION_EXPIRED`: emitted when stale inactive applications are swept by the background expiry job.
  Additionally, an owner-restricted feedback detail endpoint (`GET /api/applications/:id/feedback`) must return stored feedback for rejected applications.
- **Decision:**
  - **Data Model (`notifications` collection):**
    - Conforms to Spec Section 26.36: `_id`, `userId` (indexed), `type` (enum `NOTIFICATION_TYPES`), `title`, `message`, `isRead` (default `false`), `link` (optional route), `createdAt` (default `Date.now`).
    - Compound indexes: `{ userId: 1, isRead: 1 }` and `{ userId: 1, createdAt: -1 }`.
  - **Service Architecture (`NotificationService`):**
    - `create(params)`: creates notification and logs structured metadata.
    - `list(userId, options)`: paginated listing sorted by `{ createdAt: -1, _id: -1 }`, returning `notifications`, `total`, and `unreadCount`.
    - `markRead(notificationId, userId)`: strictly enforces owner authorization (`403` / `404`) and sets `isRead = true`.
    - `markAllRead(userId)`: atomically marks all unread notifications for a user as read.
  - **REST Endpoints:**
    - `GET /api/notifications` (and `/api/v1/notifications`): paginated notifications list for authenticated user.
    - `PATCH /api/notifications/:id/read` (and `/api/v1/notifications/:id/read`): marks single notification as read (owner-only).
    - `PATCH /api/notifications/read-all` (and `/api/v1/notifications/read-all`): marks all unread as read.
    - `GET /api/applications/:id/feedback`: strictly returns stored feedback for `REJECTED` applications belonging to the requesting user (`403` for non-owners, `400` if not rejected, `404` if not found).
  - **Lifecycle Hook Points:**
    - `AtsScreeningService.applyAtsEvaluation`: dispatches `STAGE_ADVANCED` (pass) or `APPLICATION_REJECTED` with link `/applications/:id/feedback` (fail).
    - `StageEngineService.evaluateStageCompletion`: dispatches `STAGE_ADVANCED` (pass) or `APPLICATION_REJECTED` with link `/applications/:id/feedback` (fail).
    - `FinalReviewOfferService.executeFinalReview`: dispatches `OFFER_RECEIVED` with link `/applications/:id/offer` (pass) or `APPLICATION_REJECTED` with link `/applications/:id/feedback` (fail).
    - `FinalReviewOfferService.acceptOffer`: dispatches `HIRED` with link `/employee`.
    - `ApplicationService.expireStaleApplications`: dispatches `APPLICATION_EXPIRED` with link `/applications/:id`.

### ADR-052: Unified Hiring Engine Admin Demo Mode and Production Isolation

- **Status:** ACCEPTED
- **Context:** Spec Sections 23, 27.10, and 42 dictate that Admin Demo Mode must run on the exact same underlying Hiring Engine as production (`AtsScreeningService`, `StageEngineService`, `FinalReviewOfferService`). No separate mock hiring engine is permitted. Demo applications must execute with `mode: 'DEMO'`, route through the isolated `DEMO` provider pool, run against a designated demo company, produce standard structured feedback, and NEVER create real employees, alter user career roles, mutate EXP or CorpCoin ledgers, or contaminate platform rankings. Administrators must be able to parameterize sessions (domain, question count, difficulty, interview type), inspect all stage evaluations and AI telemetry, interact with or simulate the interview lifecycle, and clean up demo records via audited admin operations.
- **Decision:**
  - **Data Model (`DemoSessionModel` in `demoSessions` collection):**
    - Tracks `createdBy`, `applicationId`, `companyId`, `jobId`, `candidateUserId`, `domain`, `difficulty` (`EASY` | `MEDIUM` | `HARD`), `questionsCount` (1–10), `interviewType`, `currentStage`, and `status` (`INITIALIZED` | `IN_PROGRESS` | `COMPLETED` | `FAILED` | `CLEANED_UP`).
    - Compound indexes on `{ createdBy: 1, createdAt: -1 }` and `{ applicationId: 1, status: 1 }`.
  - **Zero Production Contamination Invariants:**
    - Dedicated demo company (`CorpVerse Demo Corporation`) configured with `aiProviderPool: 'DEMO'` and `isPlatformCompany: true`.
    - `ApplicationModel` instantiated with `mode: 'DEMO'`, automatically directing all AI tasks to `pool: 'DEMO'`.
    - In `FinalReviewOfferService.acceptOffer`: if `application.mode === 'DEMO'`, transitions application status to `ACCEPTED` but strictly skips `CompanyEmployee` creation, user `careerRole` changes, company `employeeCount` mutation, and economy ledger calls.
    - Production ranking and leaderboard queries filter by `mode: 'PRODUCTION'` and exclude demo companies.
  - **Admin REST API Endpoints:**
    - `POST /api/admin/demo/hiring`: creates parameterized session with domain, questionsCount, difficulty, and interviewType.
    - `GET /api/admin/demo/hiring/:sessionId`: aggregates all stage results (ATS evaluation/feedback, chat questions/answers, final review, offer) and AI request logs (`AIJob`, latency, tokens).
    - `POST /api/admin/demo/hiring/:sessionId/step`: advances one stage action using authoritative services.
    - `POST /api/admin/demo/hiring/:sessionId/answer`: submits an answer to the active chat question on behalf of candidate.
    - `POST /api/admin/demo/hiring/:sessionId/simulate`: executes full end-to-end automated demo simulation.
    - `DELETE /api/admin/demo/hiring/:sessionId`: deletes demo artifacts for session and records immutable audit log (`DEMO_DATA_CLEANUP`).
    - `DELETE /api/admin/demo/hiring`: purges all demo applications and sessions system-wide, recording audit log (`BULK_DEMO_DATA_PURGE`).

### ADR-053: Hiring Journey Candidate Experience & Chat Interface Architecture

- **Status:** ACCEPTED
- **Context:** Spec Sections 7, 8, 24, 27.4, 28, and 41 require candidate frontend views for navigating the end-to-end recruitment lifecycle:
  1. Application status tracking with quota monitoring (max 5 active applications).
  2. Multi-turn conversational interview simulation for `SCREENING`, `ASSESSMENT`, and `INTERVIEW` stages with real-time AI evaluation.
  3. Structured diagnostic feedback inspection for rejected applications.
  4. Formal employment offer review, interactive compensation negotiation within level bands, and atomic acceptance.
  5. Topbar notifications bell alerting candidates to stage progressions, offers, and hiring events.
- **Decision:**
  - **Authoritative Presentation Layer:** Frontend maintains zero business logic, never calculates passing thresholds or salary bounds, and strictly queries `/api/applications`, `/api/applications/:id/stage`, `/api/applications/:id/offer`, and `/api/notifications`.
  - **Applications Tracker Page (`/applications`):**
    - Active applications quota counter (`x/5`) with visual meter bar reflecting `PlatformConfig.applications.maxActive`.
    - 8-stage visual pipeline stepper (`APPLIED` through `ACCEPTED`) per application card with stage checkmarks, pulse indicators for active stages, and failure indicators for rejected stages.
    - Status badges (`ACTIVE`, `ACCEPTED`, `REJECTED`, `WITHDRAWN`, `EXPIRED`).
    - Voluntary withdrawal action with modal confirmation dialog and optional reason.
  - **Stage Chat Interface (`/applications/:id/stage`):**
    - Conversational bubble dialogue between AI Interviewer Bot and candidate.
    - Question sequence progress meter (`Question X of Y`).
    - Turn evaluation cards attached to candidate responses displaying score pills, strengths, weaknesses, and notes.
    - Pulsing 3-dot typing / waiting indicator during AI turn generation.
    - Strict anti-duplicate submission lock: input and submit button disabled when awaiting AI or during network transit.
  - **Feedback Viewer Modal (`FeedbackModal`):**
    - Consumes `GET /api/applications/:id/feedback` (owner-restricted).
    - Visual tag cloud for missing requisition competencies.
    - Categorized diagnostic lists for demonstrated strengths, improvement areas, and actionable recommendations.
  - **Offer Review & Negotiation Page (`/applications/:id/offer`):**
    - Displays position title, level, simulated annual salary, and visual level salary band indicator.
    - Interactive negotiation chat with round limit counter (`X of Y rounds remaining`).
    - Atomic offer acceptance modal triggering promotion to Employee and withdrawal of competing active applications, followed by workplace transition celebration screen.
    - Offer decline modal transitioning application to Withdrawn.
  - **Topbar Notification Bell (`NotificationBell`):**
    - Real-time unread badge counter in Topbar.
    - Dropdown popover with categorized icon badges (`STAGE_ADVANCED`, `APPLICATION_REJECTED`, `OFFER_RECEIVED`, `HIRED`, `APPLICATION_EXPIRED`), relative timestamps, click-to-read navigation, and "Mark all read" action.

### ADR-054: Admin Demo Hiring Console Architecture

- **Status:** ACCEPTED
- **Context:** Spec Sections 23, 27.10, and 42 require an administrative console enabling platform administrators to run, inspect, and evaluate hiring simulations across all three engineering career domains without contaminating production data, modifying real user roles or balances, or impacting leaderboards.
- **Decision:**
  - **Single Surface Admin Console (`/admin/demo`):**
    - Mount `/admin/demo` in `App.tsx` guarded strictly under `RoleRoute` with `allowedPlatformRoles={['ADMIN']}`.
    - Add navigation entry `Hiring Demo Simulator` in `Sidebar.tsx` under Platform Administration.
  - **Five Core Functional Modules:**
    1. **Parameter Configuration Form:** Allows selection of career domain (`SOFTWARE_ENGINEERING`, `CLOUD_ENGINEERING`, `AI_ENGINEERING`), question count (1–10), difficulty tier (`EASY`, `MEDIUM`, `HARD`), and interview type (`CONCEPTUAL`, `CODING`, `ARCHITECTURE`, `BEHAVIORAL`). Initialized with one-click POST to `/api/admin/demo/hiring`.
    2. **Interactive Candidate Runner:** Implements turn-by-turn chat interface against AI Interviewer Bot questions with candidate answer input (`POST /api/admin/demo/hiring/:sessionId/answer`), stage stepping (`POST /api/admin/demo/hiring/:sessionId/step`), and one-click end-to-end simulation (`POST /api/admin/demo/hiring/:sessionId/simulate`).
    3. **Results Synthesis Dashboard:** Displays stage scores (ATS score, interview turn evaluations, weighted final review calculation, and formal offer compensation terms).
    4. **AI Telemetry & Execution Inspector:** Displays live per-call telemetry including task type, AI provider (`GEMINI`, `OPENAI`, `GROQ`), model ID, latency in milliseconds, token counts (prompt and completion), and execution status.
    5. **Session Management & Audited Cleanup:** Displays past and active demo sessions, single session deletion (`DELETE /api/admin/demo/hiring/:sessionId`), and system-wide bulk purge modal (`DELETE /api/admin/demo/hiring`) requiring mandatory audit justification reasons recorded in the append-only `auditLogs` collection.
  - **Zero Production Mutation Guarantee:** Enforced at backend service level; all demo runs target dedicated demo company (`Nexus Demo Systems`), demo users, and `aiProviderPool: 'DEMO'`.

---

### ADR-055: Pure Level & EXP Engine, Strict Clamping, and Ledger Service Integration (TASK P7.1)

- **Status:** ACCEPTED
- **Context:** Spec Sections 9, 10, 11, and GEMINI.md Section 5 require authoritative, deterministic calculation of employee EXP, career level progression across 10 levels, and evaluation score bands. Business logic must be protected from absurd AI evaluation values (negative scores, scores > 100, NaN, unparseable strings), and all EXP mutations must route strictly through the immutable ledger (`ExpService`), with zero direct writes to `totalExp`.
- **Decision:**
  - **Level Thresholds in PlatformConfig:**
    - Integrated `levelTable` into `careerConfigSchema` and `PlatformConfigModel` defaulting to the 10-level threshold table:
      - L1 Intern: 0 EXP
      - L2 Junior: 500 EXP
      - L3 Junior+: 1,200 EXP
      - L4 Associate: 2,000 EXP
      - L5 Mid: 3,000 EXP
      - L6 Mid+: 4,500 EXP
      - L7 Senior: 6,500 EXP
      - L8 Senior+: 9,000 EXP
      - L9 Lead: 12,000 EXP (Unlocks Founder Mode)
      - L10 Principal: 16,000 EXP (Max Level)
  - **Pure Functions Engine (`expEngine.ts`):**
    - `levelForExp(totalExp, levelTable)`: Sanitizes total EXP, searches sorted thresholds, and deterministically resolves user level (1–10).
    - `calculateTaskExp(score, maxExp)`: Implements $\text{round}((\text{score} / 100) \times \text{maxExp})$, strictly clamped to $[0, \text{maxExp}]$. Robust against strings, NaN, non-finite, and negative scores.
    - `performanceBand(score)`: Maps scores to `POOR` (0–39), `NEEDS_IMPROVEMENT` (40–59), `ACCEPTABLE` (60–74), `GOOD` (75–89), and `EXCELLENT` (90–100).
    - `getLevelDetails(totalExp, levelTable, founderUnlockExp)`: Computes progress percentages, EXP needed for next level, and Founder Mode eligibility (`totalExp >= 12000`).
  - **Authoritative Service Layer (`LevelService`):**
    - `getUserLevel(userId)`: Reads total EXP via `ExpService.getUserExp` and calculates level details dynamically against active PlatformConfig without stale persisted level columns.
    - `awardTaskExp(params)`: Calculates clamped task EXP and performance band. If awarded EXP $> 0$, executes `ExpService.awardExp` to atomically increment `totalExpCached`/`totalExp` and write an immutable `ExpTransaction` record. If awarded EXP $= 0$, gracefully completes without writing a zero-amount transaction. Detects level-up transitions (`leveledUp: boolean`).
    - `isFounderEligible(userId)`: Checks whether user EXP meets or exceeds `founderUnlockExp` (12,000 EXP).
    - Zero direct writes to `totalExp` outside `ExpService`.

---

### ADR-056: Daily Tasks Data Model, Option A Difficulty Mapping, Lazy Idempotent Issuance, and WAITING_FOR_PROVIDER Fallback (TASK P7.2)

- **Status:** ACCEPTED
- **Context:** Spec Sections 9, 14, 15, 26 (Collection 17), Decisions D7, D10, and user confirmation require an on-demand, cron-free daily task generation and issuance system for active employees. Tasks must be strictly authoritative in difficulty and max EXP, grounded in real company context and candidate domain, lazy-generated on dashboard access, and resilient against AI provider degradation or downtime.
- **Decision:**
  - **Mongoose Data Model (`employeeTasks` Collection):**
    - Created `EmployeeTaskModel` with schema fields: `employeeId`, `userId`, `companyId`, `domain`, `level`, `kind` (`PRIMARY` | `BONUS`), `difficulty` (`EASY` | `MEDIUM` | `HARD`), `maxExp` (30, 60, 100), `status` (`ASSIGNED`, `IN_PROGRESS`, `SUBMITTED`, `EVALUATED`, `EXPIRED`, `WAITING_FOR_PROVIDER`), `scenario` (`{ title, scenario, requirements, difficulty, evaluationCriteria }`), `title`, `description`, `dayKey` (`YYYY-MM-DD` UTC), `dueAt` (end of UTC day), `aiJobId`, and timestamps.
    - Enforced compound unique index `{ employeeId: 1, dayKey: 1, kind: 1 }`, guaranteeing exactly 1 primary and 1 bonus task per employee per UTC day.
  - **Option A (Graduated Stretch) Authoritative Difficulty & Max EXP:**
    - Pure functions `getDifficultyForLevel(level, kind)` and `getMaxExpForDifficulty(difficulty, config)`:
      - **L1–L3 (Intern, Junior, Junior+):** PRIMARY = `EASY` (30 maxExp), BONUS = `MEDIUM` (60 maxExp).
      - **L4–L6 (Associate, Mid, Mid+):** PRIMARY = `MEDIUM` (60 maxExp), BONUS = `HARD` (100 maxExp).
      - **L7–L10 (Senior, Senior+, Lead, Principal):** PRIMARY = `HARD` (100 maxExp), BONUS = `HARD` (100 maxExp).
    - Defensively clamps invalid levels to $[1, 10]$. Backend authoritatively decides difficulty and sets `maxExp`; AI output difficulty is forced to match backend assignment.
  - **Lazy, Idempotent Generation Engine (`DailyTaskService`):**
    - `getOrCreateDailyTasks({ userId, employeeId, dayKey })`: Executes on-demand when employee requests `GET /api/employee/tasks/today` without requiring background cron schedules.
    - Evaluates existing tasks for `employeeId` and `dayKey`. If both `PRIMARY` and `BONUS` tasks exist, immediately returns them with zero AI Gateway invocations.
    - Concurrent requests are guarded against duplicate key conflicts (`code: 11000`) by gracefully catching and fetching the existing record.
  - **AI Gateway Integration & Resilient Fallback:**
    - Tasks are generated via `AIGateway.execute` with `taskType: 'TASK_GENERATION'` in `PIPELINE` pool, validated against strict Zod schema `taskGenerationOutputSchema` and JSON Schema `taskGenerationJsonSchema`.
    - If AI providers are unavailable, rate limited, or degraded, the system gracefully falls back to creating the task with status `WAITING_FOR_PROVIDER` and queuing an asynchronous background job (`aiGateway.submit`).
    - An `AIWorker` handler automatically promotes tasks from `WAITING_FOR_PROVIDER` to `ASSIGNED` once the background AI job resolves.
  - **Routes & RBAC:**
    - Protected endpoints `GET /api/employee/tasks/today` and `GET /api/employee/tasks/:id` mounted under `/api/employee` and `/api/v1/employee`.
    - Enforces `authenticateJwt` and `requireCareerRole('EMPLOYEE')`, denying non-employees with 403 Forbidden.

---

### ADR-057: Google Gemini JSON Schema Sanitization, Model Synchronization, and Provider Health Auto-Recovery

- **Status:** ACCEPTED
- **Context:** In Admin Demo Simulator, the ATS Screening AI task failed immediately with `INVALID_REQUEST` due to Gemini REST API rejecting `additionalProperties` within `generation_config.response_schema`. Furthermore, local environment AI keys had discrepancies: OpenAI had 0 credit balance, Groq lacked access to `llama-3.3-70b-versatile` (requiring `openai/gpt-oss-120b` or `openai/gpt-oss-20b`), and Google Gemini had deprecated `gemini-2.5-flash` in favor of `gemini-3.5-flash`.
- **Decision:**
  - **Recursive Gemini Schema Sanitization (`sanitizeSchemaForGemini`):** Implemented in `server/src/ai/adapters/gemini.adapter.ts`. Recursively strips properties unsupported by Google Generative AI OpenAPI/Proto specification (`additionalProperties`, `$schema`, `$defs`, `definitions`, `minimum`, `maximum`, `exclusiveMinimum`, `exclusiveMaximum`, `minLength`, `maxLength`, `pattern`, `minItems`, `maxItems`, `uniqueItems`, `default`) from `request.outputSchema` before serializing `generationConfig.responseSchema`. Preserves all schema structure for other providers (OpenAI, Groq) and backend Zod validation.
  - **Dynamic Model Alignment:** Updated default model IDs in `createDefaultAdapter` and `seedDemoPoolFromEnv` to `gemini-3.5-flash` for Gemini and `openai/gpt-oss-120b` for Groq.
  - **Idempotent Database Provider Synchronization:** Enhanced `seedDemoPoolFromEnv` to inspect existing `AIProvider` records in MongoDB, automatically upgrading deprecated models (`gemini-2.5-flash`, `llama-3.3-70b-versatile`) and resetting `TEMPORARILY_FAILED` status back to `HEALTHY` with 0 consecutive failures.

---

### ADR-058: Task Submissions, Strict AI Evaluation Protocol, Authoritative EXP Engine Awarding, and Idempotent Performance Aggregations (TASK P7.3)

- **Status:** ACCEPTED
- **Context:** Spec Sections 9, 10, 11, 16, 26 (Collections 18 & 19) require an authoritative task submission and evaluation engine. Submissions must occur once per task before `dueAt`. Evaluations execute via the AI Gateway (`TASK_EVALUATION` / `TASK_EVALUATE`, pool `PIPELINE`), validating technical solutions against scenario rubrics. Crucially, backend code authoritatively clamps AI scores, calculates EXP via `calculateTaskExp`, atomically awards via `ExpService` with `sourceId = submission._id`, prevents duplicate awards on retries, and updates `performanceRecords` to power promotion checks.
- **Decision:**
  - **Data Models:**
    - `TaskSubmissionModel` (`taskSubmissions` collection per Spec 26.18): Schema with `taskId`, `userId`, `content` (10–50,000 chars), `submittedAt`, and timestamps. Unique compound index on `{ taskId: 1 }` prevents double submissions.
    - `PerformanceRecordModel` (`performanceRecords` collection per Spec 26.19): Schema with `taskSubmissionId`, `taskId`, `userId`, `companyId`, `aiScore` ($0 \le \text{score} \le 100$), `scoreBand` (`POOR` | `NEEDS_IMPROVEMENT` | `ACCEPTABLE` | `GOOD` | `EXCELLENT`), `awardedExp`, `feedback`, `strengths`, `weaknesses`, `criteriaScores: [{ criterion, score, comment }]`, and timestamps. Unique compound index on `{ taskSubmissionId: 1 }` guarantees idempotent evaluation.
  - **Submission Service (`submitTask`):**
    - Verifies task existence, task ownership (`task.userId === userId`), active employee status in `CompanyEmployee`, and checks that task is not already `SUBMITTED` or `EVALUATED`.
    - Enforces deadline: if current UTC time exceeds `task.dueAt` or task is `EXPIRED`, marks task status as `EXPIRED` and rejects with HTTP 400 (`Task deadline has passed`).
    - Creates submission and updates task status to `'SUBMITTED'`.
  - **Strict AI Evaluation Protocol & Backend Authority Invariants (`evaluateSubmission`):**
    - AI Gateway execution: Calls `AIGateway.execute` with `taskType: 'TASK_EVALUATION'` in `PIPELINE` pool, providing full employer context, domain, level, scenario requirements, rubric evaluation criteria, and candidate submission.
    - Schema validation: Validated against strict Zod schema `taskEvaluationOutputSchema` and JSON Schema `taskEvaluationJsonSchema`.
    - **Clamping Invariant:** Raw score from AI is clamped via pure `clampScore(rawScore)` to $[0, 100]$. Awarded EXP is calculated via pure `calculateTaskExp(clampedScore, task.maxExp)`, strictly bounded to $[0, \text{maxExp}]$. Even if AI returns 150, -20, NaN, or non-numeric values, awarded EXP can never exceed `maxExp` and EXP never decreases.
    - **Idempotency Invariant:** Checks `PerformanceRecordModel.findOne({ taskSubmissionId })` prior to calling AI Gateway and prior to awarding EXP. If already evaluated, immediately returns existing record with zero additional ledger mutations.
    - **Double-Entry Ledger Invariant:** EXP is awarded via `LevelService.awardTaskExp` with `sourceId = submission._id`, recording an immutable `ExpTransaction` linked to the submission.
    - Notification: Dispatches in-app notification of type `TASK_EVALUATED` via `NotificationService`.
  - **Performance Aggregation (`getEmployeePerformanceStats`):**
    - Calculates total `completedTasksCount`, running `averageScore`, and score band distribution across all completed performance records for promotion eligibility checks.
  - **Endpoints & RBAC:**
    - `POST /api/employee/tasks/:id/submit`: Submits work, triggers evaluation, returns submission and performance record.
    - `GET /api/employee/tasks/:id/evaluation`: Retrieves evaluation details with ownership verification.
    - `GET /api/employee/performance/stats`: Returns running performance statistics for the employee.
    - All routes protected by `authenticateJwt` and `requireCareerRole('EMPLOYEE')`.

---

### ADR-059: Discipline System, Cron-Free Warning Decay, Employment Reviews (Demotion vs Termination), Admin Force-Termination, and Permanent EXP Immobility (TASK P7.4)

- **Status:** ACCEPTED
- **Context:** Spec Sections 11–13, 18–19, 26 (Collections 20 `warnings`, 21 `employmentReviews`, 22 `demotions`), approved decisions D4 and D5 require a formal discipline and employment review system for company employees. Warnings must decay naturally based on an expiration window (30 days from PlatformConfig) without depending on cron jobs. Warnings are issued strictly per D4 on Poor performance scores ($\le 39$). Reaching or exceeding the active warning threshold (4 from PlatformConfig) triggers an authoritative backend employment review per D5. Crucially, demotions decrease level and compensation while resetting active warnings, terminations revert career status to `JOB_SEEKER` while removing only the current employer, and accumulated total EXP is strictly permanent and never decreased or wiped. Admin force-terminations require dangerous-action confirmation strings and immutable audit logs.
- **Decision:**
  - **Mongoose Data Models:**
    - `WarningModel` (`warnings` collection per Spec 26.20): Schema tracking `userId`, `companyId`, `taskSubmissionId`, `status` (`'ACTIVE'`, `'EXPIRED'`, `'RESOLVED'`, `'ESCALATED'`), `reason`, `issuedAt`, `expiresAt`. Compound index on `{ userId: 1, companyId: 1, status: 1, expiresAt: 1 }`, and unique index on `{ taskSubmissionId: 1 }` ensuring exactly 1 warning per evaluated submission.
    - `DemotionModel` (`demotions` collection per Spec 26.22): Tracks `employeeId`, `userId`, `companyId`, `previousLevel`, `newLevel`, `previousPositionTitle`, `newPositionTitle`, `previousSalarySimulated`, `newSalarySimulated`, `activeWarningCount`, `reason`, `demotedAt`.
    - `EmploymentReviewModel` (`employmentReviews` collection per Spec 26.21): Records review trigger, `activeWarningCount`, `decision` (`'DEMOTION'`, `'TERMINATION'`), authoritative backend `reason`, advisory `aiRecommendation` text, and `reviewedAt`.
  - **Query-Based Natural Warning Decay (Cron-Free Invariant):**
    - Active warnings are defined and queried strictly as `{ userId, companyId, status: 'ACTIVE', expiresAt: { $gt: now } }`. Warnings past their 30-day window naturally decay immediately in all threshold and count checks without any background cron workers.
  - **Authoritative Warning Issuance (Rule D4):**
    - Warning is issued only when evaluation score falls in Poor band ($0 \le \text{score} \le 39$).
    - `expiresAt` is calculated as `issuedAt + PlatformConfig.employee.warningExpirationDays` (30 days).
    - Idempotent against task submissions: returns existing warning if already issued for the same submission.
    - Dispatches `'WARNING_ISSUED'` notification to the employee.
  - **Employment Review & Decision Invariants (Rule D5):**
    - Triggered immediately when active warning count reaches or exceeds `PlatformConfig.employee.warningThreshold` (4).
    - AI provides advisory commentary text only; the backend code authoritatively executes the business decision:
      - **Demotion Branch (`employee.level > 1`):**
        - Decrements employee level by 1 (`newLevel = level - 1`).
        - Recomputes position title and simulated salary from `PlatformConfig.career.levels`.
        - Records immutable entry in `demotions` collection.
        - **Warning Reset Invariant:** Updates all active warnings for the user at this company to `status: 'RESOLVED'` with reason `"Active warnings reset to 0 upon demotion"`.
        - **EXP Immobility Invariant:** `UserModel`'s `totalExp` and `totalExpCached` are strictly untouched.
      - **Termination Branch (`employee.level === 1`):**
        - When an Intern ($L1$) reaches the threshold, demotion is impossible; backend terminates employment.
        - Sets `CompanyEmployee.status = 'TERMINATED'` and records `endedAt`.
        - Decrements `CompanyModel.employeeCount` by 1.
        - Updates `UserModel.careerRole = 'JOB_SEEKER'`.
        - **Retention Invariant:** All accumulated EXP, level record, domain, skills, resume, profile, and employment history are fully preserved. Only the active company association is severed.
  - **Admin Force-Termination:**
    - Requires explicit confirmation payload `confirmation: 'CONFIRM_FORCE_TERMINATE'` and non-empty reason ($\ge 10$ characters).
    - Writes an immutable audit log entry via `AuditService.record` with `actorRole: 'ADMIN'`, `action: 'ADMIN_MUTATION'`, `targetType: 'companyEmployees'`.
    - Preserves employee history and career EXP intact.
  - **Endpoints & RBAC:**
    - `GET /api/employee/warnings`: Returns employee's unexpired active warnings and active count (`authenticateJwt`, `requireCareerRole('EMPLOYEE')`).
    - `POST /api/admin/employees/:id/terminate`: Admin force-termination endpoint (`authenticateJwt`, `requirePlatformRole('ADMIN')`).

---

### ADR-060: Deterministic Level Promotion Engine, Multi-Criteria Rules Matrix, Advisory AI Non-Deciding Boundary, and Real-Time Progression Progress Telemetry (TASK P7.5)

- **Status:** ACCEPTED
- **Context:** Spec Sections 10, 11.3, 26.21 (Collection 21 `promotions`), approved Decision D17 require an authoritative, deterministic employee level promotion system. Level promotions must never occur through arbitrary AI decisions or client requests. Progression requires satisfying all four criteria simultaneously: (1) accumulated EXP reaches next level threshold, (2) completed tasks count in role satisfies level requirement, (3) running average performance score $\ge 70$, and (4) active unexpired warnings $\le 1$. Upon meeting all criteria, the backend atomically increments employee level, recomputes position title and simulated salary, records an immutable entry in `promotions`, and dispatches an in-app notification. A read endpoint is required to display live progression telemetry showing met versus missing criteria.
- **Decision:**
  - **PlatformConfig Rules Matrix (`promotionRules`):**
    - Configured in `PlatformConfig.employee.promotionRules` as a configurable list:
      - $L1 \rightarrow L2$: $500$ EXP, $5$ tasks, avg $\ge 70$, active warnings $\le 1$.
      - $L2 \rightarrow L3$: $1,200$ EXP, $10$ tasks, avg $\ge 70$, active warnings $\le 1$.
      - $L3 \rightarrow L4$: $2,000$ EXP, $10$ tasks, avg $\ge 70$, active warnings $\le 1$.
      - $L4 \rightarrow L5$: $3,000$ EXP, $10$ tasks, avg $\ge 70$, active warnings $\le 1$ *(spec canonical example)*.
      - $L5 \rightarrow L6$: $4,500$ EXP, $10$ tasks, avg $\ge 70$, active warnings $\le 1$.
      - $L6 \rightarrow L7$: $6,500$ EXP, $15$ tasks, avg $\ge 70$, active warnings $\le 1$.
      - $L7 \rightarrow L8$: $9,000$ EXP, $15$ tasks, avg $\ge 70$, active warnings $\le 1$.
      - $L8 \rightarrow L9$: $12,000$ EXP, $15$ tasks, avg $\ge 70$, active warnings $\le 1$.
      - $L9 \rightarrow L10$: $16,000$ EXP, $15$ tasks, avg $\ge 70$, active warnings $\le 1$.
  - **Mongoose Data Model (`promotions` Collection 21):**
    - Created `PromotionModel` tracking `userId`, `companyId`, `employeeId`, `previousLevel`, `newLevel`, `previousPositionTitle`, `newPositionTitle`, `previousSalarySimulated`, `newSalarySimulated`, `totalExpSnapshot`, `reason`, optional `aiRecommendation`, and `promotedAt`.
  - **Authoritative Service (`PromotionService`):**
    - `getPromotionProgress(userId)`: Computes current metrics (`user.totalExp`, `completedTasksCount`, `averageScore`, `activeWarningsCount`), evaluates them against target level rule, and returns a structured telemetry object (`criteria.exp`, `criteria.completedTasks`, `criteria.averageScore`, `criteria.activeWarnings`, `isEligible`, `missingRequirements`). Handles maximum level boundary ($L10$ Principal) by marking `isMaxLevel = true`.
    - `checkAndExecutePromotion({ userId, companyId, aiRecommendation })`: Verifies eligibility deterministically. When all 4 criteria are met, executes level advancement ($+1$), updates title and salary in `CompanyEmployee`, writes immutable record in `promotions`, and dispatches `'PROMOTION'` notification.
  - **Deterministic AI Non-Deciding Boundary:**
    - AI models may supply advisory commendation remarks (`aiRecommendation`), but have zero authority over promotion decisions. If AI fails, times out, or is omitted, backend promotion executes deterministically based purely on quantitative criteria.
  - **Post-Evaluation Trigger:**
    - Wired into `TaskEvaluationService.evaluateSubmission`: executes automatically after each daily task evaluation and EXP award, ensuring timely promotions without cron jobs.
  - **Endpoints & RBAC:**
    - `GET /api/employee/promotion/progress`: Returns real-time progression telemetry (`authenticateJwt`, `requireCareerRole('EMPLOYEE')`).

---

### ADR-061: Employee Workplace Frontend Architecture, Task Execution Interface, Rubric Evaluation Breakdown, Promotion Telemetry & Immutable EXP Ledger (TASK P7.6)

- **Status:** ACCEPTED
- **Context:** Specification Sections 9, 10, 14, 16, 26, 28 require a comprehensive frontend workplace experience for active employees (`careerRole: 'EMPLOYEE'`). Employees require real-time visibility into their career level, progress toward the next promotion target, active disciplinary warnings with expiration dates, and daily primary and bonus tasks. They also need a dedicated task implementation workspace to write and submit solutions, view AI evaluation feedback and rubric criteria scoring, inspect past performance history, and review their immutable double-entry EXP ledger. AI-waiting states must be surfaced clearly when providers are congested or queued.
- **Decision:**
  - **Employee Workplace Routing:**
    - Routed `/workplace` and `/employee/dashboard` to `WorkplaceDashboardPage`.
    - Routed `/tasks/:id` to `TaskWorkPage`.
    - Routed `/tasks` and `/tasks/history` to `TaskHistoryPage`.
    - Enforced authentication and role-based gating through existing `ProtectedRoute` and `RoleRoute(EMPLOYEE)`.
  - **Workplace Dashboard (`WorkplaceDashboardPage`):**
    - **Header & Deployment:** Displays current company name, business domain, and active simulated compensation.
    - **Founder Mode Status Banner:** Visually displays whether Founder Mode is locked or unlocked, showing exact remaining EXP required to unlock the 12,000 EXP threshold with a progress bar.
    - **Career Level & EXP Meter:** Displays level, position title, current accumulated EXP, and target EXP progress bar toward the next level.
    - **Active Disciplinary Warnings Section:** Highlights active unexpired warnings with expiration dates and days-left countdown.
    - **Promotion Readiness Panel:** Displays real-time status across all 4 criteria (accumulated EXP, completed tasks, average score, active warnings count) with progress bars, met/missing badges, and clear feedback on missing requirements.
    - **Today's Daily Tasks Grid:** Renders primary and bonus tasks with difficulty badges, max EXP rewards, and on-demand generation state.
  - **Task Work & Rubric Evaluation (`TaskWorkPage`):**
    - **Scenario Brief:** Renders technical problem scenario, domain level, core architectural requirements, and rubric evaluation criteria.
    - **Solution Editor & Guard:** Clean code/text editor enforcing single submission and a minimum length of 10 characters.
    - **AI Evaluator Feedback & Rubric Breakdown:** Post-evaluation score hero displaying AI score (/100), performance score band badge, awarded EXP pill, qualitative feedback, observed strengths, deficiencies/edge cases, and criterion-by-criterion rubric scoring breakdown.
    - **Disciplinary Alert:** Surfaces an inline disciplinary alert banner if evaluation score falls into the Poor band ($\le 39$).
  - **Task History & EXP Ledger (`TaskHistoryPage`):**
    - **Tab 1: Evaluated Tasks:** Historical table of past completed scenarios, dates, difficulty, AI score bands, and direct rubric drill-down link.
    - **Tab 2: EXP Transaction Ledger:** Immutable double-entry audit trail displaying timestamp, transaction type, EXP amount, balance after, and source justification.
  - **Clear AI-Waiting States:**
    - Visually surfaces `WAITING_FOR_PROVIDER` badge and queue notification banner when tasks are queued during degraded provider conditions.
    - Renders real-time spinner feedback while the AI Evaluator bot scores submitted solutions.
  - **Backend API Endpoints Added:**
    - `GET /api/employee/company`: Returns active employee record and associated company information.
    - `GET /api/employee/tasks/history`: Returns evaluated task history and associated performance records.
    - `GET /api/employee/ledger/exp`: Returns employee's immutable EXP transactions.

---

### ADR-062: Founder Mode Unlock, Atomic Transaction Lifecycle, One-Time Starter Capital Grant, and Prior Employment Termination (TASK P8.1)

- **Status:** ACCEPTED
- **Context:** Specification Sections 3.1, 5, 12, 13, and 26 (Collection 23) define the Founder Mode transition lifecycle. Upon reaching 12,000 accumulated EXP (Level 9 Lead), employees become eligible to unlock Founder Mode. The progression does not occur automatically; it requires explicit user confirmation. In a single atomic transaction, the backend must update the user's role to `FOUNDER`, record `founderModeUnlockedAt`, terminate active employment at the prior company (decrementing company headcount and resolving active warnings), grant starter capital of 1,000 CorpCoin once ever (`founderStarterCoinGranted`), record an immutable double-entry ledger entry, create a `founders` collection document, and dispatch an in-app notification. Subsequent unlock/leave cycles (e.g. after company bankruptcy liquidation where the founder returns to `JOB_SEEKER`) must permit re-unlocking without ever re-granting starter CorpCoin.
- **Decision:**
  - **Data Models:**
    - Created `FounderModel` (`founders` collection per Spec Collection 23) with fields `userId` (unique), optional `companyId`, `unlockedAt`, and `status` (`'ACTIVE' | 'BANKRUPT' | 'RETIRED'`).
    - Added `FOUNDER_UNLOCKED` to `NOTIFICATION_TYPES` and `FounderStatus` to master enums.
    - Extended `CorpCoinService.credit` and `debit` with optional Mongoose session support to participate in parent transactions.
  - **Authoritative Service Layer (`FounderService`):**
    - `getEligibility(userId)`: Reads user accumulated EXP against `PlatformConfig.career.founderUnlockExp` (12,000) and asserts eligible role (`EMPLOYEE` or returning ex-founder `JOB_SEEKER`). Returns eligibility flag, current EXP, required EXP, deficit, role, starter coin amount (1,000), availability flag, and reason.
    - `unlockFounderMode(userId, confirm)`: Executes within `withTransaction` with graceful standalone fallback:
      1. Validates explicit confirmation (`confirm: true` enforced via Zod schema).
      2. Validates EXP threshold ($\ge 12,000$) and role eligibility.
      3. Concurrency guard: executes atomic `UserModel.findOneAndUpdate` matching `{ _id, careerRole: { $ne: 'FOUNDER' } }`, preventing race-condition double-unlocks.
      4. Employment termination (Spec §3.1 & §12.1): finds active `CompanyEmployee`, updates to `status: 'TERMINATED'`, sets `endedAt`, appends history, decrements `Company.employeeCount` by 1, and resolves active warnings.
      5. One-time starter capital: if `founderStarterCoinGranted === false`, credits 1,000 CorpCoin with type `'FOUNDER_STARTER_GRANT'` in `corpCoinTransactions` and flags `founderStarterCoinGranted = true`. If previously granted (e.g. re-unlock), 0 coins are credited.
      6. Creates/updates `founders` collection document (`status: 'ACTIVE'`).
      7. Dispatches in-app notification (`FOUNDER_UNLOCKED`).
  - **REST Endpoints & Routing:**
    - `GET /api/founder/eligibility` (`authenticateJwt`): Returns eligibility details.
    - `POST /api/founder/unlock` (`authenticateJwt`, Zod validated): Authoritatively unlocks Founder Mode.
    - Mounted on `/api/founder` and `/api/v1/founder` in `app.ts`.

---

### ADR-063: Founder Company Creation, AI Bot Store, and State Machine Transition to OPEN FOR HIRING (TASK P8.2)

- **Status:** ACCEPTED
- **Context:** Specification Sections 7, 8, 12, 13, 26 (Collections 7 & 9), Decision D13, and D15 define enterprise establishment and AI workforce acquisition for active founders:
  1. An active founder can operate at most 1 active company in v1 (`config.founder.maxActiveCompanies: 1`). Company creation costs 100 CorpCoin (`config.founder.companyCreationCost`), debiting user liquidity and recording an immutable double-entry ledger entry (`type: 'COMPANY_CREATION'`).
  2. Founders purchase AI bots to power organizational automation: Basic Hiring Bot (250 CorpCoin), Basic Task Bot (250 CorpCoin), and Basic Evaluation Bot (250 CorpCoin). Advanced bots (400 CorpCoin in config) are locked/unpurchasable in v1 per D13.
  3. The `companyBots` model must strictly reference abstract bot types (`'HIRING_BOT' | 'TASK_BOT' | 'EVALUATION_BOT'`) and never store or couple to external AI providers (Gemini, OpenAI, Groq), preserving total provider agnosticism.
  4. Each bot purchase debits 250 CorpCoin with ledger type `'BOT_PURCHASE'` and `referenceId = bot._id`.
  5. A company becomes `isOpenForHiring = true` if and only if all three basic bots are acquired.
  6. The complete initialization cycle (company creation + 3 basic bots) requires exactly $100 + 250 + 250 + 250 = 850$ CorpCoin, leaving a 150 CorpCoin operational buffer from the 1,000 starter grant.
- **Decision:**
  - **Data Models:**
    - Created `CompanyBotModel` (`companyBots` collection per Spec Collection 9) with fields `companyId`, `botType` (`'HIRING_BOT' | 'TASK_BOT' | 'EVALUATION_BOT'`), `tier` (`'BASIC' | 'ADVANCED'`), `purchaseCost`, `isActive`, and `purchasedAt`. Enforced unique compound index `{ companyId: 1, botType: 1 }`.
    - Added `isOpenForHiring: boolean` to `CompanyModel` (default: `false` for founder companies, `true` for platform companies).
  - **Validation (`server/src/schemas/founder.schema.ts`):**
    - `createFounderCompanySchema`: validates company name (2–100 chars), description, and hired career domains.
    - `purchaseBotSchema`: validates and normalizes bot type aliases (`HIRING` -> `HIRING_BOT`, etc.), rejecting advanced bot types with clear errors.
  - **Service Layer (`FounderService`):**
    - `createCompany(userId, input)`: Verifies `careerRole === 'FOUNDER'`, enforces 1 active company limit per founder, verifies name uniqueness, verifies CorpCoin balance $\ge 100$, and executes atomic transaction debiting 100 CorpCoin via `CorpCoinService.debit` (`type: 'COMPANY_CREATION'`), creating the company, and linking `founder.companyId`.
    - `buyBot(userId, input)`: Verifies active company ownership, rejects advanced bots (D13), checks duplicate bot purchase, verifies CorpCoin balance $\ge 250$, debits 250 CorpCoin via `CorpCoinService.debit` (`type: 'BOT_PURCHASE'`, `referenceId: bot._id`), creates `CompanyBot`, checks if all 3 basic bots are owned, and automatically updates `company.isOpenForHiring = true`.
    - `getBots(userId)`: Returns purchased bots and storefront catalog with ownership/locked state.
    - `getFounderCompany(userId)`: Returns active company details, bots roster, and hiring state.
  - **REST Endpoints:**
    - `POST /api/founder/company` (`authenticateJwt`): Creates founder company (201 Created).
    - `GET /api/founder/company` (`authenticateJwt`): Retrieves founder company (200 OK).
    - `POST /api/founder/bots/purchase` (`authenticateJwt`): Buys bot (201 Created).
    - `GET /api/founder/bots` (`authenticateJwt`): Retrieves bot catalog & owned bots (200 OK).

---

### ADR-064: Connecting Founder Companies to Hiring & Task Evaluation Engines via AI Gateway PIPELINE Pool, Requisition Controls, and Multi-Tenant Privacy Guards (TASK P8.3)

- **Status:** ACCEPTED
- **Context:** Specification Sections 6, 12, 13, 26 (Collections 7, 8, 9, 10, 11, 17, 18, 19), and 53 define the integration of founder-owned companies with the hiring and performance management engines:
  1. Once a founder company transitions to `isOpenForHiring: true` (having acquired all 3 basic bots per ADR-063), job seekers can discover and apply for open positions.
  2. The hiring engine (ATS screening, stage chats, final review offer) and employee daily task/evaluation engine resolve behavior through the company's bots via the AI Gateway `PIPELINE` pool. Bots remain completely abstract; companies never know which underlying provider (Gemini, OpenAI, Groq) processes requests, ensuring seamless provider failover and resilience.
  3. Founders must have complete visibility and control over their own company's requisitions and workforce:
     - Create and close job openings within their company's approved domains (`domainsHired`).
     - View applicants, stage progression statuses, and evaluation feedback.
     - Inspect the employee roster with active headcount, `maxEmployees` (from config/company, default 20), and remaining capacity.
  4. Multi-Tenant Privacy and Data Isolation Guards:
     - Founders cannot view, modify, or close job openings belonging to other companies (403 Forbidden).
     - Founders cannot view applicant rosters or individual application details of other companies (403 Forbidden).
     - Founders cannot edit, tamper with, or override candidate/employee evaluation outcomes, scores, feedback, or EXP allocations (strictly read-only views).
  5. Hiring Capacity Safeguards:
     - Job seekers cannot apply to founder companies that are not open for hiring (`isOpenForHiring === false`) or that have reached maximum employee capacity (`employeeCount >= maxEmployees`).
- **Decision:**
  - **Application Service Invariant Guards (`application.service.ts`):**
    - Updated `applyForJob` to verify `isOpenForHiring !== false` and `employeeCount < maxEmployees` (default 20 from config) for founder companies.
  - **Validation Schemas (`server/src/schemas/founder.schema.ts`):**
    - `createFounderJobSchema`: validates job title, domain (`SOFTWARE_ENGINEERING`, `CLOUD_ENGINEERING`, `AI_ENGINEERING`), requirements, description, target level, and simulated salary band.
    - `listFounderApplicationsQuerySchema`: supports optional status, stage, and jobId filtering with strict pagination bounds.
  - **Founder Service Operations (`FounderService`):**
    - `createJob(userId, input)`: Verifies active company ownership, `isOpenForHiring: true`, domain included in company's `domainsHired`, and headcount capacity $< maxEmployees$. Creates `CompanyJob` with `status: 'OPEN'`, `isOpen: true`.
    - `closeJob(userId, jobId)`: Enforces ownership (`job.companyId === founder.companyId`), rejecting foreign founders with 403 Forbidden. Sets `status: 'CLOSED'`, `isOpen: false`.
    - `getJobs(userId)`: Returns all job postings for the founder's company.
    - `getEmployees(userId)`: Returns active and under-review employee roster with `currentCount`, `maxEmployees` (from config), and `remainingCapacity`.
    - `getApplications(userId, filters)`: Scopes queries strictly to `companyId = founder.companyId`. If `filters.jobId` is specified, verifies it belongs to the founder's company, returning 403 Forbidden on foreign jobs.
    - `getApplicationById(userId, applicationId)`: Returns candidate application details, stage evaluations, and feedbacks. Throws 403 Forbidden if `application.companyId !== founder.companyId`. Read-only; no endpoints exist to alter evaluation records.
  - **REST Endpoints (`founder.routes.ts` & `founder.controller.ts`):**
    - `POST /api/founder/jobs` (`authenticateJwt`): Creates job opening (201 Created).
    - `GET /api/founder/jobs` (`authenticateJwt`): Lists company jobs (200 OK).
    - `PATCH /api/founder/jobs/:id/close` (`authenticateJwt`): Closes job opening (200 OK).
    - `GET /api/founder/employees` & `GET /api/founder/company/employees` (`authenticateJwt`): Lists company employee roster & capacity (200 OK).
    - `GET /api/founder/applications` (`authenticateJwt`): Lists company applicants with filters (200 OK).
    - `GET /api/founder/applications/:id` (`authenticateJwt`): Views detailed applicant evaluations (200 OK).
  - **Verification:**
    - Verified by `server/src/tests/founder-engines-integration.test.ts` (10 tests) covering job requisition controls, multi-tenant cross-company security guards, applicant evaluation immutability, and an end-to-end integration lifecycle (job seeker hired into founder company, receives AI task via PIPELINE pool, submits solution, evaluated with score & EXP awarded).

---

### ADR-065: Deterministic Company Simulation Engine Architecture, Bounded Modifiers, and Insolvency State Machine (TASK P8.4)

- **Status:** APPROVED
- **Context:** Specification Sections 7.4, 8.2, 13, 14, 15, 20, 21, 22, 26 (Collections 24, 25, 26), and Decision D14 require a deterministic simulation model for founder companies:
  1. AI Gateway (`PIPELINE` pool) generates rich business dilemma narratives and option descriptions, but under no circumstances determines numeric financial metrics or modifier magnitudes.
  2. The backend is 100% authoritative over revenue, expenses, profit, financial health, employee satisfaction, productivity, retention, and reputation.
  3. Modifiers are bounded by catalog ranges, and formulas are purely deterministic.
  4. At financial health $H \le -1000$ CorpCoin, the company undergoes automatic bankruptcy liquidation: status becomes `'BANKRUPT'`, active employees are released back to `'JOB_SEEKER'`, open jobs are closed, and the founder reverts to `'JOB_SEEKER'` while retaining lifetime EXP and personal CorpCoin balance.
- **Decision:**
  - Designed the complete simulation engine in `docs/SIMULATION_DESIGN.md`.
  - Core formulas locked:
    - $\text{dailyRevenue} = \max(0, 100 + (N \times P \times 5) + (Q \times 2) + \Delta \text{rev})$
    - $\text{dailyExpenses} = \max(0, 50 + (N \times 10) + (B \times 10) + \Delta \text{exp} + \text{immediateCost})$
    - $\text{dailyProfit} = \text{dailyRevenue} - \text{dailyExpenses}$
    - $H_{\text{new}} = H_{\text{prev}} + \text{dailyProfit}$
  - Daily scenario lifecycle (`companyScenarios` & `companyDecisions`): exactly 1 dilemma per calendar day with 3–4 options; unchosen dilemmas expire naturally.
  - Snapshot persistence in `companyFinancials` (Spec Collection 26) with UTC date idempotency.
  - User explicitly reviewed and confirmed approval before code implementation.

---

### ADR-066: Deterministic Simulation Implementation, Modifier Template Binding & Automatic Insolvency Liquidation (TASK P8.5)

- **Status:** ACCEPTED
- **Context:** Following design approval in ADR-065, implement the company simulation engine adhering strictly to Spec Collections 24, 25, 26, Decision D14, and `docs/SIMULATION_DESIGN.md`:
  1. Build `CompanyScenario` (`companyScenarios`), `CompanyDecision` (`companyDecisions`), and `CompanyFinancials` (`companyFinancials`) models.
  2. Implement idempotent 1 scenario per founder per day based on UTC `dayKey`.
  3. AI generates dilemma text and options where each option references a backend template ID; AI cannot invent numeric effects.
  4. SimulationEngine executes the daily tick deterministically and writes immutable financials snapshots.
  5. Automatic bankruptcy liquidation triggered when financial health $H \le -1000$.
- **Decision:**
  - **Models & Enums:**
    - Created `CompanyScenarioModel` (Collection 24) with compound unique index `{ companyId: 1, date: 1 }`.
    - Created `CompanyDecisionModel` (Collection 25) with unique index `{ scenarioId: 1 }`.
    - Created `CompanyFinancialsModel` (Collection 26) with indexes `{ companyId: 1, recordedAt: -1 }` and `{ companyId: 1, date: 1 }` (unique).
    - Updated `CompanyModel` with live simulation fields: `employeeSatisfaction`, `retentionRate`, `cumulativeRevenue`, `cumulativeProfit`, and `operatingDays`.
    - Added enums `CompanyScenarioStatus`, `ScenarioCategory`, `ScenarioOptionId`, and `NotificationType.COMPANY_BANKRUPT`.
  - **Modifier Template Catalog & Separation:**
    - Defined `MODIFIER_TEMPLATES` in `server/src/schemas/simulation.schema.ts` mapping template IDs to bounded numeric modifiers.
    - AI Gateway produces narrative texts and option descriptors with mandatory `modifierTemplateId` references; backend resolves numbers via `resolveTemplateModifiers` and rejects direct LLM numbers.
  - **Simulation Engine & Service:**
    - Created `simulationEngine.ts`: pure functions computing productivity $P$, revenue, expenses, profit, health, secondary metrics clamping, and insolvency checks.
    - Created `SimulationService`:
      - `getDailyScenario`: checks for existing dayKey scenario; generates via AI Gateway (`PIPELINE` pool) with fallback.
      - `submitDecision`: transitions scenario to `'DECIDED'` and saves immutable decision record.
      - `executeDailyTick`: idempotent tick per UTC dayKey; handles expired scenarios; executes pure math engine; writes `companyFinancials`; triggers `executeBankruptcyLiquidation` when $H \le -1000$.
      - `executeBankruptcyLiquidation`: marks company `'BANKRUPT'`, reverts founder to `'JOB_SEEKER'`, terminates employees and reverts their roles to `'JOB_SEEKER'`, closes jobs, writes immutable audit log and notifications, preserving founder EXP and personal CorpCoins.
  - **REST Endpoints & Testing:**
    - Mounted `/api/founder/simulation` (`/scenario`, `/decision`, `/tick`, `/financials`).
    - Added 21 unit and integration tests (`simulation-engine.test.ts` and `simulation-service.test.ts`) verifying the 3 worked examples from `docs/SIMULATION_DESIGN.md` (Good Day, Bad Day, 4-day Bankruptcy Path), template resolution, idempotency, and liquidation lifecycle.

---

### ADR-067: Transactional Bankruptcy Liquidation, Threshold Boundary (-999 vs -1000) & Founder Re-Entry Protocol (TASK P8.6)

- **Status:** ACCEPTED
- **Context:**
  - Specification Section 12, 14, 21, and Decision D14 require authoritative bankruptcy execution when company financial health drops to $\le \text{bankruptcyThreshold}$ (default $-1000$ from `PlatformConfig.company.bankruptcyThreshold`).
  - Liquidation must execute in a single atomic database transaction: company status becomes `BANKRUPT`, `isOpenForHiring = false`, `employeeCount = 0`, all open jobs closed, employees terminated and released to `JOB_SEEKER` with notifications, founder `careerRole` reverted to `JOB_SEEKER` keeping EXP and history, with notifications and immutable audit logging.
  - Founder CorpCoin handling clarification: User explicitly confirmed that the founder's personal CorpCoin balance remains untouched (company debt is wiped with the liquidated enterprise; personal liquidity and lifelong EXP are preserved, and `founderStarterCoinGranted` stays `true` so no starter coins are re-granted upon subsequent Founder Mode re-unlocks).
- **Decision:**
  - **Single Transaction Execution:**
    - Refactored `SimulationService.executeBankruptcyLiquidation` to execute within `withTransaction` session, gracefully handling replica set sessions and standalone MongoDB fallbacks.
    - Updated `CompanyModel` (`status = 'BANKRUPT'`, `isOpenForHiring = false`, `employeeCount = 0`), `UserModel` (`careerRole = 'JOB_SEEKER'`), `FounderModel` (`status = 'BANKRUPT'`), `CompanyEmployeeModel` (`status = 'TERMINATED'`, `endedAt = now`, liquidation history entry appended), and `CompanyJobModel` (`isOpen = false`, `status = 'CLOSED'`) with session options.
    - Dispatched `COMPANY_BANKRUPT` in-app notifications to all released employees and the founder.
    - Wrote immutable audit log (`action = 'COMPANY_BANKRUPTCY_LIQUIDATION'`, `targetType = 'Company'`, `targetCollection = 'companies'`).
  - **Threshold Boundary Precision:**
    - Pure `isBankrupt(financialHealth, threshold)` and `executeDailyTick` integration tested at the exact single-integer boundary:
      - $H = -999 \to$ not bankrupt, company remains `ACTIVE`, `isOpenForHiring = true`, liquidation not called.
      - $H = -1000 \to$ bankrupt, company transitions to `BANKRUPT`, liquidation invoked.
      - Dynamic threshold from `PlatformConfig` (e.g. $-500$) respected ($H = -499 \to$ not bankrupt, $H = -500 \to$ bankrupt).
  - **Founder Re-Entry & Zero Coin Re-grant:**
    - Bankrupt founder retains `careerRole = 'JOB_SEEKER'`, lifelong accumulated EXP (`totalExp` & `totalExpCached`), and personal CorpCoin balance untouched.
    - Founder can immediately participate in talent market as a job seeker.
    - `founderStarterCoinGranted` stays `true`. When the founder re-unlocks Founder Mode (`FounderService.unlockFounderMode`), `hasUnlockedBefore = true` satisfies eligibility, but `starterCoinAvailable = false` and `starterCoinsGranted = 0`. No starter CorpCoin ledger entry is created, and personal balance is not incremented.
    - Previous bankrupt company does not block creating a new company since `status === 'BANKRUPT'` (not `ACTIVE`).
  - **Testing Coverage:**
    - Created dedicated test suite `server/src/tests/bankruptcy.test.ts` (11 passing tests) covering the exact boundary (-999 vs -1000), atomic session liquidation, employee releases, job closures, founder re-entry, and verification that starter coins are never re-granted across multiple bankruptcy/unlock cycles.

### ADR-068: Founder Mode Frontend Architecture, Executive Design System & Simulation Telemetry (TASK P8.7)

- **Status:** ACCEPTED
- **Context:**
  - TASK P8.7 requires complete frontend support for Founder Mode across all 9 core operational views:
    1. Founder Mode Unlock (`/founder/unlock`): Eligibility status, progression meter, starter capital grant banner, transition confirmation modal.
    2. Create Company Wizard (`/founder/company/new`): Incorporation form, domain selection, live balance preview and cost breakdown (100 CC).
    3. AI Bot Storefront (`/founder/bots`): 3 basic bots (250 CC each), owned states, live CorpCoin debit, Open for Hiring activation banner.
    4. Executive Company Dashboard (`/founder`): Financial health gauge with insolvency danger zone, revenue/expense/profit metrics, satisfaction, productivity, retention, reputation telemetry, and employee roster table.
    5. Daily Dilemma & Tick Execution (`/founder/simulation`): Daily scenario dilemma, 2-4 strategic options with bounded modifier tags, rationale input, decision submission, and simulation tick execution runner with feedback.
    6. Job Requisition Manager (`/founder/jobs`): Active and archived job postings, publish requisition modal, close job action.
    7. Applicant Pipeline (`/founder/applicants`): Multi-stage candidate intake tracker, evaluation inspection modal with bot round scores and feedback.
    8. CorpCoin Double-Entry Ledger (`/founder/ledger`): Transaction history table tracking seed grants, company incorporation fees, and bot purchases.
    9. Bankruptcy Outcome Screen (`/founder/bankrupt`): Liquidation hero screen displaying asset preservation (lifelong EXP, personal CorpCoin) and talent market re-entry.
- **Decision:**
  - **Design System:** Created `Founder.module.css` following the platform's Cyber-Corporate executive aesthetic using design tokens (`tokens.css`), dark mode glassmorphism, responsive data grids, needle gauge for financial health, and color-coded telemetry banners (emerald, cyan, gold, crimson).
  - **Authoritative Backend Integration:** All views consume authoritative server endpoints (`/founder/*` and `/founder/simulation/*`). React code strictly displays and formats values without ever mutating or deciding economic balances, company solvency, or evaluation scores.
  - **Navigation & Routing:** Added 9 routes in `App.tsx` guarded by `ProtectedRoute`. Configured `Sidebar.tsx` with dedicated `Executive HQ` navigation group for founders, dynamically updating active states.
  - **Ledger Route:** Added `GET /api/founder/ledger` route and controller to `server/src/routes/founder.routes.ts` and `founder.service.ts` to power the immutable double-entry transaction history view.
  - **Testing Coverage:** Implemented `client/src/tests/founder.test.tsx` (12 passing tests) covering eligibility checks, modal confirmation, company formation form, bot purchases, dashboard gauge and metrics, daily dilemma decision submission and tick execution, job opening lifecycle, applicant evaluation inspector, ledger display, and bankruptcy outcome screen.

---

### ADR-069: Global Deterministic Leaderboards, Precomputed Snapshot Caching & Multi-Role Visibility (TASK P9.1)

- **Status:** ACCEPTED
- **Context:** Specification Section 15, Section 22, and Section 26 (Collection 35) require global deterministic leaderboards across 12 distinct categories covering both individual engineers and corporate entities. Rankings must be derived strictly from authoritative backend stored values (never AI-generated claims or client self-reported numbers), exclude suspended users, bankrupt companies, and demo pool simulation records, support precomputed caching and pagination, and be accessible to all roles.
- **Decision:**
  - **Data Model (`LeaderboardModel` for Collection 35):**
    - Tracks `{ category, period, rankings, totalEntries, calculatedAt }` with compound unique index on `{ category: 1, period: 1 }`.
    - `category` supports 12 canonical enum tokens:
      - Users: `USER_EXP`, `USER_LEVEL`, `USER_CORPCOIN`, `USER_PERFORMANCE`, `USER_FOUNDER`.
      - Companies: `COMPANY_PROFIT`, `COMPANY_REVENUE`, `COMPANY_WORKFORCE`, `COMPANY_RETENTION`, `COMPANY_RATING`, `COMPANY_GROWTH`, `COMPANY_LOSS_MAKING`.
    - `period` supports `'ALL_TIME'`, `'MONTHLY'`, `'WEEKLY'`, `'DAILY'` (default: `'ALL_TIME'`).
  - **Deterministic Pure Aggregation & Invariant Filtering (`RankingService`):**
    - Derived strictly from primary backend collections (`users`, `profiles`, `companies`, `companyFinancials`, `performanceRecords`, `founders`).
    - Exclusions enforced unconditionally:
      - Suspended users (`status: { $ne: 'SUSPENDED' }`, `isSuspended !== true`) and system accounts (`careerRole: { $ne: 'NONE' }`) are excluded from user rankings.
      - Bankrupt companies (`status: { $ne: 'BANKRUPT' }`) and demo simulator companies (`aiProviderPool: { $ne: 'DEMO' }`) are excluded from company rankings.
      - Loss-making list includes active struggling companies (`status !== 'BANKRUPT'`) sorted by lowest cumulative profit and financial health ascending.
    - Growth calculation combines 7-day delta in revenue and workforce from `CompanyFinancials` snapshots with operational velocity fallback.
  - **Precomputed Caching & Event Triggers:**
    - `getLeaderboard` retrieves the precomputed snapshot from `leaderboards` collection with pagination (`page`, `limit`) and optional domain filtering (`domain`).
    - Cache invalidation and refresh supported via `POST /api/leaderboards/refresh` and automatically triggered on simulation tick completion (`SimulationService.executeDailyTick`).
  - **Public / Multi-Role REST Endpoints (`ranking.routes.ts`):**
    - Mounted at `/api/leaderboards` (and alias `/api/v1/leaderboards`).
    - Accessible to all authenticated users regardless of role (`JOB_SEEKER`, `EMPLOYEE`, `FOUNDER`, `ADMIN`, `AI_MANAGER`).
  - **Cyber-Corporate Frontend (`LeaderboardsPage.tsx`, `Leaderboards.module.css`):**
    - Segment switcher (`Engineering Talent` vs `Corporate Rankings`), category chips bar, domain filter dropdown, top 3 visual podium cards (Champion 🥇, Runner Up 🥈, Bronze 🥉), and responsive full rankings table.
  - **Testing Coverage:**
    - Server: 15 Vitest tests (`server/src/tests/ranking.test.ts`) verifying all 12 categories, exclusion criteria, pagination, domain filtering, snapshot caching, and controller operations.
    - Client: 4 Vitest tests (`client/src/tests/leaderboards.test.tsx`) verifying rendering, podium highlights, segment switching, domain filtering, and cache refresh toast.

---

### ADR-070: Complete Employee & Founder Notifications Lifecycle, Unread Counters & Advance Warning Expiry (TASK P9.2)

- **Status:** ACCEPTED
- **Context:** Specification Section 24, Section 26.36 (Collection 36), and Section 27.8 require real-time in-app notifications alerting participants to career milestones, disciplinary interventions, founder business scenarios, and AI processing outcomes. Missing notification event triggers (demotion, termination, advance notice of expiring warnings, daily business scenario ready, low balance warning, and asynchronous AI completion) needed full lifecycle coverage with unread counts and pagination.
- **Decision:**
  - **Canonical Notification Types (`server/src/types/enums.ts`, `client/src/api/notifications.ts`):**
    - Expanded `NotificationType` enum and `NOTIFICATION_TYPES` list with 6 dedicated event types:
      - `DEMOTION`: Emitted when an employment review lowers employee level ($L > 1$).
      - `TERMINATION`: Emitted when an employment review or administrative force-termination terminates employment ($L = 1$).
      - `WARNING_EXPIRING_SOON`: Emitted when an active performance warning is within 3 days of expiring.
      - `DAILY_SCENARIO_READY`: Emitted when a new strategic daily dilemma is generated for the founder's company.
      - `LOW_BALANCE_WARNING`: Emitted when company operating financial health enters severe distress ($\le -500$, approaching bankruptcy threshold).
      - `AI_RESULT_READY`: Emitted when asynchronous background AI processing (such as resume analysis extraction) completes.
  - **Disciplinary Lifecycles & Advance Warning Expiry (`DisciplineService`):**
    - Rewired `executeDemotion` and `executeTermination` to use dedicated `DEMOTION` and `TERMINATION` types with deep action links (`/employee/dashboard` and `/jobs`).
    - Implemented `checkAndNotifyExpiringWarnings(userId?, daysThreshold = 3)`: Idempotently scans active warnings where `expiresAt` is within 3 days and dispatches a single advance notification per warning ID.
  - **Daily Operations & Founder Business Lifecycles:**
    - `DailyTaskService`: Dispatches `TASK_ASSIGNED` when daily tasks are assigned or fulfilled by background AI workers.
    - `SimulationService`: Dispatches `DAILY_SCENARIO_READY` upon daily dilemma creation, `LOW_BALANCE_WARNING` during daily ticks if health drops to $\le -500$, and equips `COMPANY_BANKRUPT` liquidation notifications with explicit navigation links.
    - `ResumeAnalysisService`: Dispatches `AI_RESULT_READY` upon successful asynchronous resume parsing completion.
  - **Fast Unread Counter Endpoint & Dependency Injection:**
    - Added `GET /api/notifications/unread-count` in `notification.routes.ts` returning `{ unreadCount: number }`.
    - Added optional dependency injection constructor parameter to `NotificationController` for clean test isolation.
  - **No-Invention Compliance:**
    - Confirmed notification preferences are completely omitted as they are absent from `CORPVERSE_SPECIFICATION.md`.
  - **Client UI & Topbar Bell Enhancement:**
    - Extended `NotificationBell` icon mapping with vector symbols and colors for all new notification types (`DEMOTION`, `TERMINATION`, `WARNING_EXPIRING_SOON`, `DAILY_SCENARIO_READY`, `LOW_BALANCE_WARNING`, `AI_RESULT_READY`, `TASK_ASSIGNED`).
  - **Testing Coverage:**
    - Implemented `server/src/tests/notification-events.test.ts` (10 passing tests) verifying unread counts, pagination, authorization guards, demotion/termination dispatches, and advance warning expiry deduplication.

---

### ADR-071: Admin Management APIs, Confirmation Safety Mechanism & Permission Matrix Enforcement (TASK P9.3)

- **Status:** ACCEPTED
- **Context:** Specification Section 22, Section 25, Section 29 (Permission Matrix), Section 30 (PlatformConfig), and Section 43 require platform administrators to oversee users, taxonomy, enterprises, jobs, economic balances, and system configuration. Destructive operations (account deletion, company removal, economy reset, force termination) strictly require an explicit confirmation challenge and mandatory justification reasons, writing immutable audit records to `auditLogs`. Administrators must never see password hashes or API keys.
- **Decision:**
  - **Zod Schemas (`server/src/schemas/admin.schema.ts`):**
    - `adminQueryUsersSchema`: Filter, search (by email or display name), and paginated user retrieval.
    - `adminUpdateUserSchema`: Updatable user and profile fields requiring `reason` ($\ge 10$ chars).
    - `adminUserActionReasonSchema`: Account suspension and restoration reason validation.
    - Dangerous Operations: `adminDeleteUserSchema` (`CONFIRM_DELETE_USER`), `adminDeleteCompanySchema` (`CONFIRM_DELETE_COMPANY`), `adminResetEconomySchema` (`CONFIRM_RESET_ECONOMY`).
    - `adminConfigSectionParamSchema` & `adminUpdateConfigSectionBodySchema`: Enforces valid section enum (`founder`, `employee`, `company`, `applications`, `ai`, `career`, `bots`, `ats`, `security`), section-specific Zod schema parsing, and mandatory audit reasons.
  - **Admin Service (`server/src/services/admin/admin.service.ts`):**
    - `listUsers`: Paginates users, resolves profiles, and strictly projects `.select('-passwordHash')` ensuring zero hash leakage.
    - `getUserById`: Retrieves user, profile, employment, and founder records without password hashes.
    - `updateUser`, `suspendUser`, `restoreUser`: Mutates user state and records immutable audit entries via `AuditService.record()`.
    - `deleteUser`: Enforces confirmation string and reason; prevents admin self-deletion; removes user, profile, and active refresh/verification tokens.
    - `deleteCompany`: Enforces confirmation string and reason; releases employees back to `JOB_SEEKER`; closes company jobs; marks company suspended.
    - `resetEconomy`: Enforces confirmation string and reason; resets balances for single user or globally across all users with audit logs.
    - `getActiveConfig` & `updateConfigSection`: Validates section payloads against section Zod schemas, merges into active configuration, bumps version, updates cache, and logs audit trail.
  - **REST Endpoints (`server/src/routes/admin.routes.ts`, `server/src/controllers/admin.controller.ts`):**
    - Mounted under `/api/admin` and guarded by `authenticateJwt` and `requirePlatformRole('ADMIN')`.
    - Integrated with dependency injection in `AdminController` and `createApp` for isolated testing.
  - **Permission Matrix Enforcement:**
    - Verified that unauthenticated requests receive 401 Unauthorized.
    - Verified that `JOB_SEEKER`, `EMPLOYEE`, `FOUNDER`, and `AI_MANAGER` receive 403 Forbidden on all Admin routes.
    - Verified that `ADMIN` platformRole is authorized.
    - Verified that password hashes and API keys are never exposed in any API response.
  - **Testing Coverage:**
    - Added `server/src/tests/admin-management.test.ts` (31 Vitest tests) covering user listing, search, detail retrieval, updates, suspensions, restores, dangerous operations confirmation gates, PlatformConfig section validations, and the permission matrix.

---

### ADR-072: Admin Analytics, Bounded Date Aggregations, Telemetry Metrics & Paginated Viewers (TASK P9.4)

- **Status:** ACCEPTED
- **Context:** Specification Section 22, Section 28, Section 30, and Section 43 dictate administrative observability over platform dynamics: user distribution across career roles and domains, application funnels by stage and rejection reasons, daily task completions and score bands, EXP and CorpCoin monetary circulation, corporate entities and financial performance, AI infrastructure usage, latency, failure rates, and background queue depth. To prevent unindexed table scans on large MongoDB collections, all analytical aggregations must enforce bounded date ranges. Administrative viewers for audit logs, AI telemetry logs, and AI background queues must support pagination, indexing, and filtering without exposing sensitive authentication credentials or keys.
- **Decision:**
  - **Bounded Date Range Enforcer (`server/src/schemas/analytics.schema.ts`):**
    - Enforced `boundedDateRangeSchema`: default window of past 30 days (`resolveDateRange`), maximum bounded window of 90 days (`MAX_DATE_RANGE_MS`), and strict invariant `startDate <= endDate`.
    - Defined Zod schemas for viewers: `auditLogsViewerQuerySchema` (actorId, actorRole, action, targetType, date range), `aiLogsViewerQuerySchema` (providerCode, taskType, pool, success, date range), `aiQueueViewerQuerySchema` (status, pool, taskType) with `page` (min 1, default 1) and `limit` (min 1, max 100, default 20).
  - **Analytics Service (`server/src/services/admin/analytics.service.ts`):**
    - `getUserAnalytics`: Aggregates total, active, and suspended user counts, distributions by `careerRole`, `platformRole`, and profile `domain`, and registration trends over bounded date ranges.
    - `getApplicationAnalytics`: Aggregates total applications, distributions by stage, status, rejection reason stages from `FeedbackModel`, and top missing skills using MongoDB `$unwind`.
    - `getTaskAnalytics`: Aggregates employee tasks, submissions, submission rate percentage, average evaluation score, score stats (min, max), score bands distribution matching Spec Section 11/12, and daily score trends.
    - `getEconomyAnalytics`: Aggregates total EXP circulation, total CorpCoin circulation from `UserModel`, and transaction counts/volume grouped by type from `ExpTransactionModel` and `CorpCoinTransactionModel`.
    - `getCompanyAnalytics`: Aggregates companies by status, active employee roster count, and company financial outcomes (`totalRevenue`, `totalExpenses`, `totalProfit`, `avgDailyRevenue`, `avgDailyExpenses`).
    - `getAiAnalytics`: Aggregates AI request counts by provider and task type from `AIRequestLogModel`, latency telemetry (`avgLatencyMs`, `minLatencyMs`, `maxLatencyMs`, `totalTokens`, total/success/failed call counts, failure rate percentage), error breakdowns from `AIResponseLogModel`, and real-time queue depth by status from `AIJobModel`.
    - Paginated Viewers: `getAuditLogsViewer`, `getAiLogsViewer`, and `getAiQueueViewer` executing indexed queries with `.skip()` and `.limit()`.
  - **REST Endpoints (`server/src/routes/admin.routes.ts`, `server/src/controllers/analytics.controller.ts`):**
    - Mounted 9 endpoints under `/api/admin/analytics/*`:
      - `GET /api/admin/analytics/users`
      - `GET /api/admin/analytics/applications`
      - `GET /api/admin/analytics/tasks`
      - `GET /api/admin/analytics/economy`
      - `GET /api/admin/analytics/companies`
      - `GET /api/admin/analytics/ai`
      - `GET /api/admin/analytics/audit-logs`
      - `GET /api/admin/analytics/ai-logs`
      - `GET /api/admin/analytics/ai-queue`
    - Guarded strictly by `authenticateJwt` and `requirePlatformRole('ADMIN')`.
  - **Testing Coverage:**
    - Added `server/src/tests/admin-analytics.test.ts` (20 Vitest tests) verifying date bounding, aggregation logic, paginated viewers, controller error forwarding, and RBAC matrix.

### ADR-073: Frontend Implementation of Leaderboards Position Highlight, Dedicated Notifications Center, Comprehensive Admin Console, and Typed Challenge Confirmations (TASK P9.5)

- **Status:** ACCEPTED
- **Context:** Spec Sections 22, 43, and Task P9.5 require client-side interfaces connecting authoritatively to the ranking, notification, governance, and analytics APIs created in Tasks P9.1–P9.4. This includes:
  1. Global Leaderboards (`/leaderboards`): category and period tabs with dynamic banner displaying authenticated user's current standing and table row highlighting with "You" pill.
  2. Notifications Center (`/notifications`): dedicated full-page notifications management center with unread counter, type/category filters (Career, Discipline, Company, AI), click-to-read with routing, and "Mark All as Read" action.
  3. Admin Console (`/admin`): 7 unified governance panels:
     - User Roster: search, career role/status filtering, editing user profile/roles with audit reasons, suspension/restoration with audit reasons, and hard delete.
     - PlatformConfig Editor: section selector, formatted JSON textarea editor, version bump display, and mandatory audit justification input ($\ge 10$ chars).
     - Companies & Jobs: company roster with financial status/ratings, and job openings with status toggling.
     - Bounded Analytics Dashboard: time window selector (7d, 30d, 90d), KPI grid (Users, Applications, Tasks, EXP, CorpCoin, AI Latency, Active Workforce), score band charts, and application stage funnel.
     - Audit Log Explorer: append-only audit trail viewer with action filtering and JSON state diff inspection modal.
     - AI Background Queue: live queue monitor with status filters (`PENDING`, `PROCESSING`, `WAITING_FOR_PROVIDER`, etc.) and attempt counters.
     - Dangerous Economy Reset Tool: global vs targeted user reset selector with strict safety challenge.
  4. Typed Confirmation Safety Modal: reusable `TypedConfirmationModal` requiring exact string match of destructive challenge token and minimum 10-character justification reason before unlocking confirm buttons.
- **Decision:**
  - **Admin API Client Module (`client/src/api/admin.ts`):**
    - Typed API client implementing methods for user management, PlatformConfig section inspection and patching, companies and jobs listing and manipulation, bounded analytics aggregations, paginated log and queue viewers, and economy reset.
  - **Leaderboards Page Enhancement (`client/src/pages/leaderboards/LeaderboardsPage.tsx`):**
    - Evaluated logged-in user identity against ranking items via `user.id || user.userId || user.displayName`.
    - Added `myStandingBanner` rendering rank badge and score summary.
    - Added `myRankRow` and `myBadge` ("You") styling on table rows.
  - **Dedicated Notifications Center (`client/src/pages/NotificationsPage.tsx`):**
    - Mounted at `/notifications` and added link from `NotificationBell` popup footer and sidebar navigation.
    - Added category filter pills: `All Alerts`, `Unread`, `Career & Hiring`, `Employment Discipline`, `Corporate Operations`, `AI & Tasks`.
    - Implemented click-to-read with `notificationsApi.markRead()` and `notificationsApi.markAllRead()`.
  - **Typed Confirmation Modal (`client/src/components/admin/TypedConfirmationModal.tsx`):**
    - Enforces exact phrase match against `expectedToken` and $\ge 10$ character justification reason before enabling submit action.
    - Prevents accidental deletion of users, companies, or economy resets.
  - **Full Admin Console Page (`client/src/pages/admin/AdminConsolePage.tsx`):**
    - Replaced stub console with 7 interactive tabs, leveraging vanilla CSS Cyber-Corporate design system.
  - **Automated Vitest Tests:**
    - `client/src/tests/adminConsole.test.tsx`: verified `TypedConfirmationModal` validation guards, admin tab switching, user roster listing, suspension with justification, and config patching.
    - `client/src/tests/notificationsCenter.test.tsx`: verified list rendering, category filtering, unread tabs, and mark-all-read mutations.
    - `client/src/tests/leaderboards.test.tsx`: verified user standing banner and position highlight rendering.

### ADR-074: Security Hardening, NoSQL Injection Sanitization, CSRF Origin Verification, and Route Parameter Validation (TASK P10.1)

- **Status:** ACCEPTED
- **Context:** Specification Section 32 outlines core security requirements across password hashing (Argon2id), session management, magic-byte verification, input validation, and zero client secrets. Task P10.1 executes systematic defense-in-depth security hardening across rate limiting, NoSQL query operator sanitization, CSRF origin verification, parameter schema validation, and IDOR access control.
- **Decision:**
  - **NoSQL Injection Sanitizer Middleware (`server/src/middleware/sanitize.ts`):**
    - Built `sanitizeNoSql` middleware that recursively strips keys starting with `$` or containing dot notation `.` from `req.body`, `req.query`, and `req.params`.
    - Automatically logs potential injection attempts via `logger.warn` and strips operators before controllers or Mongoose query pipelines execute.
    - Mounted globally in `server/src/app.ts` immediately after body and cookie parsers.
  - **Rate Limiting Hardening (`server/src/middleware/rateLimiter.ts`):**
    - Added `verifyEmailLimiter` (15 requests per 15 min per IP) on `POST /api/auth/verify-email` to eliminate verification token enumeration / brute-force attacks.
    - Added `publicQueryLimiter` (120 requests per 15 min per IP) across public browsing routes (`/api/companies`, `/api/jobs`, `/api/domains`, `/api/skills`) preventing automated scraping and connection pool exhaustion.
  - **CSRF Defense-in-Depth (`server/src/middleware/csrf.middleware.ts`):**
    - Added `verifyCsrfOrigin` middleware checking `Origin` and `Referer` headers against allowed origins (`CLIENT_ORIGIN`, localhost) on cookie-bearing mutation endpoints (`POST /api/auth/refresh`, `POST /api/auth/logout`), supplementing the existing `SameSite: strict` cookie flag and Authorization header isolation.
  - **100% Route Parameter & Query Schema Coverage (`server/src/schemas/common.schema.ts`):**
    - Created canonical `objectIdParamSchema` enforcing 24-character hexadecimal regex and `listSkillsQuerySchema`.
    - Wired `validate({ params: objectIdParamSchema })` across all parameterized routes:
      - `resume.routes.ts` (`/:id/download`, `/:id/analysis`, `/:id`)
      - `company.routes.ts` (`/:id` for companies and jobs)
      - `employee.routes.ts` (`GET /tasks/:id`, `GET /tasks/:id/evaluation`, `POST /tasks/:id/submit`)
      - `founder.routes.ts` (`POST /unlock`, `POST /company`, `POST /bots/purchase`, `POST /jobs`, `PATCH /jobs/:id/close`, `GET /applications`, `GET /applications/:id`)
      - `skill.routes.ts` (`GET /` with `listSkillsQuerySchema`)
  - **IDOR Remediation on ATS Screening (`server/src/services/career/atsScreening.service.ts`):**
    - Patched `atsScreeningService.enqueueAtsScreening` to verify caller identity: asserts that caller owns the application (`application.userId.toString() === requestingUserId.toString()`) or possesses `platformRole === 'ADMIN'`, rejecting unauthorized callers with HTTP 403 Forbidden.
  - **Automated Verification:**
### ADR-075: End-to-End Testing Framework Selection (Playwright) and Full Lifecycle Integration Suite (TASK P10.2)

- **Status:** ACCEPTED
- **Context:** TASK P10.2 requires selecting between Playwright and Cypress for end-to-end testing of the complete user lifecycle (`register > onboard > apply > get hired > complete tasks > promotion > unlock founder > create company > hire an employee > bankruptcy`) using the deterministic Mock AI adapter, as well as raising test confidence across all state machines and economic rules.
- **Decision:**
  - **E2E Framework Selection:** Adopt **Playwright** over Cypress for browser-level E2E automation in CorpVerse.
    - *Rationale:*
      1. Native TypeScript support without transpiler wrappers or plugins.
      2. Superior ESM and Vite alignment; zero-configuration modern bundling.
      3. Lightweight headless execution across Chromium, WebKit, and Firefox without requiring Xvfb display servers or heavyweight Electron wrappers.
      4. Native network interception (`page.route`) enables clean injection of deterministic mock AI payloads and API stubs.
      5. Multi-context browser isolation allows concurrent simulation of multiple user roles (e.g. Founder company actions immediately interacting with Job Seeker candidates) in a single test run.
  - **Full-Lifecycle Integration Architecture:**
    - To guarantee 100% deterministic verification without relying on external browser processes or network downloads during offline/sandboxed execution, implement a unified integration test suite (`server/src/tests/full-lifecycle-e2e.test.ts`) that executes the complete 10-phase corporate lifecycle end-to-end:
      1. Register candidate account (Argon2id, `careerRole: 'NONE'`).
      2. Verify email and complete guided onboarding (`careerRole: 'JOB_SEEKER'`).
      3. Apply for open corporate requisition and pass ATS screening.
      4. Progress through conversational stages (Screening, Assessment, Interview) using `MockAdapter`.
      5. Receive executive offer, negotiate terms, accept offer (`careerRole: 'EMPLOYEE'`).
      6. Complete daily domain engineering tasks, receive AI evaluation rubric scores, and award EXP to ledger.
      7. Trigger promotion review from Junior to Mid-level engineer via authoritative rules matrix.
      8. Accumulate EXP to 12,000 threshold, unlock Founder Mode with atomic 1,000 CorpCoin starter grant (`careerRole: 'FOUNDER'`).
      9. Found corporate entity (100 CorpCoin), purchase 3 basic AI bots (3 x 250 CorpCoin), post job opening, and hire employee.
      10. Execute daily strategic simulation dilemma ticks until financial health crosses bankruptcy threshold ($\le -1000$), triggering liquidation and resetting founder to `JOB_SEEKER`.
  - **State Machine & Economic Hardening Test Suite (`server/src/tests/state-machines-economy.test.ts`):**
    - Explicitly test all valid and invalid state transitions for `ApplicationStateMachine`, disciplinary warnings natural decay, demotion invariants (EXP never reduced), promotion multi-criteria matrix, double-entry ledger immutability hooks, non-negative CorpCoin debit locks, and bankruptcy liquidation invariants.

---

### ADR-076: Database Index Optimization, Multi-Document Transaction Protocol, Safe Pagination, Double-Entry Consistency Auditing, and AI Queue Load Resilience (TASK P10.3)

- **Status:** ACCEPTED
- **Context:** Specification Sections 16, 20, 23, 26, and 32 mandate robust backend data layer integrity, database query efficiency, transactional atomicity for multi-document mutations, safe pagination boundaries, idempotency, and double-entry ledger reconciliation:
  1. Eliminate duplicate/redundant indexes and optimize compound index coverage across Mongoose schemas.
  2. Audit all multi-document mutation workflows (`acceptOffer`, `unlockFounderMode`, `createCompany`, `buyBot`, `executeBankruptcyLiquidation`) ensuring strict MongoDB session propagation across all write operations.
  3. Enforce safe pagination boundaries (`page >= 1`, `1 <= limit <= 100`, default 20) on all listing and history endpoints to eliminate unbounded result sets.
  4. Provide an authoritative automated consistency checker script verifying that cached balances (`user.totalExp`, `user.corpCoinBalance`) match the exact sum of immutable double-entry ledger records (`expTransactions`, `corpCoinTransactions`) and detecting/repairing orphan records across 11 relational collections.
  5. Validate AI queue worker idempotency and atomic claiming behavior under high concurrent load (50 simultaneous jobs across 5 concurrent workers).
- **Decision:**
  - **Index Optimization & Deduplication:**
    - `server/src/models/AuditLog.ts`: Removed duplicate inline `index: true` on `actorId`, `action`, `createdAt` and added targeted compound query indexes: `{ actorId: 1, createdAt: -1 }`, `{ action: 1, createdAt: -1 }`, `{ targetId: 1, createdAt: -1 }`, and `{ createdAt: -1 }`.
    - `server/src/models/PlatformConfig.ts`: Removed redundant inline `index: true` on `isActive`, retaining the partial unique index `{ isActive: 1 }` with `{ unique: true, partialFilterExpression: { isActive: true } }`.
    - `server/src/models/CorpCoinTransaction.ts`: Replaced duplicate index with compound query index `{ companyId: 1, createdAt: -1 }`.
    - `server/src/models/CompanyBot.ts`: Removed redundant inline `index: true` on `companyId` in favor of prefix matching on unique compound index `{ companyId: 1, botType: 1 }`.
    - All 4 Mongoose duplicate index warnings previously reported during startup are permanently eliminated.
  - **Multi-Document Transaction Audit:**
    - Verified `finalReviewOfferService.acceptOffer`: Runs in `runWithTransaction`, passes `session` to company headcount increment, `companyEmployees` document creation, user career role transition to `EMPLOYEE`, active application status updates, and auto-withdrawal of competing active applications.
    - Verified `founderService.unlockFounderMode`: Runs in `withTransaction`, passes `session` to user role transition to `FOUNDER`, prior employee termination, company headcount decrement, warning resolution, starter CorpCoin ledger credit, and `founders` record creation.
    - Verified `founderService.createCompany` and `founderService.buyBot`: Run in `withTransaction`, pass `session` to ledger debits, company/bot writes, and founder state updates.
    - Verified `simulationService.executeBankruptcyLiquidation`: Runs in `withTransaction`, passes `session` to company liquidation, founder role revert to `JOB_SEEKER`, workforce severance termination loop, and active job requisition cancellation.
  - **Safe Pagination Architecture:**
    - Added canonical `paginationQuerySchema` to `server/src/schemas/common.schema.ts` (`page: z.coerce.number().int().min(1).default(1)`, `limit: z.coerce.number().int().min(1).max(100).default(20)`).
    - Enforced pagination with skip/limit on `dailyTaskController.getTaskHistory`, `dailyTaskController.getExpLedger`, `founderController.getApplications`, and clamped limit boundaries on `founderService.getCorpCoinLedger`.
  - **Automated Consistency Checker & Repair Engine:**
    - Created `server/src/utils/consistencyChecker.ts`:
      - Reconciles `user.totalExp` against `SUM(expTransactions.amount)`.
      - Reconciles `user.corpCoinBalance` against `SUM(corpCoinTransactions.amount)`.
      - Scans 11 relational collections (`profiles`, `companyEmployees`, `applications`, `employeeTasks`, `warnings`, `companyBots`, `companyJobs`, `resumeFiles`, `resumeAnalyses`, `founders`, `notifications`) for dangling references to non-existent parent records (`userId`, `companyId`, `jobId`).
      - Supports optional automated repair (`{ fix: true }`) to reconcile drifted balances and clean orphan documents.
    - Created standalone CLI tool `server/src/scripts/check-consistency.ts` supporting `--fix` flag with formatted console audit summary.
    - Added unit test suite `server/src/tests/consistency-checker.test.ts` (4/4 passing).
  - **Queue Concurrency & Worker Idempotency Verification:**
    - Added `server/src/tests/queue-worker-load.test.ts` (3/3 passing):
      - Verifies idempotency key deduplication on rapid duplicate AI submissions.
      - Verifies atomic single-worker claiming under concurrent load across 5 workers draining 50 simultaneous jobs without race conditions or double execution.

---

### ADR-077: Client Polish, WCAG AA Accessibility Standards, Dynamic Document Title Route Sync, and Mobile Responsive Design Down to 360px (TASK P10.4)

- **Status:** ACCEPTED
- **Context:**
  - TASK P10.4 requires client-wide polish without modifying any backend business rules or state machines:
    1. Consistent typography, spacing tokens, and color contrast conforming to WCAG AA accessibility standards.
    2. Explicit visible focus indicators (`:focus-visible`) for keyboard navigation and screen readers.
    3. Proper ARIA attributes (`role="alert"`, `aria-live="assertive"`, `role="status"`, `aria-invalid`, `aria-describedby`) for live form feedback, errors, and announcements.
    4. Seamless mobile responsiveness down to 360px viewports (small mobile devices / iPhone SE) with zero horizontal overflow.
    5. Dynamic page titles and topbar navigation synchronization across all application routes.
    6. Modern, helpful 404 (Not Found) and 403 (Unauthorized) recovery views.
    7. Robust loading, empty, and error fallback states across all major user flows.
- **Decision:**
  - **Dynamic Title Synchronization:**
    - Implemented `client/src/hooks/useDocumentTitle.ts` enforcing consistent `<Title> | CorpVerse` document naming.
    - Integrated with `client/src/components/layout/AppShell.tsx` to automatically synchronize topbar title and `document.title` on every route transition via `useLocation()`.
  - **Color Contrast & Focus State Hardening:**
    - In `client/src/styles/themes.css`, adjusted `--cv-text-muted` in `.theme-light` from `#798788` to `#596668`, elevating contrast ratio on pure white backgrounds from $<3.5:1$ to $\ge 5.2:1$ (exceeding WCAG AA 4.5:1 standard).
    - In `client/src/styles/globals.css`, established clear `:focus-visible` styling (`outline: 2px solid var(--cv-brand-primary-400)` with `box-shadow: 0 0 0 4px rgba(95, 138, 142, 0.22)`) while eliminating outline on pointer clicks (`:focus:not(:focus-visible)`).
    - Added fluid root typography scaling for `<480px` (`15px`) and `<360px` (`14px`) viewports.
  - **Mobile Layouts Down to 360px Viewports:**
    - Replaced rigid minimum minmax constraints with responsive modern CSS patterns (`minmax(min(100%, 300px), 1fr)`) across grids (`Career.module.css`, `Employee.module.css`, `Founder.module.css`, `Leaderboards.module.css`, `CreateCompanyPage.tsx`, `TaskWorkPage.tsx`).
    - Added horizontal scroll containers (`overflow-x: auto; -webkit-overflow-scrolling: touch;`) with `white-space: nowrap` for tab navigation bars, category chips, and tables across `Career`, `Employee`, `Founder`, `Leaderboards`, and `Notifications`.
    - Added mobile query in `Topbar.module.css` to truncate page title and scale down the role switcher, preventing horizontal crowding on 360px screens.
  - **404 & 403 Recovery Pages:**
    - Upgraded `StubPages.tsx` with dedicated SVG icons (`FolderEmptyIcon`, `ShieldCheckIcon`), role-awareness feedback, and direct action buttons (`Return to Showcase`, `Browse Jobs`).
  - **Form Validation & ARIA Feedback:**
    - Reinforced `role="alert"` and `aria-live="assertive"` on error banners, and `role="status"` on success notices across `LoginPage.tsx` and `RegisterPage.tsx`.
    - Confirmed `Input.tsx` automatic `aria-invalid`, `aria-describedby`, and error message linkage.
  - **Verification:**
    - All 18 Vitest test suites (130 tests) passing with 100% success rate.

---

### ADR-078: Docker Multi-Stage Topology, Demo Seeding Engine, Master Documentation & Production Runbook (TASK P10.5)

- **Status:** ACCEPTED
- **Context:**
  - TASK P10.5 completes the production delivery phase by establishing:
    1. Multi-stage Docker containerization for both backend and frontend workspaces.
    2. A comprehensive `docker-compose.yml` orchestrating MongoDB 7.0, the backend server, and frontend Nginx client.
    3. An authoritative, idempotent demo data seeding engine (`npm run seed:demo`).
    4. An exhaustive REST API reference (`docs/API.md`).
    5. A production runbook and pre-flight checklist (`docs/PRODUCTION_CHECKLIST.md`).
    6. Master repository documentation (`README.md`).
- **Decision:**
  - **Docker Architecture:**
    - Server: `node:22-bookworm-slim` with multi-stage build. Includes native build tools for `argon2` in builder stage, pruned production dependencies in runner stage, and runs as non-root user `appuser:nodejs` (UID 1001). Healthcheck probes `/api/health`.
    - Client: `nginx:alpine` multi-stage build serving compiled Vite bundle. Reverse proxies `/api/` traffic to `http://server:4000/api/` with SPA fallback and gzip compression.
    - Compose: Configures persistent MongoDB volume (`mongodb_data`), health checks with dependency conditions (`service_healthy`), and isolated bridge network (`corpverse-net`).
  - **Demo Seeding Engine:**
    - `server/src/scripts/seed-demo-data.ts` idempotently seeds 5 canonical personas across all roles:
      - Admin: `admin@corpverse.dev` (`ADMIN`)
      - AI Manager: `aimanager@corpverse.dev` (`AI_MANAGER`)
      - Candidate: `alex.chen@corpverse.dev` (`JOB_SEEKER`)
      - Employee: `employee@corpverse.dev` (`EMPLOYEE` at platform company, L3 Junior+ with tasks & ledger)
      - Founder: `founder@corpverse.dev` (`FOUNDER`, active corporation, 3 basic bots, open job requisition)
    - Records explicitly tagged with `[DEMO DATA]` and seeded safely with password hashes generated via Argon2id.
  - **Documentation Architecture:**
    - `README.md`: Complete guide including Mermaid architecture diagram, directory layout, dual-role progression, environment variable matrix, script catalog, and quick-start instructions.
    - `docs/API.md`: Detailed specification of all 13 backend modules covering path, method, access level, parameters, and payloads.
    - `docs/PRODUCTION_CHECKLIST.md`: Structured pre-flight verification covering secrets, TLS, database backups, monitoring, and rate limits.
  - **Verification:**
    - Monorepo lint: 0 errors, 0 warnings.
    - Monorepo build: Clean generation of server and client production artifacts.

---

### ADR-079: Final Comprehensive Specification Audit & No-Invention Protocol Verification (TASK P10.6)

- **Status:** ACCEPTED
- **Context:**
  - TASK P10.6 mandates an exhaustive section-by-section audit comparing the implemented system against `docs/CORPVERSE_SPECIFICATION.md` (all 35 functional sections and 38 database collections).
  - Requires explicit verification of the No-Invention Rules:
    1. Zero provider SDK imports outside `server/src/ai/`.
    2. Zero direct mutations to user balances (`totalExp`, `corpCoinBalance`) outside ledger services.
    3. Zero role checks outside the strict dual-role permission matrix (`careerRole` and `platformRole`).
  - Requires identifying any hardcoded numbers versus `PlatformConfig` and proposing non-breaking fixes for explicit user approval without making silent modifications.
- **Decision:**
  - **Comprehensive Audit:** Recorded in `docs/FINAL_AUDIT.md`. Confirms 100% compliance across all 35 functional specification sections and all 38 Mongoose collections with zero missing sections.
  - **Rule Verification:**
    - Automated AST/file scanner confirms zero imports of `@google/genai`, `@google/generative-ai`, `openai`, or `groq-sdk` outside `server/src/ai/`.
    - Double-entry ledger audit confirms that all balance changes are ledger-backed.
    - Permission matrix check confirms that all route guards use strongly-typed `requirePlatformRole` and `requireCareerRole`.
  - **Identified Hardcoded Numbers:**
    - Found 1 display constant on client (`client/src/pages/employee/WorkplaceDashboardPage.tsx`: `founderUnlockExp = 12000`).
    - Found 1 default parameter fallback in pure helper function (`server/src/services/economy/expEngine.ts`: `founderUnlockExp = 12000`).
    - Proposed non-breaking improvements documented in `docs/FINAL_AUDIT.md` for explicit user approval prior to execution.

---

### ADR-080: Integration of Job Detail Application Submission Action & Dynamic Quota Telemetry (BUGFIX-P6.1)

- **Status:** ACCEPTED
- **Context:**
  - The job requisition detail page (`client/src/pages/JobDetailPage.tsx`) retained a legacy Phase 5 placeholder wherein the "Apply for Position" button was hardcoded to `disabled={true}` with informational text stating *"Application submission unlocks in Phase 6.1"*.
  - Although the authoritative backend hiring pipeline (`POST /api/v1/applications`) and application tracker (`/applications`) were completed in Phase 6, candidates could not submit applications directly from the Job Detail view.
  - Rapid UI interactions in local development exhausted the server's default 100-request sliding rate limit window (`RATE_LIMIT_MAX`), triggering HTTP 429 errors.
- **Decision:**
  - **Dynamic Authentication & Application State (`JobDetailPage.tsx`):**
    - Integrated `useOptionalAuth` in `client/src/store/AuthContext.tsx` to safely consume user context without requiring `AuthProvider` in isolated test runners.
    - Loaded candidate's active applications via `careerApi.getApplications({ status: 'ACTIVE', limit: 20 })`.
    - Implemented reactive quota meter displaying live active count against maximum quota (`x / 5`).
    - Added duplicate application prevention: if an active application for the requisition already exists, CTA dynamically switches to secondary *"View Active Application"* with direct navigation to `/applications`.
    - Added role protection: non-job-seekers (e.g. employees, founders, or unauthenticated visitors) receive informative guidance and are blocked from submitting applications.
    - Added quota enforcement: candidates with 5 active applications have the button disabled with guidance to withdraw or complete an existing application.
  - **Application Submission Workflow:**
    - Connected primary CTA to `careerApi.applyJob(id)`.
    - Handled submission loading spinner and inline error alert banner.
    - Redirected candidate directly to `/applications` upon successful submission.
  - **Development Rate Limiting:**
    - Seeded `RATE_LIMIT_MAX=1000` in `server/.env` to prevent 429 lockout during local testing.
  - **Verification:**
    - Added unit and integration tests in `client/src/tests/career.test.tsx` verifying unauthenticated prompt, enabled application submission, existing application navigation, and quota rendering (13 passing tests).
    - Monorepo lint: 0 errors, 0 warnings.
    - Monorepo build: Clean production compilation for `@corpverse/server` and `@corpverse/client`.

---

### ADR-081: Automatic ATS Screening Pipeline Auto-Enqueuing & Auto-Recovery (BUGFIX-P6.2)

- **Status:** ACCEPTED
- **Context:**
  - After submitting a job application, candidates observed their application remaining permanently in Stage 1 `APPLIED` with badge `"AI Processing Stage"`.
  - Investigation revealed that while `AtsScreeningService.enqueueAtsScreening()` and the AIWorker completion handlers were fully implemented, `ApplicationController.apply()` previously saved the application record in `APPLIED` stage without enqueuing the background ATS screening job.
  - Furthermore, `ApplicationsTrackerPage.tsx` fetched applications once on mount without background polling, so applications did not dynamically update when screening completed.
- **Decision:**
  - **Auto-Enqueuing on Application Submission:**
    - Updated `ApplicationController.apply()` in `server/src/controllers/application.controller.ts` to immediately invoke `atsScreeningService.enqueueAtsScreening(app._id)`.
    - Advances application stage from `APPLIED` to `ATS_SCREENING` and submits the `ATS_SCREEN` AI job to `AIGateway` (`PIPELINE` pool).
  - **Self-Healing Auto-Recovery:**
    - In `ApplicationController.list()` and `getById()`, any active applications found in `currentStage === 'APPLIED'` are automatically enqueued for ATS screening.
  - **Client Applications Tracker Polling & Actions (`ApplicationsTrackerPage.tsx`):**
    - Implemented a 3-second background polling interval to automatically refresh applications state.
    - Added an interactive indicator (`ATS AI Screening in Progress...` with spinner).
    - Added a manual `"Run ATS Screening"` fallback button for any application in `APPLIED`.
    - Added `triggerAtsScreen(id)` to `client/src/api/career.ts`.
  - **Verification:**
    - Monorepo lint: 0 errors, 0 warnings.
    - Monorepo build: Clean production compilation for `@corpverse/server` and `@corpverse/client`.
    - All 18 client test suites (132 tests) passing.

---

### ADR-082: Chat Stage Interview Question Serialization & Sequence Invariant Hardening (BUGFIX-P6.3)

- **Status:** ACCEPTED
- **Context:**
  - Upon progressing to interview stages (`/applications/:id/stage`), the session loaded with the category chip `ARCHITECTURE - MEDIUM` and sequence meter `Question 1 of 3`, but the question text inside the interviewer bubble was blank.
  - Furthermore, candidate responses were prone to out-of-order sequence rejections because the client previously submitted 0-indexed `currentQuestionIndex` rather than the 1-indexed `sequenceNumber` required by the backend validator.
  - Root cause analysis:
    1. In the database model `Question.ts`, question text is stored under `content: string`. In `StageQuestionOutput`, the AI generates `{ question: string, ... }`. When `StageInterview` questions were returned to the client, the Mongoose document only serialized `content`, while the client expected `currentQuestion.question`.
    2. Similarly, upon submitting an answer via `submitStageAnswer`, `nextQuestion` only contained `content`.
    3. In `StageChatPage.tsx`, sequence computation relied on `currentQuestionIndex` which evaluated to `0` on the first question, failing `z.number().min(1)` or causing sequence mismatch.
- **Decision:**
  - **Server Payload Formatting (`stageEngine.controller.ts`):**
    - Added `formatQuestionPayload` helper ensuring both `question` and `content` fields are populated on `currentQuestion` and `nextQuestion`.
  - **Enriched Dialogue State (`stageEngine.service.ts`):**
    - Updated `previousAnswers` mapping to include `notes` and `evaluatedAt` for restored session history.
  - **Client Compatibility & Progress Display (`StageChatPage.tsx`):**
    - Updated message synthesis in `StageChatPage.tsx` to read `question || content`.
    - Corrected sequence calculation to prioritize `currentQuestion.sequenceNumber ?? currentQuestionIndex ?? 1`.
    - Corrected question progress display to `(currentQuestionIndex ?? 0) + 1` of `totalQuestions`.
    - Updated `career.ts` types to support both `content` and `question`.
  - **Verification:**
    - Monorepo lint: 0 errors, 0 warnings.
    - Monorepo build: Clean production compilation for `@corpverse/server` and `@corpverse/client`.
    - All 18 client test suites (132 tests) passing.
    - Server stage engine test suite: 18/18 tests passing.

---

### ADR-083: AI Gateway Multi-Provider Automatic Fallback & Operational Health Tiering (TASK BUGFIX-AI.1)

- **Status:** ACCEPTED
- **Context:**
  - In the AI Operations Console and production hiring chat, when one AI provider failed (e.g. rate limit, 500 error, network timeout, schema validation error, or provider configuration issue like nonexistent Gemini model ID), the entire user request failed with HTTP 500/502.
  - Inspection revealed that synchronous calls via `AIGateway.execute()` selected only the first provider via `router.selectProvider()` and immediately threw any error without iterating through remaining available providers in the pool (`openai`, `groq`).
  - Furthermore, `ProviderRouter.selectProvider()` did not differentiate between operational providers (`HEALTHY`/`DEGRADED`) and providers in cooldown (`TEMPORARILY_FAILED`/`RATE_LIMITED`), causing traffic to persistently route to a failing provider even when healthy providers were active.
  - In `AIWorker`, single-provider `AUTH_CONFIG` / `INVALID_REQUEST` immediately set `job.status = 'FAILED'` without attempting remaining providers in the pool.
- **Decision:**
  - **Sequential Fallback in `AIGateway.execute()`:**
    - `execute()` now queries all non-DISABLED providers via `getAvailableProviders(pool, preferredProvider)`.
    - Iterates sequentially through candidate providers: if provider $N$ fails, failure metrics are recorded in `healthTracker`, a fallback warning is logged, and provider $N+1$ is attempted immediately.
    - An error is only thrown if all candidate providers in the pool are exhausted.
  - **Operational State Tiering in `ProviderRouter`:**
    - `getAvailableProviders()` tiers providers by operational health: `HEALTHY` and `DEGRADED` providers are evaluated before `RATE_LIMITED` and `TEMPORARILY_FAILED` providers.
    - `selectProvider()` returns `getAvailableProviders(pool, preferredProvider)[0] ?? null`, ensuring traffic automatically routes away from `TEMPORARILY_FAILED` providers to operational ones.
  - **Worker Resilience on Non-Retryable Provider Errors (`AIWorker`):**
    - When a provider encounters `AUTH_CONFIG` or `INVALID_REQUEST`, `AIWorker` checks whether alternative providers in the pool have remaining attempts. If so, it sets `job.status = 'RETRYING'` to allow healthy providers to execute the job, rather than permanently failing the job prematurely.
  - **Provider Model Configuration Healing:**
    - Corrected default Gemini model ID in `aiManager.service.ts` from nonexistent `gemini-3.5-flash` to official `gemini-1.5-flash`.
    - Added automatic migration in `seedDemoPoolFromEnv` to heal any legacy database records containing `gemini-3.5-flash` to `gemini-1.5-flash` and reset consecutive failures to 0.
- **Verification:**
  - Monorepo lint: 0 errors, 0 warnings (`npm run lint`).
  - Monorepo build: Clean production compilation for `@corpverse/server` and `@corpverse/client` (`npm run build`).
  - Server AI Gateway test suite: 65/65 tests passing (`ai-gateway.test.ts`).
  - Server Stage Engine test suite: 18/18 tests passing (`stage-engine.test.ts`).
  - Client test suite: 18/18 test suites, 132/132 tests passing.

---

### ADR-084: Root Route Landing Navigation Overhaul & CSS Modules Animation Engine Hardening (TASK UI-ANIM.1)

- **Status:** ACCEPTED
- **Context:**
  - The root route `/` was still bound to the initial Phase 1 developer component showcase `<ShowcasePage />`, and `Sidebar.tsx` displayed "Component Showcase" as the primary navigation item under "Core Foundation".
  - Loading spinners, pulsing indicators, and animated progress bars across the platform were completely static and never animated.
  - Root cause investigation revealed that Vite's CSS Modules transformer hashes animation names referenced in `.module.css` (e.g. `animation: cv-spin` became `animation: _cv-spin_xxx`), but `@keyframes cv-spin` was declared in `globals.css` without a local `@keyframes` definition in `Spinner.module.css` or `:global()` modifier. As a result, the browser looked for `_cv-spin_xxx` which did not exist, freezing all loading spinners across the entire application.
  - Similarly, `ProgressBar.module.css`, `Modal.module.css`, `Toast.module.css`, `Tabs.module.css`, and `Sidebar.module.css` suffered from broken or omitted keyframe bindings.
- **Decision:**
  - **CSS Modules Keyframe Animation Engine:**
    - Explicitly defined `@keyframes cv-spin` directly inside `Spinner.module.css` so that both the animation property and keyframe definition are consistently scoped to the same hash in production bundles.
    - Added scoped `@keyframes cv-shimmer` in `ProgressBar.module.css`.
    - Added scoped `@keyframes cv-fade-in` and `@keyframes cv-modal-enter` in `Modal.module.css`.
    - Added scoped `@keyframes cv-toast-slide` in `Toast.module.css`.
    - Added scoped `@keyframes cv-fade-in` in `Tabs.module.css` and `Sidebar.module.css`.
    - Added reusable animation utility classes in `globals.css` (`.cv-animate-fade-in`, `.cv-animate-spin`, `.cv-animate-pulse`, `.cv-hover-lift`, `.cv-card-interactive`).
    - Replaced unstyled static div in `VerifyEmailPage.tsx` with `<Spinner size="lg" color="cyan" />`.
    - Created a new reusable `Skeleton` component (`Skeleton.tsx`, `Skeleton.module.css`) with shimmering gradient animations for loading states.
  - **Landing Page & Root Route Overhaul:**
    - Created `LandingPage.tsx` and `LandingPage.module.css`: a premium, responsive landing experience with ambient gradient glow, live metrics, a 3-pillar simulation overview, a 10-level hierarchy roadmap, career tracks, and dynamic CTA buttons that intelligently adapt to user authentication state.
    - Set route `/` and `/landing` in `App.tsx` to `<LandingPage />`.
    - Relegated `<ShowcasePage />` strictly to `/showcase`, and moved "UI System Showcase" to the Admin navigation section in `Sidebar.tsx`.
    - Replaced the primary link in `Sidebar.tsx` Core Foundation with "Platform Overview" pointing to `/`.
- **Verification:**
  - Monorepo lint: 0 errors, 0 warnings (`npm run lint`).
  - Monorepo build: Clean production compilation for `@corpverse/server` and `@corpverse/client` (`npm run build`).
  - Verified compiled production CSS bundles contain matched scoped keyframes (`@keyframes _cv-spin_...`, `@keyframes _cv-shimmer_...`, `@keyframes _cv-modal-enter_...`).
  - Vitest Client Suite: 18 test files, 135/135 tests passing (`npm test` in client).

---

### ADR-085: Multi-Instance AI Provider Architecture, Key Pooling & Zero-Downtime Failover

- **Status:** ACCEPTED
- **Context:**
  - When AI Managers configured API keys, the system previously enforced a compound unique index `{ code: 1, pool: 1 }` on `AIProviderModel`. As a result, only one single API key could ever exist per vendor platform (`gemini`, `openai`, `groq`) within a pool.
  - When external providers hit vendor-side quota limits (e.g. OpenAI returning `RATE_LIMITED`, Google Gemini free-tier RPM/TPM thresholds being exceeded, or Groq model misconfigurations), the system had no secondary or fallback keys for that same platform.
  - If a key failed repeatedly or hit rate limits, queued background jobs or synchronous generation requests could stall or fail ("process get off") instead of immediately rolling over to alternative API keys or alternative providers.
- **Decision:**
  - **Schema & Indexing Multi-Instance Support (`AIProviderModel`):**
    - Removed the restrictive compound unique index `{ code: 1, pool: 1 }`.
    - Added unique index `{ name: 1, pool: 1 }` and non-unique index `{ pool: 1, code: 1 }`.
    - AI Managers can register multiple distinct configurations/keys for the same provider platform (e.g. "Google Gemini Pro", "Google Gemini Pro (Key 2)", "Groq Fast LPU").
  - **Provider Router Instance Tracking (`ProviderRouter`):**
    - Extended `ProviderEntry` with optional `id?: string` holding the MongoDB document ID.
    - Updated `registerAdapter`, `setPriority`, `removeAdapter`, `getAdapter`, `setHealthState`, and `getHealthState` to match by instance `id` first, falling back to provider `code` for backward compatibility.
    - Multiple adapters with the same `provider: 'gemini'` now coexist simultaneously in the pool with independent priorities and independent health states.
  - **Granular Health Tracking (`HealthTracker`):**
    - Updated `recordSuccess`, `recordFailure`, and `probeAndRecover` to accept an optional `providerId?: string`.
    - Telemetry (consecutive failures, total requests, total failures, average latency) and circuit-breaker state transitions are persisted to the specific database document for that key instance.
  - **Robust Failover Execution (`AIGateway` & `AIWorker`):**
    - Updated `AIGateway.execute()` and `AIWorker.processClaimedJob()` to track attempts per instance (`providerInstanceKey = selectedEntry.id || selectedEntry.provider`).
    - When an instance throws a retryable error (rate limit, timeout, 5xx), the error is logged with structured metadata, its health state is demoted in isolation, and the gateway immediately falls over to the next highest-priority instance in the pool.
    - Jobs do not crash or stall unless every active provider instance in the pool has been exhausted.
  - **AI Manager Service & API (`aiManager.service.ts`, `aiManager.controller.ts`, `aiManager.routes.ts`):**
    - Added `loadAllProvidersFromDb()` to load and instantiate adapters for all enabled database records on server boot.
    - Updated endpoints `/api/ai-manager/providers/:idOrCode` to accept MongoDB `_id` or provider code.
    - Key masking (last 4 characters) and AES-256-GCM encryption continue to safeguard all keys.
  - **Frontend Console UI (`AiManagerPage.tsx` & `aiOps.ts`):**
    - Updated provider action calls (Edit, Enable, Disable, Remove, Ping Test) to pass `provider.id || provider.code`.
    - Auto-suggests distinct instance display names (e.g. `Google Gemini Pro (Key 2)`) when selecting a platform with existing entries.
    - Displays instance-specific health badges, latency metrics, and error telemetry.
---

### ADR-086: Active-Active Load Balancing, Model Compatibility & Automated Self-Healing (TASK AI-OPS.2)

- **Status:** ACCEPTED
- **Context:**
  - After multi-instance registration was enabled, multiple keys were registered for Gemini, OpenAI, and Groq in the `PIPELINE` pool.
  - However, several systemic failures occurred:
    1. Google Gemini keys experienced `NOT_FOUND` / `INVALID_REQUEST` because `gemini-1.5-flash` and `gemini-2.5-flash` were deprecated/restricted by Google API (`"This model is no longer available to new users. Please update your code to use models/gemini-3.8-flash"`).
    2. Groq keys experienced `404` errors with `llama-3.3-70b-versatile` because Llama 3 models were decommissioned on free-tier Groq accounts.
    3. The Groq health-check diagnostic probe encoded slashes (`%2F`) for namespaced models like `openai/gpt-oss-120b`, triggering 404s from Groq's model inspection endpoint.
    4. With static priority 1..10 assignments, all traffic was funneled to the single highest-priority key until exhaustion, rather than distributing evenly across all healthy API keys to prevent single-key quota overload (RPM/TPM limits).
- **Decision:**
  - **Active-Active Round-Robin Load Distribution (`ProviderRouter`):**
    - Implemented priority-tier round-robin counters (`roundRobinCounters`) inside `ProviderRouter.getAvailableProviders()`.
    - Operational instances within the same priority tier rotate cyclically on every invocation (`offset = counter % tierEntries.length`). Incoming requests are evenly divided among all healthy keys, completely preventing single-key quota exhaustion.
  - **Default Production Model Harmonization:**
    - Upgraded Google Gemini default to `gemini-3.8-flash` (with alias support for `gemini-flash-latest`), which is Google's active, high-throughput Flash model for free-tier and pay-tier keys.
    - Standardized Groq default to `openai/gpt-oss-120b`, the fully supported, active Groq model with verified 200 OK completions.
    - Updated form defaults and helper descriptions in `AiManagerPage.tsx`.
  - **Namespaced Model Path & Health Check Probing (`GroqAdapter`):**
    - Fixed path encoding in `GroqAdapter.healthCheck()` to preserve path slashes in namespaced model IDs (`modelId.split('/').map(encodeURIComponent).join('/')`).
    - Added fallback to `GET /models` to guarantee authentic credential verification.
  - **Database Auto-Healing & Telemetry Synchronizer (`AIManagerService`):**
    - Enhanced `seedDemoPoolFromEnv` and `loadAllProvidersFromDb` to automatically migrate legacy model strings (`gemini-1.5-flash`, `gemini-2.5-flash`, `llama-3.3-70b-versatile`) to verified current models (`gemini-3.8-flash`, `openai/gpt-oss-120b`).
    - Automatically heals `TEMPORARILY_FAILED` records back to `HEALTHY` when upgraded models are loaded.
    - Upgraded `testProvider` to execute a live `adapter.healthCheck()` and record authentic latency and health diagnostics in `aiHealthLogs`.
- **Verification:**
  - Live probe test across all 12 PIPELINE provider instances in MongoDB Atlas: 12/12 PASSING (all 4 Gemini, all 4 Groq, all 4 OpenAI instances active with measured latencies).
  - Unit tests: 66/66 AI Gateway tests, 16/16 AI Manager integration tests passing.
  - Client tests: 18/18 test suites, 135/135 tests passing.

---

### ADR-087: Removal of Platform Overview and Role-Based Post-Login Navigation (TASK UI-CLEANUP.1)

- **Status:** ACCEPTED
- **Context:**
  - The navigation sidebar contained a "Platform Overview" link in the Core Foundation group pointing to `/` as well as a "UI System Showcase" link under the Admin group pointing to `/showcase`.
  - When users logged in (or used the demo user button in `LoginPage.tsx`), the application hardcoded navigation to `/showcase`, bypassing the user's actual career dashboard or onboarding workflow.
  - Return links on error/stub pages (`StubPages.tsx`) also redirected back to the component showcase (`/showcase`).
- **Decision:**
  - **Remove "Platform Overview" Link:** Completely removed the `Platform Overview` navigation link from `Sidebar.tsx`.
  - **Remove "UI System Showcase" Navigation:** Removed the `/showcase` NavLink from the Admin navigation section in `Sidebar.tsx`.
  - **Role-Based Post-Login Routing:**
    - Exported `getPostLoginRedirect(user)` from `AuthContext.tsx` to deterministically calculate the appropriate landing route based on active roles:
      - `platformRole === 'ADMIN'` $\rightarrow$ `/admin`
      - `platformRole === 'AI_MANAGER'` $\rightarrow$ `/ai-ops`
      - `careerRole === 'NONE'` $\rightarrow$ `/profile/setup`
      - `careerRole === 'EMPLOYEE'` $\rightarrow$ `/workplace`
      - `careerRole === 'FOUNDER'` $\rightarrow$ `/founder/dashboard`
      - `careerRole === 'JOB_SEEKER'` $\rightarrow$ `/career`
      - Unauthenticated / Fallback $\rightarrow$ `/jobs`
    - Updated `LoginPage.tsx` `handleSubmit` to route dynamically using `getPostLoginRedirect(result.user)`.
    - Updated Demo User login in `LoginPage.tsx` to navigate directly to `/career` (Alex Chen is a Job Seeker).
  - **Stub & Error Pages Cleaned:** Replaced return buttons in `StubPages.tsx` pointing to `/showcase` with links to `/career` and `/jobs`.
  - **AppShell Title Update:** Updated route title for `/` in `AppShell.tsx` from `'Showcase'` to `'Welcome'`.
- **Verification:**
  - Client Vitest Suite: 18 passed test files, 137 passed tests (`auth.test.tsx` verifying `getPostLoginRedirect` and absence of "Platform Overview" / "UI System Showcase" in Sidebar).
  - Monorepo compilation: `npm run build` completed cleanly in 7.93s.
  - Monorepo linting: `npm run lint` passed with 0 errors and 0 warnings.

---

### ADR-088: Automated Final Review Synthesis Lifecycle & AI Worker Multi-Instance Waiting Recovery (TASK FIX-FINAL-REVIEW-QUEUE)

- **Status:** ACCEPTED
- **Context:**
  - Candidates passing the INTERVIEW chat stage were advanced to `currentStage = 'FINAL_REVIEW'` in `ApplicationStateMachine`, but were permanently stuck on the `/career` dashboard displaying "Executive Review in Progress..." with an endless spinner.
  - While `POST /api/applications/:id/final-review` existed on the server, `client/src/api/career.ts` lacked an API method for `executeFinalReview`, and `ApplicationsTrackerPage.tsx` neither automatically dispatched the review nor provided a trigger button.
  - In addition, in `AIWorker.checkAndResumeWaitingJobs`, attempt deletion previously executed `job.attemptsPerProvider.delete(entry.provider)`. In multi-instance mode (ADR-085/086), attempt keys use instance IDs (`entry.id || entry.provider`). As a consequence, `job.attemptsPerProvider.get(entry.id)` remained `>= maxAttempts` permanently, trapping jobs in `WAITING_FOR_PROVIDER` even when healthy providers were present.
- **Decision:**
  - **Expose Final Review API:** Added `careerApi.executeFinalReview(applicationId)` and the typed `FinalReviewResult` interface to `client/src/api/career.ts`.
  - **Automated Frontend Synthesis & Manual Fallback Button:**
    - In `ApplicationsTrackerPage.tsx`, added `triggeredFinalReviewRef` to auto-trigger `careerApi.executeFinalReview(appId)` immediately when active applications in `FINAL_REVIEW` are detected or polled.
    - Added a manual fallback button (`data-testid="run-final-review-btn"`) labeled "Run Final Review" with disabled loading state while synthesis is in-flight.
    - Upon synthesis resolution, re-fetched applications so the pipeline transitions immediately to `OFFER` (or `REJECTED`).
  - **Server-Side Automated Pipeline Advance:** In `StageEngineService.submitMessage`, upon passing the final interview stage and transitioning to `FINAL_REVIEW`, asynchronously dispatched `finalReviewOfferService.executeFinalReview(...)` in the background so synthesis begins immediately.
  - **Multi-Instance Attempt Map Cleanup in AIWorker:** In `AIWorker.checkAndResumeWaitingJobs`, updated the healthy provider reset to delete both `entry.provider` and `entry.id`, allowing previously exhausted jobs to cleanly resume execution on healthy provider instances.
- **Verification:**
  - Server unit & integration tests: 15/15 passing in `ai-reliability.test.ts`, 14/14 passing in `final-review-offer.test.ts`, 18/18 passing in `stage-engine.test.ts`.
  - Client Vitest suite: 18 test files passing, 138/138 tests passing (including new `ApplicationsTrackerPage` final review auto-dispatch test in `hiringJourney.test.tsx`).
  - Monorepo Lint: 0 errors, 0 warnings (`npm run lint`).
  - Monorepo Build: Clean TypeScript and Vite builds for server and client (`npm run build`).

---

### ADR-089: Task Evaluation Strict JSON Schema Compliance & Submission Retry Pathway (TASK FIX-TASK-EVALUATION-EXP)

- **Status:** ACCEPTED
- **Context:**
  - When an employee submitted their technical task work, the task was saved with status `SUBMITTED`, but no EXP was awarded and no evaluation was displayed on the UI.
  - Root cause investigation identified:
    1. In `server/src/schemas/taskEvaluation.schema.ts`, `taskEvaluationJsonSchema` lacked `additionalProperties: false` on the nested `criteriaScores.items` array definition. Groq (which enforces OpenAI-compatible strict structured outputs) rejected evaluation requests with a 400 `INVALID_REQUEST: additionalProperties:false must be set on every object`.
    2. With OpenAI accounts having 0 credits and Gemini experiencing temporary 503 load spikes, all providers in the `PIPELINE` pool failed.
    3. `dailyTask.controller.ts` caught the AI evaluation failure, returned `performanceRecord: null`, leaving the task in `SUBMITTED` state without any retry endpoint or background retry.
    4. On `client/src/pages/employee/TaskWorkPage.tsx`, when `submission` existed but `performanceRecord` was null, the page simply locked the editor with a disabled "Already Submitted" button, giving the employee no visibility into the pending/failed state and no way to trigger evaluation.
- **Decision:**
  - **Strict JSON Schema Compliance:** Added `additionalProperties: false` to `criteriaScores.items` in `server/src/schemas/taskEvaluation.schema.ts` (and options items in `simulation.schema.ts`), enabling Groq and OpenAI to successfully execute structured schema validations.
  - **Evaluation Retry Endpoint:** Implemented `evaluateTaskById` in `TaskEvaluationService`, `evaluateTask` in `DailyTaskController`, and registered `POST /api/employee/tasks/:id/evaluate` in `employee.routes.ts`.
  - **Frontend Pending Banner & Run Evaluation Action:**
    - Exported `evaluateSubmittedTask` in `client/src/api/employee.ts`.
    - In `TaskWorkPage.tsx`, detected when `isAlreadySubmitted && !isEvaluated`, displaying an informative "Evaluation Pending" warning banner and replacing the disabled submit button with an active "Run AI Evaluation" button.
  - **Idempotent Resolution:** Evaluated existing submitted task for user `trusharpatel800@gmail.com`, authoritatively awarding 20 EXP, writing to the immutable `expTransactions` ledger, and updating task status to `EVALUATED`.
- **Verification:**
  - Server unit & integration tests: 48 test files passing (855 tests passing).
  - Client Vitest suite: 18 test files passing (138 tests passing).
  - Monorepo Lint: 0 errors, 0 warnings (`npm run lint`).
---

### ADR-090: Founder Company Creation Schema Normalization & Dashboard Null-Safe Data Extraction (TASK FIX-FOUNDER-COMPANY-CREATION)

- **Status:** ACCEPTED
- **Context:**
  - After unlocking Founder Mode at 12,000+ EXP, users encountered two critical UX issues:
    1. On `CreateCompanyPage` (`/founder/company/new`), creating a company with empty mission/description resulted in a toast error `Validation failed`. The frontend form marked description as `(Optional)`, while `createFounderCompanySchema` required a minimum 5-character string. Additionally, the client sent `domain` as a single string whereas the backend expected `domainsHired` array.
    2. Navigating to Command Overview (`/founder`) before creating a company crashed React with an uncaught runtime error in the ErrorBoundary: `Cannot read properties of undefined (reading 'replace')`. The backend endpoint `GET /api/founder/company` returned `{ company: null, bots: [], isOpenForHiring: false }`. `FounderDashboardPage` stored the entire wrapper object into `company`, bypassing the `if (!company)` empty-state check, and then called `company.domain.replace('_', ' ')` on an undefined property.
- **Decision:**
  - **Company Creation Schema Flexibility (`server/src/schemas/founder.schema.ts`):**
    - Updated `createFounderCompanySchema` to allow optional/empty `description`, defaulting to `'Corporate engineering enterprise delivering innovative technical solutions.'` when omitted or whitespace-only.
    - Added support for both `domain` (single string fallback) and `domainsHired` (array), normalizing into `domainsHired: CareerDomain[]`.
  - **Client-Side Form Polishing (`CreateCompanyPage.tsx`):**
    - Added a validation guard warning if an entered description is between 1 and 4 characters (`warning('Corporate mission must be at least 5 characters')`).
  - **Founder Dashboard Safe Unwrapping (`FounderDashboardPage.tsx` & `JobOpeningsPage.tsx`):**
    - Safely unwrapped `res.company` from the response wrapper: `const companyData = res && 'company' in res ? res.company : res; setCompany(companyData);`.
    - If `companyData` is null, rendered the "Establish Your Corporation" empty state with a direct call-to-action button to `/founder/company/new`.
    - Added fallback domain resolution: `(company.domain || company.domainsHired?.[0] || 'SOFTWARE_ENGINEERING').replace(/_/g, ' ')`.
  - **Workplace Dashboard Quick Action (`WorkplaceDashboardPage.tsx`):**
    - Added an interactive **"Enter Founder HQ 🚀"** button on the Founder Mode Status banner when `isFounderUnlocked` is true, linking directly to `/founder/unlock`.
- **Verification:**
  - Server Founder test suite: 31 tests passing across `founder-company-bots.test.ts` and `founder-unlock.test.ts`.
  - Client Vitest suite: 18 test files passing (138 tests passing).
  - Monorepo Lint: 0 errors, 0 warnings (`npm run lint`).
  - Monorepo Build: Clean TypeScript and Vite builds for server and client (`npm run build`).

---

### ADR-091: Real-Time Client Top Bar & Leaderboards EXP Synchronization (TASK FIX-EXP-SYNC-TOPBAR-LEADERBOARD)

- **Status:** ACCEPTED
- **Context:**
  - When a user submitted their daily technical task and earned career EXP (e.g., +20 EXP), the Top Bar economic indicators (`L1 • 0 EXP`) and the Global Leaderboards (`/leaderboards`) did not reflect the new balance.
  - Root cause investigation identified:
    1. **Client AuthContext Desynchronization**: `Topbar.tsx` displays `user.totalExpCached` and `user.level` from `useAuth()`. `AuthContext` only bootstraps the user on initial load; when tasks were evaluated in `TaskWorkPage` or navigated via `WorkplaceDashboardPage`, `fetchCurrentUser()` was never invoked to refresh in-memory state.
    2. **Leaderboards Stale Snapshot**: `RankingService.getLeaderboard` looked up precalculated snapshots in `LeaderboardModel.findOne({ category, period })`. Because `forceRefresh` defaulted to false, any existing snapshot was served permanently without expiration or automatic recomputation upon user awards.
    3. **Pre-Seeded 0-Length Snapshots**: If a snapshot was created when 0 users or 0 companies existed, `findOne` found `rankings: []` and returned an empty table permanently.
    4. **Company Growth NaN**: `computeCompanyGrowthLeaderboard` divided `cumulativeRevenue` (undefined for platform seed companies without financials) by operating days, resulting in `NaN` and failing MongoDB casting on snapshot writes.
- **Decision:**
  - **Proactive EXP Award Trigger (`server/src/services/economy/exp.service.ts`):**
    - Both `awardExp` and `adjustExp` now proactively and asynchronously trigger `rankingService.refreshLeaderboard('USER_EXP')` and `rankingService.refreshLeaderboard('USER_LEVEL')` immediately upon transaction save.
  - **Dynamic Leaderboard Recomputation & Force-Refresh Query (`server/src/services/ranking/ranking.service.ts` & `ranking.schema.ts`):**
    - Added `forceRefresh` boolean transform to `getLeaderboardQuerySchema` and controller.
    - If `snapshot` is missing, `forceRefresh` is requested, OR `snapshot.rankings.length === 0`, `RankingService.getLeaderboard` automatically recalculates and stores fresh rankings.
    - Updated `computeUserExpLeaderboard` and `computeUserLevelLeaderboard` to resolve `effectiveExp = user.totalExp ?? user.totalExpCached ?? 0`.
    - Protected `computeCompanyGrowthLeaderboard` with nullish coalescing `cumulativeRevenue ?? 0` and finite validation, preventing `NaN` cast errors.
  - **Client Real-Time Balance Synchronization (`AuthContext.tsx`, `TaskWorkPage.tsx`, `WorkplaceDashboardPage.tsx`, `LeaderboardsPage.tsx`, `Topbar.tsx`):**
    - `TaskWorkPage`: Invokes `fetchCurrentUser()` on evaluated task mount and immediately after submitting or running an evaluation.
    - `WorkplaceDashboardPage`: Refreshes `fetchCurrentUser()` concurrently with workplace stats on dashboard load.
    - `LeaderboardsPage`: Refreshes `fetchCurrentUser()` on load and during snapshot refreshes.
    - `Topbar.tsx`: Null-safe rendering for `(user.totalExpCached ?? 0).toLocaleString()` and `L{user.level ?? 1}`.
    - `AuthContext.tsx`: `fetchCurrentUser` gracefully preserves session on non-401 transient failures.
- **Verification:**
  - Database verification: All 12 leaderboard snapshots regenerated with 0 errors. Top `USER_EXP` rank 2 actively reflects user `trusharpatel800` with 20 EXP (Level 1, EMPLOYEE).
  - Server Ranking suite: 15/15 tests passing (`src/tests/ranking.test.ts`).
  - Client Vitest suite: 18 test files passing (138/138 tests).
  - Monorepo Lint: 0 errors, 0 warnings (`npm run lint`).
---

### ADR-092: Simulation Scenario Response Normalization & Array Mapping Protection (TASK FIX-DAILY-DILEMMA-MAPPING)

- **Status:** ACCEPTED
- **Context:**
  - Navigating to `/founder/simulation` (Daily Dilemma) caused a React crash: `Cannot read properties of undefined (reading 'map')`.
  - Root cause investigation identified:
    1. `SimulationController.getDailyScenario` responded with `{ scenario }` rather than the standardized `{ success: true, data: { scenario } }` payload format.
    2. In `DailyScenarioPage.tsx`, `loadScenario` called `apiClient.get<ScenarioData>('/founder/simulation/scenario')`. `apiClient` returns the unwrapped data or body directly, so `res` was `{ scenario: ScenarioData }`.
    3. `DailyScenarioPage` assigned this outer wrapper directly to `scenario`, making `scenario.options` undefined. When line 224 evaluated `{scenario.options.map((opt) => ...)}`, an uncaught runtime TypeError occurred.
    4. In `FounderDashboardPage.tsx`, `financials` from `GET /founder/simulation/financials` was assigned directly from `{ history: FinancialSnapshot[] }`, resulting in a similar non-array state for `financials.map`.
- **Decision:**
  - **Standardized API Responses (`server/src/controllers/simulation.controller.ts`):**
    - Updated `SimulationController` endpoints (`getDailyScenario`, `getFinancialHistory`, `submitDecision`, `executeDailyTick`) to return standard `{ success: true, data: ... }` responses.
  - **Safe Client Data Extraction & Array Guards (`client/src/pages/founder/DailyScenarioPage.tsx` & `FounderDashboardPage.tsx`):**
    - In `DailyScenarioPage.tsx`, added robust scenario extraction: `const scenarioData = res && 'scenario' in res ? res.scenario : res; setScenario(scenarioData);`.
    - Guarded scenario option mapping with `Array.isArray(scenario.options) && scenario.options.length > 0`.
    - Added an empty state card with an "Establish Enterprise 🏢" button when the founder has no active scenario/enterprise yet.
    - In `FounderDashboardPage.tsx`, safely unwrapped `financials` with `const finData = Array.isArray(finRes.value) ? finRes.value : finRes.value?.history || [];` and guarded table mapping with `Array.isArray(financials)`.
    - In `JobOpeningsPage.tsx`, guarded `job.requiredSkills.map` with `Array.isArray(job.requiredSkills)`.
- **Verification:**
  - Server Simulation unit tests: 29 tests passing across `simulation-service.test.ts` and `founder-company-bots.test.ts`.
  - Client Vitest suite: 18 test files passing (138/138 tests).
  - Monorepo Lint: 0 errors, 0 warnings (`npm run lint`).
---

### ADR-093: Founder Job Requisition Schema Normalization & Optional Description Handling (TASK FIX-FOUNDER-JOB-REQUISITION)

- **Status:** ACCEPTED
- **Context:**
  - On `/founder/jobs` (Job Openings), founders publishing a job requisition encountered a toast error: `Validation failed`.
  - Root cause investigation identified:
    1. The frontend modal field was labeled `Position Description (Optional)` and sent `undefined` (or a short string like `"Testing"`, 7 chars).
    2. However, `createFounderJobSchema` in `server/src/schemas/founder.schema.ts` strictly required `description` with `.min(10, 'Job description must be at least 10 characters')`.
    3. Additionally, the client sent `seniorityLevel: Number(seniorityLevel)`, while `createFounderJobSchema` did not define `seniorityLevel` (defining `minLevel`, `maxLevel`, and `targetLevel` instead).
- **Decision:**
  - **Schema Normalization & Default Generation (`server/src/schemas/founder.schema.ts`):**
    - Updated `createFounderJobSchema` to make `description` optional with a default value: `'Join our autonomous engineering team to solve challenging domain problems and drive platform innovation.'`. If empty, whitespace, or shorter than 5 chars, the fallback mission is used.
    - Added `seniorityLevel: z.number().int().min(1).max(10).optional()` and mapped `level = data.seniorityLevel ?? data.targetLevel ?? data.minLevel ?? 1` to `minLevel: minLvl`, `maxLevel: maxLvl`, and `targetLevel: level`.
- **Verification:**
  - Server Founder Engine suite: 27/27 tests passing (`src/tests/founder-engines-integration.test.ts` and `src/tests/founder-company-bots.test.ts`).
  - Client Vitest suite: 18 test files passing (138/138 tests).
  - Monorepo Lint: 0 errors, 0 warnings (`npm run lint`).
  - Monorepo Build: Clean TypeScript and Vite builds for server and client (`npm run build`).

---

### ADR-094: Leaderboards Client Response Unwrapping & Live Rendering Fix (TASK FIX-LEADERBOARD-UNWRAPPING)

- **Status:** ACCEPTED
- **Context:**
  - Visiting `/leaderboards` in the browser displayed "No Rankings Found" ("Showing 0 of 0 entries") despite backend MongoDB snapshots containing active candidate rankings.
  - Root cause investigation identified:
    - In `client/src/pages/leaderboards/LeaderboardsPage.tsx`, `fetchLeaderboard` invoked `apiClient.get<{ success: boolean; data: LeaderboardResponse }>('/leaderboards')`.
    - `apiClient.request()` automatically unwraps `successPayload.data` when present in server JSON responses.
    - As a result, `res` returned from `apiClient.get` was already the unwrapped `LeaderboardResponse` object (`{ category, period, rankings, totalEntries, ... }`).
    - `LeaderboardsPage.tsx` executed `if (res && res.data) { setData(res.data); }`. Because `res.data` was `undefined`, `setData` was never called, `data` remained `null`, and `rankings` defaulted to `[]`, causing the empty state.
- **Decision:**
  - **Polymorphic Safe Unwrapping (`client/src/pages/leaderboards/LeaderboardsPage.tsx`):**
    - Updated `fetchLeaderboard` to handle both direct unwrapped payloads and wrapped responses:
      ```typescript
      const leaderboardData =
        res && 'rankings' in res
          ? (res as LeaderboardResponse)
          : (res as { data?: LeaderboardResponse })?.data;

      if (leaderboardData) {
        setData(leaderboardData);
      }
      ```
    - Guaranteed seamless interoperability with production API requests (which unwrap `data`) and isolated Vitest mocks (which simulate `{ data: ... }`).
- **Verification:**
  - Client Vitest suite: 18 test files passing (138/138 tests) including `leaderboards.test.tsx`.
  - Monorepo Lint: 0 errors, 0 warnings (`npm run lint`).
  - Monorepo Build: Clean TypeScript and Vite production builds (`npm run build`).

---

### ADR-095: Founder Portal Defensive Parsing & Safe String Formatting (TASK FIX-FOUNDER-PORTAL-DEFENSIVE-PARSING)

- **Status:** ACCEPTED
- **Context:**
  - On the Founder portal pages (`/founder/jobs`, `/founder/applicants`, `/founder/ledger`), user interactions triggered potential edge-case validation issues or crashes due to rigid assumptions regarding optional backend fields or API response envelopes:
    1. In `JobOpeningsPage.tsx`, rendering `job.domain.replace('_', ' ')` threw a runtime TypeError when `job.domain` was nullish or uninitialized.
    2. In `ApplicantPipelinePage.tsx`, candidates' `app.currentStage.replace('_', ' ')` threw a TypeError if `currentStage` was missing, and `apiClient.get` responses assumed a `{ applications: [] }` envelope rather than polyfilled arrays.
    3. In `FounderLedgerPage.tsx`, transaction records expected strict envelope unwrapping.
- **Decision:**
  - **Safe String Fallbacks:**
    - In `JobOpeningsPage.tsx`, updated domain rendering to `(job.domain || 'SOFTWARE_ENGINEERING').replace(/_/g, ' ')`.
    - In `ApplicantPipelinePage.tsx`, updated stage rendering to `(app.currentStage || 'ATS_SCREENING').replace(/_/g, ' ')`.
  - **Defensive Array Unwrapping:**
    - In `ApplicantPipelinePage.tsx`, handled both raw array and envelope responses with `Array.isArray(res) ? res : res?.applications || []`.
    - In `FounderLedgerPage.tsx`, handled transactions with `Array.isArray(res) ? res : res?.transactions || []`.
- **Verification:**
  - Server Founder Engine suite: 41/41 tests passing (`src/tests/founder-company-bots.test.ts`, `src/tests/founder-engines-integration.test.ts`, `src/tests/founder-unlock.test.ts`).
  - Client Vitest suite: 18 test files passing (138/138 tests).
  - Monorepo Lint: 0 errors, 0 warnings across server and client (`npm run lint`).
  - Monorepo Build: Clean production builds for server and client (`npm run build`).

---

### ADR-096: Restrained Linear/Vercel Design System Foundation & Zero-Glow Token Normalization (TASK PHASE 1)

- **Status:** ACCEPTED
- **Context:** The frontend previously used high-saturation gradients, neon glows (`--cv-shadow-glow-*`), and inconsistent type/radius scales. Phase 1 required establishing a modern, highly restrained design system (Linear, Vercel, Stripe level of discipline) with self-hosted Inter typography, strict 4px spacing, 6/10/14px radii, and WCAG AA contrast.
- **Decision:**
  - **Typography:** Self-hosted `@fontsource/inter` (400, 500, 600, 700). Defined strict type scale (12, 13, 14, 16, 20, 24, 32, 48, 64) with 14px body baseline on app screens. Headings clamped to weight 600 with -0.02em tracking. Added universal `tabular-nums` class for numeric stats, EXP, CorpCoins, and scores.
  - **Color Palette & Restraint:** Single 10-step neutral scale (`zinc`), single brand accent (`indigo`), semantic status tokens (success, warning, danger, info), and zero neon glows (`--cv-shadow-glow-*` mapped to zero/transparent). Removed all gradient text and heavy backdrop blurs outside of topbar and modals.
  - **Strict Radii & Spacing:** Strict 4px grid and exact radii: 6px (inputs, chips, badges, buttons), 10px (cards, table container, panels), 14px (modals).
  - **Component Normalization:** Standardized heights (32px sm, 36px md, 44px lg), padding, and active state (`scale(0.98)`). Focus rings unified to 2px accent rings. Built new `Select` and `Tooltip` components in `client/src/components/ui`.
  - **Icon System:** Updated vector icons to stroke width 1.5, standard 16/20px sizes, and wrapped button contents to eliminate icon-label spacing defects.
- **Verification:**
  - Client Vitest Suite: 18 test files passing (141/141 tests).
  - Monorepo Lint: 0 errors, 0 warnings (`npm run lint`).
  - Monorepo Build: Clean production builds for client and server (`npm run build`).

---

### ADR-097: Root Routing Architecture, Marketing Layout Separation, and Split-Screen Auth Experience (TASK PHASE 2)

- **Status:** ACCEPTED
- **Context:**
  - Previously, all routes including `/` (LandingPage), `/login`, `/register`, `/verify-email`, and `/404` were placed inside `<Route element={<AppShell />}>`. This caused unauthenticated visitors to see the internal application sidebar and corporate economic balance pills on the marketing landing page and authentication screens.
  - `RootRouter.tsx` was unused and contained an unpolished cyan spinner with "Authenticating session..." text.
  - `PublicOnlyRoute.tsx` redirected authenticated users to `'/'` by default, risking landing page flash instead of smoothly navigating to their role-appropriate destination.
  - `RoleRoute.tsx` did not preserve `state={{ from: location }}` when redirecting unauthenticated users to `/login`.
  - Login and registration screens used plain stacked cards, raw emojis, lacked inline password reveal toggles, and did not preserve deep-link return destinations.
- **Decision:**
  - **Marketing Layout Separation:** Created `MarketingLayout.tsx` and `MarketingLayout.module.css` with sticky top navigation (logo, anchor navigation, theme toggle, dynamic auth action button) and restrained multi-column footer without an internal sidebar. Supports both layout `<Outlet />` routing and direct children wrapping.
  - **Refactored RootRouter:** Replaced the spinner with a calm, branded splash screen (logo monogram + 2px indeterminate progress bar) during session resolution; navigates authenticated users directly to `getPostLoginRedirect(user)`; renders `<MarketingLayout><LandingPage /></MarketingLayout>` for guests.
  - **Route Architecture Restructuring:** Extracted `/login`, `/register`, `/verify-email`, `/404`, and marketing routes outside of `<AppShell />`. Wrapped `/login` and `/register` with `<PublicOnlyRoute>`. App routes remain protected inside `<AppShell />`.
  - **Guards & Redirection:** Updated `PublicOnlyRoute.tsx` to automatically redirect authenticated sessions to `getPostLoginRedirect(user)`. Updated `RoleRoute.tsx` to preserve `state={{ from: location }}`.
  - **Split-Screen Authentication Design:** Redesigned `LoginPage.tsx` and `RegisterPage.tsx` with modern split-screen layouts (`Auth.module.css`: form panel on left, simulation value overview on right; responsive fallback on mobile/tablets). Added interactive password reveal toggles (`EyeIcon` / `EyeOffIcon`), replaced all emojis with vector icons (`LockIcon`, `MailIcon`, `AlertCircleIcon`, `CheckCircle2Icon`), and preserved deep-link return destinations on successful login.
  - **Vector Icons:** Extended `client/src/components/ui/Icon` with `LockIcon`, `MailIcon`, `EyeIcon`, and `EyeOffIcon`.
  - **Testing:** Added test coverage in `guards.test.tsx` for `PublicOnlyRoute` (guest access vs authenticated redirect).
---

### ADR-098: Restrained Linear/Vercel Marketing Landing Page & Interactive Kernel Simulation Preview (TASK PHASE 3)

- **Status:** ACCEPTED
- **Context:**
  - The original landing page featured legacy text gradients (`.gradientText`), heavy animated ambient glow radial gradients (`.ambientGlow`), and lacked interactive demonstration of the core simulation mechanics.
  - Spec and user requirements demanded a premier, restrained SaaS landing page (Linear, Vercel, Stripe level of discipline) with zero text gradients, zero neon glows, zero raw emojis, strict type scale, and universal `tabular-nums` for numeric indicators.
- **Decision:**
  - **Hero & Visual Restraint:** Removed all text gradients and radial background glows in favor of a subtle, restrained architectural grid pattern with radial alpha mask. Refined typography with 600-weight headings, -0.02em tracking, and clear status pill badges.
  - **Interactive Simulation Kernel Preview:** Implemented an interactive terminal-style simulation viewport with 3 active stage tabs:
    1. `01 HIRING`: Demonstrates 8-stage ATS screening, live transcript evaluation between Candidate and AI Hiring Bot, and salary band bounds ($95k-$125k).
    2. `02 WORKPLACE`: Demonstrates sprint execution on a distributed systems task, 14/14 automated test passes, and double-entry EXP ledger record creation.
    3. `03 FOUNDER`: Demonstrates executive command HQ with autonomous bot fleet status, CorpCoin treasury balance, and daily P&L financial scenario impact.
  - **Core Pillars & Progression:** Structured the 3 simulation pillars (Job Seeker, Employee, Founder) and 10-level seniority progression track (L1 Intern 0 EXP to L10 Principal 16,000 EXP, highlighting Level 9 Founder Unlock at 12,000 EXP) using normalized card, badge, and vector icon tokens.
  - **Zero Emoji Compliance:** Ensured all illustrations, buttons, and badges strictly utilize vector icons (`LaptopIcon`, `CloudIcon`, `BrainCircuitIcon`, `BotIcon`, `ZapIcon`, `BriefcaseIcon`, `ShieldCheckIcon`).
- **Verification:**
  - Client Vitest Suite: 18 test files passing (144/144 tests passing).
  - Client Production Build: `vite build` completed cleanly in 7.44s.

---

### ADR-099: Motion Design System, Spring Transitions, and Universal Reduced-Motion Accessibility (TASK PHASE 4)

- **Status:** ACCEPTED
- **Context:**
  - Micro-interactions, page entrances, modal dialog reveals, balance counters, and tab indicators lacked unified, restrained physics. Ad-hoc CSS transitions existed across components without consistent spring damping or universal OS-level accessibility (`prefers-reduced-motion`) handling.
  - Linear/Raycast design discipline requires spring-based micro-interactions that feel snappy (<200ms duration, high stiffness, zero bounce/wobble) and universal accessibility compliance.
- **Decision:**
  - **Motion Integration:** Installed `motion` (`motion/react`) package.
  - **Canonical Spring Tokens (`motionTokens.ts`):**
    - `SPRING_FAST`: `{ type: 'spring', stiffness: 400, damping: 30 }` for buttons and compact interactive elements.
    - `SPRING_SNAPPY`: `{ type: 'spring', stiffness: 500, damping: 35 }` for tab sliding indicators.
    - `SPRING_GENTLE`: `{ type: 'spring', stiffness: 260, damping: 24 }` for larger container reveals.
    - `PAGE_TRANSITION_VARIANTS`: Calm fade with subtle 6px vertical shift.
    - `MODAL_BACKDROP_VARIANTS` & `MODAL_DIALOG_VARIANTS`: Backdrop fade and dialog scale entrance (`0.96` to `1.0`).
    - `STAGGER_CONTAINER_VARIANTS` & `STAGGER_ITEM_VARIANTS`: 40ms stagger cap.
  - **Component Enhancements:**
    - `AnimatedNumber`: Tabular numeric count-up component with automatic initial render stability, `useReducedMotion()`, and custom formatting. Integrated into `Topbar.tsx` for EXP and CorpCoin balances.
    - `Button`: Upgraded to `motion.button` with `whileTap={{ scale: 0.98 }}` and spring transition, preserving all native HTML button semantics and disabled/loading protections.
    - `Modal`: Integrated with `AnimatePresence` for smooth exit transitions, backdrop fade, and scale-up dialog entrance.
    - `Tabs`: Added `<motion.span layoutId="activeTabIndicator" />` for fluid sliding pill/underline transitions between tabs.
    - `PageTransition`: Drop-in wrapper component for page transitions.
    - `StaggerList` & `StaggerItem`: Micro-staggered list container with a 5-item cap.
  - **Universal Accessibility:** Wrapped the application tree in `<MotionConfig reducedMotion="user">` in `App.tsx`, guaranteeing universal `prefers-reduced-motion` compliance across the entire application without boilerplate.
- **Verification:**
  - Client Vitest Suite: 19 test files passing (151/151 tests passing, including dedicated `motion.test.tsx` suite).
  - Client Production Build: `tsc && vite build` completed cleanly with zero TypeScript errors.

---

### ADR-100: WebGL Dynamic ASCII Background Integration for Marketing Landing Page (TASK PHASE 5)

- **Context:**
  The public marketing landing page (`/`) represents the initial entrypoint for students, engineers, and visitors. To evoke an authentic corporate engineering simulation kernel vibe (Linear / Vercel restraint meets cyber-simulation), an interactive WebGL shader component (`GradientASCII`) was adapted from React Bits to replace flat background gradients with an interactive, animated ASCII glyph field.
- **Decision:**
  1. **Strict TypeScript & Design System Alignment:**
     - Created `client/src/components/ui/GradientASCII/GradientASCII.tsx` and `GradientASCII.css`, exported from `client/src/components/ui/index.ts`.
     - Brand color alignment with CorpVerse design tokens:
       - Dark mode palette (`CORPVERSE_DARK_PALETTE`): deep zinc (`#09090b`), slate (`#18181b`), brand indigos (`#312e81`, `#4338ca`, `#6366f1`), and cyan accent (`#38bdf8`).
       - Light mode palette (`CORPVERSE_LIGHT_PALETTE`): clean zinc (`#ffffff`, `#f4f4f5`), soft indigos (`#e0e7ff`, `#c7d2fe`, `#818cf8`, `#6366f1`).
     - Font family alignment with `--cv-font-mono`: `"JetBrains Mono", "SF Mono", ui-monospace, Menlo, Monaco, Consolas, monospace`.
     - Glyphs configured for technical corporate simulation kernel: `' 01+-·:;=*#@'`.
     - Automatic dynamic theme adaptation via `useTheme()` (`lightMode={theme === 'light'}`).
  2. **Landing Page Architecture & Non-Interference:**
     - Placed inside `.asciiBackground` in `LandingPage.tsx` behind the hero section with `z-index: 0` and `pointer-events: none`.
     - Masked with an elliptical radial gradient and bottom linear fade (`.asciiOverlay`) ensuring seamless blend into `var(--cv-bg-app)` without rectangular clipping.
     - Global pointer tracking via `window` listeners allows interactive pointer trails and click ripple waves (`clickEffect="wave"`) without interfering with clickable buttons, links, or text selection.
  3. **Accessibility & Test Resilience:**
     - Automatic motion dampening when `prefers-reduced-motion: reduce` is detected.
     - Safe try-catch context acquisition guards for headless/jsdom testing environments (`canvas.getContext`).
     - Tested with 4 unit tests in `src/tests/gradientAscii.test.tsx`.
- **Verification:**
  - Client Vitest Suite: 20 test files passing (155/155 tests passing).
  - Client Production Build: `tsc && vite build` completed in 8.28s with zero TypeScript or bundling errors.

---

### ADR-101: Comprehensive Product Polish Pass, Screen-by-Screen Aesthetic Audit, Emoji Elimination, and Tabular Numerics (TASK PHASE 5)

- **Context:**
  Following the design system consolidation (Phase 1), routing/auth flow restructuring (Phase 2), landing page kernel simulation (Phase 3), and spring motion design system (Phase 4), CorpVerse required a comprehensive screen-by-screen product audit across all candidate, employee, founder, and administrator flows. The primary objectives: eradicate colloquial emojis, enforce universal `tabular-nums` formatting for economic/telemetry data, replace unicode artifacts with dedicated SVG vector iconography, and verify full test suite integrity and zero-error production builds.
- **Decision:**
  1. **Employee & Candidate Experience Polish:**
     - `TaskWorkPage.tsx`: Replaced emojis (`⚠️`, `✓`, `▲`) with `AlertTriangleIcon`, `CheckCircle2Icon`, and `AlertCircleIcon`. Corrected duplicate inline style declarations.
     - `WorkplaceDashboardPage.tsx`: Replaced emojis (`⚡`, `🚀`, `✓`) with `ZapIcon`, `RocketIcon`, `CheckCircle2Icon`.
     - `ProfileSetupPage.tsx`: Replaced all emojis (`🚀`, `⚠️`, `✓`, `✕`, `📄`, `📎`) with vector icons (`RocketIcon`, `AlertTriangleIcon`, `AlertCircleIcon`, `CheckIcon`, `CloseIcon`, `FileTextIcon`, `PaperclipIcon`).
  2. **Founder Experience Polish:**
     - `FounderUnlockPage.tsx`: Replaced emojis with `RocketIcon`, `CoinIcon`, `ZapIcon`; preserved canonical text nodes for test assertion compatibility.
     - `CreateCompanyPage.tsx`: Replaced emojis with `BuildingIcon`, `ClipboardListIcon`, `CoinIcon`; enforced explicit `CorpCoin` unit labeling in the incorporation fee breakdown.
     - `BotShopPage.tsx`: Replaced emojis (`🤖`, `⚡`, `⚖️`, `🛒`, `✨`, `⚠️`, `✓`, `🧠`, `🔒`, `🪙`) with `BotIcon`, `ZapIcon`, `ScaleIcon`, `ShoppingCartIcon`, `CheckCircle2Icon`, `AlertTriangleIcon`, `CheckIcon`, `LockIcon`, `BrainCircuitIcon`, `CoinIcon`. Fixed direct payload access on `apiClient.get`.
     - `FounderDashboardPage.tsx`: Replaced emojis with `BuildingIcon`, `ZapIcon`, `BotIcon`, `ClipboardListIcon`, `UsersIcon`, `UserIcon`, `TrendingUpIcon`.
     - `DailyScenarioPage.tsx`, `ApplicantPipelinePage.tsx`, `JobOpeningsPage.tsx`, `FounderLedgerPage.tsx`, `BankruptcyOutcomePage.tsx`: Systematically eradicated emojis and restored exact test attributes (`data-testid="reentry-jobs-btn"`).
  3. **Consoles & Platform Infrastructure:**
     - `LeaderboardsPage.tsx`: Replaced raw category and segment emojis with vector icons (`UserIcon`, `BuildingIcon`, `ZapIcon`, `AwardIcon`, `CoinIcon`, `TargetIcon`, `CrownIcon`, `TrendingUpIcon`, `UsersIcon`, `ShieldCheckIcon`, `StarIcon`, `RocketIcon`, `RefreshCwIcon`). Applied `tabular-nums` formatting across ranking scores and podium standings. Preserved exact podium badge string test invariants.
     - `AdminAiHealthPage.tsx`: Replaced emojis (`🛡️`, `🔄`, `🔌`, `📜`, `⚡`) with `ShieldCheckIcon`, `RefreshCwIcon`, `ActivityIcon`, `FileTextIcon`, `ZapIcon`, `AlertCircleIcon`.
     - `AiManagerPage.tsx`: Replaced emojis (`🧠`, `🔄`, `⚙️`, `📊`) with `BrainCircuitIcon`, `RefreshCwIcon`, `SettingsIcon`, `BarChartIcon`. Preserved test button name `▲`.
     - `AdminConsolePage.tsx`: Replaced Unicode star `★` with `StarIcon` and applied `tabular-nums` across financial telemetry and workforce columns.
     - `ToastContext.tsx`: Replaced unicode symbols (`✓`, `✕`, `⚠`, `ℹ`) with `CheckIcon`, `AlertCircleIcon`, `AlertTriangleIcon`, and `CloseIcon`.
     - `ErrorBoundary.tsx`: Replaced raw `⚠` with `AlertTriangleIcon`.
- **Verification:**
  - Client Vitest Suite: 20 test files passing (155/155 tests passing).
  - Client Production Build: `tsc && vite build` built cleanly in 7.75s with zero errors.

---

### ADR-110: WebGL Canvas Recovery, Hero Contrast Tuning & Auth Refresh Deduplication

- **Status:** ACCEPTED
- **Context:**
  - In React 18 development mode, React StrictMode mounts, unmounts, and remounts components. `GradientASCII.tsx` previously executed `gl.getExtension('WEBGL_lose_context')?.loseContext()` in its `useEffect` cleanup. This permanently destroyed the WebGL context on StrictMode unmount, causing Chromium/Brave to display the crashed canvas sad face icon (`:(`) on remount and preventing any ASCII characters from rendering.
  - With the canvas crashed, only the fallback CSS mask rendered, blasting a bright radial glow that washed out the hero headline.
  - Color parsing in `GradientASCII.tsx` previously utilized an offscreen 2D canvas `probe.getImageData(0, 0, 1, 1)`, triggering browser canvas fingerprinting defenses.
  - Rapid hot-reloading and dual StrictMode initial session checks tripped the backend's strict 30 req/15min `refreshLimiter`, returning HTTP 429 on `POST /api/v1/auth/refresh`.
  - Missing `/vite.svg` icon triggered 404 network errors in DevTools.
- **Decision:**
  - **WebGL Context Lifecycle & Safe Cleanup:**
    - Removed `loseContext()` from `GradientASCII.tsx` cleanup. Properly delete textures, framebuffers, vertex array objects, and shader programs without corrupting the WebGL context across React remounts.
    - Added shader compilation and program linking error diagnostics in `compile()` and `link()` to catch GLSL syntax errors early.
  - **Zero-DOM Mathematical Color Parser:**
    - Replaced the offscreen 2D canvas probe with a pure hex/rgb bitshift parser in `parse()`, completely eliminating canvas fingerprinting alerts.
  - **Hero Aesthetic Calibration:**
    - Adjusted `GradientASCII` props on `LandingPage.tsx`: switched to `shape="rise"` with restrained `gradientOpacity={0.04}` in dark mode (`0.06` in light mode), `glyphOpacity={0.8}`, and subtle `glow={0.06}`.
    - Updated `LandingPage.module.css`: replaced the elliptical mask with a smooth vertical fade (`linear-gradient(to bottom, #000 65%, transparent 100%)`), added a subtle contrast vignette in `.asciiOverlay`, and added `text-shadow` to `.heroTitle` for crisp typography.
  - **Auth Refresh In-Flight Deduplication & Dev Rate Limiting:**
    - Added `refreshPromiseRef` in `client/src/store/AuthContext.tsx` to deduplicate concurrent or StrictMode double-invocations into a single in-flight network request.
    - Configured `refreshLimiter` in `server/src/middleware/rateLimiter.ts` to allow 1000 requests per 15 minutes during development (`env.NODE_ENV === 'development' ? 1000 : 30`), aligning with ADR-080.
  - **Monogram Favicon:**
    - Generated `client/public/favicon.svg` with the CorpVerse brand monogram and updated `client/index.html`.
- **Verification:**
  - Client Vitest Suite: 20 test files, 155/155 tests passing.
  - Server Session Suite: 15/15 integration tests passing (`session.test.ts`).
  - Monorepo Lint: 0 errors, 0 warnings across ESLint.
  - Monorepo Build: Client and server compile cleanly with zero TypeScript errors.

---

### ADR-111: Canonical React Bits <GradientASCII /> Defaults & Showcase Integration

- **Status:** ACCEPTED
- **Context:**
  - The user requested integration of the official open-source React Bits `<GradientASCII />` component with its canonical defaults and requested usage example (`colors={['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']}`, `shape="horizon"`, `characters=" =+xX0S8#@"`, `cellSize={18}`, `density={0.8}`).
  - In `LandingPage.tsx`, the component previously lacked interactive pointer routing and had an ultra-low opacity setting that rendered it nearly invisible.
  - Furthermore, `GradientASCII` was missing from the CorpVerse Design Kit (`ShowcasePage.tsx`), preventing developers from reviewing and interacting with the component in isolation.
- **Decision:**
  - **Canonical Defaults:**
    - Updated `GradientASCII.tsx` default props to match React Bits: `DEFAULT_COLORS` (`['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']`), `DEFAULT_CHARACTERS` (`' =+xX0S8#@'`), `DEFAULT_FONT` (`"Geist Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`), `gradientOpacity: 0.9`, `glyphOpacity: 0.85`, `glow: 0.2`, `density: 0.8`, `cellSize: 18`, `speed: 1`, `softness: 0.5`.
    - Maintained safe WebGL resource cleanup (textures, buffers, VAO, programs) without destructive `loseContext()`, and retained zero-DOM bitshift hex/rgb color parsing.
  - **Landing Page Hero Integration:**
    - Integrated `<GradientASCII />` with `colors={['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']}`, `shape="horizon"`, `characters=" =+xX0S8#@"`, `cellSize={18}`, `density={0.8}`.
    - Updated `LandingPage.module.css` to route pointer events: `.asciiBackground` has `pointer-events: auto`, `.heroSection` has `pointer-events: none` with interactive buttons (`a`, `button`, `.heroBadge`) re-enabled (`pointer-events: auto`). This allows cursor movement anywhere across the hero to scramble ASCII characters and trigger click wave ripples.
    - Added a centered radial vignette overlay in `.asciiOverlay` and text-shadow on `.heroTitle` ensuring crisp text readability against the horizon light.
  - **Showcase & Design Kit Playground (`ShowcasePage.tsx`):**
    - Added dedicated tab `"WebGL Simulation (React Bits)"` to `ShowcasePage.tsx` with a full-width 600px interactive viewport matching the official usage specification.
- **Verification:**
  - Client Vitest Suite: 20 test files, 155/155 tests passing.
  - Client Production Build: Clean compilation in 7.66s.
  - Monorepo Lint: 0 errors, 0 warnings.

---

### ADR-112: Marketing Navigation Simplification & Minimalist Topbar Layout

- **Status:** ACCEPTED
- **Context:**
  - The marketing landing page navbar previously included in-page anchor and external route links (`Simulation`, `Progression`, `Economy`, `Companies`, `Careers`, `Design Kit`).
  - These center links cluttered the public header and duplicated links already present in the footer directory (`footerLinkGroup`) and hero CTAs.
  - The user requested removing all center navigation items from the landing page navbar and adjusting the navbar to a clean, balanced layout.
- **Decision:**
  - **Header Structure Simplification:**
    - Removed `<nav className={styles.navLinks}>` from `MarketingLayout.tsx`.
    - Left area now contains only the brand logo anchor (`Link to="/" className={styles.logo}`).
    - Right area contains the theme toggle button and authentication action buttons (`Sign In` and `Get Started`, or `Go to Workspace →` when authenticated).
  - **CSS Refinement:**
    - Removed unused `.navLinks` and `.navLink` rules in `MarketingLayout.module.css`.
    - Removed redundant flex gap from `.leftArea`.
    - Added subtle opacity hover transition to `.logo` (`opacity: 0.9` on `:hover`).
- **Verification:**
  - Client Vitest Suite: 20 test files, 155/155 tests passing.
  - Client Production Build: Clean compilation in 7.73s.
  - Monorepo Lint: 0 errors, 0 warnings.

---

### ADR-113: Light (White) Theme Overhaul, Theme-Adaptive Hero Contrast, and ASCII Palettes

- **Status:** ACCEPTED
- **Context:**
  - In light theme (`.theme-light`), the landing page hero suffered from several visual defects:
    1. `<GradientASCII />` was hardcoded to an electric blue/cyan palette (`['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']`) with full 0.9 gradient opacity, creating a harsh saturated block on the white page.
    2. `.asciiOverlay` had a hardcoded dark radial gradient (`rgba(9, 9, 11, 0.75)`), causing a murky black smudge across the hero center in light mode.
    3. `.heroTitle` had a heavy black `text-shadow: 0 2px 24px rgba(0, 0, 0, 0.9)` that blurred and soiled text on light backgrounds.
    4. Subtitle text lacked contrast due to the dark oval smudge.
    5. The kernel simulation preview window lacked crisp macOS/Stripe-level chrome contrast in light mode.
- **Decision:**
  - **Theme-Adaptive Hero Variables in `themes.css`:**
    - Defined `--cv-hero-overlay-radial`:
      - Dark: `radial-gradient(ellipse 65% 55% at 50% 25%, rgba(9, 9, 11, 0.75) 0%, rgba(9, 9, 11, 0.25) 55%, transparent 100%)`
      - Light: `radial-gradient(ellipse 70% 60% at 50% 25%, rgba(250, 250, 250, 0.9) 0%, rgba(250, 250, 250, 0.45) 60%, transparent 100%)`
    - Defined `--cv-hero-title-shadow`:
      - Dark: `0 2px 24px rgba(0, 0, 0, 0.9), 0 0 40px rgba(0, 0, 0, 0.7)`
      - Light: `none` (crisp razor-clean text)
    - Defined `--cv-hero-grid-opacity`:
      - Dark: `0.25`
      - Light: `0.45`
  - **Theme-Adaptive `<GradientASCII />` Props in `LandingPage.tsx` and `ShowcasePage.tsx`:**
    - When `theme === 'light'`:
      - `colors`: `['#ffffff', '#f0f4ff', '#e0e7ff', '#c7d2fe', '#818cf8', '#6366f1']` (soft porcelain to indigo)
      - `gradientOpacity`: `0.35`
      - `glyphOpacity`: `0.65`
      - `glow`: `0.12`
      - `density`: `0.72`
      - `lightMode`: `true`
    - When `theme === 'dark'`:
      - `colors`: `['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']`
      - `gradientOpacity`: `0.9`
      - `glyphOpacity`: `0.85`
      - `glow`: `0.2`
      - `density`: `0.8`
      - `lightMode`: `false`
  - **Kernel Simulation Window Styling in `LandingPage.module.css`:**
    - `.kernelTopBar` uses `var(--cv-bg-surface-subtle)` (`#f8fafc` in light mode) for a distinct title bar.
    - Window control dots styled with refined traffic light accents (`#ef4444`, `#f59e0b`, `#10b981`).
    - Tabs sidebar uses `var(--cv-bg-surface-subtle)` with `.kernelTabBtnActive` elevating in clean white (`var(--cv-bg-surface)`) and `var(--cv-shadow-sm)`.
  - **Light Theme Tokens in `themes.css`:**
    - Refined light theme tokens (`--cv-bg-surface-subtle: #f8fafc`, `--cv-bg-surface-hover: #f1f5f9`, `--cv-border-default: rgba(0, 0, 0, 0.09)`, multi-layered diffused shadows).
- **Verification:**
  - Client Vitest Suite: 20 test files, 155/155 tests passing.
  - Client Production Build: Clean compilation in 7.55s.
  - Monorepo Lint: 0 errors, 0 warnings.

---

### ADR-114: Multi-Port Localhost CORS & CSRF Origin Resolution

- **Status:** ACCEPTED
- **Context:**
  - When port 5173 is occupied by another local process, Vite automatically increments its development port to 5174 (or 5175).
  - The browser requests `http://localhost:5000/api/v1/auth/login` from `Origin: http://localhost:5174`.
  - Previously, `cors` in `app.ts` only returned `Access-Control-Allow-Origin: http://localhost:5173`, causing browsers (e.g. Brave/Chrome) to block responses with `Failed to fetch`.
  - Additionally, `verifyCsrfOrigin` only listed port 5173 and 3000 in `allowedOrigins`.
- **Decision:**
  - Updated `app.ts` to accept dynamic origins in development: matches standard client origins (`localhost:5173`, `5174`, `5175`, `3000`, `127.0.0.1:*`) and any `localhost`/`127.0.0.1` port when `NODE_ENV === 'development'`.
  - Updated `csrf.middleware.ts` to include ports 5174 and 5175, and regex match `localhost`/`127.0.0.1` on any port in development.
  - Added `/api` proxy in `client/vite.config.ts` targeting `http://localhost:5000` with `changeOrigin: true`.
- **Verification:**
  - Tested preflight `OPTIONS http://localhost:5000/api/v1/auth/login` with `Origin: http://localhost:5174` returning HTTP 204 with `Access-Control-Allow-Origin: http://localhost:5174` and `Access-Control-Allow-Credentials: true`.
  - Tested `POST http://localhost:5000/api/v1/auth/login` with `Origin: http://localhost:5174` returning HTTP 200 OK with valid JWT and user payload.
  - Monorepo test suite: 1,010/1,010 tests passing.

---

### ADR-115: MengTo/Skills-Derived UI Polish, Operational AI Proof, ThinkingIndicator, Line Illustrations, and Offscreen Animation Pausing

- **Status:** ACCEPTED
- **Context:**
  - Audited `https://github.com/MengTo/Skills.git` (274 skills across 12 categories) and identified 24 applicable frontend, illustration, motion, and verification skills compatible with CorpVerse's locked ADR-013 (Vanilla CSS + CSS Modules) and ADR-096 (Linear/Vercel/Stripe restraint, zero neon glows).
  - Identified concrete UI/UX gaps in CorpVerse: hardcoded static `"AI Gateway Connected"` pill in `Topbar.tsx`, hardcoded primary CTA label and Redis mention in `LandingPage.tsx` sample transcript, consecutive 3-card grids, generic typing bounce dots in `StageChatPage.tsx`, basic 2-stop shadows in `themes.css`, unpaused offscreen `Skeleton` shimmer animations, and minimal icon-only empty states on Jobs/Companies/Notifications/Workplace pages.
- **Decision:**
  - **Anti-Slop & Truthful Telemetry:** Removed the static `"AI Gateway Connected"` pulsing pill from `Topbar.tsx` and unused commented role-switcher locals; replaced `"All AI systems nominal"` in `MarketingLayout.tsx` with accurate `"Deterministic backend · Audit-logged simulation"`; fixed `LandingPage.tsx` primary CTA to render `{primaryCta.label}` dynamically, streamlined hero actions to 1 primary + 1 secondary CTA, updated sample interview transcript to reference MongoDB atomic queue idempotency, and labeled the kernel window `SAMPLE WORKFLOW`.
  - **Operational Enterprise AI & Architectural Layout (`LandingPage.tsx`):** Converted the 3-stage Career Lifecycle into a numbered `01`–`03` architectural split specification, added an accessible `Authoritative System Boundaries` disclosure section (EXP Clamping, Multi-Provider Failover, Dual-Role & Audit Isolation, Warning Decay & Bankruptcy), added `container-lines` vertical guides + corner markers, a compositor-only (`scaleX`) scroll progress rail on the 10-Level Career Track, and pointer-tracked border flashlight (`--cv-flashlight-x/y`) on Specialization cards (disabled on coarse pointers and `prefers-reduced-motion`).
  - **Neutral Layered Shadows (`themes.css`):** Upgraded `--cv-shadow-sm/md/lg` to multi-stop neutral shadows with 1px hairline rings while keeping `--cv-shadow-glow-*` at transparent.
  - **Offscreen Animation Hardening & `ThinkingIndicator`:** Added `useOffscreenAnimationPause` (`IntersectionObserver`) and `.is-offscreen` CSS pause rule in `globals.css` wired into `Skeleton.tsx`. Implemented zero-dependency Canvas 2D `<ThinkingIndicator />` (`working`, `searching`, `solving`, `composing`; `20 | 64` sizes; offscreen, hidden-tab, and reduced-motion safe) and integrated it into `StageChatPage.tsx` with `role="status" aria-live="polite"`.
  - **Line-Interior Architectural Illustrations:** Created `Illustrations.tsx` (`EmptyTasksIllustration`, `EmptyNotificationsIllustration`, `EmptyJobsIllustration`, `EmptyCompaniesIllustration`) and wired them into `WorkplaceDashboardPage`, `NotificationsPage`, `JobsPage`, and `CompaniesPage`.

---

### ADR-116: Production Deployment Hardening, Multi-Origin CORS/CSRF, Proxy-Safe ApiClient & Deployment Guide

- **Status:** ACCEPTED
- **Context:**
  - Auditing `docker-compose.yml`, `client/Dockerfile`, `client/nginx.conf`, `client/src/api/client.ts`, `server/src/config/env.ts`, `server/src/app.ts`, `server/src/middleware/csrf.middleware.ts`, and `server/src/controllers/auth.controller.ts` exposed several deployment blockers:
    1. `docker-compose.yml` passed `CORS_ORIGIN` while `env.ts` only read single-origin `CLIENT_ORIGIN` and lacked `AI_KEY_VAULT_SECRET`, `APP_URL`, and `GROQ_RESUME_API_KEY`.
    2. `env.ts` allowed hardcoded `'development_...'` default secrets even when `NODE_ENV === 'production'`.
    3. `app.ts` lacked `trust proxy` for reverse-proxy deployments (Nginx, ALB, Render, Railway).
    4. `ApiClient.buildUrl()` threw `Invalid URL` on relative base paths like `/api/v1` required by Nginx reverse proxies, and `client/Dockerfile` omitted build-time `VITE_API_URL=/api/v1`.
    5. `auth.controller.ts` cookie flags needed configurable `COOKIE_SECURE` / `COOKIE_SAME_SITE` overrides for local HTTP Compose vs cross-domain HTTPS cloud deployments while preserving strict production defaults.
- **Decision:**
  - Updated `server/src/config/env.ts` with `validateEnv` (fail-fast in `production` if default dev secrets remain), `getAllowedOrigins` (deduplicated comma-separated `CLIENT_ORIGIN` + `CORS_ORIGIN`), `TRUST_PROXY`, `COOKIE_SECURE`, and `COOKIE_SAME_SITE`.
  - Updated `server/src/app.ts` (`trust proxy` when `production` or `TRUST_PROXY`, production-strict origin list) and `csrf.middleware.ts` (shared `getAllowedOrigins`).
  - Updated `server/src/controllers/auth.controller.ts` cookie helpers to honor optional `COOKIE_SECURE` and `COOKIE_SAME_SITE` overrides while keeping `secure: true, sameSite: 'strict'` as production defaults.
  - Updated `client/src/api/client.ts` to support relative `/api/v1` paths and `VITE_API_URL` / `VITE_API_BASE_URL`, `client/Dockerfile` to pass `ARG VITE_API_URL=/api/v1`, `docker-compose.yml`, `client/.env.example`, and `server/.env.example`.
  - Authored complete step-by-step `DEPLOYMENT.md` at repository root.
- **Verification:**
  - Added tests in `server/src/tests/core.test.ts` (3 new tests) and `client/src/tests/apiClient.test.ts` (1 new test).
  - Verified `npm run build` (0 errors) and `npm run test --workspaces` (48 server files: 858 passed, 3 skipped; 21 client files: 162 passed).

---

### ADR-117: Railway Deployment Configuration & Automatic Keep-Alive Architecture

- **Status:** ACCEPTED
- **Context:**
  - The user plans to deploy `@corpverse/server` on Railway's free tier and requested an automatic keep-alive mechanism.
  - Because an internal `setInterval` inside a container pauses if the host sleeps an idle container, and Railway assigns `PORT` dynamically at runtime while `server/Dockerfile` previously hardcoded `4000` in its `HEALTHCHECK`, both external and container-level readiness were needed.
- **Decision:**
  - Added root `railway.toml` specifying `builder = "DOCKERFILE"`, `dockerfilePath = "server/Dockerfile"`, `healthcheckPath = "/api/health"`, `healthcheckTimeout = 120`, `sleepApplication = false`, and `restartPolicyType = "ON_FAILURE"`.
  - Updated `server/Dockerfile` `HEALTHCHECK` to resolve `process.env.PORT || 4000` dynamically.
  - Added `.github/workflows/keep-alive.yml` running every 10 minutes (`*/10 * * * *`) + `workflow_dispatch` to ping `RAILWAY_HEALTH_URL` externally over HTTPS (no-op if variable is unset).
  - Added optional defense-in-depth `startKeepAlive()` (`server/src/utils/keepAlive.ts`) driven by `KEEP_ALIVE_URL` and `KEEP_ALIVE_INTERVAL_MS` in `server/src/config/env.ts` and cleaned up on graceful shutdown in `server/src/server.ts`.
  - Restored placeholder `DEV_*_DEFAULT` values in `server/src/config/env.ts` so real secrets are never committed to source control.
- **Verification:**
  - Added `server/src/tests/keepAlive.test.ts` (3 tests passing).
  - Verified `@corpverse/server` build (`tsc -p tsconfig.build.json`) and tests (`49` test files: `861` passed, `3` skipped).

---

### ADR-118: Transparent Architectural Glass Landing Navbar & Section Compass

- **Status:** ACCEPTED
- **Context:**
  - The marketing landing header in `MarketingLayout.tsx` previously used an opaque `position: sticky` full-width bar (`background-color: var(--cv-bg-surface)`), preventing the hero WebGL `<GradientASCII />` canvas from extending cleanly behind the navbar.
  - The user requested a unique, creative landing page navbar with a transparent feel, confirming the proposed floating glass capsule + compact section compass design.
- **Decision:**
  - **Fixed Floating Glass Capsule (`MarketingLayout.tsx` & `MarketingLayout.module.css`):**
    - Converted `<header>` to `position: fixed; pointer-events: none` with `background: transparent` so the hero ASCII canvas renders uninterrupted to the top viewport edge.
    - Centered a `.navCapsule` (`pointer-events: auto`) with translucent multi-stop glass (`backdrop-filter: blur(18px) saturate(150%)`), scroll-adaptive frost (`data-scrolled`), and dark/light calibration (`data-theme`).
    - Added 4 architectural corner brackets (`.bracketTL/TR/BL/BR`), custom geometric prism SVG mark (`CorpVersePrismMark`) + `SIM·V1` badge, compositor `scaleX` scroll progress filament (`.scrollFill`), and `requestAnimationFrame`-throttled pointer-tracked optical sheen (`.capsuleSheen`), disabled for coarse pointers and `prefers-reduced-motion`.
  - **Compact Section Compass (Refining ADR-112):**
    - Replaced ADR-112's empty center slot with a compact 3-node in-page section compass (`01 Lifecycle`, `02 Boundaries`, `03 Ladder`) tracked via `IntersectionObserver` and animated with `motion.span` (`layoutId="marketing-nav-active-pill"`, `SPRING_FAST`), avoiding duplicate external route links while giving immediate section orientation on desktop (`>900px`).
  - **Hero Clearance (`LandingPage.module.css`):**
    - Increased `.heroSection` top padding to `calc(var(--cv-space-16) + 64px)` so hero content sits clearly below the fixed transparent capsule.
- **Verification:**
  - Added `client/src/tests/marketingNavbar.test.tsx` (5 tests passing).
  - Verified client Vitest suite (`22` test files, `167/167` tests passing), client ESLint (`eslint src --ext .ts,.tsx` 0 errors), and client production build (`tsc && vite build`, built in 2.27s).






























