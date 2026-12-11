const projects = [
  {
    title: "Document Management Platform",
    panelImage: "assets/screens/document-live-dashboard.png",
    description: "Organizes legal case files, generates documents from templates, and helps reviewers spot contract risks and query case records.",
    category: "Document intelligence / regulated workflow",
    color: "#74cdb8",
    stack: ".NET 10 · Blazor · MAUI · EF Core",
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
    links: [[0, 2], [1, 2], [2, 4], [3, 4], [3, 5]],
    screenshots: [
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
    panelImage: "assets/screens/quoting-live-client.png",
    description: "Turns plain-language orders into quotes by matching products to a catalog and applying pricing rules before confirmation.",
    category: "AI orchestration / commercial workflow",
    color: "#74cdb8",
    stack: "Next.js · TypeScript · n8n · Qwen",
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
    links: [[0, 2], [1, 2], [2, 3], [2, 4], [3, 4], [3, 5]],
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
    title: "Fiscal Document Automation",
    panelImage: "assets/panels/fiscal-automation.png",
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
    links: [[0, 3], [1, 3], [3, 2], [2, 4], [3, 5]],
    screenshots: [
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
    panelImage: "assets/screens/ordering-live-menu.png",
    description: "Supports individual and group orders, split payments for diners, and payment and fulfillment tracking for restaurants.",
    category: "Transactional platform / payments",
    color: "#74cdb8",
    stack: "Web app · Stripe Connect · Webhooks",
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
    links: [[0, 2], [1, 2], [0, 3], [2, 4], [3, 4], [3, 5]],
    screenshots: [
      {
        label: "Live cart and delivery choice",
        image: "assets/screens/ordering-live-cart.png",
        alt: "Sanitized live order cart with a demo product, subtotal, pickup or delivery selection, and payment continuation.",
        caption: "The customer reviews the order, chooses pickup or delivery, and reaches the payment boundary with sanitized product and price data.",
        width: 1440,
        height: 1000
      },
      {
        label: "Stripe checkout sandbox",
        image: "assets/screens/ordering-live-stripe.png",
        alt: "Sanitized Stripe Checkout sandbox with demo email, restaurant, amount, and empty card fields.",
        caption: "Stripe Checkout is opened in test mode before card entry; no live payment is created or completed.",
        width: 1440,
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
];

const template = document.querySelector("#project-template");
const projectList = document.querySelector("#project-list");

function createScreens(project) {
  if (project.screenshots.every((screen) => screen.image)) {
    return `<div class="evidence-gallery">${project.screenshots.map((screen) => `
      <figure class="evidence-figure">
        <a href="${screen.image}" aria-label="View full-size image: ${screen.label}">
          <img src="${screen.image}" width="${screen.width}" height="${screen.height}" alt="${screen.alt}" loading="lazy">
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
  const positions = [
    [250, 76],
    [750, 76],
    [250, 204],
    [750, 204],
    [250, 332],
    [750, 332]
  ];
  const paths = project.links.map(([from, to]) => {
    const [fromX, fromY] = positions[from];
    const [toX, toY] = positions[to];
    const sameRow = Math.abs(toY - fromY) < 10;
    if (sameRow) {
      const leftToRight = toX > fromX;
      const startX = fromX + (leftToRight ? 110 : -110);
      const endX = toX + (leftToRight ? -110 : 110);
      return `M ${startX} ${fromY} H ${endX}`;
    }

    const startY = fromY + 42;
    const endY = toY - 42;
    const middleY = Math.round((startY + endY) / 2);
    return `M ${fromX} ${startY} V ${middleY} H ${toX} V ${endY}`;
  });

  return `
    <div class="architecture-board" aria-label="${project.title} architecture diagram">
      <svg class="architecture-connectors" viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <marker id="arrow-${project.title.replace(/[^a-z0-9]/gi, "-").toLowerCase()}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="strokeWidth">
            <path d="M 0 0 L 8 4 L 0 8 z"></path>
          </marker>
        </defs>
        ${paths.map((path) => `<path class="architecture-connector" d="${path}" marker-end="url(#arrow-${project.title.replace(/[^a-z0-9]/gi, "-").toLowerCase()})"></path>`).join("")}
      </svg>
      <div class="architecture-layer">${project.architecture[0].map(node).join("")}</div>
      <div class="architecture-layer">${project.architecture[1].map(node).join("")}</div>
      <div class="architecture-layer">${project.architecture[2].map(node).join("")}</div>
      <span class="architecture-caption">Conceptual view · sanitized for publication</span>
    </div>`;
}

projects.forEach((project, index) => {
  const fragment = template.content.cloneNode(true);
  const card = fragment.querySelector(".project-card");
  const summary = fragment.querySelector(".project-summary");
  const panel = fragment.querySelector(".project-panel");
  const viewContainer = fragment.querySelector(".view-container");

  card.style.setProperty("--project-color", project.color);
  card.style.setProperty("--panel-image", `url("${project.panelImage}")`);
  card.id = `project-${index + 1}`;
  fragment.querySelector(".project-index").textContent = String(index + 1).padStart(2, "0");
  fragment.querySelector(".project-category").textContent = project.category;
  fragment.querySelector(".project-title").textContent = project.title;
  fragment.querySelector(".project-description").textContent = project.description;
  fragment.querySelector(".project-stack").textContent = project.stack;
  fragment.querySelector(".project-decision").textContent = project.decision;

  const views = {
    screens: createScreens(project),
    flow: createFlow(project),
    architecture: createArchitecture(project)
  };
  viewContainer.innerHTML = views.screens;

  summary.addEventListener("click", () => {
    const shouldOpen = !card.classList.contains("is-open");
    card.classList.toggle("is-open", shouldOpen);
    summary.setAttribute("aria-expanded", String(shouldOpen));
    panel.hidden = !shouldOpen;
  });

  card.querySelectorAll(".view-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      card.querySelectorAll(".view-tab").forEach((candidate) => {
        candidate.classList.remove("is-active");
        candidate.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      viewContainer.innerHTML = views[tab.dataset.view];
    });
  });

  projectList.appendChild(fragment);
});

document.querySelector("#year").textContent = new Date().getFullYear();
