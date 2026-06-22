# Asia AI Governance Compliance-Gap Checker

> ⚠️ **Research prototype — not legal advice.** This tool was built for the Apart Research Asia AI Safety Hackathon (Governance & Geopolitics track). Compliance assessments are illustrative only. Consult a qualified lawyer for actual compliance decisions.

A structured comparison of AI governance frameworks across **Vietnam, India, China, and ASEAN**, plus an interactive compliance checker that evaluates a hypothetical AI product against all four frameworks using a research-backed matrix as grounding context.

---

## What's in this repo

| File | Description |
|------|-------------|
| `index.html` | Interactive compliance checker web app (open in any browser — no server needed) |
| `style.css` | Styling for the web app |
| `checker.js` | App logic + Gemini API integration + embedded governance matrix |
| `governance_matrix.json` | Structured comparison matrix — all four frameworks, all compliance dimensions, with cited sources |
| `RESEARCH_NOTES.md` | Phase 1 research notes with source citations for every claim |
| `CONFLICTS.md` | Phase 3 analysis of 7 cross-jurisdictional conflicts |
| `REPORT_DRAFT.md` | Full project report (problem, method, findings, limitations, implications) |
| `prompt.md` | Original project brief / hackathon prompt |
| `changes_for_research_notes.md` | Reviewer corrections applied to the research notes |

---

## How to run the compliance checker

### Requirements
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A [Google Gemini API key](https://aistudio.google.com/app/apikey) (free tier works)

### Steps
1. **Open** `index.html` directly in your browser (double-click, or drag-and-drop into browser). No server, no `npm install`, no build step.
2. **Enter your Gemini API key** in the "Gemini API Key" field.
3. Either **click a demo button** (4 pre-built examples) or **type your own** AI product description.
4. Click **Check Compliance**.

The tool will:
- Inject the full governance matrix into a structured prompt
- Call Gemini 1.5 Flash to reason over the matrix against your product description
- Return per-jurisdiction compliance cards (Vietnam 🇻🇳 · India 🇮🇳 · China 🇨🇳 · ASEAN 🌏)
- Flag applicable cross-jurisdictional conflicts

> **Privacy note:** Your API key is used only in your browser. It is sent directly to `generativelanguage.googleapis.com` — never to any other server.

---

## The 4 demo products

| Demo | Description |
|------|-------------|
| 🏦 **GenAI banking chatbot** | Generative AI giving personalised financial advice to retail consumers, deployed across Vietnam, India, China, Singapore |
| 📋 **Hiring/recruitment AI** | ML-powered CV screening and candidate ranking tool used by HR teams |
| 🔍 **Deepfake detection** | Tool for social media platforms to identify AI-generated synthetic media |
| 📸 **Facial surveillance** | Facial recognition system deployed by city authorities in public spaces |

---

## The governance matrix

The matrix (`governance_matrix.json`) covers **4 jurisdictions × 12 compliance dimensions**:

| Dimension | What it captures |
|-----------|-----------------|
| Applicability | Who/what entities and systems are covered |
| Binding status | Mandatory law vs. voluntary guideline |
| Effective date | When it came into force; grace periods |
| Risk classification | Tier system (if any) and what triggers each tier |
| High-risk triggers | Specific conditions that elevate a system's risk level |
| Transparency obligations | Disclosure and labeling requirements |
| Data localization | Whether data must stay in-country |
| Human oversight | Human-in-the-loop requirements |
| Pre-deployment requirements | Registration, conformity assessment, algorithm filing |
| Enforcement mechanism | Which body enforces; how |
| Penalties | Fines and sanctions |
| Data governance | Training data, consent, purpose limitation |

Every field includes `source` (URL), `source_date`, and `confidence` (`confirmed` / `partial` / `unconfirmed`).

---

## The 7 cross-jurisdictional conflicts

| # | Conflict | Severity | Jurisdictions |
|---|----------|----------|--------------|
| C1 | Data Localization: China vs. Others | 🔴 HIGH | China ↔ India |
| C2 | Pre-Deployment Gate: Vietnam + China vs. India | 🟠 MEDIUM | VN + CN ↔ IN |
| C3 | Risk Classification Asymmetry | 🟠 MEDIUM | Vietnam ↔ India |
| C4 | AI Content Labeling: China mandatory vs. India gap | 🟠 MEDIUM | China ↔ India |
| C5 | Socialist Core Values Content Requirement | 🔴 HIGH | China ↔ India / ASEAN |
| C6 | Foreign Provider Local Presence: Vietnam | 🟡 LOW | Vietnam ↔ others |
| C7 | Human Oversight Mandate: Vietnam only | 🟡 LOW | Vietnam ↔ China / India |

Full analysis in [`CONFLICTS.md`](CONFLICTS.md).

---

## Architecture — how the compliance checker works

```
User product description
        │
        ▼
┌───────────────────────────────────┐
│  governance_matrix.json (Phase 2) │  ← source of truth
│  KNOWN_CONFLICTS (Phase 3)        │  ← 7 conflicts
└───────────────────────────────────┘
        │
        ▼  (injected as context)
┌───────────────────────────────────┐
│     Gemini 1.5 Flash API          │
│  LLM reasons over matrix only —  │
│  NOT from training memory         │
└───────────────────────────────────┘
        │
        ▼
Per-jurisdiction cards:
  ✅ Likely Compliant
  ⚠️  Requires Additional Obligations
  ❌ Likely Non-Compliant
  ❓ Insufficient Information
  📋 Voluntary Framework (ASEAN)
        +
Flagged cross-jurisdictional conflicts
```

**Key design choice:** The LLM is grounded by the matrix — it cannot introduce its own regulatory knowledge. This makes the tool's assessments traceable: every output can be traced back to a specific matrix field, which has a cited source.

---

## Sources

Full bibliography in [`RESEARCH_NOTES.md`](RESEARCH_NOTES.md) — 30 sources. Key primary and high-quality secondary sources:

- **Vietnam:** [Duane Morris](https://www.duanemorris.com), [Baker McKenzie](https://www.bakermckenzie.com), [OneAsia Legal](https://oneasia.legal), [Kim & Chang](https://www.kimchang.com), [LuatVietnam](https://luatvietnam.vn), [Tilleke & Gibbins](https://www.tilleke.com)
- **India:** [PIB India (government primary)](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228315), [India Code (DPDP Act text)](https://indiacode.nic.in), [MeitY](https://www.meity.gov.in), [Lexology](https://www.lexology.com/library/detail.aspx?g=ffc0c58c-3727-4472-9914-5fa6a33ffffd), [EY](https://www.ey.com)
- **China:** [China Briefing](https://www.china-briefing.com), [Carnegie Endowment](https://www.carnegieendowment.org), [Stanford DigiChina](https://stanford.edu), [Two Birds](https://www.twobirds.com)
- **ASEAN:** [ASEAN.org (primary)](https://asean.org), [Rajah Tann Asia](https://rajahtannasia.com), [Drew & Napier](https://drewnapier.com), [Pertama Partners](https://www.pertamapartners.com)

---

## Limitations

- Research conducted June 2026. Regulations evolve — matrix may be outdated.
- 9 fields are marked `UNCONFIRMED` — see `RESEARCH_NOTES.md` Section 6.
- The tool assesses obligation triggers, not compliance implementation depth.
- No legal review by qualified lawyers in any jurisdiction.
- LLM reasoning is probabilistic — outputs may vary between runs.
- Scope: Vietnam, India, China, ASEAN only. Does not cover individual ASEAN member state laws, EU AI Act, or US regulation.

---

## Project structure (build phases)

```
Phase 1 → RESEARCH_NOTES.md       (web research, 30 sources, 9 UNCONFIRMED flags)
Phase 2 → governance_matrix.json  (structured matrix, 4 frameworks × 12 dimensions)
Phase 3 → CONFLICTS.md            (7 cross-jurisdictional conflicts analysed)
Phase 4 → index.html / style.css / checker.js  (web app + Gemini integration)
Phase 5 → Manual testing          (4 demo products validated against matrix)
Phase 6 → REPORT_DRAFT.md + README.md  (this file)
```

---

*Apart Research Asia AI Safety Hackathon · Governance & Geopolitics Track · June 2026*
