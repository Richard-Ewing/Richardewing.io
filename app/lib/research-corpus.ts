export interface CorpusArticle {
  id: string;
  title: string;
  url: string;
  publisher: 'CIO.com' | 'Built In' | 'Mind the Product' | 'HackerNoon' | 'Beehiiv' | 'LinkedIn';
  domain: 'AI Economics' | 'AI Governance' | 'Software Economics' | 'Engineering Leadership' | 'Product Leadership' | 'Career Economics';
  type: 'Evergreen' | 'Time-Sensitive' | 'Executable';
  editorsPick?: boolean;
  thesis: string;
  date?: string;
  companionHref?: string;
  relatedConceptIds?: string[];
  relatedGlossarySlugs?: string[];
  relatedFrameworkSlugs?: string[];
  relatedToolIds?: string[];
  relatedCaseStudyIds?: string[];
  relatedCurriculumTrackIds?: string[];
  downstreamExternalSignalIds?: string[];
}

export const RESEARCH_DOMAINS = [
  'AI Economics',
  'AI Governance',
  'Software Economics',
  'Engineering Leadership',
  'Product Leadership',
  'Career Economics',
] as const;

export const RESEARCH_CORPUS: CorpusArticle[] = [
  {
    "id": "builtin-what-is-a-frontier-model",
    "title": "What Is a Frontier Model?",
    "url": "https://builtin.com/articles/frontier-model",
    "publisher": "Built In",
    "domain": "AI Economics",
    "type": "Evergreen",
    "date": "December 23, 2026",
    "thesis": "Frontier AI describes an expensive, moving empirical threshold rather than a fixed technical territory or map. While everyday AI automates structured, narrow tasks without surprises, frontier models are deployed when problems present high ambiguity, multi-step execution paths, conflicting contracts, and code generation across unprogrammed domains. Weighing open-weight private deployment versus closed API services requires balancing $78M to $191M training compute floors against compounding multi-step inference costs and strict operational authority limits.",
    "editorsPick": false,
    "relatedConceptIds": [
      "frontier-model-economics",
      "cost-of-predictivity",
      "variable-cost-of-intelligence",
      "rented-intelligence-vs-owned-capital",
      "ai-volatility-tax",
      "deterministic-execution-control"
    ],
    "relatedGlossarySlugs": [
      "frontier-model-economics",
      "variable-cost-of-intelligence",
      "deterministic-execution-control",
      "systems-governor"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "aueb",
      "pdi",
      "runtime-governance",
      "slm-vs-api"
    ],
    "relatedCaseStudyIds": [
      "exogram-inference-dividend-optimization",
      "runtime-concurrency-failures"
    ],
    "relatedCurriculumTrackIds": [
      "ai-product-economics",
      "agentic-governance",
      "engineering-economics"
    ],
    "companionHref": "/articles/what-is-a-frontier-model"
  },
  {
    "id": "builtin-ai-agents-to-do-list",
    "title": "Testing AI Agents As Task Assistants",
    "url": "https://builtin.com/articles/ai-agents-to-do-list",
    "publisher": "Built In",
    "domain": "Engineering Leadership",
    "type": "Executable",
    "date": "December 9, 2026",
    "thesis": "Testing autonomous AI agents across administrative, research, and software engineering chores proves that delegation does not eliminate workloads, but shifts human labor into an air traffic control supervisory review queue. While agents excel at bounded, easily verifiable technical tasks like CI pipeline monitoring, DOM contrast audits, and build validation, they fail silently with perfect syntax during complex database refactors and struggle with physical reality collisions and interpersonal nuance. Real productivity gains require four operational laws: start with read-only triggers, enforce narrow definitions of done, require human approval on external actions, and treat all output as junior drafts.",
    "editorsPick": false,
    "relatedConceptIds": [
      "supervisory-review-queue",
      "software-factory-overproduction",
      "engineering-bottleneck-illusion",
      "deterministic-execution-control"
    ],
    "relatedGlossarySlugs": [
      "supervisory-review-queue",
      "air-traffic-control-tax",
      "silent-syntax-failure",
      "software-factory-overproduction",
      "review-debt"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "code-review-bottleneck-calc",
      "copilot-roi",
      "pdi",
      "runtime-governance"
    ],
    "relatedCaseStudyIds": [
      "cursor-to-antigravity-startup-governance",
      "runtime-concurrency-failures"
    ],
    "relatedCurriculumTrackIds": [
      "agentic-engineering",
      "engineering-economics",
      "product-economics"
    ],
    "companionHref": "/articles/ai-agents-to-do-list"
  },
  {
    "id": "builtin-ai-security-gates",
    "title": "Is Anything Standing Between Your AI Agent and Your Database?",
    "url": "https://builtin.com/articles/ai-agent-security-gates",
    "publisher": "Built In",
    "domain": "AI Governance",
    "type": "Executable",
    "thesis": "Provides implementation specifications for binary admissibility gates in autonomous agent execution pipelines.",
    "date": "November 11, 2026",
    "relatedConceptIds": [
      "deterministic-governance",
      "agent-kill-switch",
      "runtime-vs-alignment",
      "ai-governance",
      "prompt-injection",
      "ai-compliance",
      "ai-security"
    ],
    "relatedGlossarySlugs": [
      "deterministic-governance",
      "agentic-kill-switch"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "prompt-injection-sandbox",
      "agentic-drift-matrix"
    ],
    "companionHref": "/blog/is-anything-standing-between-your-ai-agent-and-your-database"
  },
  {
    "id": "beehiiv-the-full-week-in-ai-what-actually-changed",
    "title": "The Full Week in AI: Moving Beyond Text Generation",
    "url": "https://theaieconomist.beehiiv.com/p/the-full-week-in-ai-what-actually-changed",
    "publisher": "Beehiiv",
    "domain": "AI Economics",
    "type": "Executable",
    "date": "October 9, 2026",
    "thesis": "ChatGPT turns answers into interactive tools, Claude ships live dashboards, and frontier model labs shift from chat text toward executable workflows. Cuts through weekly release noise to identify which software updates actually change unit margins and team workflows.",
    "relatedConceptIds": [
      "ai-hype-cycle-exhaustion",
      "frontier-model-economics",
      "ai-unit-economics"
    ],
    "relatedGlossarySlugs": [
      "ai-hype-cycle-exhaustion",
      "ai-unit-economics"
    ],
    "relatedFrameworkSlugs": [
      "economics"
    ],
    "relatedToolIds": [
      "aueb",
      "ai-feature-margin"
    ]
  },
  {
    "id": "cio-audited-award-winning-ai-project-cloud-bill",
    "title": "I Audited an Award-Winning AI Project. The Case Study Left Out the Cloud Bill",
    "url": "https://www.cio.com/article/4232005/i-audited-an-award-winning-ai-project-the-case-study-left-out-the-cloud-bill.html",
    "publisher": "CIO.com",
    "domain": "AI Economics",
    "type": "Executable",
    "date": "October 8, 2026",
    "thesis": "An empirical operational audit of an industry award-winning automated contract onboarding pipeline that replaced an $0.80 clerical task with a $12 to $14 consumption-based automated workflow. While the pilot hid costs under a central innovation fund and celebrated 90% turnaround time reductions, live production revealed a 40% exception failure rate where human specialists took 10 minutes (twice as long as manual baseline) to resolve ambiguities, forcing the enterprise to pay both cloud infrastructure consumption and supervisory payroll.",
    "editorsPick": true,
    "relatedConceptIds": [
      "consumption-meter-trap",
      "synthetic-cogs",
      "ai-volatility-tax",
      "supervisory-review-queue",
      "the-transaction-that-succeeds"
    ],
    "relatedGlossarySlugs": [
      "consumption-meter-trap",
      "synthetic-cogs",
      "exception-queue-penalty",
      "supervisory-review-queue"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "product-economics"
    ],
    "relatedToolIds": [
      "ai-feature-margin",
      "ai-unit-economics-audit",
      "aueb",
      "pdi"
    ],
    "relatedCaseStudyIds": [
      "runtime-concurrency-failures",
      "spec-driven-enterprise-rewrite"
    ],
    "companionHref": "/blog/audited-award-winning-ai-project-cloud-bill"
  },
  {
    "id": "beehiiv-ai-founder-post-mortem-3-failed-builds",
    "title": "AI Founder Post-Mortem: 3 Failed Builds and Lessons Learned",
    "url": "https://theaieconomist.beehiiv.com/p/ai-founder-post-mortem-3-failed-builds-and-lessons-learned",
    "publisher": "Beehiiv",
    "domain": "AI Governance",
    "type": "Executable",
    "date": "September 25, 2026",
    "thesis": "A candid technical post-mortem across three shelved AI prototypes covering why LLM-as-a-judge prompt guardrails fail under distribution shift, how unconstrained IDE chat creates context decay, and why shared governance engines beat standalone app monoliths.",
    "relatedConceptIds": [
      "probabilistic-supervision-failure",
      "platform-engine-leverage",
      "deterministic-execution-control"
    ],
    "relatedGlossarySlugs": [
      "probabilistic-supervision-failure",
      "deterministic-execution-control"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance"
    ],
    "relatedToolIds": [
      "mcp-security-auditor",
      "pdi"
    ],
    "companionHref": "/articles/things-i-got-wrong-founders-post-mortem"
  },
  {
    "id": "builtin-claude-code-vs-gemini-spark",
    "title": "Claude Code vs. Gemini Spark: How Do They Compare?",
    "url": "https://builtin.com/articles/claude-code-vs-google-gemini-spark",
    "publisher": "Built In",
    "domain": "AI Governance",
    "type": "Executable",
    "date": "September 23, 2026",
    "thesis": "Claude Code won the terminal through active human presence and localized error feedback loops, while Gemini Spark bets on remote background persistence across office apps and external MCP connectors. However, persistence is not authority: extending execution duration without strict write boundaries allows flawed assumptions to silently corrupt shared systems. Because explainability is not recoverability, unmonitored background agents turn operators into forensic auditors, proving that an autonomous agent's true metric is not how long it works without you, but how much authority you give it when you are away.",
    "editorsPick": false,
    "relatedConceptIds": [
      "persistence-vs-authority",
      "explainability-vs-recoverability",
      "deterministic-execution-control"
    ],
    "relatedGlossarySlugs": [
      "persistence-vs-authority",
      "explainability-vs-recoverability",
      "state-drift-in-persistent-agents",
      "systems-governor",
      "deterministic-execution-control"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "runtime-governance",
      "prompt-injection-sandbox",
      "mcp-security-auditor",
      "pdi"
    ],
    "relatedCaseStudyIds": [
      "cursor-to-antigravity-startup-governance",
      "exogram-inference-dividend-optimization"
    ],
    "relatedCurriculumTrackIds": [
      "agentic-governance",
      "engineering-economics",
      "agentic-engineering"
    ],
    "companionHref": "/articles/claude-code-vs-gemini-spark"
  },
  {
    "id": "cio-your-ai-agent-made-the-decision-company-owns-the-risk",
    "title": "Your AI Agent May Have Made the Decision, but Your Company Owns the Risk",
    "url": "https://www.cio.com/article/4223955/your-ai-agent-may-have-made-the-decision-but-your-company-owns-the-risk.html",
    "publisher": "CIO.com",
    "domain": "AI Governance",
    "type": "Evergreen",
    "date": "September 21, 2026",
    "thesis": "With Gartner predicting 40% of enterprise applications embedding AI agents by end of 2026 and 40% being decommissioned by 2027 due to post-incident governance gaps, organizations face an insidious new failure mode: the transaction that succeeds. While operations dashboards glow green with 240-millisecond response times, automated agents silently violate corporate procurement limits, accounting rules, and customer credit policies. Because monitoring is not authorization, enterprises must separate system health from business permissioning across four pillars (Monitoring, Auditability, Authorization, Accountability) and establish external policy firewalls before autonomous software commits corporate capital.",
    "editorsPick": false,
    "relatedConceptIds": [
      "the-transaction-that-succeeds",
      "systems-governor",
      "ai-liability-gradient",
      "deterministic-execution-control"
    ],
    "relatedGlossarySlugs": [
      "the-transaction-that-succeeds",
      "four-pillars-of-agent-governance",
      "enterprise-governance-vacuum",
      "systems-governor",
      "ai-liability-gradient"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "board-risk-scorecard",
      "mcp-security-auditor",
      "prompt-injection-sandbox",
      "aueb"
    ],
    "relatedCaseStudyIds": [
      "cursor-to-antigravity-startup-governance",
      "runtime-concurrency-failures"
    ],
    "relatedCurriculumTrackIds": [
      "agentic-governance",
      "ai-product-economics",
      "engineering-economics"
    ],
    "companionHref": "/articles/ai-agents-enterprise-governance-risks"
  },
  {
    "id": "beehiiv-the-ai-economist-product-strategy-when-build-costs-drop",
    "title": "The AI Economist: Product Strategy When Build Costs Drop",
    "url": "https://theaieconomist.beehiiv.com/p/the-ai-economist-product-strategy-when-build-costs-drop-282c",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "date": "September 18, 2026",
    "thesis": "When AI drives the marginal cost of writing code toward zero, backlog management stops being the primary bottleneck. Product leaders must pivot from sprint velocity to uncertainty reduction, feature-level gross margins, and disciplined capital allocation.",
    "relatedConceptIds": [
      "product-economist",
      "inference-economics"
    ],
    "relatedGlossarySlugs": [
      "product-economist",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "economics"
    ],
    "relatedToolIds": [
      "pdi",
      "aueb"
    ],
    "companionHref": "/blog/the-ai-economist-product-strategy-when-build-costs-drop"
  },
  {
    "id": "linkedin-things-i-got-wrong-founders-post-mortem",
    "title": "Things I Got Wrong: A Founder's Post-Mortem on Building AI Products",
    "url": "https://www.linkedin.com/pulse/things-i-got-wrong-founders-post-mortem-building-ai-products-ewing-gr10c/",
    "publisher": "LinkedIn",
    "domain": "AI Governance",
    "type": "Executable",
    "date": "September 14, 2026",
    "thesis": "Examining early AI product failures reveals three operational misconceptions: assuming evaluator models can govern worker models, believing vibe coding replaces software architecture, and building isolated application monoliths. Evaluator models fail identically to worker models under distribution shift because probabilistic systems cannot police probabilistic systems. Real architectural resilience requires non-AI deterministic execution gates, strict system rules, and shared runtime platforms like Exogram that amortize infrastructure overhead.",
    "editorsPick": false,
    "relatedConceptIds": [
      "probabilistic-supervision-failure",
      "platform-engine-leverage",
      "assumption-invalidation-loops",
      "deterministic-execution-control",
      "systems-governor",
      "vibe-coding"
    ],
    "relatedGlossarySlugs": [
      "probabilistic-supervision-failure",
      "platform-engine-leverage",
      "assumption-invalidation-loops",
      "deterministic-execution-control",
      "systems-governor",
      "vibe-coding"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "prompt-injection-sandbox",
      "pdi",
      "runtime-governance",
      "aueb"
    ],
    "relatedCaseStudyIds": [
      "cursor-to-antigravity-startup-governance",
      "exogram-inference-dividend-optimization"
    ],
    "relatedCurriculumTrackIds": [
      "agentic-governance",
      "agentic-engineering",
      "engineering-economics"
    ]
  },
  {
    "id": "beehiiv-solving-ai-engineering-bottlenecks-a-leadership-guide",
    "title": "Solving AI Engineering Bottlenecks: A Leadership Guide",
    "url": "https://theaieconomist.beehiiv.com/p/solving-ai-engineering-bottlenecks-a-leadership-guide",
    "publisher": "Beehiiv",
    "domain": "Engineering Leadership",
    "type": "Executable",
    "date": "September 11, 2026",
    "thesis": "Deploying AI coding tools shifts engineering bottlenecks from writing syntax to pull-request review queues and architectural verification. Outlines concrete delivery metrics, review-load caps, and deterministic CI gates that protect senior engineer capacity.",
    "relatedConceptIds": [
      "supervisory-review-queue",
      "ai-coding-tool-economics"
    ],
    "relatedGlossarySlugs": [
      "supervisory-review-queue",
      "review-debt"
    ],
    "relatedFrameworkSlugs": [
      "macro-coding-governance"
    ],
    "relatedToolIds": [
      "code-review-bottleneck-calc",
      "copilot-roi"
    ],
    "companionHref": "/compare/why-ai-pr-review-time-is-exploding"
  },
  {
    "id": "beehiiv-software-factory-running-24-7",
    "title": "The Software Factory Is Running 24/7 (And Nobody Wants the Output)",
    "url": "https://theaieconomist.beehiiv.com/p/the-software-factory-is-running-24-7-and-nobody-wants-the-output-c01a",
    "publisher": "Beehiiv",
    "domain": "Software Economics",
    "type": "Executable",
    "date": "September 9, 2026",
    "thesis": "When foundational models become hyper-cheap and agentic tools run mouse and keyboard actions 24/7, code generation outpaces human review capacity by orders of magnitude. The inflation-deflation loop floods companies with synthetic work that nobody requested, shifting true enterprise value from feature production to ruthless deprecation, product discovery, and human boundary control.",
    "editorsPick": false,
    "relatedConceptIds": [
      "software-factory-overproduction",
      "engineering-bottleneck-illusion",
      "failure-cost-asymmetry",
      "vibe-coding-debt",
      "product-economist",
      "supervisory-review-queue"
    ],
    "relatedGlossarySlugs": [
      "software-factory-overproduction",
      "review-debt",
      "cleanup-time-metric",
      "failure-cost-asymmetry"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "code-review-bottleneck-calc",
      "copilot-roi",
      "pdi"
    ],
    "relatedCaseStudyIds": [
      "cursor-to-antigravity-startup-governance",
      "runtime-concurrency-failures"
    ],
    "relatedCurriculumTrackIds": [
      "agentic-engineering",
      "engineering-economics",
      "product-economics"
    ]
  },
  {
    "id": "linkedin-ai-hype-cycle-exhausting",
    "title": "The AI Hype Cycle Is Exhausting",
    "url": "https://www.linkedin.com/pulse/ai-hype-cycle-exhausting-richard-ewing-3bdic/",
    "publisher": "LinkedIn",
    "domain": "AI Economics",
    "type": "Executable",
    "date": "September 7, 2026",
    "thesis": "Ninety percent of weekly AI release announcements and model benchmark wars are distracting noise for real-world businesses. Operators maximize economic returns by avoiding the fragmented micro-SaaS subscription trap, treating AI as a junior clerk with the Interview Protocol, scheduling heavy compute to overnight batch queues, and formatting service offerings for direct quotation by AI answer engines rather than gaming dead ten-blue-links SEO.",
    "editorsPick": false,
    "relatedConceptIds": [
      "ai-hype-cycle-exhaustion",
      "rented-intelligence-vs-owned-capital",
      "ai-volatility-tax",
      "product-economist",
      "non-dilutive-infrastructure-capital"
    ],
    "relatedGlossarySlugs": [
      "ai-hype-cycle-exhaustion",
      "software-subscription-trap",
      "interview-protocol",
      "vendor-neutral-control-gateway"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "aueb",
      "copilot-roi",
      "slm-vs-api"
    ],
    "relatedCaseStudyIds": [
      "cursor-to-antigravity-startup-governance",
      "exogram-inference-dividend-optimization"
    ],
    "relatedCurriculumTrackIds": [
      "ai-economics",
      "engineering-economics",
      "cloud-finops"
    ]
  },
  {
    "id": "beehiiv-bootstrappers-cloud-credit-playbook",
    "title": "The Bootstrapper's Cloud Credit Playbook",
    "url": "https://theaieconomist.beehiiv.com/p/the-bootstrapper-s-cloud-credit-playbook",
    "publisher": "Beehiiv",
    "domain": "AI Economics",
    "type": "Executable",
    "date": "September 4, 2026",
    "thesis": "When building software as a solo founder, cash flow preservation is everything. How systematic execution across AWS Activate, Google for Startups Cloud, and Microsoft Founders Hub secures $100,000+ in non-dilutive infrastructure capital, eliminates first-year cloud overhead, and captures authoritative domain backlinks while executing defensive domain acquisition.",
    "editorsPick": false,
    "relatedConceptIds": [
      "non-dilutive-infrastructure-capital",
      "rented-intelligence-vs-owned-capital",
      "ai-volatility-tax",
      "product-economist",
      "ai-cogs"
    ],
    "relatedGlossarySlugs": [
      "non-dilutive-infrastructure-use",
      "defensive-domain-architecture",
      "synthetic-cogs",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "aueb",
      "pdi",
      "aper"
    ],
    "relatedCaseStudyIds": [
      "cursor-to-antigravity-startup-governance",
      "runtime-concurrency-failures"
    ],
    "relatedCurriculumTrackIds": [
      "cloud-finops",
      "engineering-economics",
      "rd-capital-management"
    ]
  },
  {
    "id": "linkedin-engineering-bottleneck-illusion",
    "title": "The Engineering Bottleneck Illusion: What Copilot Adoption Taught Us",
    "url": "https://www.linkedin.com/pulse/engineering-bottleneck-illusion-what-copilot-adoption-richard-ewing-f5qhc/",
    "publisher": "LinkedIn",
    "domain": "Software Economics",
    "type": "Executable",
    "date": "September 3, 2026",
    "thesis": "Typing code was never the primary constraint in software engineering. When enterprises deploy AI coding assistants like GitHub Copilot, they do not eliminate system bottlenecks, but shift them downstream into code review traffic jams, security and architectural drift, and staging validation delays. To capture real economic ROI, engineering leaders must measure deployment lead time, review cycle time, and defect escape rate, bounded by automated runtime allowlists and deterministic state checks.",
    "relatedConceptIds": [
      "ai-coding-tool-economics",
      "failure-cost-asymmetry",
      "execution-harness-parity",
      "cleanup-time-metric",
      "four-laws-probabilistic-software",
      "vibe-coding-debt",
      "deterministic-execution-control"
    ],
    "relatedGlossarySlugs": [
      "engineering-bottleneck-illusion",
      "cleanup-time-metric",
      "failure-cost-asymmetry",
      "execution-harness-parity",
      "vibe-coding"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "copilot-roi",
      "aper",
      "pdi"
    ],
    "relatedCaseStudyIds": [
      "cursor-to-antigravity-startup-governance",
      "runtime-concurrency-failures"
    ],
    "relatedCurriculumTrackIds": [
      "engineering-economics",
      "agentic-engineering",
      "ai-economics"
    ]
  },
  {
    "id": "builtin-who-governs-ai-agent",
    "title": "Who's Actually Responsible for Your AI Agents?",
    "url": "https://builtin.com/articles/who-governs-ai-agent",
    "publisher": "Built In",
    "domain": "AI Governance",
    "type": "Executable",
    "date": "September 2, 2026",
    "thesis": "Deploying autonomous AI agents creates dangerous enterprise risk gaps as existing roles (CISO, VP of Engineering, CPO, Legal) fail to govern non-deterministic systems. Organizations must install a dedicated Systems Governor who owns the deterministic boundary between inference and execution, maintains permission allowlists, sets state integrity thresholds, oversees cryptographic audit ledgers, and translates technical agent error rates into financial liability metrics.",
    "relatedConceptIds": [
      "systems-governor",
      "deterministic-governance",
      "agent-kill-switch",
      "ai-liability-gradient",
      "shadow-delegation",
      "persistence-vs-authority",
      "ai-governance",
      "four-tiers-of-autonomy"
    ],
    "relatedGlossarySlugs": [
      "systems-governor",
      "deterministic-execution-control",
      "admissibility-allowlist",
      "state-integrity-check",
      "cryptographic-audit-ledger",
      "ai-liability-gradient",
      "shadow-delegation"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "runtime-governance",
      "shadow-ai",
      "prompt-injection-sandbox"
    ],
    "relatedCaseStudyIds": [
      "unauthorized-crm-retention-discount",
      "runtime-concurrency-failures"
    ],
    "relatedCurriculumTrackIds": [
      "ai-governance",
      "agent-governance"
    ],
    "companionHref": "/articles/who-governs-ai-agent"
  },
  {
    "id": "cio-bedrock-vertex-build-it-yourself",
    "title": "Bedrock, Vertex or Build It Yourself: The AI Infrastructure Decision Most CIOs Get Backwards",
    "url": "https://www.cio.com/article/4215347/bedrock-vertex-or-build-it-yourself-the-ai-infrastructure-decision-most-cios-get-backwards.html",
    "publisher": "CIO.com",
    "domain": "AI Economics",
    "type": "Executable",
    "date": "August 31, 2026",
    "thesis": "Raw computational intelligence is a rented utility overhead; proprietary corporate context is owned enterprise capital. Never tie the permanent location of corporate capital to the temporary rental location of a utility. To avoid vendor capture and data entanglement across AWS Bedrock, Google Vertex, and proprietary stacks, CIOs must deploy vendor-neutral internal gateways enforcing cost-optimized task routing, centralized data protection, and instant supplier portability.",
    "relatedConceptIds": [
      "inference-economics",
      "ai-unit-economics",
      "model-right-sizing",
      "ai-finops",
      "ai-economics",
      "cost-of-predictivity",
      "semantic-caching",
      "ai-volatility-tax"
    ],
    "relatedGlossarySlugs": [
      "variable-compute-cost",
      "excess-capability",
      "hardware-deflation-illusion",
      "feature-level-finops",
      "synthetic-cogs",
      "inference-dividend-cascade"
    ],
    "relatedFrameworkSlugs": [
      "inference-dividend-cascade",
      "runtime-governance"
    ],
    "relatedToolIds": [
      "aueb",
      "slm-vs-api",
      "cloud-repatriation"
    ],
    "relatedCaseStudyIds": [
      "saas-cost-collapse",
      "exogram-inference-dividend-optimization"
    ],
    "relatedCurriculumTrackIds": [
      "cloud-finops",
      "ai-economics",
      "engineering-economics"
    ],
    "companionHref": "/articles/bedrock-vertex-or-build-it-yourself"
  },
  {
    "id": "beehiiv-the-1-person-ai-blueprint-automate-80-percent-workload",
    "title": "The 1-Person AI Blueprint: How to Automate 80% of Your Workload",
    "url": "https://theaieconomist.beehiiv.com/p/the-1-person-ai-blueprint-how-to-automate-80-of-your-workload",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Executable",
    "date": "August 31, 2026",
    "thesis": "Four practical, zero-code workflow automations and structured operator prompts that reclaim 10+ hours a week of repetitive admin and research work without falling into expensive micro-SaaS subscription sprawl.",
    "relatedConceptIds": [
      "ai-hype-cycle-exhaustion",
      "double-diamond-career-trajectory"
    ],
    "relatedGlossarySlugs": [
      "software-subscription-trap",
      "interview-protocol"
    ],
    "relatedFrameworkSlugs": [
      "product"
    ],
    "relatedToolIds": [
      "automation-cost-calculator",
      "career-pathing"
    ]
  },
  {
    "id": "beehiiv-cursor-vs-google-antigravity-production-ai",
    "title": "Cursor vs Google Antigravity for Production AI Building",
    "url": "https://theaieconomist.beehiiv.com/p/cursor-vs-google-antigravity-for-production-ai-building-278a",
    "publisher": "Beehiiv",
    "domain": "Software Economics",
    "type": "Executable",
    "date": "August 28, 2026",
    "thesis": "Examining the operational shift from unconstrained conversational AI coding assistants (like Early Cursor) to structured development environments (Google Antigravity). By enforcing immutable root rule files, modular step-by-step execution, and terminal-level zero-trust type verification, context loss incidents dropped by over 90% and debugging overhead was reduced from hours to minutes during the production engineering of Exogram.ai and CareerWin.ai.",
    "relatedConceptIds": [
      "ai-coding-tool-economics",
      "vibe-coding",
      "spec-driven-development",
      "deterministic-governance",
      "persistence-vs-authority",
      "systems-governor",
      "context-rot",
      "four-laws-probabilistic-software",
      "negative-carry-code-crisis",
      "prompt-engineering"
    ],
    "relatedGlossarySlugs": [
      "macro-coding",
      "pr-review-gridlock",
      "executable-specification",
      "human-compiler-syndrome",
      "autonomous-agent-readiness-index",
      "spec-driven-agent-execution",
      "zero-trust-type-gate",
      "agentic-drift-constant",
      "systems-governor",
      "vibe-coding",
      "deterministic-governance",
      "negative-carry-code-crisis"
    ],
    "relatedFrameworkSlugs": [
      "macro-coding-governance",
      "agentic-control-plane",
      "runtime-governance"
    ],
    "relatedToolIds": [
      "spec-quality-scorecard",
      "code-review-bottleneck-calc",
      "aari",
      "negative-carry-code-auditor",
      "copilot-roi",
      "aueb",
      "pdi"
    ],
    "relatedCaseStudyIds": [
      "spec-driven-enterprise-rewrite",
      "pr-review-gridlock-accessed",
      "cursor-to-antigravity-startup-governance",
      "agentic-drift-monorepo-incident",
      "careerwin-intelligence-platform",
      "runtime-concurrency-failures"
    ],
    "relatedCurriculumTrackIds": [
      "engineering-economics",
      "ai-governance",
      "track-19-agent-architecture"
    ]
  },
  {
    "id": "builtin-meta-muse-code-comparison",
    "title": "How Does Meta's Muse Code Compare to Other AI Coding Tools?",
    "url": "https://builtin.com/articles/meta-muse-code-comparison",
    "publisher": "Built In",
    "domain": "Software Economics",
    "type": "Executable",
    "editorsPick": true,
    "date": "August 26, 2026",
    "thesis": "Evaluating Meta Muse Code against Cursor, Claude Code, and Google Antigravity reveals that multi-agent concurrency breaks down at the runtime layer. While Git worktrees isolate file diffs, systems still collide on shared port bindings, database transaction locks, and environment state. Developer ROI is maximized not by autocomplete speed, but by autonomous verification loops and making failure cheap to roll back.",
    "relatedConceptIds": [
      "ai-coding-tool-economics",
      "vibe-coding",
      "persistence-vs-authority",
      "deterministic-governance",
      "negative-carry-code-crisis",
      "systems-governor",
      "four-laws-probabilistic-software",
      "spec-driven-development"
    ],
    "relatedGlossarySlugs": [
      "systems-governor",
      "vibe-coding",
      "deterministic-governance",
      "negative-carry-code-crisis"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "macro-coding-governance"
    ],
    "relatedToolIds": [
      "copilot-roi",
      "aueb",
      "pdi"
    ],
    "relatedCaseStudyIds": [
      "runtime-concurrency-failures",
      "careerwin-intelligence-platform"
    ],
    "relatedCurriculumTrackIds": [
      "engineering-economics",
      "ai-governance"
    ],
    "companionHref": "/blog/meta-muse-code-comparison"
  },
  {
    "id": "beehiiv-ai-coding-tool-battle-beyond-code",
    "title": "The AI Coding Tool Battle Is Moving Somewhere More Important Than Code",
    "url": "https://theaieconomist.beehiiv.com/p/the-ai-coding-tool-battle-is-moving-somewhere-more-important-than-code",
    "publisher": "Beehiiv",
    "domain": "Software Economics",
    "type": "Executable",
    "date": "August 24, 2026",
    "thesis": "As foundation models become hot-swappable commodities (exemplified by GitHub retiring six older Copilot models), developer tool competition shifts to the surrounding execution harness. The true economic value of an AI coding platform is defined by environment pre-provisioning, recovery mechanisms, and making failure cheap rather than raw autocomplete benchmark velocity.",
    "relatedConceptIds": [
      "ai-coding-tool-economics",
      "vibe-coding",
      "persistence-vs-authority",
      "deterministic-governance",
      "negative-carry-code-crisis",
      "systems-governor",
      "four-laws-probabilistic-software",
      "spec-driven-development"
    ],
    "relatedGlossarySlugs": [
      "systems-governor",
      "vibe-coding",
      "deterministic-governance",
      "negative-carry-code-crisis"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "macro-coding-governance"
    ],
    "relatedToolIds": [
      "copilot-roi",
      "aueb",
      "pdi"
    ],
    "relatedCaseStudyIds": [
      "runtime-concurrency-failures",
      "careerwin-intelligence-platform"
    ],
    "relatedCurriculumTrackIds": [
      "engineering-economics",
      "ai-governance"
    ]
  },
  {
    "id": "linkedin-most-companies-shouldnt-be-using-autonomous-coding-agents-yet",
    "title": "Most Companies Shouldn’t Be Using Autonomous Coding Agents Yet",
    "url": "https://www.linkedin.com/pulse/most-companies-should-using-autonomous-coding-agents-yet-ewing-lanhc/",
    "publisher": "LinkedIn",
    "domain": "Software Economics",
    "type": "Executable",
    "date": "August 24, 2026",
    "thesis": "The technology is getting ahead of the environments we are putting it in. Autonomous coding agents operating in shared environments create investigation and cleanup bottlenecks that erase productivity. Before increasing agent autonomy, engineering teams must establish strict boundary controls, autonomous verification loops, and failure recovery harnesses.",
    "relatedConceptIds": [
      "ai-coding-tool-economics",
      "vibe-coding",
      "persistence-vs-authority",
      "deterministic-governance",
      "negative-carry-code-crisis",
      "systems-governor",
      "four-laws-probabilistic-software",
      "spec-driven-development"
    ],
    "relatedGlossarySlugs": [
      "macro-coding",
      "pr-review-gridlock",
      "tool-poisoning-attack",
      "shadow-mcp",
      "autonomous-agent-readiness-index",
      "systems-governor",
      "vibe-coding",
      "deterministic-governance",
      "negative-carry-code-crisis"
    ],
    "relatedFrameworkSlugs": [
      "mcp-zero-trust-gateway",
      "macro-coding-governance",
      "agentic-control-plane",
      "runtime-governance"
    ],
    "relatedToolIds": [
      "mcp-security-auditor",
      "code-review-bottleneck-calc",
      "aari",
      "copilot-roi",
      "aueb",
      "pdi"
    ],
    "relatedCaseStudyIds": [
      "mcp-tool-poisoning-data-breach",
      "pr-review-gridlock-accessed",
      "runtime-concurrency-failures",
      "careerwin-intelligence-platform"
    ],
    "relatedCurriculumTrackIds": [
      "engineering-economics",
      "ai-governance"
    ]
  },
  {
    "id": "beehiiv-how-context-engines-power-ai-career-intelligence",
    "title": "How Context Engines Power AI Career Intelligence",
    "url": "https://theaieconomist.beehiiv.com/p/how-context-engines-power-ai-career-intelligence",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Executable",
    "date": "August 21, 2026",
    "thesis": "Stateless prompt wrappers fail in career workflows due to context loss and lack of persistent memory. CareerWin.ai implements structured context schemas, metadata preservation, and relational database state to replace static PDF resumes with dynamic career operating systems.",
    "relatedConceptIds": [
      "context-rot",
      "deterministic-governance",
      "systems-governor",
      "double-diamond-career-trajectory",
      "four-tiers-of-autonomy",
      "vibe-coding"
    ],
    "relatedGlossarySlugs": [
      "systems-governor",
      "vibe-coding"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance"
    ],
    "relatedToolIds": [
      "career-pathing",
      "copilot-roi",
      "pdi"
    ],
    "relatedCaseStudyIds": [
      "careerwin-intelligence-platform"
    ],
    "relatedCurriculumTrackIds": [
      "engineering-economics"
    ]
  },
  {
    "id": "linkedin-ai-economist-leading-product-strategy-zero-cost",
    "title": "The AI Economist: Leading Product Strategy When Build Costs Approach Zero",
    "url": "https://www.linkedin.com/pulse/ai-economist-leading-product-strategy-when-build-costs-richard-ewing-x5bic",
    "publisher": "LinkedIn",
    "domain": "Product Leadership",
    "type": "Executable",
    "date": "August 20, 2026",
    "thesis": "When generative AI collapses the cost of writing software toward zero, developer bandwidth ceases to be the constraint. The product bottleneck shifts from managing backlog velocity to managing uncertainty, evaluating system architecture efficiency, and preserving unit margins as a Product Economist.",
    "relatedConceptIds": [
      "product-economist",
      "ai-economics",
      "product-management",
      "ten-man-parity",
      "ai-coding-tool-economics",
      "ai-volatility-tax",
      "coordination-tax",
      "four-tiers-of-autonomy"
    ],
    "relatedGlossarySlugs": [
      "product-economist",
      "product-debt-index",
      "feature-bloat-calculus",
      "synthetic-cogs",
      "inference-economics"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "product"
    ],
    "relatedToolIds": [
      "pdi",
      "aueb",
      "slm-vs-api"
    ],
    "relatedCaseStudyIds": [
      "saas-cost-collapse"
    ],
    "relatedCurriculumTrackIds": [
      "product-economics",
      "engineering-economics"
    ]
  },
  {
    "id": "linkedin-why-static-resumes-dead-career-operating-systems",
    "title": "Why Static Resumes Are Dead: The Shift to Career Operating Systems",
    "url": "https://www.linkedin.com/pulse/why-static-resumes-dead-shift-career-operating-systems-richard-ewing-iui1c",
    "publisher": "LinkedIn",
    "domain": "Career Economics",
    "type": "Executable",
    "date": "August 20, 2026",
    "thesis": "Static PDF resumes fail in an AI-native hiring market because they cannot capture real-time competency, verifiable problem-solving, or continuous architectural skill evolution. The market is shifting to dynamic Career Operating Systems (like CareerWin.ai) that transform flat career claims into live, verified talent intelligence.",
    "relatedConceptIds": [
      "double-diamond-career-trajectory",
      "four-tiers-of-autonomy",
      "systems-governor",
      "vibe-coding",
      "ten-man-parity"
    ],
    "relatedGlossarySlugs": [
      "systems-governor",
      "vibe-coding"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance"
    ],
    "relatedToolIds": [
      "career-pathing",
      "copilot-roi"
    ],
    "relatedCaseStudyIds": [
      "careerwin-intelligence-platform"
    ],
    "relatedCurriculumTrackIds": [
      "engineering-economics"
    ]
  },
  {
    "id": "builtin-ai-coding-tools-practical-evaluation",
    "title": "Cursor vs. Google Antigravity: Which Is Better to Build Your Startup?",
    "url": "https://builtin.com/articles/ai-coding-tools-practical-evaluation",
    "publisher": "Built In",
    "domain": "Software Economics",
    "type": "Executable",
    "date": "August 19, 2026",
    "thesis": "Transitioning from Cursor to Google Antigravity reveals that unconstrained AI coding tools break complex codebases and inflate token costs through recursive error loops. Enforcing static root rules, step-by-step execution, and decoupling syntax generation from runtime system state is essential for building production-tested applications like CareerWin.ai on Exogram.",
    "relatedConceptIds": [
      "ai-coding-tool-economics",
      "vibe-coding",
      "negative-carry-code-crisis",
      "deterministic-governance",
      "persistence-vs-authority",
      "spec-driven-development",
      "four-laws-probabilistic-software",
      "systems-governor",
      "ai-volatility-tax",
      "context-rot",
      "retry-inflation"
    ],
    "relatedGlossarySlugs": [
      "vibe-coding",
      "deterministic-governance",
      "negative-carry-code-crisis",
      "systems-governor"
    ],
    "relatedFrameworkSlugs": [
      "macro-coding-governance",
      "runtime-governance"
    ],
    "relatedToolIds": [
      "copilot-roi",
      "aueb",
      "pdi"
    ],
    "relatedCaseStudyIds": [
      "exogram-inference-dividend-optimization",
      "saas-cost-collapse"
    ],
    "relatedCurriculumTrackIds": [
      "engineering-economics",
      "ai-economics"
    ],
    "companionHref": "/articles/ai-coding-tools-practical-evaluation"
  },
  {
    "id": "linkedin-software-cost-zero-product-economist",
    "title": "When the Cost of Writing Software Approaches Zero, Traditional Product Management Frameworks Break Down",
    "url": "https://www.linkedin.com/in/richard-ewing-mba/",
    "publisher": "LinkedIn",
    "domain": "Product Leadership",
    "type": "Executable",
    "date": "August 17, 2026",
    "thesis": "When generative tools collapse the marginal cost of writing software toward zero, developer capacity ceases to be the constraint. The product bottleneck shifts from managing backlog velocity to managing uncertainty, evaluating system architecture efficiency, and preserving unit margins as a Product Economist.",
    "relatedConceptIds": [
      "product-economist",
      "ai-economics",
      "product-management",
      "coordination-tax",
      "inference-economics",
      "technical-insolvency",
      "complexity-tax",
      "evergreen-ratio"
    ],
    "relatedGlossarySlugs": [
      "product-economist",
      "product-debt-index",
      "feature-bloat-calculus",
      "synthetic-cogs",
      "inference-economics"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "product"
    ],
    "relatedToolIds": [
      "pdi",
      "aueb",
      "slm-vs-api"
    ],
    "relatedCaseStudyIds": [
      "saas-cost-collapse"
    ],
    "relatedCurriculumTrackIds": [
      "product-economics",
      "engineering-economics"
    ]
  },
  {
    "id": "beehiiv-how-to-reduce-llm-api-token-costs-in-production",
    "title": "How to Reduce LLM API Token Costs in Production",
    "url": "https://theaieconomist.beehiiv.com/p/how-to-reduce-llm-api-token-costs-in-production",
    "publisher": "Beehiiv",
    "domain": "AI Economics",
    "type": "Executable",
    "date": "August 14, 2026",
    "thesis": "Deploying semantic vector caching with cosine similarity thresholds (0.85-0.92) alongside edge regex pre-filtering cuts production LLM API token OpEx by 50%+ and reduces query latency to <20ms, protecting SaaS gross profit margins from linear token burn.",
    "relatedConceptIds": [
      "inference-dividend-model",
      "semantic-caching",
      "inference-economics",
      "ai-volatility-tax",
      "ai-margin-squeeze",
      "cost-of-predictivity",
      "ai-cost-optimization",
      "agentic-roi",
      "ai-coding-tool-economics",
      "margin-engineering",
      "aueb-framework",
      "ai-unit-economics",
      "ai-finops",
      "ai-economist"
    ],
    "relatedGlossarySlugs": [
      "inference-dividend-cascade",
      "synthetic-cogs",
      "ai-volatility-tax",
      "semantic-caching"
    ],
    "relatedFrameworkSlugs": [
      "inference-dividend-cascade",
      "runtime-governance"
    ],
    "relatedToolIds": [
      "aueb",
      "slm-vs-api",
      "agentic-token-simulator"
    ],
    "relatedCaseStudyIds": [
      "exogram-inference-dividend-optimization",
      "saas-cost-collapse"
    ],
    "relatedCurriculumTrackIds": [
      "ai-economics",
      "cloud-finops"
    ],
    "downstreamExternalSignalIds": [
      "sig-idm-02"
    ]
  },
  {
    "id": "cio-salesforce-sap-workflow-agents",
    "title": "Salesforce and SAP Are Putting AI Agents Inside Your Workflows. Who Tells Them No?",
    "url": "https://www.cio.com/article/4208746/salesforce-and-sap-are-putting-ai-agents-inside-your-workflows-who-tells-them-no.html",
    "publisher": "CIO.com",
    "domain": "AI Governance",
    "type": "Executable",
    "date": "August 13, 2026",
    "thesis": "Enterprise SaaS providers (Salesforce, SAP, Oracle) are embedding autonomous AI agents directly into transactional workflows with authority to issue refunds, alter contract terms, and spend corporate capital - creating a critical breakdown in corporate signing matrices and shadow delegation that bypasses internal executive approval controls.",
    "relatedConceptIds": [
      "shadow-delegation",
      "deterministic-governance",
      "agent-kill-switch",
      "shadow-ai",
      "ai-agent-sprawl",
      "persistence-vs-authority",
      "mcp-governance",
      "eaap-protocol",
      "shadow-ai-governance",
      "ai-liability-gradient"
    ],
    "relatedGlossarySlugs": [
      "shadow-delegation",
      "deterministic-governance",
      "agentic-kill-switch"
    ],
    "relatedFrameworkSlugs": [
      "agentic-control-plane",
      "runtime-governance"
    ],
    "relatedToolIds": [
      "runtime-governance",
      "shadow-ai"
    ],
    "relatedCaseStudyIds": [
      "unauthorized-crm-retention-discount"
    ],
    "relatedCurriculumTrackIds": [
      "agent-governance"
    ],
    "downstreamExternalSignalIds": [
      "sig-sd-01"
    ],
    "companionHref": "/articles/salesforce-sap-workflow-agents"
  },
  {
    "id": "linkedin-inference-dividend-model",
    "title": "How to Reduce LLM Costs in Production: The Inference Dividend Model",
    "url": "https://www.linkedin.com/pulse/how-reduce-llm-costs-production-inference-dividend-model-ewing-nwtgc/",
    "publisher": "LinkedIn",
    "domain": "AI Economics",
    "type": "Executable",
    "date": "August 13, 2026",
    "thesis": "Serving AI features with un-monitored model calls erodes traditional 80% SaaS gross margins into low-margin territory as user activity scales linearly with API token burn. Capturing the Inference Dividend through edge pre-validation, semantic intent caching, and task-based model tiering slashes token OpEx by over 50% while reducing cache response latencies under 20ms.",
    "relatedConceptIds": [
      "inference-dividend-model",
      "semantic-caching",
      "inference-economics",
      "ai-volatility-tax",
      "ai-margin-squeeze",
      "cost-of-predictivity",
      "ai-cost-optimization"
    ],
    "relatedGlossarySlugs": [
      "inference-dividend-cascade",
      "synthetic-cogs",
      "ai-volatility-tax",
      "semantic-caching"
    ],
    "relatedFrameworkSlugs": [
      "inference-dividend-cascade",
      "runtime-governance"
    ],
    "relatedToolIds": [
      "aueb",
      "slm-vs-api",
      "agentic-token-simulator"
    ],
    "relatedCaseStudyIds": [
      "exogram-inference-dividend-optimization",
      "saas-cost-collapse"
    ],
    "relatedCurriculumTrackIds": [
      "ai-economics",
      "cloud-finops"
    ],
    "downstreamExternalSignalIds": [
      "sig-idm-01",
      "sig-idm-03"
    ]
  },
  {
    "id": "linkedin-growth-cost-architecture",
    "title": "Growth Is Not Your Cost Problem  -  Your Architecture Is",
    "url": "https://www.linkedin.com/feed/update/urn:li:share:7487606608009814016/",
    "publisher": "LinkedIn",
    "domain": "AI Economics",
    "type": "Executable",
    "date": "August 10, 2026",
    "thesis": "Shrinking software margins during user base growth stem from underlying LLM architecture flaws, not growth itself. Placing semantic caching and sub-millisecond edge filtering in front of frontier models slashes runtime API spend by over 50% without quality degradation.",
    "relatedConceptIds": [
      "semantic-caching",
      "inference-economics",
      "ai-volatility-tax",
      "ai-margin-squeeze",
      "cost-of-predictivity",
      "ai-cost-optimization"
    ],
    "relatedGlossarySlugs": [
      "semantic-caching",
      "synthetic-cogs",
      "ai-volatility-tax"
    ],
    "relatedToolIds": [
      "aueb",
      "slm-vs-api"
    ],
    "relatedCaseStudyIds": [
      "saas-cost-collapse",
      "semantic-caching-edge-filtering"
    ],
    "relatedFrameworkSlugs": [
      "inference-dividend-cascade",
      "runtime-governance"
    ]
  },
  {
    "id": "beehiiv-prevent-context-loss",
    "title": "How to Prevent Memory Loss in AI Applications",
    "url": "https://theaieconomist.beehiiv.com/p/how-to-prevent-context-loss-in-ai-applications",
    "publisher": "Beehiiv",
    "domain": "AI Governance",
    "type": "Executable",
    "date": "August 7, 2026",
    "thesis": "Stop AI context decay and errors using a 3-tier memory structure, organized state summaries, and database state separation rather than expanding raw prompt context.",
    "relatedConceptIds": [
      "deterministic-governance",
      "ai-governance",
      "context-rot",
      "inference-economics",
      "retrieval-augmented-generation",
      "context-engineering"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ]
  },
  {
    "id": "beehiiv-claude-search-tool-zero-adoption",
    "title": "Claude Search Fails: Prompting Kills Adoption",
    "url": "https://theaieconomist.beehiiv.com/p/claude-search-tool-zero-adoption",
    "publisher": "Beehiiv",
    "domain": "AI Governance",
    "type": "Executable",
    "date": "August 6, 2026",
    "thesis": "Why relying purely on prompt instructions for search tools causes enterprise adoption to plummet, and how deterministic tool-execution boundaries solve user friction.",
    "relatedConceptIds": [
      "deterministic-governance",
      "ai-governance",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ]
  },
  {
    "id": "linkedin-bigger-memory-window-confused-worker-inbox",
    "title": "Giving an AI a bigger memory window is like giving a confused worker a bigger inbox.",
    "url": "https://www.linkedin.com/in/richard-ewing-mba/",
    "publisher": "LinkedIn",
    "domain": "AI Governance",
    "type": "Executable",
    "date": "August 6, 2026",
    "thesis": "Expanding an AI agent’s context window without structured indexing creates cognitive clutter rather than intelligence. True operational velocity requires deterministic context filtering over raw token expansion.",
    "relatedConceptIds": [
      "deterministic-governance",
      "ai-governance",
      "context-rot",
      "ai-volatility-tax",
      "retrieval-augmented-generation",
      "context-engineering"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ]
  },
  {
    "id": "linkedin-context-window-clutter",
    "title": "More Memory Creates Clutter: Why 1M-Token Context Windows Break AI Agents",
    "url": "https://www.linkedin.com/in/richard-ewing-mba/",
    "publisher": "LinkedIn",
    "domain": "AI Governance",
    "type": "Executable",
    "date": "August 3, 2026",
    "thesis": "Giving an AI agent a massive unformatted context window creates informational clutter rather than intelligence; performance requires database-managed structured filing over raw memory capacity.",
    "relatedConceptIds": [
      "deterministic-governance",
      "ai-governance",
      "ai-agents",
      "context-engineering"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ]
  },
  {
    "id": "beehiiv-p-and-l-is-new-feature",
    "title": "P&L Is the New Feature: Why Product Managers Must Own the Numbers",
    "url": "https://theaieconomist.beehiiv.com/p/p-and-l-is-the-new-feature",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Executable",
    "thesis": "Shifts product management measurement from feature delivery to P&L contribution ownership.",
    "date": "August 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus",
      "ai-economics",
      "dora-financial-translation"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-outcomes-over-solutions",
    "title": "Outcomes Over Solutions: The Shift Product Teams Must Make",
    "url": "https://theaieconomist.beehiiv.com/p/outcomes-over-solutions",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Structural realignment from solution shipping to outcome measurement in product organizations.",
    "date": "August 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-jobs-to-be-done",
    "title": "Jobs to Be Done: The Framework That Actually Works",
    "url": "https://theaieconomist.beehiiv.com/p/jobs-to-be-done",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Executable",
    "thesis": "Operational application of JTBD theory for feature prioritization and roadmap construction.",
    "date": "August 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-canonical-document",
    "title": "The Canonical Document: Write It Once, Align Forever",
    "url": "https://theaieconomist.beehiiv.com/p/the-canonical-document",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Executable",
    "thesis": "Single-source-of-truth documentation as a coordination cost elimination strategy.",
    "date": "August 2026",
    "relatedConceptIds": [
      "coordination-tax",
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-north-star-lie",
    "title": "The North Star Lie: Why Your Metric Is Misleading You",
    "url": "https://theaieconomist.beehiiv.com/p/the-north-star-lie",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "How single North Star metrics create perverse incentives and obscure the real economic signals.",
    "date": "August 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-mvp-vs-mlp",
    "title": "The MVP vs. MLP Mindset: Why Minimum Isn't Enough",
    "url": "https://theaieconomist.beehiiv.com/p/the-mvp-vs-mlp-mindset",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Why Minimum Lovable Product thinking produces better unit economics than Minimum Viable Product iteration.",
    "date": "August 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-stop-showing-ceo-roadmap",
    "title": "Stop Showing Your CEO a Roadmap  -  Show Them a P&L",
    "url": "https://theaieconomist.beehiiv.com/p/stop-showing-your-ceo-a-roadmap",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Executable",
    "thesis": "Translates feature-centric roadmaps into financial contribution models for executive audiences.",
    "date": "August 2026",
    "relatedConceptIds": [
      "coordination-tax",
      "product-economist",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-reject-90-inbound",
    "title": "I Reject 90% of Inbound Requests  -  Here's My Decision Framework",
    "url": "https://theaieconomist.beehiiv.com/p/i-reject-90-of-inbound-requests",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Executable",
    "thesis": "Systematic prioritization framework for filtering feature requests against P&L impact thresholds.",
    "date": "August 2026",
    "relatedConceptIds": [
      "coordination-tax",
      "product-economist",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-ai-strategy-burning-cash",
    "title": "Your AI Strategy Is Burning Cash  -  Here's Why",
    "url": "https://theaieconomist.beehiiv.com/p/your-ai-strategy-is-burning-cash",
    "publisher": "Beehiiv",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Diagnoses the structural cost drivers behind enterprise AI implementations that consume capital without generating margin.",
    "date": "August 2026",
    "relatedConceptIds": [
      "ai-volatility-tax",
      "inference-economics",
      "ai-margin-squeeze",
      "ai-cost-optimization",
      "ai-vendor-lock-in"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ]
  },
  {
    "id": "beehiiv-ai-revolution-financial-leadership",
    "title": "The AI Revolution Isn't Technical  -  It's a Financial Leadership Problem",
    "url": "https://theaieconomist.beehiiv.com/p/the-ai-revolution-isnt-technical-eda",
    "publisher": "Beehiiv",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Positions the AI transformation challenge as a CFO-level capital allocation problem rather than a CTO-level technology decision.",
    "date": "August 2026",
    "relatedConceptIds": [
      "ai-economics",
      "inference-economics",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ]
  },
  {
    "id": "beehiiv-real-world-mba",
    "title": "The Real-World MBA for Product Leaders",
    "url": "https://theaieconomist.beehiiv.com/p/the-real-world-mba-for-product-leaders",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Operational business education curriculum for product leaders who lack formal financial training.",
    "date": "August 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-resume-is-dead",
    "title": "The Resume Is Dead  -  Long Live the Portfolio",
    "url": "https://theaieconomist.beehiiv.com/p/the-resume-is-dead-long-live-the",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Why demonstrated operational evidence replaces credential signaling in AI-era hiring.",
    "date": "August 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-senior-pm-trap",
    "title": "The Senior PM Trap: You Are Stuck at the Wrong Altitude",
    "url": "https://theaieconomist.beehiiv.com/p/the-senior-pm-trap-you-are-stuck",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Why senior PMs plateau when they operate at execution altitude instead of strategic altitude.",
    "date": "August 2026",
    "relatedConceptIds": [
      "product-economist",
      "coordination-tax"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-career-leaking-42000",
    "title": "Your Career Is Leaking $42,000 a Year",
    "url": "https://theaieconomist.beehiiv.com/p/your-career-is-leaking-42000-a-year",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Executable",
    "thesis": "Quantifies the annual compensation gap between product managers who own P&L metrics and those who track feature velocity.",
    "date": "August 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-what-product-economist-does",
    "title": "What a Product Economist Actually Does",
    "url": "https://theaieconomist.beehiiv.com/p/what-a-product-economist-actually-does",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Executable",
    "thesis": "Operational specification of the Product Economist role: responsibilities, metrics, and organizational positioning.",
    "date": "August 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus",
      "ai-economics",
      "ai-product-management"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-innovation-tax-audit",
    "title": "The Innovation Tax Audit",
    "url": "https://theaieconomist.beehiiv.com/p/the-innovation-tax-audit",
    "publisher": "Beehiiv",
    "domain": "Software Economics",
    "type": "Executable",
    "thesis": "Step-by-step audit framework for distinguishing genuine R&D innovation from maintenance OpEx masquerading as strategic investment.",
    "date": "August 2026",
    "relatedConceptIds": [
      "innovation-tax",
      "r-and-d-ponzi",
      "technical-insolvency"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "negative-carry-code-governance"
    ]
  },
  {
    "id": "linkedin-evaluating-ai-product-managers",
    "title": "Evaluating AI Product Managers: The 4 Metrics That Matter",
    "url": "https://www.linkedin.com/pulse/evaluating-ai-product-managers-4-metrics-matter-richard-ewing-m331c/",
    "publisher": "LinkedIn",
    "domain": "Career Economics",
    "type": "Executable",
    "thesis": "Executive hiring framework for AI PMs based on P&L margin contribution and model-task routing efficiency.",
    "date": "August 2026",
    "relatedConceptIds": [
      "product-economist",
      "ai-economics",
      "feature-bloat-calculus",
      "ai-economist",
      "ai-product-management"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "linkedin-ai-revolution-financial-leadership",
    "title": "The AI Revolution Isn't Technical  -  It's a Financial Leadership Problem",
    "url": "https://www.linkedin.com/pulse/ai-revolution-isnt-technical-its-financial-leadership-richard-ewing-2d92c/",
    "publisher": "LinkedIn",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Positions enterprise AI transformation as a CFO-level capital allocation problem rather than a technology decision.",
    "date": "August 2026",
    "relatedConceptIds": [
      "ai-economics",
      "inference-economics",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ]
  },
  {
    "id": "linkedin-building-last-career-tool",
    "title": "I Am Building the Last Career Tool You'll Ever Need",
    "url": "https://www.linkedin.com/pulse/i-am-building-last-career-tool-you-ever-need-richard-ewing-cnk0c/",
    "publisher": "LinkedIn",
    "domain": "Career Economics",
    "type": "Time-Sensitive",
    "thesis": "Product announcement and design rationale for a career capital assessment platform.",
    "date": "August 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "linkedin-stalled-senior-pm",
    "title": "Why You Stalled as a Senior PM and How to Break the Ceiling",
    "url": "https://www.linkedin.com/pulse/why-you-stalled-senior-pm-how-break-ceiling-richard-ewing-vqf0c/",
    "publisher": "LinkedIn",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Diagnoses the structural competency gaps that create career plateaus at the Senior PM level.",
    "date": "August 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "linkedin-ai-quietly-changing-economics",
    "title": "AI Is Quietly Changing the Economics of Software",
    "url": "https://www.linkedin.com/pulse/ai-quietly-changing-economics-software-richard-ewing-gw8hc/",
    "publisher": "LinkedIn",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Structural analysis of how AI inference shifts SaaS from zero-marginal-cost to variable-COGS economics.",
    "date": "August 2026",
    "relatedConceptIds": [
      "ai-economics",
      "ai-volatility-tax",
      "ai-margin-squeeze"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ]
  },
  {
    "id": "linkedin-stop-negotiating-ai-infrastructure",
    "title": "Stop Negotiating Your AI Infrastructure  -  Start Auditing It",
    "url": "https://www.linkedin.com/pulse/stop-negotiating-your-ai-infrastructure-richard-ewing-4horc/",
    "publisher": "LinkedIn",
    "domain": "AI Economics",
    "type": "Executable",
    "thesis": "Vendor procurement for AI infrastructure treated as a cost audit problem rather than a negotiation exercise.",
    "date": "August 2026",
    "relatedConceptIds": [
      "inference-economics",
      "ai-volatility-tax",
      "ai-margin-squeeze",
      "cloud-repatriation",
      "ai-vendor-lock-in",
      "slm-repatriation"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ]
  },
  {
    "id": "beehiiv-stop-unauthorized-db-actions",
    "title": "How to Stop Unauthorized AI Agent Database Actions",
    "url": "https://theaieconomist.beehiiv.com/p/how-to-protect-production-databases-from-unauthorized-ai-agent-actions",
    "publisher": "Beehiiv",
    "domain": "AI Governance",
    "type": "Executable",
    "date": "July 31, 2026",
    "thesis": "Why probabilistic system prompts fail when AI agents execute direct database operations, and how to install sub-5ms binary proxy gates to prevent unauthorized state mutations.",
    "relatedConceptIds": [
      "agent-kill-switch",
      "deterministic-governance",
      "persistence-vs-authority",
      "ai-governance"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ]
  },
  {
    "id": "linkedin-ai-taking-actions",
    "title": "The Moment Your AI Starts Taking Actions, the Rules Change",
    "url": "https://www.linkedin.com/pulse/moment-your-ai-starts-taking-actions-rules-change-richard-ewing-zapmc/",
    "publisher": "LinkedIn",
    "domain": "AI Governance",
    "type": "Executable",
    "date": "July 30, 2026",
    "thesis": "When AI models transition from read-only text generation to taking autonomous actions across enterprise APIs, probabilistic guardrails fail and real-time execution boundaries are required.",
    "relatedConceptIds": [
      "agent-kill-switch",
      "deterministic-governance",
      "ai-governance",
      "ai-agents",
      "agentic-engineering",
      "mlops"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ]
  },
  {
    "id": "builtin-fable-vs-gpt5",
    "title": "Fable 5 vs. GPT-5.6 Sol: Which Model Is Better?",
    "url": "https://builtin.com/articles/fable-5-vs-gpt-56-sol",
    "publisher": "Built In",
    "domain": "AI Economics",
    "type": "Evergreen",
    "editorsPick": true,
    "date": "July 29, 2026",
    "thesis": "I put each model through a series of everyday tasks. Here is what I learned about what they are good at - comparing frontier model reasoning paradigms through the lens of enterprise cost-per-task efficiency rather than benchmark leaderboards.",
    "relatedConceptIds": [
      "model-collapse",
      "cost-of-predictivity",
      "inference-economics",
      "synthetic-model-collapse"
    ],
    "relatedGlossarySlugs": [
      "synthetic-model-collapse",
      "frontier-model-economics"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ],
    "companionHref": "/articles/fable-5-vs-gpt-56-sol"
  },
  {
    "id": "cio-redundant-requests",
    "title": "You're Calling the Same AI API Thousands of Times: Why Redundant Requests Drive Hidden AI Costs",
    "url": "https://www.cio.com/article/4201936/why-redundant-requests-are-driving-hidden-ai-costs.html",
    "publisher": "CIO.com",
    "domain": "AI Economics",
    "type": "Executable",
    "thesis": "Details the cost impact of un-cached duplicate inference requests and introduces semantic caching mechanisms.",
    "date": "July 28, 2026",
    "relatedConceptIds": [
      "semantic-caching",
      "inference-economics",
      "ai-volatility-tax",
      "ai-cost-optimization"
    ],
    "relatedGlossarySlugs": [
      "semantic-caching",
      "synthetic-cogs"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ],
    "relatedToolIds": [
      "aueb"
    ],
    "companionHref": "/articles/redundant-ai-requests"
  },
  {
    "id": "beehiiv-bigger-salary-stop-solving",
    "title": "Want a Bigger Salary? Stop Solving Problems",
    "url": "https://theaieconomist.beehiiv.com/p/want-a-bigger-salary-stop-solving",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Why problem identification and framing creates more career use than problem execution.",
    "date": "July 2026",
    "relatedConceptIds": [
      "product-economist",
      "coordination-tax"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-product-management-core",
    "title": "Product Management: The Operating System, Not the Job Title",
    "url": "https://theaieconomist.beehiiv.com/p/product-management",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Redefines product management as a cross-functional operating system rather than a siloed role.",
    "date": "July 2026",
    "relatedConceptIds": [
      "product-economist",
      "coordination-tax"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-biggest-waste-business",
    "title": "The Biggest Waste in Business Is Meetings That Should Be Documents",
    "url": "https://theaieconomist.beehiiv.com/p/the-biggest-waste-in-business-is",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Quantifies coordination overhead from synchronous communication and prescribes asynchronous decision structures.",
    "date": "July 2026",
    "relatedConceptIds": [
      "coordination-tax",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-stop-managing-time",
    "title": "Stop Managing Time and Start Controlling Priorities",
    "url": "https://theaieconomist.beehiiv.com/p/stop-managing-time-and-start-controlling",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Priority management as a capital allocation discipline rather than a scheduling exercise.",
    "date": "July 2026",
    "relatedConceptIds": [
      "product-economist",
      "coordination-tax"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-discipline-not-answer",
    "title": "I Used to Think Discipline Was the Answer",
    "url": "https://theaieconomist.beehiiv.com/p/i-used-to-think-discipline-was-the",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "System design outperforms willpower as a mechanism for sustained professional output.",
    "date": "July 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-certification-value",
    "title": "Does Your Certification Actually Mean Anything?",
    "url": "https://theaieconomist.beehiiv.com/p/does-your-certification-actually",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "ROI analysis of professional certifications versus demonstrated operational competence.",
    "date": "July 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "linkedin-why-vibe-coding-breaks-enterprise",
    "title": "Why Vibe Coding Breaks Enterprise Codebases at Scale",
    "url": "https://www.linkedin.com/pulse/why-vibe-coding-breaks-enterprise-codebases-scale-richard-ewing-v991c/",
    "publisher": "LinkedIn",
    "domain": "Engineering Leadership",
    "type": "Evergreen",
    "thesis": "Analyzing the systemic failure points when 50+ engineers generate code with AI without deterministic verification.",
    "date": "July 2026",
    "relatedConceptIds": [
      "vibe-coding",
      "negative-carry-code-crisis",
      "ten-man-parity"
    ],
    "relatedGlossarySlugs": [
      "vibe-coding",
      "negative-carry-code-crisis"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "macro-coding-governance"
    ],
    "relatedToolIds": [
      "copilot-roi",
      "audit-interview"
    ]
  },
  {
    "id": "linkedin-cost-of-hallucinations-in-production",
    "title": "The Financial Cost of Hallucinations in Production AI Systems",
    "url": "https://www.linkedin.com/pulse/financial-cost-hallucinations-production-ai-systems-richard-ewing-h772c/",
    "publisher": "LinkedIn",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Quantifying downstream customer support and remediation OpEx caused by un-verified model outputs.",
    "date": "July 2026",
    "relatedConceptIds": [
      "ai-volatility-tax",
      "context-rot",
      "inference-economics",
      "hallucination-tax"
    ],
    "relatedGlossarySlugs": [
      "ai-hallucination",
      "context-rot"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ],
    "relatedToolIds": [
      "hallucination-tax"
    ]
  },
  {
    "id": "builtin-ai-security-breach",
    "title": "How Do You Know When an AI Agent Has Gone Rogue?",
    "url": "https://builtin.com/articles/ai-agent-security-breach",
    "publisher": "Built In",
    "domain": "AI Governance",
    "type": "Time-Sensitive",
    "editorsPick": true,
    "thesis": "A post-mortem analysis of memory poisoning and unauthorized tool execution in production AI agents.",
    "date": "June 24, 2026",
    "relatedConceptIds": [
      "agent-kill-switch",
      "shadow-ai",
      "ai-governance",
      "deterministic-governance",
      "prompt-injection",
      "ai-security",
      "shadow-ai-governance",
      "ai-liability-gradient"
    ],
    "relatedGlossarySlugs": [
      "agentic-kill-switch",
      "shadow-ai"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "shadow-ai",
      "agentic-drift-matrix"
    ],
    "companionHref": "/articles/anatomy-of-ai-agent-breach"
  },
  {
    "id": "cio-copilot-bottleneck",
    "title": "GitHub Copilot Is Generating More Code Than Your Team Can Review",
    "url": "https://www.cio.com/article/4183045/github-copilot-is-generating-more-code-than-your-team-can-review-why-senior-engineers-are-now-the-bottleneck.html",
    "publisher": "CIO.com",
    "domain": "Engineering Leadership",
    "type": "Evergreen",
    "thesis": "Identifies the review capacity crunch created when AI code generation outpaces senior engineering verification velocity.",
    "date": "June 10, 2026",
    "relatedConceptIds": [
      "vibe-coding",
      "negative-carry-code-crisis",
      "ten-man-parity",
      "induced-demand-software",
      "platform-engineering"
    ],
    "relatedGlossarySlugs": [
      "vibe-coding",
      "negative-carry-code-crisis"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "macro-coding-governance"
    ],
    "relatedToolIds": [
      "copilot-roi",
      "audit-interview"
    ],
    "companionHref": "/compare/why-ai-pr-review-time-is-exploding"
  },
  {
    "id": "builtin-kill-switch",
    "title": "Does Your AI Agent Need a Kill Switch?",
    "url": "https://builtin.com/articles/ai-agent-kill-switch",
    "publisher": "Built In",
    "domain": "AI Governance",
    "type": "Executable",
    "editorsPick": true,
    "thesis": "Introduces binary execution control layers and state integrity hashing to contain rogue agent behavior.",
    "date": "June 10, 2026",
    "relatedConceptIds": [
      "agent-kill-switch",
      "deterministic-governance",
      "runtime-vs-alignment",
      "ai-governance",
      "ai-compliance",
      "ai-security"
    ],
    "relatedGlossarySlugs": [
      "agentic-kill-switch",
      "deterministic-governance"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "agentic-drift-matrix"
    ],
    "companionHref": "/blog/why-your-ai-agent-needs-a-kill-switch"
  },
  {
    "id": "beehiiv-deterministic-control-plane",
    "title": "Autonomous AI Agent Deterministic Control Plane",
    "url": "https://theaieconomist.beehiiv.com/p/autonomous-ai-agent-deterministic-control-plane",
    "publisher": "Beehiiv",
    "domain": "AI Governance",
    "type": "Executable",
    "thesis": "Blueprint for separating probabilistic inference from deterministic action execution.",
    "date": "June 2026",
    "relatedConceptIds": [
      "deterministic-governance",
      "agent-kill-switch",
      "runtime-vs-alignment",
      "ai-governance",
      "systems-governor",
      "ai-compliance",
      "mlops"
    ],
    "relatedGlossarySlugs": [
      "deterministic-governance"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "agentic-drift-matrix"
    ]
  },
  {
    "id": "beehiiv-operational-debt-crisis",
    "title": "AI Operational Debt Crisis in Enterprise Software",
    "url": "https://theaieconomist.beehiiv.com/p/ai-operational-debt-crisis-enterprise-software",
    "publisher": "Beehiiv",
    "domain": "Software Economics",
    "type": "Evergreen",
    "thesis": "Identifies accumulating maintenance costs of un-governed AI integrations across enterprise stacks.",
    "date": "June 2026",
    "relatedConceptIds": [
      "technical-insolvency",
      "r-and-d-ponzi",
      "ai-volatility-tax",
      "negative-carry-code-crisis",
      "ai-technical-debt"
    ],
    "relatedGlossarySlugs": [
      "ai-technical-debt",
      "technical-insolvency-date"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "negative-carry-code-governance"
    ],
    "relatedToolIds": [
      "pdi",
      "ev-se"
    ]
  },
  {
    "id": "beehiiv-why-scaling-breaks-bank",
    "title": "Why Scaling Software Suddenly Breaks the Bank",
    "url": "https://theaieconomist.beehiiv.com/p/why-scaling-software-suddenly-breaks-the-bank",
    "publisher": "Beehiiv",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Analyzes non-linear cost scaling when AI model inference scales faster than user revenue.",
    "date": "June 2026",
    "relatedConceptIds": [
      "ai-margin-squeeze",
      "inference-economics",
      "ai-volatility-tax",
      "ai-finops",
      "ai-cost-optimization",
      "cloud-repatriation",
      "slm-repatriation"
    ],
    "relatedGlossarySlugs": [
      "synthetic-cogs"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ],
    "relatedToolIds": [
      "aueb"
    ]
  },
  {
    "id": "beehiiv-97e-financial-use",
    "title": "The 97% Rule: Financial Use in Product Careers",
    "url": "https://theaieconomist.beehiiv.com/p/97e",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Statistical analysis of how financial literacy separates the top 3% of product leaders from the rest.",
    "date": "June 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-become-millionaire",
    "title": "To Become a Millionaire, the Money Isn't the Point",
    "url": "https://theaieconomist.beehiiv.com/p/to-become-a-millionaire-the-money",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Wealth creation as a structural consequence of compounding career capital, not compensation negotiation.",
    "date": "June 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-hate-this-post",
    "title": "You'll Only Hate This Post If You're Not Ready",
    "url": "https://theaieconomist.beehiiv.com/p/youll-only-hate-this-post-if-you",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Confronts the discomfort of honest self-assessment in career trajectory analysis.",
    "date": "June 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-stop-working-hard",
    "title": "Stop Working Hard on Your Job  -  Start Working Smart on Your Career",
    "url": "https://theaieconomist.beehiiv.com/p/stop-working-hard-on-your-job",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Distinguishes between effort allocation toward employer deliverables and strategic career capital building.",
    "date": "June 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "linkedin-product-economist-structural-shift",
    "title": "The Product Economist: A Structural Shift in Product Leadership",
    "url": "https://www.linkedin.com/pulse/product-economist-structural-shift-richard-ewing-jrlhc/",
    "publisher": "LinkedIn",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Defines the structural shift from output velocity to capital return in software organizations.",
    "date": "June 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus",
      "coordination-tax",
      "ai-economist",
      "dora-financial-translation"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "linkedin-boardroom-guide-technical-debt",
    "title": "The Boardroom Guide to Technical Debt Valuation",
    "url": "https://www.linkedin.com/pulse/boardroom-guide-technical-debt-valuation-richard-ewing-k123c/",
    "publisher": "LinkedIn",
    "domain": "Software Economics",
    "type": "Executable",
    "thesis": "Translating code quality metrics into GAAP balance sheet liabilities for board directors.",
    "date": "June 2026",
    "relatedConceptIds": [
      "technical-insolvency",
      "r-and-d-ponzi",
      "negative-carry-code-crisis",
      "ai-technical-debt"
    ],
    "relatedGlossarySlugs": [
      "ai-technical-debt",
      "technical-insolvency-date"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "negative-carry-code-governance"
    ],
    "relatedToolIds": [
      "ev-se",
      "pdi"
    ]
  },
  {
    "id": "cio-claude-api-bill",
    "title": "Your Claude API Bill Is Higher Than Your Revenue: Why Simple Python Tasks Blow Up AI Costs",
    "url": "https://www.cio.com/article/4175244/your-claude-api-bill-is-higher-than-your-revenue-why-simple-python-tasks-are-blowing-up-ai-costs.html",
    "publisher": "CIO.com",
    "domain": "AI Economics",
    "type": "Executable",
    "thesis": "Analyzes model-task mismatch where frontier LLMs are misallocated to low-complexity tasks, destroying SaaS unit economics.",
    "date": "May 21, 2026",
    "relatedConceptIds": [
      "inference-economics",
      "ai-volatility-tax",
      "ai-margin-squeeze",
      "cost-of-predictivity",
      "ai-finops",
      "ai-tokenomics-cogs",
      "ai-cost-optimization",
      "agentic-roi",
      "ai-coding-tool-economics",
      "margin-engineering",
      "aueb-framework",
      "ai-unit-economics",
      "ai-economist"
    ],
    "relatedGlossarySlugs": [
      "synthetic-cogs",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ],
    "relatedToolIds": [
      "aueb",
      "slm-vs-api"
    ],
    "companionHref": "/blog/your-claude-api-bill-is-destroying-your-margins"
  },
  {
    "id": "beehiiv-coordination-tax",
    "title": "B2B SaaS Coordination Tax & SaaS Engineering Margins",
    "url": "https://theaieconomist.beehiiv.com/p/b2b-saas-coordination-tax-saas-engineering-margins",
    "publisher": "Beehiiv",
    "domain": "Software Economics",
    "type": "Evergreen",
    "thesis": "Quantifies organizational friction overhead that erodes engineering gross margins at scale.",
    "date": "May 2026",
    "relatedConceptIds": [
      "coordination-tax",
      "r-and-d-ponzi",
      "ten-man-parity"
    ],
    "relatedGlossarySlugs": [
      "coordination-tax"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "negative-carry-code-governance"
    ]
  },
  {
    "id": "beehiiv-generative-ai-margin-squeeze",
    "title": "Generative AI Margin Squeeze & SaaS COGS",
    "url": "https://theaieconomist.beehiiv.com/p/generative-ai-margin-squeeze-saas-cogs",
    "publisher": "Beehiiv",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Examines how shifting hosting infrastructure into variable COGS compresses SaaS gross margins.",
    "date": "May 2026",
    "relatedConceptIds": [
      "ai-margin-squeeze",
      "inference-economics",
      "ai-volatility-tax",
      "cost-of-predictivity",
      "ai-tokenomics-cogs",
      "llm-cost-management"
    ],
    "relatedGlossarySlugs": [
      "synthetic-cogs",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ],
    "relatedToolIds": [
      "aueb",
      "slm-vs-api"
    ]
  },
  {
    "id": "beehiiv-cost-quiet-failure",
    "title": "The Cost of a Quiet Failure",
    "url": "https://theaieconomist.beehiiv.com/p/the-cost-of-a-quiet-failure",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Quantifies the hidden organizational costs when product failures go unreported and compound silently.",
    "date": "May 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus",
      "coordination-tax"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-busy-trap",
    "title": "The Busy Trap: Why Activity Feels Like Progress",
    "url": "https://theaieconomist.beehiiv.com/p/the-busy-trap",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Structural analysis of how motion-over-outcome cultures erode both career advancement and organizational output.",
    "date": "May 2026",
    "relatedConceptIds": [
      "coordination-tax",
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-stop-managing-activity",
    "title": "Stop Managing Activity  -  Start Creating Use",
    "url": "https://theaieconomist.beehiiv.com/p/stop-managing-activity-start-creating",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Shifts product team management from activity tracking to use creation and outcome ownership.",
    "date": "May 2026",
    "relatedConceptIds": [
      "product-economist",
      "coordination-tax"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-one-decision-changes-everything",
    "title": "The One Decision That Changes Everything",
    "url": "https://theaieconomist.beehiiv.com/p/the-one-decision-that-changes-everything",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "The structural decision to shift from execution contributor to strategic operator.",
    "date": "May 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "linkedin-real-problem-ai-agents",
    "title": "The Real Problem with AI Agents Isn’t Intelligence: It’s Governance",
    "url": "https://www.linkedin.com/pulse/real-problem-ai-agents-isnt-intelligence-richard-ewing-ipbjc/",
    "publisher": "LinkedIn",
    "domain": "AI Governance",
    "type": "Evergreen",
    "thesis": "Argues that agent deployment is blocked by execution safety boundaries rather than model reasoning capacity.",
    "date": "May 2026",
    "relatedConceptIds": [
      "ai-governance",
      "deterministic-governance",
      "agent-kill-switch",
      "ai-agents",
      "systems-governor",
      "ai-agent-sprawl"
    ],
    "relatedGlossarySlugs": [
      "deterministic-governance",
      "agentic-kill-switch"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "agentic-drift-matrix"
    ]
  },
  {
    "id": "linkedin-growth-paradox",
    "title": "The Growth Paradox: When More Users Means Less Profit",
    "url": "https://www.linkedin.com/pulse/growth-paradox-when-more-users-means-less-profit-richard-ewing-mtd6c/",
    "publisher": "LinkedIn",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Examines negative unit margins in AI SaaS where user activity outpaces subscription revenue.",
    "date": "May 2026",
    "relatedConceptIds": [
      "ai-margin-squeeze",
      "inference-economics",
      "ai-volatility-tax"
    ],
    "relatedGlossarySlugs": [
      "synthetic-cogs",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ],
    "relatedToolIds": [
      "aueb"
    ]
  },
  {
    "id": "linkedin-cost-quiet-failure",
    "title": "The Cost of a Quiet Failure",
    "url": "https://www.linkedin.com/pulse/cost-quiet-failure-richard-ewing-hwkhc/",
    "publisher": "LinkedIn",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Hidden organizational costs when product failures go unreported and compound silently.",
    "date": "May 2026",
    "relatedConceptIds": [
      "product-economist",
      "coordination-tax",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "linkedin-one-decision-changes-everything",
    "title": "The One Decision That Changes Everything",
    "url": "https://www.linkedin.com/pulse/one-decision-changes-everything-richard-ewing-cuhyc/",
    "publisher": "LinkedIn",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "The structural career decision to shift from execution contributor to strategic operator.",
    "date": "May 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "cio-innovation-tax-audit",
    "title": "The Innovation Tax Audit: Is Your R&D Actually Just OpEx?",
    "url": "https://www.cio.com/article/4158459/the-innovation-tax-audit-is-your-rd-actually-just-opex.html",
    "publisher": "CIO.com",
    "domain": "Software Economics",
    "type": "Executable",
    "thesis": "Provides a framework for auditing R&D spend under ASC 350-40 to distinguish genuine innovation from maintenance OpEx.",
    "date": "April 16, 2026",
    "relatedConceptIds": [
      "r-and-d-ponzi",
      "technical-insolvency",
      "coordination-tax",
      "innovation-tax",
      "capitalization-matrix"
    ],
    "relatedGlossarySlugs": [
      "innovation-tax",
      "ai-technical-debt"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "negative-carry-code-governance"
    ],
    "relatedToolIds": [
      "innovation-tax-calculator",
      "pdi"
    ],
    "companionHref": "/blog/the-innovation-tax-audit-is-your-rd-actually-just-opex"
  },
  {
    "id": "builtin-make-ai-profitable",
    "title": "Most AI Projects Just Burn Cash. Here's How to Make Them Profitable.",
    "url": "https://builtin.com/articles/make-ai-projects-profitable",
    "publisher": "Built In",
    "domain": "AI Economics",
    "type": "Executable",
    "thesis": "Calculates the AI Volatility Tax and provides formulas for establishing positive inference unit economics.",
    "date": "April 2, 2026",
    "relatedConceptIds": [
      "ai-volatility-tax",
      "inference-economics",
      "ai-margin-squeeze",
      "cost-of-predictivity",
      "ai-unit-economics",
      "ai-roi",
      "hallucination-tax"
    ],
    "relatedGlossarySlugs": [
      "ai-volatility-tax",
      "synthetic-cogs"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ],
    "relatedToolIds": [
      "aueb",
      "slm-vs-api"
    ],
    "companionHref": "/blog/make-ai-projects-profitable"
  },
  {
    "id": "beehiiv-why-built-exogram",
    "title": "Why I Built Exogram: AI Agents Need Deterministic Governance",
    "url": "https://theaieconomist.beehiiv.com/p/why-i-built-exogram-ai-agents-need-deterministic-governance",
    "publisher": "Beehiiv",
    "domain": "AI Governance",
    "type": "Evergreen",
    "thesis": "Architectural rationale for building deterministic verification layers between frontier LLMs and production databases.",
    "date": "April 2026",
    "relatedConceptIds": [
      "deterministic-governance",
      "agent-kill-switch",
      "ai-governance",
      "runtime-vs-alignment",
      "responsible-ai"
    ],
    "relatedGlossarySlugs": [
      "deterministic-governance",
      "agentic-kill-switch"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ]
  },
  {
    "id": "beehiiv-runtime-governance-architecture",
    "title": "The Architecture of Runtime Governance",
    "url": "https://theaieconomist.beehiiv.com/p/the-architecture-of-runtime-governance",
    "publisher": "Beehiiv",
    "domain": "AI Governance",
    "type": "Executable",
    "thesis": "Technical specification for state integrity checks, admissibility gates, and cryptographic audit ledgers.",
    "date": "April 2026",
    "relatedConceptIds": [
      "deterministic-governance",
      "runtime-vs-alignment",
      "agent-kill-switch",
      "ai-governance",
      "agentic-engineering",
      "systems-governor",
      "responsible-ai",
      "mlops",
      "ai-agent-sprawl"
    ],
    "relatedGlossarySlugs": [
      "deterministic-governance"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "relatedToolIds": [
      "agentic-drift-matrix"
    ]
  },
  {
    "id": "beehiiv-product-p-and-l-test",
    "title": "The Product P&L Test: Why Your AI Feature Is Bleeding Cash",
    "url": "https://theaieconomist.beehiiv.com/p/the-product-p-l-test-why-your-ai-feature-is-bleeding-cash",
    "publisher": "Beehiiv",
    "domain": "AI Economics",
    "type": "Executable",
    "thesis": "Practical diagnostic audit for calculating feature-level gross margin contribution.",
    "date": "April 2026",
    "relatedConceptIds": [
      "cost-of-predictivity",
      "product-economist",
      "ai-margin-squeeze",
      "inference-economics",
      "ai-unit-economics"
    ],
    "relatedGlossarySlugs": [
      "product-debt-index",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ],
    "relatedToolIds": [
      "pdi",
      "aueb"
    ]
  },
  {
    "id": "beehiiv-jargon-costing-executive",
    "title": "Your Jargon Is Costing You the Executive Room",
    "url": "https://theaieconomist.beehiiv.com/p/your-jargon-is-costing-you-the-executive",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "How technical vocabulary creates communication barriers that block product leaders from executive and board influence.",
    "date": "April 2026",
    "relatedConceptIds": [
      "coordination-tax",
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-soft-skills-not-soft",
    "title": "Your Soft Skills Are Not Soft",
    "url": "https://theaieconomist.beehiiv.com/p/your-soft-skills-are-not-soft",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Reframes interpersonal competencies as structural negotiation and organizational influence mechanisms.",
    "date": "April 2026",
    "relatedConceptIds": [
      "product-economist",
      "coordination-tax"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-want-a-promotion",
    "title": "Want a Promotion? Stop Waiting for Permission",
    "url": "https://theaieconomist.beehiiv.com/p/want-a-promotion",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Career advancement treated as a capital allocation problem rather than a tenure reward.",
    "date": "April 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-googles-ironwood-chip",
    "title": "Google's Ironwood Chip Release vs. The Economics of Custom Silicon",
    "url": "https://theaieconomist.beehiiv.com/p/googles-ironwood-chip-release-vs",
    "publisher": "Beehiiv",
    "domain": "AI Economics",
    "type": "Time-Sensitive",
    "thesis": "Analyzes the cost-per-inference impact of custom AI accelerators on enterprise SaaS gross margins.",
    "date": "April 2026",
    "relatedConceptIds": [
      "inference-economics",
      "ai-economics",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ]
  },
  {
    "id": "linkedin-ai-variable-cost",
    "title": "AI Is a Variable Cost: Act Like It",
    "url": "https://www.linkedin.com/pulse/ai-variable-cost-act-like-richard-ewing-6qx9c/",
    "publisher": "LinkedIn",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Explains how inference shifts software from zero-marginal-cost economics to variable COGS.",
    "date": "April 2026",
    "relatedConceptIds": [
      "inference-economics",
      "ai-volatility-tax",
      "ai-margin-squeeze"
    ],
    "relatedGlossarySlugs": [
      "synthetic-cogs",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ],
    "relatedToolIds": [
      "aueb"
    ]
  },
  {
    "id": "linkedin-claude-search-zero-adoption",
    "title": "Your Claude-Powered Search Tool Has Zero Adoption: Here’s Why",
    "url": "https://www.linkedin.com/pulse/your-claude-powered-search-tool-has-zero-adoption-because-ewing-wruhc/",
    "publisher": "LinkedIn",
    "domain": "AI Governance",
    "type": "Time-Sensitive",
    "thesis": "Case study on why AI features fail when user workflow integration is ignored in favor of model complexity.",
    "date": "April 2026",
    "relatedConceptIds": [
      "deterministic-governance",
      "ai-governance",
      "cost-of-predictivity"
    ],
    "relatedGlossarySlugs": [
      "deterministic-governance"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ]
  },
  {
    "id": "cio-model-collapse",
    "title": "The Hidden Inflation of AI: Why Model Collapse Is a Business Risk",
    "url": "https://www.cio.com/article/4151360/the-hidden-inflation-of-ai-why-model-collapse-is-a-business-risk.html",
    "publisher": "CIO.com",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Examines degrading economics and operational risks of recursive AI model training on enterprise margin.",
    "date": "March 30, 2026",
    "relatedConceptIds": [
      "model-collapse",
      "inference-economics",
      "ai-volatility-tax",
      "synthetic-model-collapse",
      "unreliability-tax",
      "retry-inflation",
      "eval-driven-development"
    ],
    "relatedGlossarySlugs": [
      "synthetic-model-collapse",
      "synthetic-cogs"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ],
    "relatedToolIds": [
      "aueb"
    ],
    "companionHref": "/blog/model-collapse-financial-modeling"
  },
  {
    "id": "builtin-vibe-coding-era",
    "title": "In the Vibe Coding Era, What Does a Software Engineer Even Do?",
    "url": "https://builtin.com/articles/vibe-coding-era-software-engineering-role",
    "publisher": "Built In",
    "domain": "Engineering Leadership",
    "type": "Evergreen",
    "editorsPick": true,
    "thesis": "Defines the 4 Laws of Probabilistic Software Development and the shift from code authoring to system verification.",
    "date": "March 25, 2026",
    "relatedConceptIds": [
      "vibe-coding",
      "negative-carry-code-crisis",
      "ten-man-parity",
      "induced-demand-software",
      "platform-engineering",
      "audit-interview",
      "spec-driven-development",
      "four-laws-probabilistic-software",
      "complexity-tax"
    ],
    "relatedGlossarySlugs": [
      "vibe-coding"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "macro-coding-governance"
    ],
    "relatedToolIds": [
      "audit-interview",
      "copilot-roi"
    ],
    "companionHref": "/blog/vibe-coding-era-software-engineering-role"
  },
  {
    "id": "cio-cfo-agile",
    "title": "Why Your CFO Hates Your Agile Transformation",
    "url": "https://www.cio.com/article/4143737/why-your-cfo-hates-your-agile-transformation.html",
    "publisher": "CIO.com",
    "domain": "Software Economics",
    "type": "Evergreen",
    "thesis": "Details the hidden financial costs of velocity-centric Agile and their impact on CFO-level capital allocation.",
    "date": "March 12, 2026",
    "relatedConceptIds": [
      "r-and-d-ponzi",
      "coordination-tax",
      "technical-insolvency",
      "capitalization-matrix",
      "dora-financial-translation"
    ],
    "relatedGlossarySlugs": [
      "ai-technical-debt",
      "technical-insolvency-date"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "negative-carry-code-governance"
    ],
    "relatedToolIds": [
      "pdi",
      "ev-se"
    ],
    "companionHref": "/blog/why-your-cfo-hates-your-agile-transformation"
  },
  {
    "id": "builtin-agentic-ai-analysis",
    "title": "AI Agents Won't Crash the Economy. Bad Governance Might.",
    "url": "https://builtin.com/articles/agentic-ai-scientific-economic-analysis",
    "publisher": "Built In",
    "domain": "AI Governance",
    "type": "Evergreen",
    "thesis": "Analytic review of agentic macro-economics, systemic risk, and the necessity of deterministic governance.",
    "date": "March 9, 2026",
    "relatedConceptIds": [
      "ai-governance",
      "deterministic-governance",
      "agent-kill-switch",
      "ai-agents",
      "agentic-engineering",
      "responsible-ai",
      "ai-agent-sprawl",
      "shadow-ai-governance",
      "ai-liability-gradient"
    ],
    "relatedGlossarySlugs": [
      "deterministic-governance",
      "shadow-agents"
    ],
    "relatedFrameworkSlugs": [
      "runtime-governance",
      "agentic-control-plane"
    ],
    "companionHref": "/blog/agentic-ai-scientific-economic-analysis"
  },
  {
    "id": "builtin-deleting-code",
    "title": "Real Innovation Requires Deleting Code, Not Writing It",
    "url": "https://builtin.com/articles/innovation-requires-deleting-code",
    "publisher": "Built In",
    "domain": "Software Economics",
    "type": "Evergreen",
    "thesis": "Advocates for negative code velocity (deleting zombie features) to reclaim R&D capital efficiency.",
    "date": "March 4, 2026",
    "relatedConceptIds": [
      "r-and-d-ponzi",
      "feature-bloat-calculus",
      "technical-insolvency",
      "innovation-tax",
      "zombie-code"
    ],
    "relatedGlossarySlugs": [
      "zombie-code",
      "product-debt-index"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "negative-carry-code-governance"
    ],
    "relatedToolIds": [
      "pdi"
    ],
    "companionHref": "/blog/innovation-requires-deleting-code"
  },
  {
    "id": "beehiiv-subprime-code-crisis",
    "title": "The Negative-Carry Code Crisis",
    "url": "https://theaieconomist.beehiiv.com/p/the-subprime-code-crisis",
    "publisher": "Beehiiv",
    "domain": "Software Economics",
    "type": "Evergreen",
    "thesis": "Draws parallels between negative-carry financial assets and unverified AI-generated code accumulating ongoing OpEx in enterprise repositories.",
    "date": "March 2026",
    "relatedConceptIds": [
      "negative-carry-code-crisis",
      "vibe-coding",
      "technical-insolvency",
      "induced-demand-software",
      "ai-technical-debt",
      "platform-engineering",
      "spec-driven-development",
      "four-laws-probabilistic-software",
      "complexity-tax"
    ],
    "relatedGlossarySlugs": [
      "negative-carry-code-crisis",
      "vibe-coding"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "negative-carry-code-governance"
    ],
    "relatedToolIds": [
      "pdi",
      "copilot-roi"
    ]
  },
  {
    "id": "beehiiv-ai-unit-economics-burn-rate",
    "title": "AI Unit Economics: Burn Rate and Technical Insolvency",
    "url": "https://theaieconomist.beehiiv.com/p/ai-unit-economics-burn-rate-technical-insolvency",
    "publisher": "Beehiiv",
    "domain": "AI Economics",
    "type": "Executable",
    "thesis": "Formulas for modeling when API costs cross gross margin contribution thresholds into technical insolvency.",
    "date": "March 2026",
    "relatedConceptIds": [
      "inference-economics",
      "ai-volatility-tax",
      "ai-margin-squeeze",
      "cost-of-predictivity",
      "ai-unit-economics",
      "ai-roi",
      "hallucination-tax"
    ],
    "relatedGlossarySlugs": [
      "synthetic-cogs",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ],
    "relatedToolIds": [
      "aueb"
    ]
  },
  {
    "id": "beehiiv-google-doesnt-care-process",
    "title": "Google Doesn't Care About Your Process",
    "url": "https://theaieconomist.beehiiv.com/p/google-doesnt-care-about-your-process",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Why process-obsessed organizations lose to outcome-obsessed ones at scale.",
    "date": "March 2026",
    "relatedConceptIds": [
      "coordination-tax",
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-stop-applying-cold",
    "title": "Stop Applying Cold: The Only Shortcut That Works",
    "url": "https://theaieconomist.beehiiv.com/p/stop-applying-cold-the-only-shortcut",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Network-first job search strategy backed by structural hiring pipeline analysis.",
    "date": "March 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-ai-revolution-isnt-technical",
    "title": "The AI Revolution Isn't Technical  -  It's Financial",
    "url": "https://theaieconomist.beehiiv.com/p/the-ai-revolution-isnt-technical",
    "publisher": "Beehiiv",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Argues that AI adoption is constrained by unit economics and margin destruction, not model capability gaps.",
    "date": "March 2026",
    "relatedConceptIds": [
      "ai-economics",
      "inference-economics",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ]
  },
  {
    "id": "beehiiv-100-billion-insight",
    "title": "The $100 Billion Insight",
    "url": "https://theaieconomist.beehiiv.com/p/the-100-billion-insight",
    "publisher": "Beehiiv",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Analyzes the structural capital misallocation in enterprise AI where spending outpaces revenue contribution.",
    "date": "March 2026",
    "relatedConceptIds": [
      "ai-economics",
      "inference-economics",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ]
  },
  {
    "id": "linkedin-innovation-tax-deleting-code",
    "title": "Innovation Tax Audit: Why R&D Requires Deleting Code to Protect Margins",
    "url": "https://www.linkedin.com/pulse/innovation-tax-audit-why-rd-requires-deleting-code-protect-ewing-jv2mc/",
    "publisher": "LinkedIn",
    "domain": "Software Economics",
    "type": "Executable",
    "thesis": "Audit guide for eliminating zombie code to protect R&D capital efficiency.",
    "date": "March 2026",
    "relatedConceptIds": [
      "r-and-d-ponzi",
      "technical-insolvency",
      "negative-carry-code-crisis",
      "innovation-tax",
      "zombie-code"
    ],
    "relatedGlossarySlugs": [
      "innovation-tax",
      "zombie-code"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "negative-carry-code-governance"
    ],
    "relatedToolIds": [
      "innovation-tax-calculator",
      "pdi"
    ]
  },
  {
    "id": "linkedin-rd-ponzi-scheme",
    "title": "The R&D Ponzi Scheme: The $891,000 Lie on Your Engineering Dashboard",
    "url": "https://www.linkedin.com/pulse/rd-ponzi-scheme-891000-lie-your-engineering-dashboard-richard-ewing-bkwdc/",
    "publisher": "LinkedIn",
    "domain": "Software Economics",
    "type": "Evergreen",
    "thesis": "Exposes how velocity metrics mask maintenance OpEx misclassified as strategic R&D investment.",
    "date": "March 2026",
    "relatedConceptIds": [
      "r-and-d-ponzi",
      "technical-insolvency",
      "coordination-tax"
    ],
    "relatedGlossarySlugs": [
      "r-and-d-ponzi",
      "ai-technical-debt"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "negative-carry-code-governance"
    ],
    "relatedToolIds": [
      "pdi",
      "ev-se"
    ]
  },
  {
    "id": "linkedin-100-billion-insight",
    "title": "The $100 Billion Insight",
    "url": "https://www.linkedin.com/pulse/100-billion-insight-richard-ewing-d3irc/",
    "publisher": "LinkedIn",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Analysis of the structural capital misallocation in enterprise AI investment exceeding revenue generation.",
    "date": "March 2026",
    "relatedConceptIds": [
      "ai-economics",
      "inference-economics",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ]
  },
  {
    "id": "builtin-audit-interview",
    "title": "When AI Writes the Code, What Are Employers Hiring For?",
    "url": "https://builtin.com/articles/audit-interview-scorecard",
    "publisher": "Built In",
    "domain": "Engineering Leadership",
    "type": "Executable",
    "editorsPick": true,
    "thesis": "Presents the 4 Dimensions of Engineering Judgment scorecard for evaluating software engineers in the AI era.",
    "date": "February 25, 2026",
    "relatedConceptIds": [
      "vibe-coding",
      "ten-man-parity",
      "negative-carry-code-crisis",
      "audit-interview"
    ],
    "relatedGlossarySlugs": [
      "vibe-coding",
      "audit-interview-protocol"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "macro-coding-governance"
    ],
    "relatedToolIds": [
      "audit-interview"
    ],
    "companionHref": "/blog/audit-interview-scorecard"
  },
  {
    "id": "builtin-reimagining-interview",
    "title": "Is Anthropic's 'Cheating' Scandal the End of the Coding Interview?",
    "url": "https://builtin.com/articles/reimagining-coding-interview",
    "publisher": "Built In",
    "domain": "Engineering Leadership",
    "type": "Time-Sensitive",
    "editorsPick": true,
    "thesis": "Replaces traditional leetcode interviews with the Audit Interview framework to test error detection capacity.",
    "date": "February 11, 2026",
    "relatedConceptIds": [
      "vibe-coding",
      "ten-man-parity",
      "audit-interview"
    ],
    "relatedGlossarySlugs": [
      "audit-interview-protocol",
      "vibe-coding"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "macro-coding-governance"
    ],
    "relatedToolIds": [
      "audit-interview"
    ],
    "companionHref": "/blog/reimagining-coding-interview"
  },
  {
    "id": "cio-shipping-faster",
    "title": "Hey, Senior PMs: Shipping Faster Won't Get You Promoted",
    "url": "https://www.cio.com/article/4128139/hey-senior-pms-shipping-faster-wont-get-you-promoted.html",
    "publisher": "CIO.com",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Shifts product management focus from feature output to margin contribution and P&L ownership.",
    "date": "February 6, 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus",
      "coordination-tax",
      "product-debt-index",
      "ev-se-framework",
      "aper-metric"
    ],
    "relatedGlossarySlugs": [
      "product-debt-index",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ],
    "relatedToolIds": [
      "pdi"
    ],
    "companionHref": "/blog/shipping-faster-wont-get-you-promoted"
  },
  {
    "id": "mtp-3-financial-metrics",
    "title": "The 3 Financial Metrics Every PM Needs on Their Scorecard",
    "url": "https://www.mindtheproduct.com/the-3-financial-metrics-every-pm-needs-on-their-scorecard/",
    "publisher": "Mind the Product",
    "domain": "Product Leadership",
    "type": "Executable",
    "thesis": "A deep dive into product P&L ownership, margin contribution, and capital efficiency for product leaders.",
    "date": "February 2026",
    "relatedConceptIds": [
      "product-economist",
      "ai-finops",
      "ai-cogs"
    ],
    "relatedGlossarySlugs": [
      "feature-level-finops",
      "synthetic-cogs"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ],
    "relatedToolIds": [
      "aueb",
      "pdi"
    ],
    "companionHref": "/blog/financial-metrics-scorecard",
    "relatedCurriculumTrackIds": [
      "product-economics"
    ]
  },
  {
    "id": "beehiiv-roadmap-killing-team",
    "title": "Your Roadmap Is Killing Your Team: Let’s Fix It",
    "url": "https://theaieconomist.beehiiv.com/p/your-roadmap-is-killing-your-team-let-s-fix-it",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Executable",
    "thesis": "Replaces feature timeline roadmaps with outcome-based commitment horizons.",
    "date": "February 2026",
    "relatedConceptIds": [
      "coordination-tax",
      "product-economist",
      "feature-bloat-calculus"
    ],
    "relatedToolIds": [
      "pdi"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-permission-slips",
    "title": "You’re Drowning Your Team in Permission Slips: Time to Burn Them",
    "url": "https://theaieconomist.beehiiv.com/p/you-re-drowning-your-team-in-permission-slips-time-to-burn-them",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Deconstructs governance bureaucracy and establishes autonomous execution parameters.",
    "date": "February 2026",
    "relatedConceptIds": [
      "coordination-tax",
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-product-vision-wallpaper",
    "title": "Your Product Vision Is Probably Wallpaper",
    "url": "https://theaieconomist.beehiiv.com/p/your-product-vision-is-probably-wallpaper",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Translates abstract vision statements into testable economic hypotheses.",
    "date": "February 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-tactical-guide-product",
    "title": "Your Tactical Guide to the Product Ladder",
    "url": "https://theaieconomist.beehiiv.com/p/your-tactical-guide-to-the-product",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Maps the career progression from associate PM to VP/CPO with specific skill thresholds at each transition.",
    "date": "February 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-6db-product-fundamentals",
    "title": "Product Fundamentals: The 6dB Framework",
    "url": "https://theaieconomist.beehiiv.com/p/6db",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Executable",
    "thesis": "Introduces a signal-to-noise measurement framework for evaluating product feature investments.",
    "date": "February 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-5-frameworks-double-product",
    "title": "5 Frameworks That Double Product Velocity",
    "url": "https://theaieconomist.beehiiv.com/p/5-frameworks-that-double-product",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Executable",
    "thesis": "Five operational frameworks for increasing product team throughput without adding headcount.",
    "date": "February 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus",
      "coordination-tax"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-pm-job-interview-lie",
    "title": "The PM Job Interview Is a Lie",
    "url": "https://theaieconomist.beehiiv.com/p/the-pm-job-interview-is-a-lie-its",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Exposes the structural mismatch between what PM interviews test and what PM roles actually require.",
    "date": "February 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "linkedin-hardest-truth-clarity",
    "title": "The Hardest Truth: Don’t Hire Visionaries, Hire for Clarity",
    "url": "https://www.linkedin.com/pulse/hardest-truth-dont-hire-visionaries-clarity-richard-ewing-eto2c/",
    "publisher": "LinkedIn",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Why execution clarity and analytical discipline outperform charismatic product vision.",
    "date": "February 2026",
    "relatedConceptIds": [
      "product-economist",
      "coordination-tax",
      "four-tiers-of-autonomy",
      "double-diamond-career-trajectory"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "linkedin-real-ai-opportunity",
    "title": "The Real AI Opportunity Isn’t a Chatbot: It’s a $25M Strategic Lever",
    "url": "https://www.linkedin.com/pulse/real-ai-opportunity-chatbot-its-25m-strategic-lever-your-ewing-nhyic/",
    "publisher": "LinkedIn",
    "domain": "AI Economics",
    "type": "Evergreen",
    "thesis": "Shifts executive AI strategy from conversational UI novelties to core operational cost reduction.",
    "date": "February 2026",
    "relatedConceptIds": [
      "ai-economics",
      "inference-economics",
      "cost-of-predictivity",
      "ai-roi"
    ],
    "relatedToolIds": [
      "aueb"
    ],
    "relatedFrameworkSlugs": [
      "economics",
      "inference-dividend-cascade"
    ]
  },
  {
    "id": "linkedin-product-leaders-secret",
    "title": "Product Leader’s Secret: Why 80% of Managers Are Stuck in 2024 Skills",
    "url": "https://www.linkedin.com/pulse/product-leaders-secret-why-80-managers-stuck-2024-skills-ewing-evu4c/",
    "publisher": "LinkedIn",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Defines the skill evolution required for product managers transitioning into AI and financial governance.",
    "date": "February 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "linkedin-tactical-guide-product-ladder",
    "title": "Your Tactical Guide to the Product Ladder",
    "url": "https://www.linkedin.com/pulse/your-tactical-guide-product-ladder-richard-ewing-qerrc/",
    "publisher": "LinkedIn",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Career progression framework mapping the competency thresholds from associate PM to VP of Product.",
    "date": "February 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "linkedin-5-frameworks-double-velocity",
    "title": "5 Frameworks That Double Product Velocity and Scale Your Impact",
    "url": "https://www.linkedin.com/pulse/5-frameworks-double-product-velocity-scale-your-impact-richard-ewing-rt2vc/",
    "publisher": "LinkedIn",
    "domain": "Product Leadership",
    "type": "Executable",
    "thesis": "Operational frameworks for increasing team throughput through structural efficiency rather than headcount.",
    "date": "February 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus",
      "coordination-tax"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "builtin-business-test",
    "title": "I Built an Incredible AI Product That Nobody Wanted. Here's Why.",
    "url": "https://builtin.com/articles/ai-product-business-test",
    "publisher": "Built In",
    "domain": "Product Leadership",
    "type": "Executable",
    "editorsPick": true,
    "thesis": "Diagnostic evaluation to audit whether an AI feature has viable gross margin potential before deployment.",
    "date": "January 7, 2026",
    "relatedConceptIds": [
      "cost-of-predictivity",
      "product-economist",
      "ai-margin-squeeze",
      "ai-roi",
      "ai-product-management"
    ],
    "relatedGlossarySlugs": [
      "product-debt-index",
      "ai-volatility-tax"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ],
    "relatedToolIds": [
      "pdi",
      "aueb"
    ],
    "companionHref": "/blog/ai-product-business-test"
  },
  {
    "id": "hackernoon-zero-customers",
    "title": "The Best AI Product I Ever Led Had Zero Customers",
    "url": "https://hackernoon.com/the-best-ai-product-i-ever-led-had-zero-customers",
    "publisher": "HackerNoon",
    "domain": "Product Leadership",
    "type": "Time-Sensitive",
    "thesis": "Forensic breakdown of technical excellence versus product-market fit failures in AI startups.",
    "date": "January 2026",
    "relatedConceptIds": [
      "product-economist",
      "cost-of-predictivity",
      "feature-bloat-calculus"
    ],
    "relatedGlossarySlugs": [
      "product-debt-index"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ],
    "companionHref": "/blog/best-ai-product-zero-customers"
  },
  {
    "id": "beehiiv-clarity-to-compass",
    "title": "From Clarity to Compass: Why I Walked Away and What You’ll Get Here",
    "url": "https://theaieconomist.beehiiv.com/p/from-clarity-to-compass-why-i-walked-away-and-what-you-ll-get-here",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Time-Sensitive",
    "thesis": "Foundational manifesto introducing the Product Economist framework and research agenda.",
    "date": "January 2026",
    "relatedConceptIds": [
      "product-economist",
      "ai-economics",
      "ai-economist"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-10-brutal-lessons",
    "title": "10 Brutal Product Lessons I Learned the Hard Way",
    "url": "https://theaieconomist.beehiiv.com/p/10-brutal-product-lessons-i-learned-the-hard-way",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Hard-earned operational rules on feature bloat, roadmap fantasy, and revenue accountability.",
    "date": "January 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus",
      "coordination-tax"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-ebook-product-quarterback",
    "title": "Announcing My eBook: Product Quarterback",
    "url": "https://theaieconomist.beehiiv.com/p/announcing-my-ebook-product-quarterback",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Time-Sensitive",
    "thesis": "Introduces the Product Quarterback operating model for cross-functional product leaders managing P&L responsibility.",
    "date": "January 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-product-managers-core-fundamentals",
    "title": "The Product Manager's Core Fundamentals",
    "url": "https://theaieconomist.beehiiv.com/p/the-product-managers-core-fundamentals",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Defines the foundational competencies required for product managers to operate as business owners rather than feature coordinators.",
    "date": "January 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus",
      "coordination-tax"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "beehiiv-breaking-into-product-management",
    "title": "Breaking Into Product Management",
    "url": "https://theaieconomist.beehiiv.com/p/breaking-into-product-management",
    "publisher": "Beehiiv",
    "domain": "Career Economics",
    "type": "Evergreen",
    "thesis": "Structural guide for career-switchers entering product management with emphasis on financial literacy over certification.",
    "date": "January 2026",
    "relatedConceptIds": [
      "product-economist"
    ],
    "relatedFrameworkSlugs": [
      "engineering",
      "ceo-enterprise-operating-model"
    ]
  },
  {
    "id": "beehiiv-stop-confusing-product-project",
    "title": "Stop Confusing Product and Project Management",
    "url": "https://theaieconomist.beehiiv.com/p/stop-confusing-product-project-and",
    "publisher": "Beehiiv",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Distinguishes product ownership (outcome accountability) from project execution (timeline delivery) at the structural level.",
    "date": "January 2026",
    "relatedConceptIds": [
      "product-economist",
      "coordination-tax"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "linkedin-game-product-leadership",
    "title": "The Game of Product Leadership: Why You Need More Than a Hunch",
    "url": "https://www.linkedin.com/pulse/game-product-leadership-why-you-need-more-than-hunch-richard-ewing-qv6qc/",
    "publisher": "LinkedIn",
    "domain": "Product Leadership",
    "type": "Evergreen",
    "thesis": "Replaces intuitive product management with empirical data models and financial metrics.",
    "date": "January 2026",
    "relatedConceptIds": [
      "product-economist",
      "feature-bloat-calculus"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  },
  {
    "id": "linkedin-genesis-starting-unfiltered",
    "title": "Genesis: Starting Unfiltered  -  Why I’m Writing",
    "url": "https://www.linkedin.com/pulse/genesis-starting-unfiltered-why-richard-ewing-4zijc/",
    "publisher": "LinkedIn",
    "domain": "Product Leadership",
    "type": "Time-Sensitive",
    "thesis": "Personal manifesto on bringing intellectual rigor and financial literacy to product management.",
    "date": "January 2026",
    "relatedConceptIds": [
      "product-economist",
      "ai-economics"
    ],
    "relatedFrameworkSlugs": [
      "product",
      "general-contractor-pm"
    ]
  }
];

export const VERIFIED_PUBLICATION_COUNT = RESEARCH_CORPUS.length;
