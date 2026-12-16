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
```

---

## aueb hub

Φοιτητές του ΟΠΑ που φτιάχνουν δικά τους projects και ψάχνουν ομάδα για startup ή hackathon.

Ανεξάρτητη φοιτητική πρωτοβουλία, όχι επίσημη σελίδα του πανεπιστημίου.

Για να γίνεις μέλος, να προσθέσεις project ή να βάλεις αγγελία, δες το [CONTRIBUTING.md](CONTRIBUTING.md).

### Τοπικά

Χρειάζεται Node 22.23.4 ή νεότερο.

```bash
npm install
npm run dev
```

Το site ανοίγει στο http://localhost:4321/aueb-hub/

### Πού είναι τι

| Φάκελος | Περιεχόμενο |
|---|---|
| `members/` | Ένα `.yml` ανά μέλος |
| `projects/` | Ένα `.md` ανά project |
| `openings/` | Ένα `.yml` ανά αγγελία |
| `events/` | Ένα `.md` ανά event |
| `src/content.config.ts` | Ποια πεδία επιτρέπονται και τα όριά τους |
| `scripts/issue-to-file.mjs` | Κάνει τις φόρμες αρχεία |

Οι εγγραφές με `example: true` είναι ενδεικτικές. Κρύβονται μόνες τους μόλις μπει η πρώτη πραγματική του ίδιου είδους.

### Για όσους το συντηρούν

- Κάθε push στο `main` δημοσιεύει το site. Ξαναχτίζεται και κάθε μέρα, ώστε να λήγουν οι αγγελίες και να ανανεώνονται τα στατιστικά.
- Το GitHub σταματά τα προγραμματισμένα workflows μετά από 60 ημέρες χωρίς δραστηριότητα στο repo. Ενεργοποιούνται ξανά από την καρτέλα Actions.
- Πριν κάνεις merge, έλεγξε ότι το προφίλ το έστειλε το ίδιο το άτομο και ότι οι σύνδεσμοι οδηγούν εκεί που λένε.
