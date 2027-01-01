window.PORTFOLIO_PROJECTS = [
  {
    "id": "living-world",
    "title": "Living World 2.0",
    "categories": [
      "agent",
      "software"
    ],
    "tags": [
      "Multi-agent simulation",
      "Python",
      "3D interface"
    ],
    "summary": "A living 3D town with 20 simulated residents, social interactions, jobs, economic state and policy experiments.",
    "problem": "How can we reason about a complex simulated community and test interventions rather than only watch an animation?",
    "approach": "A 3D frontend connects to a town simulation with persistent agent state, agent profiles, economic ledger and reproducible offline experiments. Matched runs compared baseline and combined policies across seeds 1–3.",
    "results": [
      {
        "label": "Initial residents",
        "value": "20"
      },
      {
        "label": "Matched trials",
        "value": "6"
      },
      {
        "label": "Node tests",
        "value": "7/7"
      },
      {
        "label": "Combined policy",
        "value": "20 / 20 / 19 survivors"
      }
    ],
    "limitations": "Controlled, small seeded simulation; not a real-world population forecast, LLM benchmark or validated policy recommendation. Baseline final population was 8, 8 and 9; all three control runs collapsed by day 21.",
    "credit": "Built with Astra/Codex; credits the original STMU Mohalla engine and team, not sole authorship.",
    "links": [
      {
        "label": "GitHub repository",
        "url": "https://github.com/haseeb0033/living-world"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/normal.jpg",
        "alt": "Actual 3D town simulation",
        "caption": "Actual run: Willowbrook town interface.",
        "type": "Screenshot"
      },
      {
        "src": "assets/projects/profile.jpg",
        "alt": "Agent profile and state",
        "caption": "Actual run: individual resident profile and memory.",
        "type": "Screenshot"
      },
      {
        "src": "assets/projects/lab-results.jpg",
        "alt": "Experiment lab results",
        "caption": "Actual run: matched simulation experiment results.",
        "type": "Screenshot"
      }
    ]
  },
  {
    "id": "pr-agent",
    "title": "Read-only MCP PR Agent",
    "categories": [
      "agent",
      "software"
    ],
    "tags": [
      "MCP",
      "FastAPI",
      "Vercel"
    ],
    "summary": "Evidence-oriented PR and CI review with explicit read-only boundaries.",
    "problem": "AI coding workflows need reliable context before taking external actions.",
    "approach": "Four typed tools, two policy resources and one review prompt; validate inputs, inspect PR evidence, and preview notifications without publishing. Includes mocked GitHub/CI inputs and webhook tests.",
    "results": [
      {
        "label": "Local tests",
        "value": "10"
      },
      {
        "label": "MCP tools",
        "value": "4"
      },
      {
        "label": "Resources",
        "value": "2"
      },
      {
        "label": "Prompt",
        "value": "1"
      }
    ],
    "limitations": "Deployed preview is read-only, uses synthetic CI facts; no deployed LLM, production PR writes or Slack sends.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "Live demo",
        "url": "https://pr-agent-mcp-hosted.vercel.app/"
      },
      {
        "label": "Source",
        "url": "https://github.com/haseeb0033/daily-tools/tree/main/2026-12-27-mcp-pr-agent"
      },
      {
        "label": "MCP directory listing",
        "url": "https://mcpservers.org/servers/pr-agent-mcp-hosted-vercel-app"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/pr-0.svg",
        "alt": "PR review workflow",
        "caption": "Illustrative workflow from the GitHub documentation.",
        "type": "Diagram"
      }
    ]
  },
  {
    "id": "pulse-fold",
    "title": "Pulse Fold",
    "categories": [
      "nlp",
      "ml",
      "software"
    ],
    "tags": [
      "NLP",
      "Alert triage",
      "Evaluation"
    ],
    "summary": "Groups repeated alerts without discarding the source evidence.",
    "problem": "A flood of similar alerts overwhelms operators, but indiscriminate grouping hides distinct incidents.",
    "approach": "Compare exact matching to constrained NLP pairing, preserving original events and evaluating pair links.",
    "results": [
      {
        "label": "Synthetic events",
        "value": "252"
      },
      {
        "label": "Pair F1",
        "value": "0.8780"
      },
      {
        "label": "Exact baseline F1",
        "value": "0.2963"
      },
      {
        "label": "Links still missed",
        "value": "60"
      }
    ],
    "limitations": "Generated fixtures only; no real on-call deployment or production accuracy claim. Missed links remain a review concern.",
    "credit": "AI-assisted prototype; documented synthetic evaluation, not sole manual implementation.",
    "links": [
      {
        "label": "Source and evaluation",
        "url": "https://github.com/haseeb0033/pulse-fold"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/pulse.png",
        "alt": "Actual Pulse Fold interface",
        "caption": "Actual prototype screenshot from the controlled replay.",
        "type": "Screenshot"
      }
    ]
  },
  {
    "id": "catalog-lens",
    "title": "Catalog Lens",
    "categories": [
      "cv",
      "ml"
    ],
    "tags": [
      "Computer vision",
      "Image alignment",
      "Human review"
    ],
    "summary": "Recognizes re-framed product-photo copies while routing ambiguous pairs to review.",
    "problem": "Similar images may refer to different products; a duplicate detector should not silently merge or delete them.",
    "approach": "Compare perceptual-hash baseline to image alignment with conservative review thresholds.",
    "results": [
      {
        "label": "Synthetic copies flagged",
        "value": "60/60"
      },
      {
        "label": "False copy flags",
        "value": "0"
      },
      {
        "label": "Additional review pairs",
        "value": "60"
      },
      {
        "label": "Hash baseline false flags",
        "value": "41"
      }
    ],
    "limitations": "Synthetic 60 copies and 80 negatives; not real commerce accuracy. No automatic inventory merge.",
    "credit": "AI-assisted prototype; documented synthetic evaluation, not sole manual implementation.",
    "links": [
      {
        "label": "Source and evaluation",
        "url": "https://github.com/haseeb0033/catalog-lens"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/catalog-lens.svg",
        "alt": "Catalog Lens controlled comparison",
        "caption": "Illustrative chart of documented synthetic benchmark results.",
        "type": "Benchmark diagram"
      }
    ]
  },
  {
    "id": "duplex-watch",
    "title": "Duplex Watch",
    "categories": [
      "cv",
      "software"
    ],
    "tags": [
      "Document vision",
      "Selective review",
      "Raster analysis"
    ],
    "summary": "Flags potentially blank scanned pages without deleting uncertain content.",
    "problem": "Blank-page removal risks losing faint pencil marks and stamps.",
    "approach": "Use document raster evidence and conservative review gates; compare synthetic marked and blank pages.",
    "results": [
      {
        "label": "Synthetic pages",
        "value": "112"
      },
      {
        "label": "Blank candidates",
        "value": "32/48"
      },
      {
        "label": "Review pages",
        "value": "63"
      },
      {
        "label": "Pencil marks missed",
        "value": "1"
      }
    ],
    "limitations": "Synthetic fixture only. The missed pencil tick is a known failure; no automatic deletion or production scanner performance claim.",
    "credit": "AI-assisted prototype; documented synthetic evaluation, not sole manual implementation.",
    "links": [
      {
        "label": "Source and evaluation",
        "url": "https://github.com/haseeb0033/duplex-watch"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/duplex-watch.svg",
        "alt": "Duplex Watch controlled comparison",
        "caption": "Illustrative chart of documented synthetic benchmark results.",
        "type": "Benchmark diagram"
      }
    ]
  },
  {
    "id": "bazaar",
    "title": "Bazaar Link",
    "categories": [
      "nlp",
      "ml",
      "software"
    ],
    "tags": [
      "NLP",
      "TF-IDF",
      "Catalog matching"
    ],
    "summary": "Reconciles supplier catalog titles and packs, with uncertain matches routed to a reviewer.",
    "problem": "Retail lists may use different spellings, units and product identifiers, leading to false merges.",
    "approach": "Normalize Roman Urdu and English aliases and compare pack sizes; blend character and word TF-IDF, score margin, assignment safeguards and abstention.",
    "results": [
      {
        "label": "Synthetic test rows",
        "value": "78"
      },
      {
        "label": "Correct suggestions",
        "value": "43"
      },
      {
        "label": "Wrong suggestions",
        "value": "0 in frozen test"
      },
      {
        "label": "Deferred",
        "value": "35"
      }
    ],
    "limitations": "Synthetic benchmark is not real-store precision. Review every match; unsupported scripts and unseen qualifiers can be lost and need conservative manual screening. No automatic inventory writes.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "GitHub repository",
        "url": "https://github.com/haseeb0033/bazaar-link"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/bazaar-0.svg",
        "alt": "Illustrative CLI match queue",
        "caption": "Synthetic CLI review queue concept, not an actual GUI.",
        "type": "Mockup"
      }
    ]
  },
  {
    "id": "scout",
    "title": "Agentic Research Scout",
    "categories": [
      "agent",
      "nlp"
    ],
    "tags": [
      "OpenAlex",
      "Ollama",
      "Research"
    ],
    "summary": "Local-first research workflow for finding literature and organizing source evidence.",
    "problem": "Research is time consuming and unreliable claims can be hard to trace.",
    "approach": "A local CLI workflow retrieves literature, structures source references and provides a report for human review. Offline tests use mocked sources.",
    "results": [
      {
        "label": "Offline tests",
        "value": "5 passed"
      },
      {
        "label": "License",
        "value": "MIT"
      },
      {
        "label": "Model option",
        "value": "Local"
      }
    ],
    "limitations": "Not a complete literature search or verified final research answer. The illustration is not a deployed dashboard.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "GitHub repository",
        "url": "https://github.com/haseeb0033/agentic-research-scout"
      },
      {
        "label": "Agensi skill",
        "url": "https://www.agensi.io/skills/research-scout-literature-review-cited-briefs"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/scout-0.svg",
        "alt": "Illustrative research report interface",
        "caption": "Illustrative report mockup; the implementation is a CLI.",
        "type": "Mockup"
      }
    ]
  },
  {
    "id": "steel",
    "title": "Steel Defect Review Queue",
    "categories": [
      "ml"
    ],
    "tags": [
      "ANN",
      "Random Forest",
      "UCI"
    ],
    "summary": "Examines classifier performance to route uncertain industrial inspection records for review.",
    "problem": "Automated quality decisions need uncertainty handling rather than treating predicted labels as truth.",
    "approach": "Compare ANN and random forest on a UCI steel dataset and evaluate the generalization of review thresholds.",
    "results": [
      {
        "label": "Records",
        "value": "1,941"
      },
      {
        "label": "ANN accuracy",
        "value": "70.95%"
      },
      {
        "label": "RF accuracy",
        "value": "74.81%"
      },
      {
        "label": "Tests",
        "value": "7"
      }
    ],
    "limitations": "Validation target did not generalize; not factory deployment. Human review and abstention remain necessary.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "Source & results",
        "url": "https://github.com/haseeb0033/daily-tools/tree/main/2026-12-26-steel-review"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/steel.png",
        "alt": "Synthetic review queue sample",
        "caption": "Documented synthetic three-record review output.",
        "type": "Benchmark"
      }
    ]
  },
  {
    "id": "deskew",
    "title": "Document Form Deskew",
    "categories": [
      "cv"
    ],
    "tags": [
      "Computer vision",
      "OpenCV",
      "OCR preprocessing"
    ],
    "summary": "Corrects tilted receipt scans, with abstention for uncertain geometric estimates.",
    "problem": "Skewed scanned documents can interfere with downstream document processing.",
    "approach": "Three horizontal bands estimate orientation using projection profiles; require at least two agreeing bands before correction. Compared with ink PCA and unchanged forms.",
    "results": [
      {
        "label": "Synthetic forms",
        "value": "27"
      },
      {
        "label": "Unchanged residual",
        "value": "6.133°"
      },
      {
        "label": "Ink PCA residual",
        "value": "2.323°"
      },
      {
        "label": "Three-band residual",
        "value": "0.019°"
      }
    ],
    "limitations": "Controlled synthetic receipt geometry only; no real-camera or OCR accuracy claim.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "Source & tests",
        "url": "https://github.com/haseeb0033/daily-tools/tree/main/2026-12-27-form-deskew"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/deskew.png",
        "alt": "Synthetic receipt alignment benchmark",
        "caption": "Actual controlled comparison output; synthetic input forms.",
        "type": "Benchmark"
      }
    ]
  },
  {
    "id": "triage",
    "title": "Roman Urdu Review Triage",
    "categories": [
      "nlp",
      "ml"
    ],
    "tags": [
      "Roman Urdu",
      "TF-IDF",
      "Logistic regression"
    ],
    "summary": "Prioritizes negative feedback for human review using a hybrid lexical classifier.",
    "problem": "Customer support language often mixes English and Roman Urdu, while negative feedback needs timely review.",
    "approach": "Grouped normalized duplicates before splitting; compare word-only against character plus word features on held-out UCI comments.",
    "results": [
      {
        "label": "Held-out comments",
        "value": "3,854"
      },
      {
        "label": "Hybrid macro F1",
        "value": "0.6432"
      },
      {
        "label": "Baseline macro F1",
        "value": "0.6200"
      },
      {
        "label": "Negative recall",
        "value": "83.8%"
      }
    ],
    "limitations": "Negative recall below 85% validation target. A review priority is not actual urgency or refund eligibility; local data needs separate evaluation.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "Source & results",
        "url": "https://github.com/haseeb0033/daily-tools/tree/main/2026-12-27-review-triage"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/triage-0.svg",
        "alt": "Roman Urdu classification workflow",
        "caption": "Illustrative workflow and sample output.",
        "type": "Diagram"
      }
    ]
  },
  {
    "id": "sentiment",
    "title": "Sentiment Evidence MCP",
    "categories": [
      "agent",
      "nlp"
    ],
    "tags": [
      "MCP",
      "NLP",
      "Vercel"
    ],
    "summary": "Discoverable tools for analyzing feedback and comparing simple sentiment baselines.",
    "problem": "Support tools should expose interpretable evidence rather than hide classification behind a single answer.",
    "approach": "Remote MCP tools analyze_feedback, extract_keywords and compare_baseline; local tests plus a verified remote example.",
    "results": [
      {
        "label": "Feedback tests",
        "value": "9"
      },
      {
        "label": "Remote tools",
        "value": "3"
      },
      {
        "label": "Sample polarity",
        "value": "−0.35"
      }
    ],
    "limitations": "Lightweight sentiment prototype; not a production classifier or verified multilingual accuracy.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "Live demo",
        "url": "https://sentiment-mcp-hosted.vercel.app/"
      },
      {
        "label": "Source",
        "url": "https://github.com/haseeb0033/daily-tools/tree/main/2026-12-27-mcp-sentiment-review"
      },
      {
        "label": "MCP directory listing",
        "url": "https://mcpservers.org/servers/sentiment-mcp-hosted-vercel-app"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/sentiment-0.svg",
        "alt": "Sentiment evidence flow",
        "caption": "Illustrative example from the project README.",
        "type": "Diagram"
      }
    ]
  },
  {
    "id": "bug",
    "title": "Bug-to-Ticket",
    "categories": [
      "software"
    ],
    "tags": [
      "QA",
      "Log analysis",
      "Evidence"
    ],
    "summary": "Turns logs and evidence into structured bug reports with redactable context.",
    "problem": "QA handoffs often lack clear reproduction evidence and developers need a concise report.",
    "approach": "Group matching log symptoms, mask sensitive tokens, build a structured ticket, export Markdown and compare fixed versus broken demo states.",
    "results": [
      {
        "label": "Example broken cart",
        "value": "PKR 1,200"
      },
      {
        "label": "Example fixed cart",
        "value": "PKR 2,400"
      },
      {
        "label": "Export",
        "value": "Markdown"
      }
    ],
    "limitations": "Deterministic analysis of inputs, not automated proof of reproduction; synthetic demo.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "GitHub repository",
        "url": "https://github.com/haseeb0033/bug-to-ticket"
      },
      {
        "label": "Free Agensi skill",
        "url": "https://www.agensi.io/skills/bug-to-ticket-log-analysis-bug-reports"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/bug-0.svg",
        "alt": "Illustrative log investigation workflow",
        "caption": "Illustrative example of log and cart evidence.",
        "type": "Mockup"
      }
    ]
  },
  {
    "id": "hf",
    "title": "Hugging Face research agent",
    "categories": [
      "agent"
    ],
    "tags": [
      "Agentic AI",
      "Tool use",
      "Evaluation"
    ],
    "summary": "Iterative final assignment research agent with bounded tools and official passing result.",
    "problem": "Agent performance depends on tool selection, evidence and model behavior.",
    "approach": "AI-assisted iterations with local CPU/GPU and stronger reasoning models, public research/OCR tools, independent practice cases and official evaluation.",
    "results": [
      {
        "label": "Final score",
        "value": "45%"
      },
      {
        "label": "Course threshold",
        "value": "30%"
      },
      {
        "label": "Correct",
        "value": "9 / 20"
      },
      {
        "label": "Unit tests",
        "value": "14"
      }
    ],
    "limitations": "Course evaluation only, not production benchmark. Final result used authorized DeepSeek reasoning and research tools.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "Hugging Face source",
        "url": "https://huggingface.co/spaces/Haseeb0033/unit4-local-research-agent/tree/main"
      },
      {
        "label": "LinkedIn story",
        "url": "https://www.linkedin.com/feed/update/urn:li:activity:7542824147605917696/"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/hf.svg",
        "alt": "Research agent architecture diagram",
        "caption": "Illustrative architecture, not a working-screen capture.",
        "type": "Diagram"
      }
    ]
  },
  {
    "id": "time-travel",
    "title": "Time Travel Town",
    "categories": [
      "software"
    ],
    "tags": [
      "Python",
      "Parallel computing",
      "Time Warp"
    ],
    "summary": "Academic team simulator for optimistic parallel discrete-event processing.",
    "problem": "How do parallel event processors handle causality and show rewinds clearly?",
    "approach": "Four logical processes represent a town; Time Warp simulation logs and visualizations show processed events and rollbacks. The Time Tower is designed to display history together.",
    "results": [
      {
        "label": "Processes",
        "value": "4"
      },
      {
        "label": "Scope",
        "value": "Academic team"
      }
    ],
    "limitations": "Educational simulation; no production scheduling or performance guarantee.",
    "credit": "Team academic project; see repository for authorship.",
    "links": [
      {
        "label": "Team repository",
        "url": "https://github.com/MuhammadAbdulrehman-bit/Time-Travel-Town"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/time.svg",
        "alt": "Time Travel Town architecture diagram",
        "caption": "Illustrative architecture, not a working-screen capture.",
        "type": "Diagram"
      }
    ]
  },
  {
    "id": "duegap",
    "title": "DueGap Payday Forecast",
    "categories": [
      "software"
    ],
    "tags": [
      "Local-first product",
      "Cash-flow simulation",
      "Testing"
    ],
    "summary": "A standalone offline bill-timing forecast and separate agent skill.",
    "problem": "Budget totals do not reveal whether bills come due before reliable income arrives.",
    "approach": "Deterministic recurrence and date-aware cash forecast separating confirmed from expected income. Local backup export and mobile-responsive interface.",
    "results": [
      {
        "label": "Standalone automated checks",
        "value": "46"
      },
      {
        "label": "Agent CLI checks",
        "value": "31"
      },
      {
        "label": "Release status",
        "value": "Live"
      }
    ],
    "limitations": "Synthetic data and desktop/mobile viewport QA only; physical Android and buyer usability not yet verified. Not financial advice; no sales claim.",
    "credit": "AI-assisted build and testing; Abdul directed product decisions and approved release.",
    "links": [
      {
        "label": "Public product",
        "url": "https://haseeb515.gumroad.com/l/duegap-payday-forecast"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/duegap.jpg",
        "alt": "DueGap published product preview",
        "caption": "Screenshot-based published cover; fictional cash forecast.",
        "type": "Product preview"
      }
    ]
  }
];
