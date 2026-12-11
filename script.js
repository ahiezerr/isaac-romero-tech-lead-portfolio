const projects = [
  {
    title: "Legal Document & Case Management",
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
    screenshots: [
      ["01 / Main workspace", "Show a matter dashboard with all names, addresses, document numbers, and client data masked.", "Recommended: 1600 × 1000 · mask personal and client fields"],
      ["02 / Contract analysis", "Capture one clause, its risk classification, and the suggested revision with source text visible.", "Use a fictional contract"],
      ["03 / MCP audit view", "Show a natural-language question, validated access scope, and the audit result—not internal endpoints.", "Never expose connection strings or queries with real identifiers"]
    ]
  },
  {
    title: "AI-Assisted Quoting Platform",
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
    screenshots: [
      {
        label: "n8n workflow canvas",
        image: "assets/screens/cotizador-n8n-canvas.png",
        alt: "n8n canvas showing Qwen, deterministic matching, the confirmation branch, and the Edge Function that creates the quote.",
        caption: "Qwen extracts the request. Deterministic matching resolves the product, and the confirmation branch calls the Edge Function to create the quote.",
        width: 1245,
        height: 491
      },
      {
        label: "Successful live execution",
        image: "assets/screens/cotizador-n8n-ejecucion-exitosa.jpg",
        alt: "Live n8n output for two demo LED lights at MXN 125 each, totaling MXN 290 with tax and pending approval.",
        caption: "With fictional data, the live workflow matched two items at MXN 125 each and saved a quote for MXN 290 including tax, pending approval.",
        width: 645,
        height: 294
      }
    ]
  },
  {
    title: "Tax Document Automation",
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
    screenshots: [
      ["01 / Download request", "Show a fictional RFC, selected period, document type, and the submitted request state.", "Mask RFC and never show e.firma material"],
      ["02 / Status tracking", "Capture the request lifecycle: requested, processing, ready, and completed or failed.", "Use non-production request IDs"],
      ["03 / XML review", "Show imported invoice metadata with issuer, amount, UUID, and status fields sanitized.", "Use generated sample CFDI data"]
    ]
  },
  {
    title: "Restaurant Ordering & Payments",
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
    screenshots: [
      ["01 / Shared order", "Show participant assignments, item ownership, and a clear split-payment summary.", "Use fictional names and test-mode amounts"],
      ["02 / Checkout state", "Capture the pre-payment summary and the Stripe handoff without exposing payment identifiers.", "Test mode only"],
      ["03 / Operations timeline", "Show order, payment, webhook, fulfillment, and refund states in sequence.", "Avoid live merchant information"]
    ]
  },
  {
    title: "Offline Lyrics & Playback Sync",
    description: "Finds time-coded lyrics, synchronizes them with playback, and saves lyrics and timing adjustments for offline use.",
    category: "Multiplatform product / offline UX",
    color: "#74cdb8",
    stack: ".NET MAUI · LRCLIB · Local storage",
    decision: "The experience degrades gracefully: online search improves discovery, while downloaded lyric files, timestamps, manual offsets, and playback synchronization remain available offline.",
    flowTitle: "Search, sync, adjust, and retain offline",
    flowDescription: "A local-first mobile experience centered on time-aligned lyrics and user correction.",
    steps: [
      ["Search for lyrics", "Track metadata is used to discover synchronized content from LRCLIB."],
      ["Read time-coded lyrics", "LRC content is parsed into timestamped lines for synchronized display."],
      ["Adjust the offset", "The user corrects any global drift while the UI preserves a responsive playback experience."],
      ["Persist locally", "Validated lyrics and synchronization settings are stored for offline use."],
      ["Resume without a network", "A later session can load cached content and continue with the saved offset."]
    ],
    architecture: [
      [
        [".NET MAUI UI", "Search · playback · offset controls"],
        ["Platform Services", "Files · lifecycle · storage"]
      ],
      [
        ["Lyrics Domain", "LRC parsing · timing · sync", "emphasis"],
        ["Local Repository", "Cache · preferences"]
      ],
      [
        ["LRCLIB", "Online lyric discovery"],
        ["Local LRC Files", "Offline content"]
      ]
    ],
    screenshots: [
      ["01 / Search results", "Show query, result matching, and synchronized-lyrics availability.", "Use public-domain or permission-safe song metadata"],
      ["02 / Synchronized player", "Capture current line, previous and next lines, and a timestamp marker.", "Prefer a short fictional lyric set for publication"],
      ["03 / Offset & offline", "Show manual timing adjustment and confirmation that a lyric was saved locally.", "Do not expose local device paths"]
    ]
  }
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
  return `
    <div class="architecture-board" aria-label="${project.title} architecture diagram">
      <div class="architecture-layer">${project.architecture[0].map(node).join("")}</div>
      <div class="architecture-layer">${project.architecture[1].map(node).join("")}</div>
      <div class="architecture-layer">${project.architecture[2].map(node).join("")}</div>
      <div class="architecture-line" aria-hidden="true"></div>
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
