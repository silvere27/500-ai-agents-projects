# CLAUDE.md — AI Assistant Guide for 500+ AI Agent Projects

## Repository Overview

This is a **documentation-only, curated reference repository** — not a software project with runnable code. It serves as an index of 500+ AI agent use cases and projects across industries and frameworks, linking to external GitHub repositories and Jupyter notebooks.

**Repository purpose:** Help developers, researchers, and business enthusiasts discover AI agent implementations organized by industry and framework.

---

## Repository Structure

```
500-ai-agents-projects/
├── README.md          # Main documentation (319+ lines) — the entire content of the repo
├── CLAUDE.md          # This file
└── images/
    ├── AIAgentUseCase.jpg        # Header banner image
    ├── industry_usecase.png      # Industry use case mind map
    ├── industry_usecase1.png     # Alternative industry use case mind map
    └── *.jpg                     # Additional use case imagery
```

There are **no source code files, no dependency files, no CI/CD pipelines, and no build systems** in this repository.

---

## Content Organization

The README.md is the primary artifact and is organized into:

### 1. Industry Use Case Table
A table of ~20 core AI agent use cases across industries:
- Healthcare, Finance, Education, Customer Service, Retail
- Transportation, Manufacturing, Real Estate, Agriculture, Energy
- Entertainment, Legal, Human Resources, Hospitality, Gaming
- Cybersecurity, E-commerce, Supply Chain

Each row includes: Use Case name, Industry, Description, and a GitHub badge linking to the implementation.

### 2. Framework-Wise Use Cases
Organized by AI agent framework with tables linking to external examples:

| Framework | # of Use Cases | Source |
|-----------|---------------|--------|
| **CrewAI** | 21+ | `crewAIInc/crewAI-examples` |
| **AutoGen** | Multiple categories | Microsoft AutoGen examples |
| **Agno** | 15+ | Various Agno agent repos |
| **LangGraph** | 20+ | `NirDiamant/GenAI_Agents` and others |

---

## Development Conventions

### Markdown Formatting
- Use GitHub-flavored Markdown (GFM)
- Tables use pipe (`|`) syntax with alignment dashes
- Badge links use `[![Badge Text](badge-url)](target-url)` format
- Section headers use emoji prefixes (e.g., `## 🧩 Use Case Table`)
- Horizontal rules (`---`) separate major sections

### Badge Conventions
Two badge styles are used — maintain consistency within each section:

**Industry use case table** (black GitHub badges):
```markdown
[![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](URL)
```

**Framework-wise tables** (blue Repository badges):
```markdown
[![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](URL)
```

### Table Structure for New Use Cases
When adding to the industry use case table:
```markdown
| **Agent Name** | Industry | Brief description. | [![GitHub](https://img.shields.io/badge/Code-GitHub-black?logo=github)](https://github.com/owner/repo) |
```

When adding to framework-wise tables:
```markdown
| 🔤 Use Case Name | 🏷️ Industry | Description of what the agent does. | [![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](URL) |
```

### Section Header for New Frameworks
Follow this pattern when adding a new framework section:
```markdown
### **Framework Name**: **FrameworkName**

| Use Case | Industry | Description | GitHub |
| -------- | -------- | ----------- | ------ |
```

---

## Git Workflow

- **Default branch:** `master` (also has `main` on remote)
- **Feature branches:** Contributors fork and submit PRs to `master`
- **Commit style:** Descriptive lowercase messages (e.g., `"new Langgraph agent added"`, `"Agno Agent Usecases added"`)
- **No automated checks** — no linting, formatting, or CI pipelines exist

### Typical contribution flow:
1. Fork the repository
2. Add use cases to the appropriate section in `README.md`
3. Submit a pull request to `master`

---

## Key Constraints and Guidelines for AI Assistants

1. **Do not create source code files** — this repo is documentation only; do not add `.py`, `.js`, `.ts`, or other code files unless explicitly requested
2. **Do not add dependency files** — no `package.json`, `requirements.txt`, etc. are needed
3. **Preserve table alignment** — markdown tables should remain properly aligned for readability
4. **Maintain emoji conventions** — use relevant emoji prefixes in framework-wise use case names
5. **External links only** — all GitHub links point to external repositories; do not create local implementations
6. **Avoid duplicate entries** — check existing tables before adding new use cases
7. **Missing files referenced in README:** `CONTRIBUTING.md` and `LICENSE` are referenced but don't exist — do not create them unless asked

---

## Adding New Content

### Adding a new industry use case:
- Add a row to the "Use Case Table" section
- Include: agent name in bold, industry, one-sentence description, GitHub badge

### Adding a new framework section:
- Follow the `### **Framework Name**: **X**` header pattern
- Add it after the existing framework sections
- Update the Table of Contents in the README header

### Adding use cases to an existing framework:
- Find the relevant framework table
- Add a new row with emoji, use case name, industry (with emoji), description, and badge link
- Verify the external link is valid and publicly accessible

---

## Repository Metadata

- **License:** MIT (referenced in README, `LICENSE` file not present)
- **Contributing:** Guidelines referenced but `CONTRIBUTING.md` not present
- **Primary language:** Markdown
- **Last major updates:**
  - LangGraph use cases: June 2025
  - Agno use cases: April 2025
  - CrewAI/AutoGen use cases: January 2025
