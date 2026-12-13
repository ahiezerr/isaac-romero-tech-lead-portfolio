const projects = [
  {
    title: "Document Management Platform",
    description: "Organizes legal case files, generates documents from templates, and helps reviewers spot contract risks and query case records.",
    category: "Document intelligence / regulated workflow",
    color: "#74cdb8",
    stack: ".NET 10 · Blazor · MAUI · EF Core",
    graphify: {
      image: "assets/graphify/document-management.png",
      alt: "Sanitized Graphify community projection for the document management platform.",
      nodes: "6,344 nodes",
      edges: "13,398 edges",
      communities: "586 communities",
      sizes: [167, 156, 151, 139, 138, 115, 113, 107],
      layers: [
        ["Review", "Checklists · participants · comments"],
        ["Catalog", "Taxonomy · templates · versions"],
        ["Identity & access", "Users · roles · permissions"],
        ["API boundary", "Endpoints · authorization · result handling"],
        ["Document domain", "Documents · services · repositories"],
        ["Editing UI", "Rich editor · dynamic forms · client actions"],
        ["Case workspace", "Document detail · updates · polling"],
        ["Files & audit", "Binary storage · audit trail · paging"]
      ],
      links: [[0, 1, 118], [0, 2, 110], [0, 3, 22], [0, 4, 8], [0, 6, 2], [0, 7, 43], [1, 2, 243], [1, 3, 76], [1, 4, 104], [1, 7, 84], [2, 3, 79], [2, 4, 101], [2, 7, 87], [3, 4, 10], [3, 6, 1], [3, 7, 6], [4, 6, 1], [4, 7, 29], [6, 7, 1]]
    },
    decision: "The AI layer proposes analysis and fields, but the application validates citations, limits data access, records activity, and keeps a human approval step before any consequential change.",
    flowTitle: "From document intake to reviewable output",
    flowDescription: "A traceable document workflow that combines structured business data with assisted analysis.",
    steps: [
      ["Create or import matter", "A case is created and the source document enters the controlled workspace."],
      ["Generate reusable content", "Templates, document fields, and known entities are resolved before drafting."],
      ["Analyze sensitive text", "Selected providers review the clause while the application verifies every quoted source fragment."],
      ["Review and approve", "A human reviews severity, proposed wording, and suggested changes before applying them."],
      ["Query and audit", "Natural-language access is translated through the MCP layer into validated, read-only, logged queries."]
    ],
    architecture: [
      [
        ["Blazor Web", "Primary workspace"],
        ["MAUI Hybrid", "Mobile / desktop client"]
      ],
      [
        [".NET Application Services", "Authorization · templates · audit", "emphasis"],
        ["MCP Server", "Validated read-only queries"]
      ],
      [
        ["PostgreSQL / SQL Server", "Business data · audit trail"],
        ["AI Providers", "OpenAI · Claude · Gemini"]
      ]
    ],
    architectureGroups: [
      ["Experience surfaces", "Web and hybrid clients share the same application contract"],
      ["Protected application boundary", "Services own authorization, templates, audit, and read-only MCP access"],
      ["Data and intelligence", "EF-backed persistence stores truth while providers only propose analysis"]
    ],
    screenshots: [
      {
        label: "Template version history",
        image: "assets/screens/document-template-versions.jpg",
        alt: "Version history showing the active template and its Word import note.",
        caption: "Version history showing the active template and its Word import note.",
        width: 1880,
        height: 340
      },
      {
        label: "Document template preview",
        image: "assets/screens/document-template-preview.jpg",
        alt: "An imported deed template displays reusable fields for document generation.",
        caption: "An imported deed template displays reusable fields for document generation.",
        width: 1850,
        height: 650
      },
      {
        label: "AI review in progress",
        image: "assets/screens/document-analysis-progress.jpg",
        alt: "The editor shows the analysis running on the current draft.",
        caption: "The editor shows the analysis running on the current draft.",
        width: 1860,
        height: 470
      },
      {
        label: "Structured deed fields",
        image: "assets/screens/document-deed-fields.jpg",
        alt: "The deed template shows fields for the property record and payment terms.",
        caption: "The deed template shows fields for the property record and payment terms.",
        width: 1850,
        height: 750
      },
      {
        label: "AI risk findings",
        image: "assets/screens/document-risk-findings.jpg",
        alt: "The review groups findings by severity and offers changes for human review.",
        caption: "The review groups findings by severity and offers changes for human review.",
        width: 1810,
        height: 818
      },
      {
        label: "Additional risk findings",
        image: "assets/screens/document-risk-details.jpg",
        alt: "The review surfaces further issues with the deed and its supporting information.",
        caption: "The review surfaces further issues with the deed and its supporting information.",
        width: 1780,
        height: 814
      },
      {
        label: "Legal checklist",
        image: "assets/screens/document-legal-checklist.jpg",
        alt: "The checklist shows which items the analysis marked present or missing.",
        caption: "The checklist shows which items the analysis marked present or missing.",
        width: 1780,
        height: 780
      },
      {
        label: "Checklist and drafting suggestions",
        image: "assets/screens/document-review-suggestions.jpg",
        alt: "The reviewer can move from checklist results to proposed wording.",
        caption: "The reviewer can move from checklist results to proposed wording.",
        width: 1780,
        height: 820
      },
      {
        label: "Suggested redlines",
        image: "assets/screens/document-suggested-redlines.jpg",
        alt: "The editor compares original and suggested wording before the reviewer applies changes.",
        caption: "The editor compares original and suggested wording before the reviewer applies changes.",
        width: 1780,
        height: 710
      },
      {
        label: "Editing a template with reusable fields",
        image: "assets/screens/document-template-editing.jpg",
        alt: "The editor combines version controls, template text and reusable document fields.",
        caption: "The editor combines version controls, template text and reusable document fields.",
        width: 1850,
        height: 790
      },
      {
        label: "Live document workspace",
        image: "assets/screens/document-live-dashboard.png",
        alt: "Sanitized live document dashboard with document status and deadline tracking.",
        caption: "A real pilot workspace with account and environment identifiers replaced by generic labels.",
        width: 1440,
        height: 1000
      },
      {
        label: "AI provider configuration",
        image: "assets/screens/document-live-api-key.png",
        alt: "Sanitized AI provider configuration showing Claude, Gemini, OpenAI, token limits, save and connection verification.",
        caption: "Provider selection, app-wide token limits, and connection actions with every API key displayed as REDACTED.",
        width: 1440,
        height: 1000
      }
    ]
  },
  {
    title: "AI-Assisted Quoting Platform",
    description: "Turns plain-language orders into quotes by matching products to a catalog and applying pricing rules before confirmation.",
    category: "AI orchestration / commercial workflow",
    color: "#74cdb8",
    stack: "Next.js · TypeScript · n8n · Qwen",
    graphify: {
      image: "assets/graphify/ai-assisted-quoting.png",
      alt: "Sanitized Graphify community projection for the AI-assisted quoting platform.",
      nodes: "523 nodes",
      edges: "743 edges",
      communities: "60 communities",
      sizes: [48, 46, 36, 35, 26, 20, 20, 19],
      layers: [
        ["Admin catalog", "Product editor · stock · navigation"],
        ["Admin services", "Routes · Supabase · notification providers"],
        ["Agent workflows", "Builder profiles · read/write rules"],
        ["AI boundary", "Protected webhook · Ollama · catalog truth"],
        ["Runtime platform", "Packages · scripts · environment"],
        ["Quote orchestration", "n8n · secure chat · idempotency"],
        ["Build contracts", "TypeScript · aliases · module rules"],
        ["Customer chat", "Chat form · actions · phase validation"]
      ],
      links: [[0, 1, 2], [0, 7, 3]]
    },
    decision: "The model interprets a request and returns structured intent. Catalog matching, pricing rules, customer conditions, and quote creation stay deterministic inside the application and Supabase.",
    flowTitle: "Intent in, governed quote out",
    flowDescription: "A workflow that separates probabilistic request interpretation from business-critical pricing.",
    steps: [
      ["Submit a request", "A user describes a purchase in natural language through the quoting interface."],
      ["Structure the intent", "Qwen running through Ollama extracts products and quantities into a constrained schema."],
      ["Resolve the catalog", "Supabase matches normalized products and applies the customer's commercial rules."],
      ["Calculate deterministically", "Prices, quantities, availability, and exceptions are computed outside the model."],
      ["Review and confirm", "The user verifies the assembled quote before it becomes an issued commercial document."]
    ],
    architecture: [
      [
        ["Next.js", "User interface"],
        ["TypeScript", "Typed request contract"]
      ],
      [
        ["n8n Orchestration", "Schema validation · retries", "emphasis"],
        ["Qwen / Ollama", "Intent extraction"]
      ],
      [
        ["Supabase", "Catalog · customers · quote state"],
        ["Edge Functions", "Controlled business operations"]
      ]
    ],
    architectureGroups: [
      ["Customer contract", "The web client submits typed quote intent to orchestration"],
      ["Controlled interpretation", "n8n validates the workflow and Qwen only extracts structured intent"],
      ["Business systems", "Supabase and Edge Functions own catalog, pricing, and quote state"]
    ],
    screenshots: [
      {
        label: "Client portal",
        image: "assets/screens/quoting-live-client.png",
        alt: "Sanitized client portal showing a quote list, status filters, demo folio, and fictional total.",
        caption: "Primary customer view for opening requests, filtering quote status, and reviewing totals or PDFs with demo identifiers.",
        width: 1440,
        height: 1000
      },
      {
        label: "AI quote chat",
        image: "assets/screens/quoting-live-chat.png",
        alt: "Sanitized client quote chat showing a fictional request interpreted into structured materials and a human-review result.",
        caption: "The customer describes materials in natural language; the AI extracts quantities and products before deterministic catalog rules and human review.",
        width: 1440,
        height: 1000
      },
      {
        label: "Quoting administration",
        image: "assets/screens/quoting-live-admin.png",
        alt: "Sanitized live administration dashboard for the AI-assisted quoting platform, with organization branding replaced.",
        caption: "Primary product view for requests, quotes, products, branches, price tiers, and operational follow-up.",
        width: 1440,
        height: 1000
      },
      {
        label: "n8n workflow canvas",
        image: "assets/screens/quoting-n8n-canvas.png",
        alt: "n8n canvas showing Qwen, deterministic matching, the confirmation branch, and the Edge Function that creates the quote.",
        caption: "Qwen extracts the request. Deterministic matching resolves the product, and the confirmation branch calls the Edge Function to create the quote.",
        width: 1245,
        height: 491
      },
      {
        label: "Generated quote",
        image: "assets/screens/quoting-live-quote.png",
        alt: "Sanitized generated quote showing demo products, quantities, unit prices, subtotal, tax, total, and delivery state.",
        caption: "Final customer view after confirmation: the quote is pending vendor approval and preserves clear product, tax, and total breakdowns.",
        width: 1440,
        height: 1000
      }
    ]
  },
  {
    title: "Fiscal Document Assistant",
    graphify: {
      image: "assets/graphify/fiscal-automation.png",
      alt: "Sanitized Graphify community projection for fiscal document assistant.",
      nodes: "784 nodes",
      edges: "1,014 edges",
      communities: "77 communities",
      sizes: [50, 45, 37, 37, 25, 24, 24, 22],
      layers: [
        ["XML domain", "CFDI parser · payroll · payments"],
        ["Client runtime", "Blazor · MAUI · app lifecycle"],
        ["Persistence", "EF model · factories · migrations"],
        ["Solution composition", "Web · SAT services · data projects"],
        ["SAT verification", "SOAP transport · request state · verification"],
        ["Auth transport", "Access tokens · credentials · retries"],
        ["Fiscal dashboard", "Tax metrics · grids · search"],
        ["Invoice viewer", "XML export · credentials · downloads"]
      ],
      links: [[0, 3, 1], [3, 6, 1], [4, 6, 9]]
    },
    description: "Retrieves Mexican electronic invoices in bulk, tracks download requests, and imports validated XML for review.",
    category: "Enterprise integration / fiscal compliance",
    color: "#74cdb8",
    stack: ".NET 10 · Blazor · SOAP · XML",
    decision: "Sensitive credentials are kept inside the authentication boundary. Download requests, SAT status polling, XML parsing, and import steps are separate operations so each can be retried and audited.",
    flowTitle: "Authenticated request to usable tax data",
    flowDescription: "A staged integration that makes an external SOAP workflow observable and recoverable.",
    steps: [
      ["Authenticate", "The .NET service signs the SAT request using the user's e.firma material in the protected boundary."],
      ["Request a bulk package", "A period and document type are submitted as a tracked download request."],
      ["Observe provider status", "The application polls status and preserves request identifiers and terminal outcomes."],
      ["Download and extract", "Available packages are retrieved and CFDI XML files are validated and unpacked."],
      ["Import and review", "Relevant fiscal fields are parsed into the local domain for review and downstream use."]
    ],
    architecture: [
      [
        ["Blazor UI", "Requests · review · status"],
        [".NET API", "Workflow coordination"]
      ],
      [
        ["SAT Integration Service", "Signing · SOAP · retries", "emphasis"],
        ["XML Processor", "Validation · extraction · normalization"]
      ],
      [
        ["SAT Services", "Authenticated fiscal records"],
        ["Local Persistence", "Requests · package state · metadata"]
      ]
    ],
    architectureGroups: [
      ["Operator surfaces", "The UI and API expose requests, state, and import review"],
      ["Controlled integration", "Dedicated services isolate signing, SOAP polling, and XML normalization"],
      ["External and persistent systems", "SAT supplies records while local persistence keeps request history"]
    ],
    screenshots: [
      {
        label: "CFDI download filters",
        image: "assets/screens/tax-download-form.jpg",
        alt: "CFDI download form with start and end dates, a document type selector, and a notice that no signing credentials are configured.",
        caption: "The download form lets users specify a date range and document type before requesting electronic invoices from Mexico’s tax authority.",
        width: 1907,
        height: 825
      },
      {
        label: "Local XML import",
        image: "assets/screens/tax-xml-import-desktop.jpg",
        alt: "CFDI XML import form with a folder picker and no files selected.",
        caption: "The import screen accepts electronic invoices already available as XML files.",
        width: 928,
        height: 460
      },
      {
        label: "Pending invoices and suggested matches",
        image: "assets/screens/fiscal-pending-invoices.jpg",
        alt: "Demo view listing invoices to receive and issue, with a suggested match awaiting confirmation.",
        caption: "Labeled demo data illustrates overdue invoices, upcoming commitments, and a suggested match that the user confirms before closing an item.",
        width: 1652,
        height: 944
      },
      {
        label: "Cash position and transactions",
        image: "assets/screens/fiscal-cash-movements.jpg",
        alt: "Demo cash position with available funds, tax reserves, cash, and a table of classified transactions.",
        caption: "Demo data shows how the app separates available funds, tax reserves, and cash, and flags the tax treatment of recent transactions.",
        width: 1640,
        height: 896
      },
      {
        label: "Monthly fiscal dashboard",
        image: "assets/screens/fiscal-real-dashboard.png",
        alt: "Real fiscal dashboard with monthly ISR, IVA, available funds, and follow-up items; internal branding removed.",
        caption: "Primary operational view showing fiscal position, the ISR bracket, cash availability, and pending actions with demo data.",
        width: 1515,
        height: 768
      },
      {
        label: "Fiscal simulator",
        image: "assets/screens/fiscal-real-simulator.png",
        alt: "Real fiscal simulator with invoice amount, tax rule, deductions, retained taxes, free cash, and comparisons; internal branding removed.",
        caption: "Primary planning view connecting invoice amount, ISR/IVA rules, deductions, retention, and available cash.",
        width: 1501,
        height: 768
      }
    ]
  },
  {
    title: "Restaurant Ordering & Payments",
    galleryClass: "evidence-gallery--restaurant",
    description: "Supports individual and group orders, split payments for diners, and payment and fulfillment tracking for restaurants.",
    category: "Transactional platform / payments",
    color: "#74cdb8",
    stack: "Web app · Stripe Connect · Webhooks",
    graphify: {
      image: "assets/graphify/restaurant-ordering.png",
      alt: "Sanitized Graphify community projection for the restaurant ordering and payments platform.",
      nodes: "2,566 nodes",
      edges: "4,692 edges",
      communities: "219 communities",
      sizes: [103, 79, 69, 68, 59, 56, 52, 49],
      layers: [
        ["Order persistence", "Orders · repositories · offers"],
        ["Delivery state", "Delivery tokens · participants · recovery"],
        ["Order operations", "Collective orders · authorization · closeout"],
        ["Combo catalog", "Combo items · components · offers"],
        ["Restaurant operations", "Order board · realtime · notices"],
        ["Billing & Connect", "Monthly billing · Stripe · restaurants"],
        ["Menu & order domain", "Menu items · order lines · rules"],
        ["Menu administration", "Products · combos · components"]
      ],
      links: [[0, 1, 153], [0, 2, 42], [0, 3, 65], [0, 5, 20], [0, 6, 18], [1, 2, 38], [1, 3, 46], [1, 5, 27], [1, 6, 18], [2, 3, 7], [2, 5, 4], [2, 6, 2], [3, 4, 1], [3, 5, 6], [3, 6, 16]]
    },
    decision: "The UI never declares a payment successful. Stripe-signed webhooks reconcile the payment state, while order, participant, refund, and payout concerns remain explicit domain operations.",
    flowTitle: "Shared cart to reconciled payment",
    flowDescription: "An event-aware ordering flow that supports individual and grouped participation.",
    steps: [
      ["Build an order", "A customer or host creates an individual or shared order."],
      ["Assign participants", "Items or shares are associated with the people who will pay."],
      ["Create checkout", "Stripe Connect receives a controlled payment request with application-owned references."],
      ["Reconcile events", "Signed webhook events update the payment and order state idempotently."],
      ["Handle fulfillment or refund", "The confirmed state unlocks fulfillment; exceptions follow a separate refund and support path."]
    ],
    architecture: [
      [
        ["Ordering UI", "Menus · carts · participants"],
        ["Operations UI", "Order queue · refunds"]
      ],
      [
        ["Order Domain", "Idempotency · participant balances", "emphasis"],
        ["Stripe Integration", "Checkout · Connect · refunds"]
      ],
      [
        ["Application Database", "Order · payment · audit state"],
        ["Stripe Webhooks", "Signed asynchronous events"]
      ]
    ],
    architectureGroups: [
      ["Customer and operations", "Ordering and restaurant operations share the same domain state"],
      ["Domain and payment boundary", "The order aggregate reconciles participant balances with Stripe events"],
      ["State and delivery events", "Persistence records audit state and signed webhooks drive transitions"]
    ],
    screenshots: [
      {
        label: "Group order confirmation",
        image: "assets/screens/restaurant-group-order.jpg",
        alt: "A test order shows two fictional participants, the organizer’s share, and the option to track the order.",
        caption: "An end-to-end test shows a group order accepted for preparation, with two fictional participants and an individual share due on delivery.",
        width: 423,
        height: 437
      },
      {
        label: "Live cart and delivery choice",
        image: "assets/screens/ordering-live-cart.png",
        alt: "Sanitized live order cart with a demo product, subtotal, pickup or delivery selection, and payment continuation.",
        caption: "The customer reviews the order, chooses pickup or delivery, and reaches the payment boundary with sanitized product and price data.",
        width: 1180,
        height: 820
      },
      {
        label: "Stripe checkout sandbox",
        image: "assets/screens/ordering-live-stripe.png",
        alt: "Sanitized Stripe Checkout sandbox with demo email, restaurant, amount, and empty card fields.",
        caption: "Stripe Checkout is opened in test mode before card entry; no live payment is created or completed.",
        width: 850,
        height: 1000
      },
      {
        label: "Restaurant orders board",
        image: "assets/screens/ordering-admin-orders.png",
        alt: "Sanitized restaurant operations board with new orders, kitchen, and delivery stages.",
        caption: "The restaurant team accepts, prepares, and completes orders from a real-time kanban with time-based cancellation rules.",
        width: 1140,
        height: 790
      },
      {
        label: "Restaurant profile and delivery",
        image: "assets/screens/ordering-admin-business.png",
        alt: "Sanitized business administration form for restaurant profile and delivery fee.",
        caption: "Restaurant-facing administration controls public business data, opening state, photo, pickup address, and delivery pricing.",
        width: 1140,
        height: 790
      },
      {
        label: "Menu management",
        image: "assets/screens/ordering-admin-menu.png",
        alt: "Sanitized menu management screen for creating products, categories, prices, descriptions, and availability.",
        caption: "The restaurant maintains products, prices, categories, combos, sizes, photos, and availability from one screen.",
        width: 1140,
        height: 790
      },
      {
        label: "Stripe Connect administration",
        image: "assets/screens/ordering-admin-payments.png",
        alt: "Sanitized Stripe Connect administration screen showing payout readiness and monthly platform fees.",
        caption: "The restaurant can verify its Stripe payout connection and review platform commission billing without exposing account identifiers.",
        width: 1140,
        height: 790
      }
    ]
  },
  {
    title: "ADO MCP Orchestrator",
    description: "Wraps Microsoft’s Azure DevOps MCP server for GitHub Copilot, adding explicit audit, dry-run, and enterprise safety boundaries around natural-language operations.",
    category: "Developer tooling / release orchestration",
    color: "#74cdb8",
    stack: "TypeScript · Node.js · MCP · Azure DevOps",
    galleryClass: "evidence-gallery--ado",
    graphify: {
      image: "assets/graphify/ado-mcp-orchestrator.png",
      alt: "Sanitized Graphify community projection for the ADO MCP orchestrator.",
      nodes: "89 nodes",
      edges: "112 edges",
      communities: "11 communities",
      sizes: [18, 14, 13, 13, 12, 6, 5, 5],
      layers: [
        ["MCP implementation", "Configuration · proxy · audit events"],
        ["Copilot boundary", "VS Code · interactive sign-in · tool registry"],
        ["TypeScript contracts", "Strict compiler · modules · source layout"],
        ["Release governance", "Readiness · migration · promotion gates"],
        ["Runtime dependencies", "MCP SDK · Zod · environment config"],
        ["Command lifecycle", "Build · test · lint · run"],
        ["Developer toolchain", "TypeScript · Vitest · tsx"],
        ["Published evidence", "GitHub Pages · Graphify · traceability"]
      ],
      links: [[1, 7, 1], [1, 3, 6], [4, 6, 1], [4, 5, 1], [1, 4, 1]]
    },
    decision: "Azure DevOps remains authoritative. The orchestrator forwards discovery tools, keeps credentials outside the project, writes audit events, and returns a blocked dry-run plan until readiness and mutation policies are implemented and explicitly approved.",
    flowTitle: "Intent to guarded operation",
    flowDescription: "A traceable MCP path that separates read-only discovery from any future enterprise mutation.",
    steps: [
      ["Ask in VS Code", "GitHub Copilot expresses a release or work-item intent in natural language."],
      ["Register the contract", "The stdio MCP server exposes enterprise safety tools and forwards prefixed Azure DevOps tools."],
      ["Authenticate interactively", "The wrapper launches Microsoft sign-in and avoids storing a PAT in the project."],
      ["Correlate evidence", "The operation gathers work items, repositories, tests, migrations, pipelines, and environment state."],
      ["Plan and confirm", "The current foundation emits an auditable dry-run and blocks mutation until every readiness gate and explicit confirmation are implemented."]
    ],
    architecture: [
      [
        ["GitHub Copilot", "Natural-language operator"],
        ["VS Code MCP", "Stdio integration"]
      ],
      [
        ["ADO MCP Orchestrator", "Tool registry · safety · audit", "emphasis"],
        ["Dry-run Policy", "Readiness checks · explicit confirmation"]
      ],
      [
        ["Azure DevOps MCP", "Boards · Repos · Tests · Pipelines"],
        ["Graphify + Audit", "Architecture context · event trail"]
      ]
    ],
    architectureGroups: [
      ["Developer experience", "Copilot submits intent through the VS Code MCP contract"],
      ["Protected orchestration boundary", "The wrapper owns forwarding, audit events, dry-run behavior, and future policy gates"],
      ["Authoritative systems", "Azure DevOps supplies state while Graphify and audit data provide evidence and context"]
    ],
    screenshots: [
      {
        label: "Copilot analyzes the report",
        image: "assets/screens/ado-mcp-copilot-analysis.png",
        alt: "Illustrative Copilot chat analyzes work item 83838, reporter inputs and the likely affected application.",
        caption: "A natural-language request brings together the report, supplied inputs and project context to identify a likely application and prepare a reproduction draft for review.",
        width: 1722,
        height: 913
      },
      {
        label: "Reproduction steps in Azure Boards",
        image: "assets/screens/ado-mcp-copilot-repro.png",
        alt: "Illustrative Azure Boards work item with numbered reproduction steps, fictional test data and expected and observed results.",
        caption: "An illustrative Azure Boards work item presents the steps, test URL, example order, expected outcome and the application to verify.",
        width: 1754,
        height: 897
      },
      {
        label: "Copilot pull request review",
        image: "assets/screens/ado-mcp-merge-plan.png",
        alt: "Illustrative Copilot conversation reviewing a fictional pull request and presenting a blocked merge plan.",
        caption: "A natural-language request reviews a linked work item, pull request, checks and reviewers; the merge remains blocked in this illustrative dry run.",
        width: 1722,
        height: 913
      },
      {
        label: "Azure DevOps pull request",
        image: "assets/screens/ado-mcp-pull-request.png",
        alt: "Illustrative Azure DevOps pull request showing fictional changes, linked work item, reviewers and policy checks.",
        caption: "The fictional pull request shows its linked work item and outstanding review and policy checks.",
        width: 1754,
        height: 896
      },
      {
        label: "UAT migration planning",
        image: "assets/screens/ado-mcp-uat-plan.png",
        alt: "Illustrative Copilot conversation drafting a UAT migration request with release review and rollback details.",
        caption: "A draft UAT plan summarizes the candidate release, verification and rollback; no deployment is performed.",
        width: 1723,
        height: 913
      },
      {
        label: "VS Code MCP workspace",
        image: "assets/screens/ado-mcp-vscode.png",
        alt: "ADO MCP Orchestrator running beside GitHub Copilot in a VS Code workspace.",
        caption: "The operator asks Copilot to analyze a work item; the orchestrator exposes Azure DevOps domains, safety gates, readiness findings, and a guarded UAT plan.",
        width: 1008,
        height: 645
      },
      {
        label: "Guarded release workflow",
        image: "assets/screens/ado-mcp-workflow.png",
        alt: "Four-stage ADO MCP workflow from ask and correlation to explanation and approval.",
        caption: "Every request moves through discovery, cross-system correlation, an explainable plan, and approval before a guarded operation can continue.",
        width: 1120,
        height: 781
      },
      {
        label: "Work item and repro evidence",
        image: "assets/screens/ado-mcp-work-item.png",
        alt: "Azure DevOps work-item mockup with acceptance criteria, repro steps, commits, pull requests, tests, and migration trace.",
        caption: "A single work item links board state, acceptance criteria, reproduction steps, commits, pull requests, test cases, and migration evidence.",
        width: 1008,
        height: 630
      },
      {
        label: "Generated test coverage",
        image: "assets/screens/ado-mcp-test-coverage.png",
        alt: "Test evidence mockup for a payment retry scenario with an order, environment, token state, and expected correlation identifier.",
        caption: "A reusable lab scenario ties the intended behavior to concrete test data and the expected correlation identifier.",
        width: 493,
        height: 519
      },
      {
        label: "Promotion readiness gate",
        image: "assets/screens/ado-mcp-promotion.png",
        alt: "Release gate showing DEV passed, UAT ready, PROD blocked, and a superseded work-item finding.",
        caption: "The promotion analysis blocks production when a superseding work item is not release-ready.",
        width: 493,
        height: 519
      },
      {
        label: "Architecture and Graphify context",
        image: "assets/screens/ado-mcp-architecture.png",
        alt: "ADO MCP architecture view connecting Azure DevOps, pipelines, databases, the MCP orchestrator, and Graphify.",
        caption: "The conceptual map places the orchestrator between Copilot intent and authoritative Azure DevOps, pipeline, database, and architecture evidence.",
        width: 1120,
        height: 1340
      },
      {
        label: "Natural-language operations",
        image: "assets/screens/ado-mcp-prompts.png",
        alt: "Four natural-language prompt examples for work-item analysis, lab evidence, migration preparation, and promotion gating.",
        caption: "Prompt examples show how operators request analysis, evidence generation, migration planning, and a dry-run promotion gate.",
        width: 1120,
        height: 729
      }
    ]
  }
];

projects.unshift(projects.pop());

const template = document.querySelector("#project-template");
const projectList = document.querySelector("#project-list");

function createScreens(project) {
  if (project.screenshots.every((screen) => screen.image)) {
    return `<div class="evidence-gallery ${project.galleryClass || ""}">${project.screenshots.map((screen) => `
      <figure class="evidence-figure">
        <a href="${screen.image}" data-evidence-image aria-label="View full-size image: ${screen.label}">
          <img src="${screen.thumbnail || screen.image}" width="${screen.width}" height="${screen.height}" alt="${screen.alt}" loading="lazy">
        </a>
        <figcaption>
          <span class="screen-label">${screen.label}</span>
          <p>${screen.caption}</p>
        </figcaption>
      </figure>`).join("")}</div>`;
  }

  return `<div class="screens-grid">${project.screenshots.map(([label, text, note]) => `
    <div class="screen-shot">
      <div class="screen-placeholder">
        <div>
          <span class="screen-label">${label}</span>
          <p>${text}</p>
        </div>
        <p class="capture-note">${note}</p>
      </div>
    </div>`).join("")}</div>`;
}

function createFlow(project) {
  return `
    <div class="flow-layout">
      <div class="flow-intro">
        <p class="eyebrow">Execution path</p>
        <h3>${project.flowTitle}</h3>
        <p>${project.flowDescription}</p>
      </div>
      <div class="flow-steps">
        ${project.steps.map(([title, detail]) => `
          <section class="flow-step">
            <h4>${title}</h4>
            <p>${detail}</p>
          </section>`).join("")}
      </div>
    </div>`;
}

function node([name, detail, emphasis]) {
  return `<div class="architecture-node${emphasis ? " emphasis" : ""}"><strong>${name}</strong><span>${detail}</span></div>`;
}

function createArchitecture(project) {
  return `
    <div class="architecture-map" aria-label="${project.title} architecture communities">
      <header class="architecture-map-header">
        <div>
          <p class="architecture-overline">System communities</p>
          <h3>Read the boundary first</h3>
        </div>
        <p>Each cluster names a responsibility. Order matters; connecting lines do not.</p>
      </header>
      <div class="architecture-communities">
        ${project.architecture.map((group, index) => `
          <section class="architecture-community architecture-community-${index + 1}">
            <header class="architecture-community-header">
              <span class="architecture-community-index">${String(index + 1).padStart(2, "0")}</span>
              <div>
                <h4>${project.architectureGroups[index][0]}</h4>
                <p>${project.architectureGroups[index][1]}</p>
              </div>
            </header>
            <div class="architecture-community-nodes">
              ${group.map(node).join("")}
            </div>
          </section>
        `).join("")}
      </div>
      <footer class="architecture-map-footer">
        <span>Direction</span>
        <p>Experience / protected logic / state and external systems</p>
        <span>View</span>
        <p>Conceptual · sanitized</p>
      </footer>
    </div>`;
}

function createGraphify(project) {
  const positions = [
    [130, 155], [375, 155], [625, 155], [870, 155],
    [130, 410], [375, 410], [625, 410], [870, 410]
  ];
  const maxSize = Math.max(...project.graphify.sizes);
  const maxLinks = Math.max(...project.graphify.links.map(([, , weight]) => weight));
  const wrapLabel = (label, length = 16) => label.split(" ").reduce((lines, word) => {
    const current = lines.at(-1);
    if (!current || `${current} ${word}`.length > length) {
      lines.push(word);
    } else {
      lines[lines.length - 1] = `${current} ${word}`;
    }
    return lines;
  }, []);

  return `
    <section class="graphify-case">
      <h4>Repository navigation with Graphify</h4>
      <p>Graphify maps the current source tree into dependency communities so the relevant boundary can be located before a change is made. This public projection keeps the real density and cross-community relationships while omitting internal symbol and file names.</p>
      <figure class="graphify-figure">
        <div class="graphify-toolbar">
          <span>Interactive community view</span>
          <span>Select a layer to expand components</span>
          <button class="graphify-reset" type="button">Reset focus</button>
        </div>
        <div class="graphify-interactive">
          <svg viewBox="0 0 1000 565" role="img" aria-label="Interactive sanitized Graphify projection for ${project.title}">
            <g class="graphify-links">
              ${project.graphify.links.map(([source, target, weight]) => `
                <line class="graphify-link" data-source="${source}" data-target="${target}" x1="${positions[source][0]}" y1="${positions[source][1]}" x2="${positions[target][0]}" y2="${positions[target][1]}" style="--link-width: ${1 + (weight / maxLinks) * 3}"></line>
              `).join("")}
            </g>
            ${project.graphify.sizes.map((size, index) => {
              const [x, y] = positions[index];
              const radius = 34 + (size / maxSize) * 12;
              const layerLines = wrapLabel(project.graphify.layers[index][0], 18);
              return `
                <g class="graphify-node" data-node="${index}" tabindex="0" role="button" aria-label="${project.graphify.layers[index][0]}, ${size} nodes. Components: ${project.graphify.layers[index][1]}" transform="translate(${x} ${y})">
                  <circle r="${radius}"></circle>
                  <text class="graphify-node-count" text-anchor="middle" y="4">${size}</text>
                  <g class="graphify-node-caption" transform="translate(0 ${radius + 12})">
                    <rect x="-92" y="0" width="184" height="${layerLines.length > 1 ? 46 : 32}" rx="4"></rect>
                    <text class="graphify-node-label" text-anchor="middle">
                      ${layerLines.map((line, lineIndex) => `<tspan x="0" y="${lineIndex === 0 ? 18 : 34}">${line}</tspan>`).join("")}
                    </text>
                  </g>
                </g>`;
            }).join("")}
            ${project.graphify.layers.map(([, componentList], index) => {
              const [x, y] = positions[index];
              const direction = index < 4 ? 1 : -1;
              const components = componentList.split(" · ");
              return `
                <g class="graphify-children" data-parent="${index}" aria-hidden="true">
                  ${components.map((component, childIndex) => {
                    const dx = (childIndex - (components.length - 1) / 2) * 76;
                    const extraY = childIndex === 0 || childIndex === components.length - 1 ? 0 : direction * 24;
                    const childY = y + direction * 130 + extraY;
                    const label = wrapLabel(component, 13);
                    return `
                      <line class="graphify-child-link" x1="${x}" y1="${y}" x2="${x + dx}" y2="${childY}"></line>
                      <g class="graphify-child-node" transform="translate(${x + dx} ${childY})">
                        <circle r="17"></circle>
                        <text class="graphify-child-index" text-anchor="middle" y="4">${childIndex + 1}</text>
                        <text class="graphify-child-label" text-anchor="middle">
                          ${label.map((line, lineIndex) => `<tspan x="0" y="${27 + lineIndex * 13}">${line}</tspan>`).join("")}
                        </text>
                      </g>`;
                  }).join("")}
                </g>`;
            }).join("")}
          </svg>
        </div>
        <div class="graphify-detail" aria-live="polite">
          <span>Selected layer</span>
          <strong>${project.graphify.layers[0][0]}</strong>
          <div>${project.graphify.layers[0][1].split(" · ").map((component) => `<i>${component}</i>`).join("")}</div>
        </div>
        <figcaption>
          <strong>Top 8 of ${project.graphify.communities}</strong>
          <span>${project.graphify.nodes} · ${project.graphify.edges}</span>
        </figcaption>
      </figure>
      <details class="graphify-static-export">
        <summary>Open the static sanitized image</summary>
        <a href="${project.graphify.image}" target="_blank" rel="noreferrer">
          <img src="${project.graphify.image}" width="1684" height="1046" alt="${project.graphify.alt}">
        </a>
      </details>
      <p class="graphify-note">Generated from the project graph and reduced to a public, architecture-level view.</p>
      <p class="graphify-note"><a href="https://github.com/Graphify-Labs/graphify">Graphify on GitHub</a></p>
    </section>`;
}

function wireGraphifyInteractions(card) {
  card.querySelectorAll(".graphify-interactive").forEach((visualizer) => {
    const figure = visualizer.closest(".graphify-figure");
    const nodes = [...visualizer.querySelectorAll(".graphify-node")];
    const links = [...visualizer.querySelectorAll(".graphify-link")];
    let pinned = null;

    function focusNode(index) {
      const related = new Set([index]);
      links.forEach((link) => {
        const source = Number(link.dataset.source);
        const target = Number(link.dataset.target);
        const connected = source === index || target === index;
        link.classList.toggle("is-active", connected);
        link.classList.toggle("is-muted", !connected);
        if (connected) {
          related.add(source);
          related.add(target);
        }
      });
      nodes.forEach((node) => {
        const nodeIndex = Number(node.dataset.node);
        node.classList.toggle("is-active", nodeIndex === index);
        node.classList.toggle("is-related", nodeIndex !== index && related.has(nodeIndex));
        node.classList.toggle("is-muted", !related.has(nodeIndex));
      });
      updateDetail(index);
    }

    function updateDetail(index) {
      const detail = figure.querySelector(".graphify-detail");
      const [name, components] = JSON.parse(figure.dataset.layers)[index];
      detail.querySelector("strong").textContent = name;
      detail.querySelector("div").replaceChildren(...components.split(" · ").map((component) => {
        const tag = document.createElement("i");
        tag.textContent = component;
        return tag;
      }));
    }

    function resetFocus() {
      nodes.forEach((node) => node.classList.remove("is-active", "is-related", "is-muted"));
      links.forEach((link) => link.classList.remove("is-active", "is-muted"));
      visualizer.querySelectorAll(".graphify-children").forEach((children) => {
        children.classList.remove("is-expanded");
        children.setAttribute("aria-hidden", "true");
      });
    }

    function expandNode(index) {
      visualizer.querySelectorAll(".graphify-children").forEach((children) => {
        const expanded = Number(children.dataset.parent) === index;
        children.classList.toggle("is-expanded", expanded);
        children.setAttribute("aria-hidden", String(!expanded));
      });
    }

    nodes.forEach((node) => {
      const index = Number(node.dataset.node);
      function togglePin() {
        pinned = pinned === index ? null : index;
        if (pinned === null) {
          resetFocus();
        } else {
          focusNode(pinned);
          expandNode(pinned);
        }
      }
      node.addEventListener("pointerenter", () => focusNode(index));
      node.addEventListener("focus", () => focusNode(index));
      node.addEventListener("click", togglePin);
      node.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        togglePin();
      });
    });
    visualizer.addEventListener("pointerleave", () => pinned === null ? resetFocus() : focusNode(pinned));
    figure.querySelector(".graphify-reset").addEventListener("click", () => {
      pinned = null;
      resetFocus();
    });
  });
}

projects.forEach((project, index) => {
  const fragment = template.content.cloneNode(true);
  const card = fragment.querySelector(".project-card");
  const viewContainer = fragment.querySelector(".view-container");

  card.style.setProperty("--project-color", project.color);
  card.id = `project-${index + 1}`;
  const menuLink = document.createElement("a");
  menuLink.className = "list-group-item list-group-item-action rail-project-link";
  menuLink.href = `#${card.id}`;
  menuLink.innerHTML = `<span class="rail-project-index">${String(index + 1).padStart(2, "0")}</span><span class="rail-project-name">${project.title}</span>`;
  document.querySelector("#portfolio-project-links").appendChild(menuLink);
  fragment.querySelector(".project-index").textContent = String(index + 1).padStart(2, "0");
  fragment.querySelector(".project-category").textContent = project.category;
  fragment.querySelector(".project-title").textContent = project.title;
  fragment.querySelector(".project-description").textContent = project.description;
  fragment.querySelector(".project-stack").textContent = project.stack;
  fragment.querySelector(".project-decision").textContent = project.decision;

  const views = {
    flow: createFlow(project),
    screens: createScreens(project),
    architecture: createArchitecture(project)
  };
  if (project.graphify) {
    card.querySelector(".view-tabs").classList.add("view-tabs-with-graph");
    views.graphify = createGraphify(project);
  } else {
    card.querySelector('[data-view="graphify"]').remove();
  }

  card.querySelectorAll(".view-tab").forEach((tab) => {
    const view = tab.dataset.view;
    const pane = document.createElement("div");
    pane.id = `${card.id}-${view}`;
    pane.className = view === "flow" ? "tab-pane active show" : "tab-pane";
    pane.setAttribute("role", "tabpanel");
    pane.tabIndex = 0;
    tab.id = `${pane.id}-tab`;
    tab.setAttribute("data-bs-target", `#${pane.id}`);
    tab.setAttribute("aria-controls", pane.id);
    pane.setAttribute("aria-labelledby", tab.id);
    pane.innerHTML = views[view];
    viewContainer.appendChild(pane);
  });

  card.querySelectorAll(".graphify-figure").forEach((figure) => {
    const pane = figure.closest(".tab-pane");
    const projectIndex = Number(pane.id.match(/project-(\d+)-/)[1]) - 1;
    figure.dataset.layers = JSON.stringify(projects[projectIndex].graphify.layers);
  });
  wireGraphifyInteractions(card);
  projectList.appendChild(fragment);
});

document.querySelector("#year").textContent = new Date().getFullYear();

const evidenceModal = document.querySelector("#evidence-modal");
if (window.bootstrap?.Modal) {
  const modal = window.bootstrap.Modal.getOrCreateInstance(evidenceModal);
  const title = evidenceModal.querySelector("#evidence-title");
  const image = evidenceModal.querySelector("#evidence-image");
  const stage = evidenceModal.querySelector(".evidence-modal-stage");
  const position = evidenceModal.querySelector("#evidence-position");
  const previous = evidenceModal.querySelector("#evidence-previous");
  const next = evidenceModal.querySelector("#evidence-next");
  let images = [];
  let current = 0;
  let opener;
  let swipeStart;

  function showImage(index) {
    current = (index + images.length) % images.length;
    const link = images[current];
    image.src = link.href;
    image.alt = link.querySelector("img").alt;
    title.textContent = link.closest("figure").querySelector(".screen-label").textContent;
    position.textContent = `${current + 1} / ${images.length}`;
    previous.hidden = next.hidden = images.length < 2;
  }

  projectList.addEventListener("click", (event) => {
    const link = event.target.closest("[data-evidence-image]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    images = Array.from(link.closest(".evidence-gallery").querySelectorAll("[data-evidence-image]"));
    showImage(images.indexOf(link));
    modal.show(link);
  });
  previous.addEventListener("click", () => showImage(current - 1));
  next.addEventListener("click", () => showImage(current + 1));
  stage.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" || !event.isPrimary || images.length < 2) return;
    swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
    stage.setPointerCapture(event.pointerId);
  });
  stage.addEventListener("pointerup", (event) => {
    if (swipeStart?.id !== event.pointerId) return;
    const dx = event.clientX - swipeStart.x;
    const dy = event.clientY - swipeStart.y;
    swipeStart = undefined;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      showImage(current + (dx < 0 ? 1 : -1));
    }
  });
  stage.addEventListener("lostpointercapture", (event) => {
    if (swipeStart?.id === event.pointerId) swipeStart = undefined;
  });
  evidenceModal.addEventListener("hidden.bs.modal", () => {
    image.removeAttribute("src");
    opener?.focus();
  });
}

const portfolioMenu = document.querySelector("#portfolio-menu");
const menuToggle = document.querySelector(".floating-menu-toggle");
if (portfolioMenu && menuToggle && window.bootstrap?.Offcanvas) {
  portfolioMenu.addEventListener("show.bs.offcanvas", () => {
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Hide portfolio menu");
  });
  portfolioMenu.addEventListener("hide.bs.offcanvas", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Show portfolio menu");
  });
  portfolioMenu.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => {
      window.bootstrap.Offcanvas.getOrCreateInstance(portfolioMenu).hide();
    });
  });
  const menuLinks = [...portfolioMenu.querySelectorAll(".rail-parent, .rail-project-link")];
  const sections = menuLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      menuLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${visible.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-18% 0px -68% 0px", threshold: [0, 0.15, 0.5] });
    sections.forEach((section) => observer.observe(section));
  }
}
