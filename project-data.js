window.PORTFOLIO_PROJECTS = [
  {
    "id": "frame-delta",
    "title": "Frame Delta",
    "categories": [
      "cv",
      "software"
    ],
    "tags": [
      "Computer vision",
      "Visual QA",
      "Image registration"
    ],
    "summary": "Find missing checkout controls despite small screenshot shifts.",
    "problem": "Capture jitter buries real edits in visual regression reports.",
    "approach": "Estimate translation from edges, check ambiguity and outline connected regions of changed pixels.",
    "results": [
      {
        "label": "Synthetic pairs",
        "value": "80"
      },
      {
        "label": "Exact patch boxes",
        "value": "40 of 40"
      },
      {
        "label": "Raw false alarms",
        "value": "30 of 40"
      },
      {
        "label": "Aligned false alarms",
        "value": "0 of 40"
      }
    ],
    "limitations": "Synthetic testing only. Alignment can hide real shifts. A six-pixel shift exceeds the search window and triggered 47 regions.",
    "credit": "AI-assisted implementation using OpenAI Codex.",
    "links": [
      {
        "label": "Live CV demo",
        "url": "https://haseeb0033.github.io/ai-engineering-portfolio/frame-delta/"
      },
      {
        "label": "Source and evaluation",
        "url": "https://github.com/haseeb0033/frame-delta"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/frame-delta.png",
        "alt": "Checkout comparison with a red outline around a missing button",
        "caption": "Actual Chromium screenshot with a synthetic checkout.",
        "type": "Screenshot"
      }
    ]
  },
  {
    "id": "clause-shift",
    "title": "Clause Shift",
    "categories": [
      "nlp",
      "software"
    ],
    "tags": [
      "NLP",
      "Contract review",
      "Global assignment"
    ],
    "summary": "Compare revised scopes of work even when clauses change order.",
    "problem": "Freelancers need to spot payment and permission changes buried in rearranged drafts.",
    "approach": "Combine TF-IDF similarity with one-to-one assignment, flag ambiguous matches and export word-level evidence locally.",
    "results": [
      {
        "label": "Synthetic draft pairs",
        "value": "6"
      },
      {
        "label": "Correct links",
        "value": "17 of 18"
      },
      {
        "label": "Pair F1",
        "value": "0.971"
      },
      {
        "label": "Greedy F1",
        "value": "0.857"
      }
    ],
    "limitations": "English heuristics and one clause per line. Synthetic pairing checks only. Verify every edit against the original drafts.",
    "credit": "AI-assisted implementation with OpenAI Codex.",
    "links": [
      {
        "label": "Live NLP demo",
        "url": "https://haseeb0033.github.io/ai-engineering-portfolio/clause-shift/"
      },
      {
        "label": "Source and evaluation",
        "url": "https://github.com/haseeb0033/clause-shift"
      }
    ],
    "visuals": [
      {
        "src": "assets/projects/clause-shift.png",
        "alt": "Review queue showing changed PKR fees and permissions",
        "caption": "Actual Clause Shift screenshot with synthetic drafts.",
        "type": "Screenshot"
      }
    ]
  },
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
    "limitations": "Controlled, small seeded simulation; not a real-world population forecast, LLM benchmark or validated policy recommendation. Baseline final population was 8, 8 and 9; all three control runs collapsed by day 21. Browser demo scope: Original pinned Python engine runs fresh seeded experiments in isolated browser WebAssembly; verified control and combined policies. The full 3D desktop interface remains local.",
    "credit": "Built with Astra/Codex; credits the original STMU Mohalla engine and team, not sole authorship.",
    "links": [
      {
        "label": "Live Autopilot experiment lab",
        "url": "https://haseeb0033.github.io/living-world/autopilot/"
      },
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
    "limitations": "Generated fixtures only; no real on-call deployment or production accuracy claim. Missed links remain a review concern. Browser demo scope: Browser implementation executes the original Python grouping logic on local inputs via Pyodide; first load requires CDN.",
    "credit": "AI-assisted prototype; documented synthetic evaluation, not sole manual implementation.",
    "links": [
      {
        "label": "Live NLP demo",
        "url": "https://haseeb0033.github.io/pulse-fold/"
      },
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
    "limitations": "Synthetic 60 copies and 80 negatives; not real commerce accuracy. No automatic inventory merge. Browser demo scope: Original OpenCV computation on synthetic images verified. Local photo chooser remains independently untested.",
    "credit": "AI-assisted prototype; documented synthetic evaluation, not sole manual implementation.",
    "links": [
      {
        "label": "Live computer vision demo",
        "url": "https://haseeb0033.github.io/catalog-lens/?v=2ba206e"
      },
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
        "label": "True blank pages flagged",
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
    "limitations": "Synthetic fixture only. The missed pencil tick is a known failure; no automatic deletion or production scanner performance claim. Browser demo scope: Original Python/OpenCV analysis on generated rasters in-browser; review decisions and export. PDF upload requires the local original Flask app.",
    "credit": "AI-assisted prototype; documented synthetic evaluation, not sole manual implementation.",
    "links": [
      {
        "label": "Live raster review demo",
        "url": "https://haseeb0033.github.io/duplex-watch/"
      },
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
    "limitations": "Synthetic benchmark is not real-store precision. Review every match; unsupported scripts and unseen qualifiers can be lost and need conservative manual screening. No automatic inventory writes. Browser demo scope: Original Python matching in-browser via Pyodide, bounded to 100 rows; unsupported mixed-script and UHT examples defer for review.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "Live catalog matching demo",
        "url": "https://haseeb0033.github.io/bazaar-link/"
      },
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
    "limitations": "Not a complete literature search or verified final research answer. The illustration is not a deployed dashboard. Browser demo scope: Browser ranking, deduplication and evidence draft on local normalized metadata; no live OpenAlex retrieval, Ollama or generated synthesis.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "Live research ranking demo",
        "url": "https://haseeb0033.github.io/agentic-research-scout/demo/"
      },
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
    "limitations": "Validation target did not generalize; not factory deployment. Human review and abstention remain necessary. Browser demo scope: Retrained published MLP inference using actual 27-feature inputs; tested invalid row handling. Scores are uncalibrated and human review is required.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "Live ANN inference demo",
        "url": "https://haseeb0033.github.io/daily-tools/#steel"
      },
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
    "limitations": "Controlled synthetic receipt geometry only; no real-camera or OCR accuracy claim. Browser demo scope: Original three-band projection estimator runs in browser Python; actual synthetic -9.8° correction with visible before/after verified.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "Live document deskew demo",
        "url": "https://haseeb0033.github.io/daily-tools/#deskew"
      },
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
    "limitations": "Negative recall below 85% validation target. A review priority is not actual urgency or refund eligibility; local data needs separate evaluation. Browser demo scope: Retrained word/character TF-IDF logistic regression executes locally in the browser; scores only route review priority and do not determine urgency.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "Live Roman Urdu NLP demo",
        "url": "https://haseeb0033.github.io/daily-tools/#urdu"
      },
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
    "limitations": "Deterministic analysis of inputs, not automated proof of reproduction; synthetic demo. Browser demo scope: Browser log grouping, line references and synthetic cart regression verified; no external ticket submission.",
    "credit": "AI-assisted prototype; documented testing and evidence, not a claim of sole manual implementation.",
    "links": [
      {
        "label": "Live evidence & regression demo",
        "url": "https://haseeb0033.github.io/bug-to-ticket/dist/"
      },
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
    "limitations": "Course evaluation only, not production benchmark. Final result used authorized DeepSeek reasoning and research tools. The Hugging Face Space currently hosts source only, not a working Python demo backend.",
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
    "limitations": "Educational simulation; no production scheduling or performance guarantee. The team’s public repository is a placeholder; no prototype source or live demo is publicly verified.",
    "credit": "Academic team project. Abdul contributed to the Time Tower visualization direction; prototype source is not publicly available.",
    "links": [
      {
        "label": "Team repository (placeholder)",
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
      },
      {
        "label": "Free Agensi skill",
        "url": "https://www.agensi.io/skills/duegap-payday-cash-flow-bill-timing-forecast"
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
window.ADDITIONAL_LIVE_DEMOS = [
  {
    "title": "ParcelOps",
    "scope": "Actual browser-based parcel workflow with synthetic data; attention filter verified 5/9 rows.",
    "live": "https://haseeb0033.github.io/parcelops/",
    "source": "https://github.com/haseeb0033/parcelops"
  },
  {
    "title": "CivicFix Neighborhood",
    "scope": "Local-first browser issue reporting; created, resolved and deleted a fictional report.",
    "live": "https://haseeb0033.github.io/civicfix-neighborhood/",
    "source": "https://github.com/haseeb0033/civicfix-neighborhood"
  },
  {
    "title": "HSB AI Professor — offline review",
    "scope": "Browser port of Android Review.kt grading, retry and study review; no native app or Gemini.",
    "live": "https://haseeb0033.github.io/HSB-AI-PROFESSOR-/demo/",
    "source": "https://github.com/haseeb0033/HSB-AI-PROFESSOR-"
  },
  {
    "title": "Car Membership System",
    "scope": "Browser-only fictional membership demo; pricing, duration, duplicate guard and search. No database, payments or real records.",
    "live": "https://haseeb0033.github.io/CAR-MEMBERSHIP-SYSTEM/",
    "source": "https://github.com/haseeb0033/CAR-MEMBERSHIP-SYSTEM"
  },
  {
    "title": "Smart Phone Assistant",
    "scope": "Original React app; local command parsing and reminder editing. Gemini disabled; contact actions preview-only.",
    "live": "https://haseeb0033.github.io/smart-phone-assistant/",
    "source": "https://github.com/haseeb0033/smart-phone-assistant"
  },
  {
    "title": "CSV Audit",
    "scope": "Original field-count and unique-key validation; duplicate and missing field checks verified.",
    "live": "https://haseeb0033.github.io/daily-tools/#csv",
    "source": "https://github.com/haseeb0033/daily-tools/tree/main/2026-12-21-csv-check"
  },
  {
    "title": "Trip Settlement",
    "scope": "Exact integer-cent split; synthetic settlement generated two 500-cent payments.",
    "live": "https://haseeb0033.github.io/daily-tools/#trip",
    "source": "https://github.com/haseeb0033/daily-tools/tree/main/2026-12-21-trip-settle"
  },
  {
    "title": "Caption Shift",
    "scope": "Fixed-offset SRT correction; +500 ms cue shift verified. Not drift correction.",
    "live": "https://haseeb0033.github.io/daily-tools/#caption",
    "source": "https://github.com/haseeb0033/daily-tools/tree/main/2026-12-22-caption-shift"
  },
  {
    "title": "Meeting Gaps",
    "scope": "Actual one-day common free-window calculations; no calendar access.",
    "live": "https://haseeb0033.github.io/daily-tools/#meeting",
    "source": "https://github.com/haseeb0033/daily-tools/tree/main/2026-12-23-meeting-gap"
  },
  {
    "title": "Recipe Scale",
    "scope": "Exact fraction scaling; outputs 3¾ cups oats and 1¼ cups milk in example.",
    "live": "https://haseeb0033.github.io/daily-tools/#recipe",
    "source": "https://github.com/haseeb0033/daily-tools/tree/main/2026-12-24-recipe-scale"
  },
  {
    "title": "Contrast Pick",
    "scope": "WCAG relative luminance and candidate ranking; 12.72:1 white example verified.",
    "live": "https://haseeb0033.github.io/daily-tools/#contrast",
    "source": "https://github.com/haseeb0033/daily-tools/tree/main/2026-12-25-contrast-pick"
  }
];
