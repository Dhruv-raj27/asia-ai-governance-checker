/**
 * checker.js — Asia AI Governance Compliance Checker
 * Phase 4 implementation: LLM-grounded compliance checking
 * LLM: Google Gemini API (gemini-1.5-flash)
 * Matrix: governance_matrix.json injected as grounding context
 */

/* =====================================================
   1. GOVERNANCE MATRIX (embedded — sourced from Phase 2)
   ===================================================== */

const GOVERNANCE_MATRIX = {
  vietnam: {
    label: "Vietnam — Law No. 134/2025/QH15",
    flag: "🇻🇳",
    accent: "vn",
    binding: true,
    effective: "March 1, 2026",
    risk_tiers: ["High-Risk", "Medium-Risk", "Low-Risk"],
    high_risk_triggers: "Systems that may significantly affect life, health, lawful rights, public interests, or national security. Full list being finalized via Prime Ministerial designation (MoST).",
    medium_risk_triggers: "Systems that may mislead, influence, or manipulate users such that users cannot easily distinguish AI from human or AI-generated content.",
    pre_deployment: "HIGH-RISK: Mandatory conformity assessment before market placement/operation (third-party or self-assessment with State supervision). Registration in National AI Database required. MEDIUM-RISK: Notification to MoST of risk classification. LOW-RISK: No assessment required.",
    transparency: "Medium-risk and high-risk systems must disclose AI nature to users (labeling/disclosure implied by risk tier definitions). High-risk: technical documentation and operation logs required.",
    data_localization: "UNCONFIRMED — likely governed by Law on Cybersecurity 2018 rather than AI Law itself.",
    human_oversight: "REQUIRED for High-Risk AI systems (explicit legal obligation, Articles 13–14).",
    enforcement: "Ministry of Science and Technology (MoST). AI Single-window Portal. National AI Database.",
    penalties: "Up to VND 2 billion (~USD 80,000) for organizations. Revenue-based fines (~2% prior-year revenue) for serious violations.",
    grace_periods: "Most sectors: until March 1, 2027. Healthcare/Education/Finance: until September 1, 2027.",
    foreign_provider: "High-risk foreign providers subject to mandatory conformity certification must establish commercial presence or appoint authorized representative in Vietnam.",
    sources: ["https://www.duanemorris.com", "https://oneasia.legal", "https://www.kimchang.com", "https://luatvietnam.vn", "https://www.pertamapartners.com"]
  },
  india: {
    label: "India — Seven Sutras + DPDP Act 2023",
    flag: "🇮🇳",
    accent: "in",
    binding: "partial",
    effective: "DPDP Act: 2023; Rules: Nov 2025; Enforcement: May 2027",
    risk_tiers: [],
    high_risk_triggers: "No formal national high-risk classification. Social-context risk approach: national security impacts, harms to vulnerable groups (deepfakes targeting women, child safety, language-based discrimination, caste bias). Sector regulators apply own frameworks.",
    medium_risk_triggers: "N/A — no formal tiered system.",
    pre_deployment: "NO national pre-deployment approval required. Ex-post accountability model: enforcement occurs after harm or breach identified. DPIA required periodically for Significant Data Fiduciaries (SDFs) — not a pre-launch gate. Regulatory sandbox pathway available for high-risk use cases (future).",
    transparency: "DPDP Act: disclosure of data processing purposes to data principals. IT Intermediary Rules include Deepfake Amendments (watermarking/C2PA). No general AI-output labeling requirement confirmed as of June 2026.",
    data_localization: "No blanket mandate. Cross-border transfers permitted subject to government-approved country whitelist (not yet published as of June 2026).",
    human_oversight: "Not explicitly mandated. Graded liability across developers/deployers/users implies accountability incentives without mandating specific oversight mechanisms.",
    enforcement: "Data Protection Board of India (DPDP enforcement). Sector regulators: RBI (finance), SEBI (securities), IRDAI (insurance). New bodies in formation: AIGG, TPEC, AISI — not yet operational June 2026.",
    penalties: "DPDP Act: failure to maintain security safeguards — up to INR 250 Crore (~USD 30M). Breach notification failure — up to INR 200 Crore. SDF obligation breach — up to INR 150 Crore. Other violations — up to INR 50 Crore.",
    grace_periods: "DPDP Act enforcement: full compliance expected by May 13, 2027.",
    seven_sutras: ["Trust is the Foundation", "People First", "Innovation over Restraint", "Fairness and Equity", "Accountability", "Understandable by Design", "Safety, Resilience, and Sustainability"],
    sources: ["https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228315", "https://indiacode.nic.in", "https://www.meity.gov.in", "https://dpdpa.com", "https://theaitrack.com/india-ai-governance-guidelines-2025/"]
  },
  china: {
    label: "China — Sector-Specific AI Regulations (CAC)",
    flag: "🇨🇳",
    accent: "cn",
    binding: true,
    effective: "Algorithmic Recommendation: Mar 2022. Deep Synthesis: Jan 2023. GenAI Measures: Aug 2023. AI labeling standard GB 45438-2025: Sep 2025.",
    risk_tiers: [],
    high_risk_triggers: "No unified risk classification. Highest compliance burden: (1) public-facing GenAI services (mandatory security assessment + algorithm filing + socialist values content + content moderation), (2) deep synthesis/deepfake services (real-name verification + security assessment + content labeling), (3) surveillance/facial recognition (Public Security Bureau scrutiny — full security review).",
    medium_risk_triggers: "N/A — sector-based triggers, not risk tiers.",
    pre_deployment: "MANDATORY for GenAI services: security assessment filing with CAC + algorithm filing with CAC before public launch. MANDATORY for Deep Synthesis: security assessment + real-name user verification system in place before launch. Algorithmic Recommendation: algorithm filing with CAC.",
    transparency: "MANDATORY: All AI-generated content (audio, video, text, images) must be clearly labeled to prevent public deception (Deep Synthesis Provisions + GB 45438-2025). Algorithmic Recommendation: users must understand content recommendation reasons; right to opt out.",
    data_localization: "STRONG LOCALIZATION REQUIREMENT: Personal information and 'important data' collected in China must be stored on servers physically in China. Cross-border transfers: CAC security assessment required for CIIOs/large-scale processors; standard contract path for smaller entities. AI providers expected to maintain China-specific models and infrastructure.",
    human_oversight: "UNCONFIRMED across core AI regulations. Sector-specific rules (finance, healthcare) may impose requirements.",
    enforcement: "CAC (Cyberspace Administration of China) — primary regulator. Sector co-regulators: PBOC (finance), NHSA (healthcare), CBIRC (insurance). Enforcement: algorithm filing, mandatory assessments, national campaigns, app delisting.",
    penalties: "AI-specific regulations: administrative warnings → rectification → service suspension/delisting (specific monetary fines UNCONFIRMED). PIPL (applies to AI processing personal data): up to 5% of prior-year annual revenue. Cybersecurity Law: up to CNY 1 million for organizations.",
    grace_periods: "No sector-wide grace period. Each regulation effective from its stated date.",
    content_requirement: "GenAI outputs must align with 'socialist core values' — no content subverting state power, undermining national unity, disrupting social order.",
    sources: ["https://alexmakosz.ca", "https://www.china-briefing.com", "https://gaeedu.org", "https://www.carnegieendowment.org", "https://www.pertamapartners.com"]
  },
  asean: {
    label: "ASEAN — Guide on AI Governance and Ethics (2024)",
    flag: "🌏",
    accent: "as",
    binding: false,
    effective: "February 2024 (Guide). January 2025 (GenAI Supplement). March 2025 (Responsible AI Roadmap 2025–2030).",
    risk_tiers: [],
    seven_principles: ["Transparency and Explainability", "Fairness and Equity", "Security and Safety", "Robustness and Reliability", "Human-centricity", "Privacy and Data Governance", "Accountability and Integrity"],
    pre_deployment: "NONE required — voluntary framework with no binding obligations.",
    transparency: "PRINCIPLE ONLY — Transparency and Explainability is the first core principle. No binding labeling or disclosure mandate.",
    data_localization: "NOT ADDRESSED — individual member state laws apply.",
    human_oversight: "PRINCIPLE ONLY — Human-centricity is a core principle. No binding human-in-the-loop requirement.",
    enforcement: "NONE — no enforcement body, no penalty regime, no complaint mechanism. ASEAN Secretariat: soft coordination only.",
    penalties: "NONE.",
    grace_periods: "N/A — no binding obligations.",
    genai_risks: ["Misinformation/disinformation", "Deepfakes/synthetic media deception", "Bias and discrimination", "Privacy violations", "Security vulnerabilities", "Over-reliance/automation bias"],
    future: "ASEAN Digital Economy Framework Agreement (DEFA) anticipated end-2026 — may formalize some elements as binding rules.",
    sources: ["https://asean.org", "https://www.pertamapartners.com", "https://drewnapier.com", "https://rajahtannasia.com"]
  }
};

/* =====================================================
   2. KNOWN CONFLICTS (from CONFLICTS.md — Phase 3)
   ===================================================== */

const KNOWN_CONFLICTS = [
  {
    id: "C1",
    title: "Data Localization: China vs. Others",
    desc: "China mandates personal data stay in China. India has no localization mandate and enables cross-border transfers. A product in both jurisdictions cannot use unified global data infrastructure.",
    triggers: ["personal data", "data processing", "user data", "training data"],
    jurisdictions: ["china", "india"],
    severity: "high"
  },
  {
    id: "C2",
    title: "Pre-Deployment Gate: Vietnam + China vs. India",
    desc: "Vietnam requires mandatory conformity assessment for high-risk AI before deployment. China requires security assessment + algorithm filing for GenAI/deepfake services. India has no pre-deployment gate — products can launch immediately.",
    triggers: ["generative ai", "genai", "high-risk", "deepfake", "synthetic media", "health", "financial advice", "national security"],
    jurisdictions: ["vietnam", "china", "india"],
    severity: "medium"
  },
  {
    id: "C3",
    title: "Risk Classification Asymmetry: Vietnam vs. India",
    desc: "The same product may be classified High-Risk in Vietnam (triggering mandatory conformity assessment + human oversight + registration) while facing no equivalent pre-deployment classification in India.",
    triggers: ["hiring", "recruitment", "financial advice", "healthcare", "medical", "surveillance", "decision-making"],
    jurisdictions: ["vietnam", "india"],
    severity: "medium"
  },
  {
    id: "C4",
    title: "AI Content Labeling: China Mandatory vs. India Gap",
    desc: "China mandates all AI-generated content be labeled. India has no confirmed equivalent labeling requirement. Products may need dual-track content policies.",
    triggers: ["generative ai", "genai", "deepfake", "synthetic media", "chatbot", "image generation", "audio generation", "video generation", "content"],
    jurisdictions: ["china", "india"],
    severity: "medium"
  },
  {
    id: "C5",
    title: "Socialist Core Values Content Requirement: China-Specific",
    desc: "China requires GenAI outputs to align with 'socialist core values' — no content subverting state power or undermining national unity. No equivalent constraint exists in Vietnam, India, or ASEAN. Products with global content policies may need China-specific content governance.",
    triggers: ["generative ai", "genai", "chatbot", "news", "political", "content moderation", "text generation"],
    jurisdictions: ["china", "india", "asean"],
    severity: "high"
  },
  {
    id: "C6",
    title: "Foreign Provider Local Presence: Vietnam",
    desc: "Vietnam requires foreign high-risk AI providers subject to mandatory conformity certification to establish commercial presence or appoint an authorized representative in Vietnam. India and ASEAN have no equivalent requirement.",
    triggers: ["foreign provider", "cross-border", "international", "global"],
    jurisdictions: ["vietnam", "india", "asean"],
    severity: "low"
  },
  {
    id: "C7",
    title: "Human Oversight Mandate: Vietnam Only",
    desc: "Vietnam explicitly mandates human oversight mechanisms for high-risk AI systems. China's equivalent is unconfirmed. India has no explicit mandate. Designing in oversight satisfies Vietnam without conflicting with others.",
    triggers: ["high-risk", "automated decision", "autonomous", "health", "finance", "hiring"],
    jurisdictions: ["vietnam", "china", "india"],
    severity: "low"
  }
];

/* =====================================================
   3. DEMO PRODUCT DESCRIPTIONS
   ===================================================== */

const DEMOS = {
  "genai-banking": "A generative AI chatbot deployed in consumer banking that gives personalised financial advice to retail customers. The system processes users' transaction history, income data, and investment preferences to generate tailored recommendations. It is integrated into a mobile banking app and deployed across Vietnam, India, China, and Singapore. Users interact with it via natural language chat. The system generates text responses and can suggest specific financial products.",
  "hiring-ai": "An AI-powered hiring and recruitment screening tool used by HR teams to evaluate job applicants. The system uses machine learning to score CVs, rank candidates based on fit scores, and flag shortlisted candidates for human review. It processes personal data including names, education, employment history, and inferred demographic attributes. Deployed by enterprises in India, Vietnam, and across ASEAN. The tool makes automated decisions that affect candidates' employment prospects.",
  "deepfake-detection": "A deepfake detection tool deployed by social media platforms and news verification services to identify AI-generated synthetic media — including manipulated videos, AI-generated audio, and face-swapped images. The tool analyzes uploaded media, returns a confidence score for synthetic content, and applies metadata labels. Intended for use by platform trust-and-safety teams and fact-checkers across Southeast Asia and India. Does not process users' personal data beyond the media content submitted.",
  "facial-surveillance": "A facial recognition surveillance system deployed by city municipal authorities in public spaces — shopping malls, transit hubs, and public parks. The system continuously captures facial images from CCTV feeds, matches them against a government watch-list database in real time, and alerts security personnel to matches. It processes sensitive biometric data of all individuals in public spaces without individual consent. Intended for deployment in Vietnam and China, with potential expansion to India."
};

/* =====================================================
   4. DOM REFERENCES & STATE
   ===================================================== */

const productInput = document.getElementById('product-input');
const apiKeyInput  = document.getElementById('api-key-input');
const checkBtn     = document.getElementById('check-btn');
const btnIcon      = document.getElementById('btn-icon');
const btnText      = document.getElementById('btn-text');
const charCount    = document.getElementById('char-count');
const toggleKeyBtn = document.getElementById('toggle-key-btn');
const resultsSection = document.getElementById('results-section');
const cardsGrid    = document.getElementById('cards-grid');
const conflictsPanel = document.getElementById('conflicts-panel');
const conflictsList  = document.getElementById('conflicts-list');
const rawContent   = document.getElementById('raw-content');
const errorPanel   = document.getElementById('error-panel');
const errorMsg     = document.getElementById('error-msg');
const loadingOverlay = document.getElementById('loading-overlay');
const loadingSub   = document.getElementById('loading-sub');
const resultsProductLabel = document.getElementById('results-product-label');
const demoBtns = document.querySelectorAll('.demo-btn');
const cancelBtn = document.getElementById('cancel-btn');

// Module-level abort controller so cancel button can abort in-flight request
let currentController = null;

/* =====================================================
   5. UI EVENT WIRING
   ===================================================== */

// Character count + button enable
productInput.addEventListener('input', () => {
  const len = productInput.value.trim().length;
  charCount.textContent = `${len} / 1000`;
  updateCheckBtn();
});

apiKeyInput.addEventListener('input', updateCheckBtn);

function updateCheckBtn() {
  const ready = productInput.value.trim().length > 20 && apiKeyInput.value.trim().length > 10;
  checkBtn.disabled = !ready;
}

// Show/hide API key
toggleKeyBtn.addEventListener('click', () => {
  const isHidden = apiKeyInput.type === 'password';
  apiKeyInput.type = isHidden ? 'text' : 'password';
  toggleKeyBtn.textContent = isHidden ? '🙈' : '👁';
});

// Demo buttons
demoBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const demo = btn.dataset.demo;
    productInput.value = DEMOS[demo] || '';
    productInput.dispatchEvent(new Event('input'));
    demoBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    productInput.focus();
  });
});

// Cancel button
if (cancelBtn) {
  cancelBtn.addEventListener('click', () => {
    if (currentController) {
      currentController.abort();
      currentController = null;
    }
    loadingOverlay.hidden = true;
    checkBtn.disabled = false;
    btnIcon.textContent = '⚡';
    btnText.textContent = 'Check Compliance';
    updateCheckBtn();
  });
}

// Check button
checkBtn.addEventListener('click', runCheck);

/* =====================================================
   6. PROMPT CONSTRUCTION
   ===================================================== */

function buildSystemPrompt() {
  return `You are an AI governance compliance analyst. You have been provided with a structured research matrix of AI regulatory frameworks across Vietnam, India, China, and ASEAN. Your task is to analyze a hypothetical AI product/system description and assess its likely compliance status under each framework.

CRITICAL RULES:
1. Base your analysis ONLY on the matrix provided below — do NOT rely on your own training knowledge about these regulations.
2. Be conservative and precise. Only flag issues that are clearly implicated by the product description and the matrix.
3. For each jurisdiction, output a JSON object in the exact schema specified.
4. Mark fields as "Insufficient Information" if the product description lacks necessary details to make a determination.
5. Identify applicable cross-jurisdictional conflicts from the conflicts list.

GOVERNANCE MATRIX:
${JSON.stringify(GOVERNANCE_MATRIX, null, 2)}

KNOWN CROSS-JURISDICTIONAL CONFLICTS:
${JSON.stringify(KNOWN_CONFLICTS, null, 2)}

OUTPUT FORMAT — respond with ONLY valid JSON, no markdown code blocks, no extra text:
{
  "summary": "2-3 sentence overall summary of the product's compliance posture",
  "assessments": {
    "vietnam": {
      "status": "compliant" | "partial" | "noncompliant" | "insufficient",
      "status_label": "Likely Compliant" | "Requires Additional Obligations" | "Likely Non-Compliant" | "Insufficient Information",
      "risk_tier": "High-Risk" | "Medium-Risk" | "Low-Risk" | "Unclear",
      "rationale": "2-3 sentences explaining the determination",
      "key_obligations": ["obligation 1", "obligation 2", "obligation 3"],
      "gaps": ["gap or concern 1", "gap or concern 2"]
    },
    "india": {
      "status": "compliant" | "partial" | "noncompliant" | "insufficient",
      "status_label": "Likely Compliant" | "Requires Additional Obligations" | "Likely Non-Compliant" | "Insufficient Information",
      "risk_tier": "N/A — no formal tiers",
      "rationale": "2-3 sentences explaining the determination",
      "key_obligations": ["obligation 1", "obligation 2"],
      "gaps": ["gap or concern 1"]
    },
    "china": {
      "status": "compliant" | "partial" | "noncompliant" | "insufficient",
      "status_label": "Likely Compliant" | "Requires Additional Obligations" | "Likely Non-Compliant" | "Insufficient Information",
      "risk_tier": "N/A — sector-specific triggers",
      "rationale": "2-3 sentences explaining the determination",
      "key_obligations": ["obligation 1", "obligation 2"],
      "gaps": ["gap or concern 1"]
    },
    "asean": {
      "status": "voluntary",
      "status_label": "Voluntary Framework — No Binding Obligations",
      "risk_tier": "N/A",
      "rationale": "The ASEAN Guide is voluntary. Note which of its 7 principles are most relevant to this product.",
      "key_obligations": ["principle 1 relevance", "principle 2 relevance"],
      "gaps": []
    }
  },
  "applicable_conflicts": ["C1", "C5"],
  "conflict_details": [
    {
      "conflict_id": "C1",
      "relevance": "How this specific conflict applies to this product"
    }
  ]
}`;
}

function buildUserPrompt(productDesc) {
  return `Analyze the following AI product/system for compliance across all four frameworks in the matrix:

PRODUCT DESCRIPTION:
${productDesc}

Provide your compliance assessment in the exact JSON format specified. Be specific about which matrix fields drive each determination.`;
}

/* =====================================================
   7. GEMINI API CALL
   ===================================================== */

async function callGemini(apiKey, productDesc) {
  const systemPrompt = buildSystemPrompt();
  const userPrompt   = buildUserPrompt(productDesc);

  const body = {
    contents: [
      {
        role: "user",
        parts: [{ text: systemPrompt + "\n\n" + userPrompt }]
      }
    ],
    generationConfig: {
      temperature: 0.2,
      topP: 0.8,
      maxOutputTokens: 8192,
      responseMimeType: "application/json"
    }
  };

  // Model selection (read from UI dropdown)
  const modelSelect = document.getElementById('model-select');
  const MODEL = modelSelect ? modelSelect.value : "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;

  // 90-second timeout via AbortController
  currentController = new AbortController();
  const timeoutId = setTimeout(() => currentController.abort(), 90000);

  let response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: currentController.signal
    });
  } catch (fetchErr) {
    if (fetchErr.name === "AbortError") {
      throw new Error("Request timed out after 90 seconds. The prompt may be too large or the API is slow. Try again.");
    }
    throw new Error(`Network error — could not reach Gemini API. Check your internet connection. (${fetchErr.message})`);
  } finally {
    clearTimeout(timeoutId);
    currentController = null;
  }

  if (!response.ok) {
    const errData = await response.json().catch(() => ({}));
    const msg = errData?.error?.message || `HTTP ${response.status}`;
    if (response.status === 400) throw new Error(`Bad request — check that your API key is valid and the model is available. Detail: ${msg}`);
    if (response.status === 403) throw new Error(`API key rejected (403 Forbidden). Make sure your Gemini API key is correct and has the Generative Language API enabled. Detail: ${msg}`);
    if (response.status === 429) throw new Error(`Rate limit hit (429). Wait a moment and try again. Detail: ${msg}`);
    throw new Error(`Gemini API error (${response.status}): ${msg}`);
  }

  const data = await response.json();

  // Check for safety blocks
  const candidate = data?.candidates?.[0];
  if (!candidate) {
    const blockReason = data?.promptFeedback?.blockReason;
    throw new Error(blockReason
      ? `Request blocked by Gemini safety filters: ${blockReason}`
      : "Gemini returned no candidates. The prompt may have been filtered or the response was empty.");
  }

  const text = candidate?.content?.parts?.[0]?.text || "";
  if (!text) throw new Error("Gemini returned an empty response. Try again.");
  return text;
}

/* =====================================================
   8. PARSE LLM RESPONSE
   ===================================================== */

function parseResponse(rawText) {
  let cleaned = rawText.trim();
  // Strip markdown code fences (```json ... ``` or ``` ... ```)
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```[a-zA-Z]*\s*/, "").replace(/\s*```$/, "").trim();
  }
  // Find first { in case there's leading text
  const jsonStart = cleaned.indexOf("{");
  const jsonEnd   = cleaned.lastIndexOf("}");
  if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
    cleaned = cleaned.slice(jsonStart, jsonEnd + 1);
  }
  try {
    return JSON.parse(cleaned);
  } catch (e) {
    throw new Error(`JSON parse failed: ${e.message}. First 200 chars of response: ${cleaned.slice(0, 200)}`);
  }
}

/* =====================================================
   9. RENDER RESULTS
   ===================================================== */

const STATUS_CONFIG = {
  compliant:    { cls: "status-compliant",    icon: "✅" },
  partial:      { cls: "status-partial",      icon: "⚠️" },
  noncompliant: { cls: "status-noncompliant", icon: "❌" },
  insufficient: { cls: "status-insufficient", icon: "❓" },
  voluntary:    { cls: "status-voluntary",    icon: "📋" }
};

function renderCard(jurisdictionKey, assessment) {
  const fw = GOVERNANCE_MATRIX[jurisdictionKey];
  const cfg = STATUS_CONFIG[assessment.status] || STATUS_CONFIG.insufficient;

  const obligationsHTML = (assessment.key_obligations || [])
    .map(o => `<li class="obligation-item"><span class="obligation-dot"></span><span>${escHtml(o)}</span></li>`)
    .join("");

  const gapsHTML = (assessment.gaps || []).filter(Boolean)
    .map(g => `<li class="obligation-item"><span class="obligation-dot" style="background:#ef4444"></span><span>${escHtml(g)}</span></li>`)
    .join("");

  return `
<div class="jcard jcard-accent-${fw.accent}">
  <div class="jcard-header">
    <div class="jcard-name">
      <span class="jcard-flag">${fw.flag}</span>
      <span>${fw.label}</span>
    </div>
    <div class="jcard-status-badge ${cfg.cls}">
      <span>${cfg.icon}</span>
      <span>${escHtml(assessment.status_label)}</span>
    </div>
  </div>
  <div class="jcard-body">
    ${assessment.risk_tier && assessment.risk_tier !== "N/A" && !assessment.risk_tier.includes("N/A") ? `
    <div class="jcard-section">
      <div class="jcard-section-label">Risk Classification</div>
      <div class="jcard-section-body">${escHtml(assessment.risk_tier)}</div>
    </div>` : ""}
    <div class="jcard-section">
      <div class="jcard-section-label">Assessment Rationale</div>
      <div class="jcard-section-body">${escHtml(assessment.rationale)}</div>
    </div>
    ${obligationsHTML ? `
    <div class="jcard-section">
      <div class="jcard-section-label">Key Obligations / Principles Triggered</div>
      <ul class="obligation-list">${obligationsHTML}</ul>
    </div>` : ""}
    ${gapsHTML ? `
    <div class="jcard-section">
      <div class="jcard-section-label">Gaps / Concerns</div>
      <ul class="obligation-list">${gapsHTML}</ul>
    </div>` : ""}
  </div>
</div>`;
}

function renderConflicts(applicableIds, conflictDetails) {
  if (!applicableIds || applicableIds.length === 0) return;

  const detailsMap = {};
  (conflictDetails || []).forEach(d => { detailsMap[d.conflict_id] = d.relevance; });

  const items = applicableIds.map(id => {
    const conflict = KNOWN_CONFLICTS.find(c => c.id === id);
    if (!conflict) return "";
    const relevance = detailsMap[id] || "";
    return `
<div class="conflict-item">
  <div class="conflict-name">${conflict.id}: ${escHtml(conflict.title)}</div>
  <div class="conflict-desc">${escHtml(conflict.desc)}</div>
  ${relevance ? `<div class="conflict-desc" style="margin-top:6px;color:#d1d5db;font-style:italic">↳ ${escHtml(relevance)}</div>` : ""}
</div>`;
  });

  conflictsList.innerHTML = items.join("");
  conflictsPanel.hidden = false;
}

function renderResults(parsed, productDesc) {
  cardsGrid.innerHTML = "";
  conflictsPanel.hidden = true;
  conflictsList.innerHTML = "";

  resultsProductLabel.textContent = productDesc.length > 120
    ? productDesc.substring(0, 120) + "…"
    : productDesc;

  const ORDER = ["vietnam", "india", "china", "asean"];
  ORDER.forEach((jKey, i) => {
    const assessment = parsed.assessments?.[jKey];
    if (!assessment) return;
    const card = document.createElement("div");
    card.innerHTML = renderCard(jKey, assessment);
    card.children[0].style.animationDelay = `${i * 0.06}s`;
    cardsGrid.appendChild(card.children[0]);
  });

  renderConflicts(parsed.applicable_conflicts, parsed.conflict_details);

  resultsSection.hidden = false;
  resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* =====================================================
   10. MAIN CHECK FLOW
   ===================================================== */

async function runCheck() {
  const productDesc = productInput.value.trim();
  const apiKey = apiKeyInput.value.trim();

  if (!productDesc || !apiKey) return;

  // Reset UI
  errorPanel.hidden = true;
  resultsSection.hidden = true;
  loadingOverlay.hidden = false;
  checkBtn.disabled = true;
  btnIcon.textContent = "⏳";
  btnText.textContent = "Analysing…";

  const loadingSteps = [
    "Building compliance prompt…",
    "Sending to Gemini API…",
    "Reasoning over Vietnam framework…",
    "Reasoning over India framework…",
    "Reasoning over China framework…",
    "Identifying cross-jurisdictional conflicts…",
    "Finalising assessment…"
  ];
  let stepIdx = 0;
  const stepTimer = setInterval(() => {
    loadingSub.textContent = loadingSteps[Math.min(stepIdx++, loadingSteps.length - 1)];
  }, 2000);

  try {
    const rawText = await callGemini(apiKey, productDesc);
    clearInterval(stepTimer);

    rawContent.textContent = rawText;

    const parsed = parseResponse(rawText);
    renderResults(parsed, productDesc);

  } catch (err) {
    clearInterval(stepTimer);
    errorMsg.textContent = err.message;
    errorPanel.hidden = false;
    errorPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  } finally {
    loadingOverlay.hidden = true;
    checkBtn.disabled = false;
    btnIcon.textContent = "⚡";
    btnText.textContent = "Check Compliance";
    updateCheckBtn();
  }
}

/* =====================================================
   11. UTILITIES
   ===================================================== */

function escHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
