# NanoClaw — Zero-to-One Development Plan

## Managed OpenClaw Hosting, Agent Orchestration & Skill Marketplace

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Vibecodability Assessment](#2-vibecodability-assessment)
3. [Tech Stack & Architecture](#3-tech-stack--architecture)
4. [System Architecture Diagram](#4-system-architecture-diagram)
5. [NanoClaw Dashboard — UI/GUI Specification](#5-nanoclaw-dashboard--uigui-specification)
6. [Feature Parity Breakdown (vs Agent37)](#6-feature-parity-breakdown-vs-agent37)
7. [Zero-to-One Development Timeline](#7-zero-to-one-development-timeline)
8. [GDPR & Compliance Architecture](#8-gdpr--compliance-architecture)
9. [Scalability Architecture](#9-scalability-architecture)
10. [Monetization & Business Model](#10-monetization--business-model)
11. [Risk Matrix & Mitigation](#11-risk-matrix--mitigation)
12. [Team Composition](#12-team-composition)

---

## 1. Executive Summary

NanoClaw is a managed OpenClaw hosting platform with three revenue pillars:

1. **Managed Hosting** — Containerized OpenClaw instances ($3.99–$9.99/mo)
2. **Agent Orchestration Dashboard** — Multi-agent management GUI
3. **Skill Marketplace** — Community skill distribution with 80/20 revenue split

The platform competes with Agent37, MyClaw.ai, EasyClaw, and AgentClaw. Our differentiators:

- **GDPR-first architecture** (EU-only data residency by default)
- **NanoClaw Dashboard** — full agent lifecycle management GUI (not just a terminal)
- **Sub-30-second deploys** via pre-warmed container pool
- **Skill marketplace with real revenue sharing** at Day 1

### Target Market

| Segment | Description | Willingness to Pay |
|---------|-------------|-------------------|
| Indie developers | Personal AI agent experimentation | $3.99–$9.99/mo |
| Solopreneurs | Business automation (email, CRM, social) | $9.99–$29.99/mo |
| Small teams (2-10) | Multi-agent coordination | $29.99–$99.99/mo |
| Enterprise | Compliance-critical deployments | $500+/mo custom |

---

## 2. Vibecodability Assessment

> **Vibecodability** = how much of the product can be built by a single developer (or small team) using AI-assisted "vibe coding" tools like Claude Code, Cursor, Copilot, etc.

### Overall Score: **7.2 / 10** — Highly Vibecod able with Critical Exceptions

| Component | Vibecodability | Rationale |
|-----------|:---:|-----------|
| Landing page & marketing site | **9/10** | Fully vibecodable. Tailwind + Next.js + AI = trivial. Already done. |
| Dashboard UI (frontend) | **9/10** | React components, state management, Tailwind. Standard SPA patterns. |
| Skills marketplace (frontend) | **8/10** | CRUD + search + filtering. Well-understood patterns. |
| Authentication (NextAuth/Clerk) | **8/10** | Drop-in solutions. Vibecodable with docs. |
| Container orchestration backend | **4/10** | Docker API, resource limits, networking isolation, health checks. Requires deep systems knowledge. **Cannot be vibed through safely.** |
| Billing & payments (Stripe) | **6/10** | Stripe SDK is well-documented but subscription lifecycle, webhooks, proration, and tax compliance are tricky edge cases. |
| GDPR compliance infrastructure | **3/10** | Legal requirements, DPA templates, audit logging, data residency enforcement, right-to-erasure pipelines. **Requires legal counsel + manual implementation.** |
| Terminal/SSH web access | **5/10** | xterm.js frontend is vibecodable. Secure WebSocket relay to containers is not trivial. |
| SSL automation | **6/10** | Let's Encrypt ACME protocol. Libraries exist but operational edge cases (rate limits, renewal failures) need careful handling. |
| Skill sandboxing & execution | **4/10** | Security-critical. Running untrusted code in containers requires careful isolation. Cannot be vibed. |
| Monitoring & observability | **7/10** | Prometheus + Grafana patterns are well-documented. Alert routing needs care. |
| CI/CD pipeline | **8/10** | GitHub Actions + Docker. Standard patterns. |

### Vibecodability Recommendations

- **Vibe-code**: Landing pages, dashboard UI, marketplace frontend, API routes, basic CRUD
- **Carefully architect**: Container orchestration, billing webhooks, WebSocket terminal relay
- **Hire specialists or use managed services**: GDPR compliance, security auditing, SSL operations
- **Never vibe-code**: Authentication security, payment processing edge cases, container escape prevention

---

## 3. Tech Stack & Architecture

### Frontend

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | **Next.js 15 (App Router)** | SSR, RSC, API routes, middleware, image optimization, built-in caching |
| Language | **TypeScript (strict)** | Type safety across full stack |
| Styling | **Tailwind CSS 3.4** | Utility-first, fast iteration, small bundle |
| Components | **Radix UI + custom** | Accessible primitives, no style lock-in |
| Animation | **Framer Motion** | Declarative animations for dashboard transitions |
| State | **Zustand** | Lightweight, no boilerplate, works with RSC |
| Forms | **React Hook Form + Zod** | Validation shared between client and server |
| Charts | **Recharts or Tremor** | Dashboard analytics visualization |
| Terminal | **xterm.js** | Industry-standard web terminal emulator |
| Real-time | **Socket.IO** | WebSocket with fallbacks for terminal + live status |

### Backend

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| API | **Next.js API Routes + tRPC** | End-to-end type safety, co-located with frontend |
| Auth | **NextAuth.js v5** (or **Clerk** if speed matters) | OAuth, magic links, TOTP 2FA, session management |
| Database | **PostgreSQL 16** (via Neon or Supabase) | ACID, JSONB for flexible agent configs, row-level security |
| ORM | **Drizzle ORM** | Type-safe, lightweight, great migrations |
| Cache | **Redis (Upstash)** | Session cache, rate limiting, pub/sub for real-time |
| Queue | **BullMQ** (Redis-backed) | Background jobs: provisioning, heartbeats, billing |
| Search | **Meilisearch** | Skill marketplace full-text search, fast faceted filtering |

### Infrastructure

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Container Runtime | **Docker Engine** | Industry standard, OpenClaw runs as Node.js in containers |
| Orchestration | **Docker Swarm** → **Kubernetes (Phase 2)** | Swarm for simplicity at launch; K8s when scale demands it |
| Hosting | **Hetzner Cloud (EU)** | GDPR-compliant, 80% cheaper than AWS, excellent EU presence |
| CDN | **Cloudflare** | Edge caching, DDoS protection, WAF, Workers for edge logic |
| SSL | **Let's Encrypt via Caddy** | Automatic cert provisioning and renewal |
| DNS | **Cloudflare DNS** | Fast propagation, API-driven for custom domains |
| Object Storage | **Hetzner Object Storage** (S3-compatible) | EU-resident, cheap, for backups and skill artifacts |
| Monitoring | **Prometheus + Grafana** | Metrics, alerting, container resource dashboards |
| Logging | **Loki + Promtail** | Log aggregation per-tenant, queryable audit logs |
| CI/CD | **GitHub Actions** | Build, test, deploy pipeline. Container image builds. |
| IaC | **Pulumi (TypeScript)** | Infrastructure as code in the same language as the app |

### Why NOT AWS/GCP/Azure?

For a bootstrapped product targeting $3.99/mo instances:

- Hetzner dedicated vCPU: **€4.35/mo** (2 vCPU, 4 GB)
- AWS equivalent (t3.medium): **~$30/mo**
- **7x cost advantage** = viable unit economics at $3.99/mo

AWS/GCP can be added as additional regions later (Phase 3) for enterprise customers.

---

## 4. System Architecture Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                        CLOUDFLARE (Edge)                         │
│  WAF · DDoS Protection · CDN · Custom Domain DNS · SSL Termination│
└────────────────────────┬─────────────────────────────────────────┘
                         │
                         ▼
┌──────────────────────────────────────────────────────────────────┐
│                    HETZNER CLOUD (EU Region)                      │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │                   APPLICATION LAYER                      │     │
│  │                                                          │     │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐              │     │
│  │  │ Next.js  │  │ Next.js  │  │ Next.js  │  (Replicas)  │     │
│  │  │ App + API│  │ App + API│  │ App + API│              │     │
│  │  └────┬─────┘  └────┬─────┘  └────┬─────┘              │     │
│  │       │              │              │                    │     │
│  │       └──────────────┼──────────────┘                    │     │
│  │                      │                                   │     │
│  │              ┌───────▼────────┐                          │     │
│  │              │  Caddy Reverse │                          │     │
│  │              │  Proxy + SSL   │                          │     │
│  │              └───────┬────────┘                          │     │
│  └──────────────────────┼──────────────────────────────────┘     │
│                         │                                         │
│  ┌──────────────────────┼──────────────────────────────────┐     │
│  │              DATA LAYER                                  │     │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐              │     │
│  │  │PostgreSQL│  │  Redis   │  │Meilisearch│              │     │
│  │  │ (Primary)│  │ (Cache)  │  │ (Search) │              │     │
│  │  └──────────┘  └──────────┘  └──────────┘              │     │
│  └─────────────────────────────────────────────────────────┘     │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │            CONTAINER ORCHESTRATION LAYER                 │     │
│  │                                                          │     │
│  │  ┌───────────────────────────────────┐                  │     │
│  │  │       Container Manager           │                  │     │
│  │  │  (Provisioning · Health · Limits) │                  │     │
│  │  └───────────────┬───────────────────┘                  │     │
│  │                  │                                       │     │
│  │  ┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐   │     │
│  │  │ OC-01 │ │ OC-02 │ │ OC-03 │ │ OC-04 │ │ OC-.. │   │     │
│  │  │Tenant1│ │Tenant2│ │Tenant3│ │Tenant4│ │Tenant..│   │     │
│  │  │2vCPU  │ │2vCPU  │ │4vCPU  │ │2vCPU  │ │       │   │     │
│  │  │4GB RAM│ │4GB RAM│ │8GB RAM│ │4GB RAM│ │       │   │     │
│  │  └───────┘ └───────┘ └───────┘ └───────┘ └───────┘   │     │
│  │                                                          │     │
│  │  ┌───────────────────────────────────┐                  │     │
│  │  │    Persistent Volume Storage      │                  │     │
│  │  │  (Per-tenant isolated volumes)    │                  │     │
│  │  └───────────────────────────────────┘                  │     │
│  └─────────────────────────────────────────────────────────┘     │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │            OBSERVABILITY LAYER                           │     │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐              │     │
│  │  │Prometheus│  │  Grafana │  │   Loki   │              │     │
│  │  │ Metrics  │  │Dashboard │  │   Logs   │              │     │
│  │  └──────────┘  └──────────┘  └──────────┘              │     │
│  └─────────────────────────────────────────────────────────┘     │
└──────────────────────────────────────────────────────────────────┘
```

---

## 5. NanoClaw Dashboard — UI/GUI Specification

> **Yes, the dashboard is essential and should be built first** (after landing page). It is the product's primary interface and the #1 differentiator over competitors that only offer terminal access.

### Dashboard Information Architecture

```
/dashboard
├── /                     → Overview (stats, active agents, activity feed)
├── /agents               → Agent Management (CRUD, start/stop/restart)
│   └── /[agent-id]       → Single Agent Detail (config, logs, skills)
├── /terminal             → Web Terminal (xterm.js, per-agent or instance)
├── /analytics            → Usage Metrics (API spend, messages, CPU/RAM)
├── /skills               → Installed Skills (manage, update, remove)
├── /security             → GDPR Compliance (audit log, DPA, erasure)
└── /settings             → Instance Config (API keys, domain, region, alerts)
```

### Key Dashboard Screens (Already Implemented in This Build)

#### 5.1 Overview Dashboard
- **4 stat cards**: Active agents, CPU, memory, uptime
- **Agent list table**: Status indicator, name, type, messages, resource usage, action buttons (play/pause/restart)
- **Activity feed**: Real-time log of agent actions with timestamps
- **Resource usage chart**: 24h bar chart of CPU/memory usage

#### 5.2 Agent Management
- **Agent cards**: Status, description, integrations, resource metrics
- **Detail panel**: Configuration (model, heartbeat, uptime), installed skills, integrations, action buttons (terminal, logs, settings, delete)
- **Create modal**: Name, description, model selector, heartbeat interval, integration picker
- **Filters**: All / Running / Idle / Stopped / Error with counts

#### 5.3 Web Terminal
- **Full xterm.js terminal** with HMAC-authenticated sessions
- **Fullscreen toggle**, copy functionality
- **Connection status indicator** (connected/disconnected)
- **Session info**: Instance ID, region, token expiry

#### 5.4 Analytics
- **4 metric cards**: Total messages, API spend MTD, avg response time, tasks completed
- **API spend chart**: 30-day bar chart with hover details
- **Agent breakdown**: Per-agent usage with progress bars and spend
- **Usage alerts**: Warning banners when approaching limits

#### 5.5 Security & GDPR
- **Compliance status cards**: GDPR, SOC 2, EU region
- **Compliance checklist**: 10-item pass/warning checklist with detail
- **Audit log**: Time-stamped events with actor and IP
- **GDPR data controls**: Export data, download DPA, request erasure

#### 5.6 Settings
- **Instance config**: Name, custom domain, region selector
- **API keys (BYOK)**: Encrypted input fields for Anthropic, OpenAI, Google
- **Usage alerts**: Toggle switches for 70%/90% warnings and hard caps
- **Daily budget**: Configurable API spend limit

### GUI vs UI Decision

**GUI (Graphical User Interface) is the right choice** because:

1. **Target audience**: Not all users are CLI-native. Solopreneurs and small teams expect a visual management panel.
2. **Competitive advantage**: Agent37 leans heavily on terminal-first. A polished GUI dashboard is a differentiator.
3. **Agent lifecycle visibility**: Starting, stopping, monitoring, and configuring agents is inherently visual (status indicators, resource charts, activity feeds).
4. **GDPR controls**: Compliance features (export data, request erasure, audit logs) should be point-and-click, not CLI commands.

The terminal is still included as a power-user feature, but the **dashboard GUI is the primary interface**.

---

## 6. Feature Parity Breakdown (vs Agent37)

| Feature | Agent37 | NanoClaw (Phase 1) | NanoClaw (Phase 2) |
|---------|---------|-------------------|-------------------|
| 30-second deploy | Yes | Yes | Yes |
| Full terminal access | Yes | Yes | Yes |
| SSL automation | Yes | Yes | Yes |
| Container isolation | Yes | Yes | Yes |
| Persistent storage | Yes | Yes | Yes |
| Custom domains | Unclear | Yes (Pro+) | Yes |
| GUI Dashboard | Basic | Full dashboard | Advanced analytics |
| Multi-agent management | Unclear | Yes (up to 5) | Unlimited |
| Skill marketplace | Yes | Yes | Enhanced with reviews |
| Skill monetization (80/20) | Yes | Yes | Yes |
| GDPR compliance | Unclear | Full (EU-only, DPA, erasure) | SOC 2 certification |
| Usage alerts & caps | Yes | Yes | ML-based anomaly detection |
| Agent heartbeat | Via OpenClaw | Via OpenClaw + UI config | Custom scheduling engine |
| API spend tracking | Unclear | Per-agent breakdown | Predictive cost forecasting |
| 850+ integrations | Via OpenClaw | Via OpenClaw | + Custom integration builder |
| Blog / content | Yes | Phase 2 | CMS + SEO engine |
| Free trial | Yes | Yes (10-day) | Freemium tier |
| White-label | No | No | Yes (Enterprise) |
| On-premise | No | No | Yes (Enterprise) |

---

## 7. Zero-to-One Development Timeline

### Total Estimated Duration: **16–20 weeks** (solo developer + AI tools)

---

### Phase 0: Foundation (Weeks 1–2)

**Goal**: Deployable landing page + CI/CD pipeline + infrastructure skeleton

| Task | Duration | Vibecodability |
|------|----------|:-:|
| Landing page (hero, features, pricing, FAQ, CTA) | 2 days | 9/10 |
| Domain setup + Cloudflare DNS | 0.5 days | 8/10 |
| Hetzner Cloud provisioning (2 servers: app + containers) | 1 day | 6/10 |
| GitHub Actions CI/CD pipeline | 1 day | 8/10 |
| Docker Compose for local development | 0.5 days | 8/10 |
| PostgreSQL + Redis + Meilisearch setup | 1 day | 7/10 |
| Pulumi IaC for infrastructure | 2 days | 6/10 |
| Monitoring stack (Prometheus + Grafana + Loki) | 1.5 days | 7/10 |

**Deliverable**: Live marketing site at nanoclaw.io, infrastructure ready

---

### Phase 1: Core Platform (Weeks 3–7)

**Goal**: Working managed hosting with authentication, billing, and basic dashboard

#### Week 3: Authentication & User Management
| Task | Duration | Vibecodability |
|------|----------|:-:|
| NextAuth.js v5 setup (OAuth + magic links) | 1 day | 8/10 |
| TOTP 2FA implementation | 1 day | 6/10 |
| User profile & settings pages | 1 day | 9/10 |
| Database schema (users, instances, agents, skills) | 1 day | 7/10 |
| Row-level security policies | 1 day | 5/10 |

#### Week 4–5: Container Orchestration Engine
| Task | Duration | Vibecodability |
|------|----------|:-:|
| Docker Engine API integration | 2 days | 4/10 |
| Container provisioning pipeline (create → configure → start) | 2 days | 4/10 |
| Pre-warmed container pool (for sub-30s deploys) | 1 day | 3/10 |
| Resource limits enforcement (CPU, memory, PID) | 1 day | 4/10 |
| Persistent volume management | 1 day | 5/10 |
| Health check & auto-restart | 1 day | 5/10 |
| Container networking & port allocation | 1 day | 4/10 |
| OpenClaw auto-installation in containers | 1 day | 6/10 |

#### Week 6: Web Terminal & Real-time
| Task | Duration | Vibecodability |
|------|----------|:-:|
| xterm.js frontend integration | 1 day | 7/10 |
| WebSocket relay server (Socket.IO → container) | 2 days | 5/10 |
| HMAC token authentication for terminal sessions | 1 day | 5/10 |
| Session management (TTL, multi-tab) | 1 day | 6/10 |

#### Week 7: Billing & Payments
| Task | Duration | Vibecodability |
|------|----------|:-:|
| Stripe integration (subscriptions, customer portal) | 2 days | 6/10 |
| Plan management (Starter, Pro, Enterprise) | 1 day | 7/10 |
| Usage metering & overage calculation | 1 day | 5/10 |
| Webhook handling (payment success, failure, cancellation) | 1 day | 5/10 |

**Deliverable**: Users can sign up, pay, get an OpenClaw instance, access terminal, manage via basic dashboard

---

### Phase 2: Dashboard & Agent Management (Weeks 8–11)

**Goal**: Full NanoClaw Dashboard with agent CRUD, analytics, and GDPR controls

#### Week 8–9: Dashboard Core
| Task | Duration | Vibecodability |
|------|----------|:-:|
| Dashboard layout (sidebar, topbar, responsive) | 1 day | 9/10 |
| Overview page (stats, agents table, activity feed) | 1 day | 9/10 |
| Agent management (create, configure, start/stop/restart) | 2 days | 8/10 |
| Agent detail view (config, logs, skills) | 1 day | 8/10 |
| Real-time status updates (WebSocket) | 1 day | 6/10 |
| Settings page (instance config, API keys, alerts) | 1 day | 9/10 |

#### Week 10: Analytics & Monitoring
| Task | Duration | Vibecodability |
|------|----------|:-:|
| API spend tracking (per-agent, per-day) | 2 days | 6/10 |
| Resource usage charts (CPU, memory, storage) | 1 day | 8/10 |
| Usage alert engine (70%, 90%, hard cap) | 1 day | 6/10 |
| Agent activity log with search & filters | 1 day | 7/10 |

#### Week 11: Security & GDPR Dashboard
| Task | Duration | Vibecodability |
|------|----------|:-:|
| Audit log implementation (event sourcing) | 2 days | 5/10 |
| GDPR compliance checklist UI | 0.5 days | 9/10 |
| Data export endpoint (GDPR Art. 20) | 1 day | 5/10 |
| Right-to-erasure pipeline (GDPR Art. 17) | 1 day | 4/10 |
| DPA template generation & download | 0.5 days | 7/10 |

**Deliverable**: Full dashboard with agent management, analytics, and GDPR controls

---

### Phase 3: Skill Marketplace (Weeks 12–14)

**Goal**: Browsable, installable, and monetizable skill marketplace

| Task | Duration | Vibecodability |
|------|----------|:-:|
| Skill schema & metadata format | 1 day | 7/10 |
| Marketplace browse page (search, filter, categories) | 1 day | 9/10 |
| Skill detail page (description, reviews, install button) | 1 day | 8/10 |
| Skill installation pipeline (download → validate → install in container) | 2 days | 5/10 |
| Skill publish flow (upload, validation, review queue) | 2 days | 6/10 |
| Meilisearch integration for skill search | 1 day | 7/10 |
| Stripe Connect for creator payouts (80/20 split) | 2 days | 5/10 |
| Rating & review system | 1 day | 8/10 |
| Skill sandboxing & security scanning | 2 days | 3/10 |

**Deliverable**: Live skill marketplace with install, publish, and monetization

---

### Phase 4: Polish, Security & Launch (Weeks 15–16)

| Task | Duration | Vibecodability |
|------|----------|:-:|
| Security audit (OWASP Top 10, container escapes) | 3 days | 2/10 |
| Performance optimization (Core Web Vitals, bundle) | 1 day | 7/10 |
| E2E testing (Playwright) | 2 days | 7/10 |
| Load testing (container provisioning at scale) | 1 day | 5/10 |
| Documentation (user guides, API docs) | 2 days | 8/10 |
| Legal review (ToS, Privacy Policy, DPA) | 2 days | 2/10 |
| Soft launch (invite-only beta) | 1 day | — |
| Bug fixes & iteration | 2 days | — |

**Deliverable**: Production-ready platform, launched in beta

---

### Phase 5: Growth (Weeks 17–20+)

| Task | Duration |
|------|----------|
| Blog / content marketing engine | 1 week |
| SEO optimization | Ongoing |
| Hacker News / Product Hunt launch | 1 day |
| Additional regions (eu-central-1, us-east-1) | 1 week |
| White-label / enterprise features | 2 weeks |
| Mobile-responsive dashboard improvements | 1 week |
| Kubernetes migration (if >500 tenants) | 2 weeks |

---

## 8. GDPR & Compliance Architecture

### Data Residency

```
All tenant data → Hetzner eu-west (Finland) or eu-central (Germany)
No data replication outside EU
CDN edge caching: static assets only (no PII at edge)
```

### GDPR Technical Controls

| Requirement | Implementation |
|------------|---------------|
| **Lawful basis** | Contractual necessity (Art. 6(1)(b)) for hosting service |
| **Data minimization** | Only collect email, name, payment token. No tracking pixels. |
| **Purpose limitation** | Data used only for service delivery. No selling. |
| **Storage limitation** | Auto-delete inactive accounts after 12 months |
| **Right of access (Art. 15)** | `/api/v1/gdpr/export` → JSON export of all user data |
| **Right to erasure (Art. 17)** | `/api/v1/gdpr/erase` → Cascade delete user, instances, data |
| **Right to portability (Art. 20)** | Same as export, in machine-readable JSON format |
| **DPA** | Auto-generated Data Processing Agreement, downloadable PDF |
| **Breach notification** | Automated pipeline: detect → notify DPO → notify users (72h) |
| **Audit logging** | Every data access logged with actor, timestamp, IP, action |
| **Encryption at rest** | AES-256 on all volumes (Hetzner default) |
| **Encryption in transit** | TLS 1.3 enforced via Caddy/Cloudflare |
| **Cookie consent** | Minimal cookies (session only). No analytics cookies. |

### Sub-processor Register

| Sub-processor | Purpose | Location |
|--------------|---------|----------|
| Hetzner | Server hosting | Germany/Finland |
| Cloudflare | CDN, DNS, WAF | Global (no PII cached) |
| Stripe | Payment processing | EU (via Stripe EU entity) |
| Mailgun/Resend | Transactional email | EU |

---

## 9. Scalability Architecture

### Scaling Stages

| Users | Architecture | Monthly Infra Cost |
|-------|-------------|-------------------|
| 0–100 | Single server + Docker Compose | ~€50/mo |
| 100–500 | 3-node Docker Swarm cluster | ~€200/mo |
| 500–2,000 | Kubernetes (k3s) on 5–10 nodes | ~€800/mo |
| 2,000–10,000 | Multi-cluster K8s with auto-scaling | ~€3,000/mo |
| 10,000+ | Multi-region K8s + dedicated node pools | ~€10,000+/mo |

### Key Scaling Strategies

1. **Pre-warmed container pool**: Keep 10–20 idle containers ready for instant provisioning
2. **Burst capacity**: Allow containers to burst to 6 GB RAM (from 4 GB reserved) during peaks
3. **Horizontal scaling**: Add compute nodes, not bigger nodes
4. **Database connection pooling**: PgBouncer for PostgreSQL
5. **Redis clustering**: For session cache and pub/sub at scale
6. **CDN-first**: All static assets, marketing pages, and docs served from edge
7. **Queue-based provisioning**: BullMQ ensures consistent container creation under load

### Container Density

Conservative estimate: **20–30 tenant containers per 8 vCPU / 32 GB node** (accounting for burst capacity and idle periods). OpenClaw usage is inherently bursty — most containers idle most of the time.

---

## 10. Monetization & Business Model

### Revenue Streams

| Stream | Price | Margin (est.) |
|--------|-------|:---:|
| Starter plan | $3.99/mo | 40% |
| Pro plan | $9.99/mo | 65% |
| Enterprise | $500+/mo | 80% |
| Skill marketplace (20% platform fee) | Variable | 90% (nearly pure margin) |
| Custom domain add-on | $2/mo | 85% |

### Unit Economics (Pro Plan)

```
Revenue per user:          $9.99/mo
Hosting cost (Hetzner):   -$2.00/mo  (4 vCPU share)
Stripe fees (2.9%+30c):   -$0.59/mo
Support (amortized):      -$0.50/mo
Infrastructure overhead:  -$1.00/mo
─────────────────────────────────────
Gross margin:              $5.90/mo (59%)
```

### Break-even Analysis

| Fixed costs (monthly) | Amount |
|----------------------|--------|
| Infrastructure base | €200 |
| Domain + services | €50 |
| Legal / compliance | €100 (amortized) |
| **Total** | **€350/mo** |

Break-even at **~60 Pro users** or **~120 Starter users**.

---

## 11. Risk Matrix & Mitigation

| Risk | Probability | Impact | Mitigation |
|------|:-:|:-:|-----------|
| OpenClaw breaking changes | High | High | Pin versions, test upgrades in staging, maintain compatibility layer |
| Runaway API costs (tenant) | High | Medium | Hard caps, usage alerts, daily budget limits |
| Container escape / security breach | Low | Critical | gVisor sandbox, seccomp profiles, regular penetration testing |
| Stripe payment disputes | Medium | Medium | Clear ToS, usage logs, automated dispute responses |
| GDPR complaint | Low | High | DPO appointment, automated compliance pipeline, legal counsel |
| Hetzner outage | Low | High | Multi-AZ deployment, automated failover, backup to S3-compatible |
| Competitor price war | Medium | Medium | Differentiate on dashboard quality, GDPR compliance, marketplace |
| Skill marketplace abuse | Medium | Medium | Automated scanning, manual review queue, community reporting |

---

## 12. Team Composition

### Minimum Viable Team (Phase 1–2)

| Role | FTE | Focus |
|------|:---:|-------|
| Full-stack developer (you + AI tools) | 1 | Frontend, API, dashboard, marketplace |
| DevOps / infrastructure | 0.5 (contract) | Container orchestration, security, scaling |
| Legal / compliance | 0.25 (advisor) | GDPR, ToS, DPA templates |

### Growth Team (Phase 3+)

| Role | FTE | Focus |
|------|:---:|-------|
| Frontend engineer | 1 | Dashboard UX, marketplace, mobile |
| Backend engineer | 1 | Container engine, billing, real-time |
| DevOps / SRE | 1 | Kubernetes, monitoring, incident response |
| Product / growth | 0.5 | Content marketing, community, partnerships |

---

## Appendix: Current Build Status

This repository contains the **complete frontend implementation** of:

- Landing page (all sections: hero, features, integrations, comparison, pricing, FAQ, CTA)
- NanoClaw Dashboard GUI (overview, agents, terminal, analytics, security, settings, skills)
- Skills Marketplace (browse, search, filter, categories, install)
- Pricing page

**Tech stack used**: Next.js 15, TypeScript, Tailwind CSS 3.4, Lucide React icons, Framer Motion

**To run locally**:
```bash
cd nanoclaw-platform
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the landing page and [http://localhost:3000/dashboard](http://localhost:3000/dashboard) for the dashboard.

---

*Generated for NanoClaw — Managed OpenClaw Hosting & Agent Orchestration Platform*
*Last updated: February 2026*
