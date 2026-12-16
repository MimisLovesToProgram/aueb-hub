# Student Software & Systems Engineering Collective

An open-source developer community and GitOps-driven web platform for university students building software, data, and systems engineering projects.

All site content—member profiles, project directories, and technical articles—is managed directly through this repository. Merging a Pull Request automatically validates, builds, and deploys updates to production.

---

## Core Architecture

```text
  Pull Request (YAML / Markdown)
               │
               ▼
   ┌───────────────────────┐
   │    GitHub Actions     │
   │  • Schema Validation  │
   │  • Link & Asset Check │
   └───────────┬───────────┘
               │ (on merge to main)
               ▼
   ┌───────────────────────┐
   │  Static Site Builder  │
   │  • GitHub API Sync    │
   │  • Production Deploy  │
   └───────────────────────┘