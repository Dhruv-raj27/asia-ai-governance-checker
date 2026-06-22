# CONFLICTS.md — Cross-Jurisdictional AI Governance Conflict Analysis
**Project:** Asia AI Governance Compliance-Gap Checker  
**Phase:** Phase 3  
**Compiled:** 2026-06-20  
**Source:** governance_matrix.json (Phase 2)

> ⚠️ **Methodology note:** Only genuine, defensible conflicts are listed here — cases where complying with one jurisdiction's requirement makes it difficult or impossible to simultaneously comply with another's, or where one jurisdiction mandates something another explicitly does not address (creating real compliance ambiguity for multi-jurisdictional products). Surface-level differences in regulatory philosophy are noted separately and are not treated as conflicts.

---

## CONFLICT 1 — Data Localization: China vs. All Others

**Type:** Direct Legal Conflict (compliance near-impossible simultaneously)  
**Matrix fields involved:** `data_localization`, `applicability`  
**Jurisdictions:** China ↔ Vietnam (tentative), India, ASEAN

### Description
China mandates that **personal information and "important data" collected within China must be stored on servers physically in China**. AI providers operating at scale in China are generally expected to maintain China-specific models, datasets, and governance infrastructure entirely separate from global operations.

- **India** has no blanket data localization mandate. Cross-border data transfers are permitted (subject to a country whitelist not yet published), and India's DPDP Act actively enables cross-border data flows.
- **ASEAN** does not address data localization at all in the Guide — individual member states' laws apply.
- **Vietnam** is UNCONFIRMED on whether its AI Law 134/2025 adds a data localization layer. If the Law on Cybersecurity 2018 applies (which it likely does to AI systems), Vietnam would also mandate data localization for certain categories, potentially creating a **dual China-Vietnam localization requirement** that conflicts with India's cross-border transfer model.

### Compliance Implication
A product operating across China and India simultaneously **cannot use a unified global data infrastructure**. It must maintain a segregated China data environment. If Vietnam's cybersecurity law localization requirements also apply (UNCONFIRMED), the product faces a three-way fragmentation of data infrastructure: China stack, Vietnam stack, and global stack for India/ASEAN.

### For the Compliance Checker
Flag this conflict whenever a product: (a) processes personal data, AND (b) targets users in China AND at least one other jurisdiction.

---

## CONFLICT 2 — Pre-Deployment Gate: China + Vietnam vs. India

**Type:** Structural Conflict (one jurisdiction mandates what another explicitly does not require)  
**Matrix fields involved:** `pre_deployment_requirements`, `binding_status`  
**Jurisdictions:** China + Vietnam ↔ India

### Description
- **Vietnam** requires a **mandatory conformity assessment before market placement** for all high-risk AI systems (Articles 13–14 of Law 134/2025). There is no deployment-first, assess-later pathway for high-risk products.
- **China** requires a **mandatory security assessment + algorithm filing with CAC before public launch** of any GenAI service, and a security assessment before launch of deep synthesis services.
- **India** **explicitly has no pre-deployment approval requirement**. India's ex-post accountability model means products can launch and are assessed for compliance only after harm or breach is identified. India's framework treats pre-deployment gates as an innovation barrier and deliberately avoids them.

### Compliance Implication
An AI product that is:
- Classified **high-risk under Vietnam's law** (e.g., a system affecting health, financial advice, or national security contexts), OR
- A **GenAI or deep synthesis service targeting China**

…must complete mandatory pre-deployment assessments in Vietnam/China. If the same product launches in India simultaneously, its India deployment has **no equivalent gate** — but meeting Vietnam's/China's pre-deployment requirements does not confer any Indian compliance benefit, since India's framework is ex-post. This creates asymmetric timelines: Vietnam/China deployments may be delayed by conformity/security assessments while India deployment can proceed immediately.

### For the Compliance Checker
Flag whenever a product would be high-risk in Vietnam OR is a GenAI/deep synthesis service. Note that India-deployment can proceed faster than Vietnam/China deployment.

---

## CONFLICT 3 — Risk Classification Asymmetry: Vietnam's 3-Tier System vs. India's Context-Based Approach

**Type:** Classification Gap Conflict (same product may be high-risk in one jurisdiction, unregulated in another)  
**Matrix fields involved:** `risk_classification`, `high_risk_triggers`  
**Jurisdictions:** Vietnam ↔ India

### Description
Vietnam has a **formal, tiered risk classification** (High/Medium/Low) with defined trigger criteria. A product must be assessed against these tiers before deployment.

India has **no formal national risk classification**. Risk is assessed ex-post based on social context (national security, vulnerable group harms). No pre-deployment classification is required.

**Concrete example — A hiring/recruitment AI system:**
- **Vietnam:** Likely classified **High-Risk** (affects lawful rights and legitimate interests of individuals) → triggers mandatory conformity assessment, human oversight, registration in National AI Database.
- **India:** No national high-risk classification. However, if the system shows caste bias or affects vulnerable groups, it may attract regulatory attention ex-post. No pre-deployment gate.
- **Result:** Same product faces mandatory pre-deployment compliance in Vietnam; can deploy freely in India (subject only to DPDP Act data obligations).

**Concrete example — A consumer-facing financial advice GenAI chatbot:**
- **Vietnam:** Likely **High-Risk** (affects financial rights/interests) → full Article 13-14 obligations, plus 18-month grace period for finance sector.
- **China:** Covered by GenAI Measures → mandatory security assessment, algorithm filing, socialist values content alignment, content moderation.
- **India:** No high-risk designation. DPDP Act applies to personal data processing. RBI may apply sector-specific financial AI rules.
- **ASEAN:** Principles only — no binding obligations.

### For the Compliance Checker
Flag classification asymmetry whenever a product would be high-risk or medium-risk in Vietnam but the same product has no equivalent classification gate in India/ASEAN.

---

## CONFLICT 4 — AI Content Labeling: China's Mandatory Requirement vs. India's Gap

**Type:** Mandate vs. Absence Conflict  
**Matrix fields involved:** `transparency_obligations`  
**Jurisdictions:** China ↔ India (and partially ASEAN)

### Description
- **China** mandates that all AI-generated content (audio, video, text, images) must be **clearly labeled** to prevent public deception, under the Deep Synthesis Provisions and technical standard GB 45438-2025 (effective September 1, 2025). This applies to any service providing deep synthesis / AI-generated content to users.
- **India** has **no confirmed AI-output labeling requirement** at the national level. The IT Intermediary Rules include Deepfake Amendments referencing watermarking/provenance (C2PA standards), but whether this constitutes a mandatory labeling obligation equivalent to China's is UNCONFIRMED.
- **ASEAN** states Transparency as a core principle but imposes no binding labeling requirement.
- **Vietnam** implies labeling/disclosure for medium-risk systems (triggered by user inability to distinguish AI from human), but the specific article and implementation are UNCONFIRMED.

### Compliance Implication
A deepfake detection tool, synthetic media product, or GenAI chatbot operating in China **must label all outputs as AI-generated**. The same technical labeling infrastructure may not be legally required in India, but building it in anyway (to satisfy China) would not conflict with Indian law. However:
- A product that labels content for China compliance but operates a **different, unlabeled version in India** (for UX reasons) creates a dual-track content policy that must be carefully documented.
- More critically: a product designed for India first with no labeling may need **significant rearchitecting** to deploy in China.

### For the Compliance Checker
Flag for any product generating synthetic/AI-generated content (audio, video, text, images, or chatbot outputs). Note China's hard requirement vs. India's unconfirmed/absent requirement.

---

## CONFLICT 5 — "Socialist Core Values" Content Requirement: China vs. Free Expression Norms

**Type:** Values-Based Incompatibility Conflict  
**Matrix fields involved:** `data_governance`, `transparency_obligations`  
**Jurisdictions:** China ↔ India, ASEAN

### Description
China's GenAI Services Measures require that AI outputs must align with **"socialist core values"** — prohibiting content that subverts state power, undermines national unity, or disrupts social order. This is a **content governance mandate with no equivalent in any other framework examined**.

- **India** has no equivalent content alignment mandate. India's Seven Sutras emphasize fairness, accountability, and people-first design — but impose no state-values content requirement.
- **ASEAN** principles include Fairness and Equity and Human-centricity — these are aspirational and do not include political content alignment requirements.

### Compliance Implication
A GenAI product that operates globally (including in China) **cannot use a single content moderation policy**. Its China deployment must include filtering/moderation for content deemed contrary to socialist core values — content that may be entirely legal and acceptable in India, Vietnam (outside security-related content), or ASEAN member states. A news summarization AI, a political discussion chatbot, or any GenAI tool touching current events or governance topics would face this tension acutely.

This conflict cannot be resolved purely by technical controls — it reflects a fundamental difference in what AI systems are permitted to say.

### For the Compliance Checker
Flag for any GenAI product that generates text, particularly around news, current events, governance, or political topics. Note this as an operational conflict, not just a compliance checkbox.

---

## CONFLICT 6 — Foreign Provider Presence Requirement: Vietnam vs. India + ASEAN

**Type:** Operational Mandate Conflict  
**Matrix fields involved:** `applicability`, `enforcement_mechanism`  
**Jurisdictions:** Vietnam ↔ India, ASEAN

### Description
Vietnam's AI Law 134/2025 requires that **foreign providers of high-risk AI systems subject to mandatory conformity certification must establish commercial presence or appoint an authorized representative in Vietnam**. Other foreign high-risk providers must maintain at least a lawful local contact point.

- **India** has no equivalent local presence requirement for AI providers (though DPDP Act requires an India-based DPO for Significant Data Fiduciaries).
- **ASEAN** Guide imposes no local presence requirement.
- **China** requires substantial local infrastructure for data localization (separate data centers), which functionally creates a local presence requirement even if not stated as such.

### Compliance Implication
A foreign AI company deploying a high-risk system in Vietnam must establish local legal presence — a commercial entity or authorized representative with regulatory liability. This is a **significant market entry barrier** that does not apply in India or under the ASEAN Guide. A company that has set up India operations (no local presence requirement) will need **additional Vietnam-specific corporate structure** before deploying the same product in Vietnam.

---

## CONFLICT 7 — Human Oversight: Vietnam's Explicit Mandate vs. China's Gap + India's Absence

**Type:** Mandate vs. Absence Conflict  
**Matrix fields involved:** `human_oversight`  
**Jurisdictions:** Vietnam ↔ China, India

### Description
- **Vietnam** explicitly requires that **high-risk AI systems must implement human oversight mechanisms** (Articles 13–14 of Law 134/2025). This is a positive legal obligation.
- **China:** No explicit general human-in-the-loop requirement confirmed in the three core AI regulations (UNCONFIRMED). Sector-specific rules may impose this.
- **India:** No human oversight mandate. Graded liability across developers/deployers/users implies accountability incentives but not a specific human review requirement.
- **ASEAN:** Human-centricity principle — no binding requirement.

### Compliance Implication
A product deploying in Vietnam **must have human oversight mechanisms built in** for high-risk systems — this must be documented and architecturally verifiable. The same product in China and India has no equivalent mandated mechanism, though building it in satisfies Vietnam's requirement without conflicting with any other framework's rules. This is a one-directional implication: satisfying Vietnam's oversight requirement is compatible with all other frameworks.

---

## SUMMARY — Conflict Severity Matrix

| Conflict | Jurisdictions | Severity | Resolvable? |
|----------|--------------|----------|-------------|
| **C1:** Data localization — China vs. others | China ↔ India / (Vietnam) | 🔴 HIGH | Partially — requires segregated infrastructure |
| **C2:** Pre-deployment gate — Vietnam+China vs. India | Vietnam + China ↔ India | 🟠 MEDIUM | Yes — parallel tracks, different timelines |
| **C3:** Risk classification asymmetry | Vietnam ↔ India | 🟠 MEDIUM | Yes — design to Vietnam standard covers both |
| **C4:** AI content labeling — China mandatory vs. India gap | China ↔ India / ASEAN | 🟠 MEDIUM | Yes — build labeling, apply selectively |
| **C5:** Socialist core values content requirement | China ↔ India / ASEAN | 🔴 HIGH | No — fundamental values incompatibility |
| **C6:** Foreign provider local presence — Vietnam vs. others | Vietnam ↔ India / ASEAN | 🟡 LOW-MEDIUM | Yes — requires Vietnam corporate setup |
| **C7:** Human oversight mandate — Vietnam vs. China/India | Vietnam ↔ China / India | 🟡 LOW | Yes — designing oversight in satisfies all |

**Severity key:**
- 🔴 HIGH — near-impossible to resolve simultaneously; requires product bifurcation or market choice
- 🟠 MEDIUM — resolvable with architectural/operational adaptation but significant cost/complexity
- 🟡 LOW-MEDIUM — resolvable with moderate operational change

---

## OBSERVATIONS FOR PRODUCT DESIGNERS

1. **Design to the most restrictive standard first.** Vietnam + China combination is the most demanding. A product designed to satisfy both will generally satisfy India and ASEAN as well — except for China's socialist values content requirement, which cannot be generalized.

2. **The ex-ante vs. ex-post divide is the deepest structural difference.** Vietnam and China require pre-deployment approval; India does not. Companies optimizing for India-first launch speed will face deployment delays in Vietnam and China that cannot be eliminated by policy design.

3. **Data infrastructure is the hardest conflict to resolve.** China's localization requirement demands physical segregation. This is an infrastructure cost, not a policy cost — and it cannot be satisfied retroactively once a product architecture is set.

4. **ASEAN membership does not simplify Vietnam compliance.** Vietnam is an ASEAN member but has a binding national AI Law. The voluntary ASEAN Guide does not substitute for or reduce Vietnam's mandatory compliance requirements.
