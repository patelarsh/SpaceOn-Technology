import type { CMSDatabase } from "./types";

export const INITIAL_CMS_DATA: CMSDatabase = {
  settings: {
    companyName: "SpaceOn Technology",
    location: "Ahmedabad, India",
    officeAddress: "[OFFICE ADDRESS PLACEHOLDER, Ahmedabad, Gujarat, India]",
    email: "hello@spaceon.in",
    phone: "[PHONE NUMBER PLACEHOLDER]",
    heroEyebrow: "AI-First Software Development Company",
    heroHeadline: "Engineering Intelligence. Building the Future.",
    heroDescription:
      "We turn complex business goals into dependable software systems, production AI applications, and clear digital products engineered for scale.",
    seoTitleSuffix: "SpaceOn Technology | AI & Software Engineering",
    seoDefaultDescription:
      "SpaceOn Technology builds custom AI agents, LLM workflows, web platforms, mobile applications, and cloud architectures for startups and enterprises from Ahmedabad, India.",
    socialLinks: {
      linkedin: "https://www.linkedin.com",
      github: "https://github.com",
      x: "https://x.com",
    },
  },
  services: [
    {
      id: "srv-ai-ml",
      slug: "artificial-intelligence-machine-learning",
      order: "01",
      title: "Artificial Intelligence & Machine Learning",
      shortTitle: "AI & Machine Learning",
      summary:
        "Production generative AI systems, tool-using agents, retrieval-augmented generation, and forecasting models integrated into your operations.",
      description:
        "We design and ship applied AI systems that connect directly to your databases, document stores, and internal APIs with deterministic evaluation pipelines and human-in-the-loop controls.",
      deliverables: [
        "Generative AI development",
        "Custom AI agents",
        "LLM integration",
        "RAG-based applications",
        "AI chatbots and copilots",
        "Workflow automation",
        "Predictive analytics",
      ],
      technologies: ["Python", "FastAPI", "LangChain", "OpenAI", "Claude", "Gemini", "PyTorch", "Vector Databases"],
      engagementFormat: "Dedicated AI squad or scoped production sprint",
      idealFor: "Organizations automating knowledge work, customer triage, document processing, and operational forecasting.",
      architectureFocus: [
        "Hybrid semantic and keyword retrieval with source citations",
        "Structured tool-calling boundaries with permission checks",
        "Automated eval suites measuring faithfulness and latency",
      ],
    },
    {
      id: "srv-custom-software",
      slug: "custom-software-development",
      order: "02",
      title: "Custom Software Development",
      shortTitle: "Custom Software",
      summary:
        "Bespoke enterprise applications, internal business systems, custom ERP/CRM modules, and resilient API layers.",
      description:
        "Off-the-shelf software forces teams into rigid workflows. We engineer domain-specific operational software, ERP/CRM systems, and integration middleware matched to how your organization actually runs.",
      deliverables: [
        "Enterprise software",
        "Business management systems",
        "Custom ERP and CRM solutions",
        "Workflow automation",
        "API development and integration",
      ],
      technologies: ["TypeScript", "Node.js", "Python", "Laravel", "PHP", "PostgreSQL", "Redis"],
      engagementFormat: "End-to-end architecture, build, and staged rollout",
      idealFor: "Growing businesses replacing brittle spreadsheets or fragmented legacy portals with unified systems.",
      architectureFocus: [
        "Role-based access control and full audit logging",
        "Idempotent background queues and webhook synchronization",
        "Modular service boundaries built for incremental expansion",
      ],
    },
    {
      id: "srv-web-dev",
      slug: "web-development",
      order: "03",
      title: "Web Development",
      shortTitle: "Web Platforms",
      summary:
        "High-speed enterprise websites, progressive web applications, full-stack portals, and custom commerce platforms.",
      description:
        "We build accessible, search-ready web applications engineered with React, Next.js, and TypeScript, pairing clean frontend architecture with low-latency backend services.",
      deliverables: [
        "Enterprise websites",
        "Progressive web applications",
        "Full-stack web platforms",
        "E-commerce development",
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
      engagementFormat: "Full product build or platform modernization",
      idealFor: "Companies launching customer-facing web products, B2B portals, or headless commerce storefronts.",
      architectureFocus: [
        "Server-first rendering and edge caching for fast initial paint",
        "WCAG AA accessibility and keyboard navigation across flows",
        "Structured metadata, canonical routing, and schema markup",
      ],
    },
    {
      id: "srv-mobile-dev",
      slug: "mobile-app-development",
      order: "04",
      title: "Mobile App Development",
      shortTitle: "Mobile Applications",
      summary:
        "Native-feeling iOS and Android applications built with Flutter and React Native, backed by offline-capable sync.",
      description:
        "From field-operations utilities to consumer mobile apps, we engineer responsive cross-platform mobile software that handles unreliable networks, hardware integrations, and store compliance.",
      deliverables: [
        "iOS applications",
        "Android applications",
        "Cross-platform development",
        "Flutter and React Native",
      ],
      technologies: ["Flutter", "React Native", "TypeScript", "Node.js", "PostgreSQL", "Redis"],
      engagementFormat: "Cross-platform mobile build with CI store release pipeline",
      idealFor: "Product teams shipping simultaneously to iOS and Android without maintaining two disconnected codebases.",
      architectureFocus: [
        "Optimistic local persistence with conflict-safe background sync",
        "60fps list virtualization and hardware-accelerated transitions",
        "Automated TestFlight and Play Console release lanes",
      ],
    },
    {
      id: "srv-saas",
      slug: "saas-product-development",
      order: "05",
      title: "SaaS Product Development",
      shortTitle: "SaaS Engineering",
      summary:
        "Focused MVPs, multi-tenant software platforms, metered subscription billing, and isolated tenant data architectures.",
      description:
        "We partner with founders and product leaders to take SaaS concepts from architectural blueprint to multi-tenant production, incorporating billing, onboarding, and telemetry from day one.",
      deliverables: [
        "MVP development",
        "Multi-tenant platforms",
        "Subscription-based applications",
        "Scalable SaaS architecture",
      ],
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Python", "AWS"],
      engagementFormat: "0-to-1 MVP launch or multi-tenant scale refactoring",
      idealFor: "Startups validating commercial software products and enterprises spinning out B2B SaaS offerings.",
      architectureFocus: [
        "Strict tenant isolation across database queries and storage buckets",
        "Entitlement enforcement, seat management, and usage metering",
        "Observability dashboards covering tenant health and API latency",
      ],
    },
    {
      id: "srv-cloud-devops",
      slug: "cloud-devops",
      order: "06",
      title: "Cloud & DevOps",
      shortTitle: "Cloud & DevOps",
      summary:
        "Reproducible cloud infrastructure, automated CI/CD pipelines, containerized workloads, and system latency tuning.",
      description:
        "Reliable software requires predictable infrastructure. We codify AWS, Google Cloud, and Azure environments with container orchestration, automated rollbacks, and cost-aware scaling.",
      deliverables: [
        "Cloud infrastructure",
        "CI/CD automation",
        "Containerization",
        "Performance optimization",
      ],
      technologies: ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "Redis"],
      engagementFormat: "Infrastructure audit, migration, or ongoing DevOps engineering",
      idealFor: "Engineering teams moving away from manual server administration toward zero-downtime deployments.",
      architectureFocus: [
        "Infrastructure-as-code environments across staging and production",
        "Containerized microservices with health probes and autoscaling",
        "Database query profiling, caching tiers, and CDN tuning",
      ],
    },
    {
      id: "srv-ui-ux",
      slug: "ui-ux-design",
      order: "07",
      title: "UI/UX Design",
      shortTitle: "Product Design",
      summary:
        "Research-backed digital product design, reusable component libraries, interactive prototypes, and UX strategy.",
      description:
        "We design interfaces for complex workflows where clarity reduces errors. Every visual token, layout rule, and interaction state is built to map cleanly to production code.",
      deliverables: [
        "Digital product design",
        "Design systems",
        "Interactive prototyping",
        "User experience strategy",
      ],
      technologies: ["React", "Tailwind CSS", "TypeScript", "Framer Motion"],
      engagementFormat: "Design sprint, system architecture, or embedded product design",
      idealFor: "Teams redesigning dense operational dashboards or establishing a unified multi-product design system.",
      architectureFocus: [
        "Tokenized typography, spacing, and contrast-verified color scales",
        "Complete interaction coverage including empty, loading, and error views",
        "Direct Figma-to-React component parity with accessibility built in",
      ],
    },
  ],
  aiSolutions: [
    {
      id: "ai-agents",
      slug: "autonomous-agents",
      title: "Autonomous Multi-Step Agents",
      category: "Agentic Systems",
      summary:
        "Goal-directed software agents that plan tasks, call internal APIs, verify outputs, and escalate exceptions to human operators.",
      pipelineInput: "Trigger event, structured ticket, or operator prompt",
      pipelineProcess: "Tool selection, stateful memory lookup, deterministic schema validation",
      pipelineOutcome: "Executed CRM/ERP update with logged reasoning trace",
      guardrails: [
        "Scoped tool permissions per user role",
        "Approval checkpoints before irreversible writes",
        "Full execution trace stored for audit review",
      ],
      supportedModels: ["OpenAI", "Claude", "Gemini", "LangChain"],
    },
    {
      id: "ai-doc-intel",
      slug: "document-intelligence",
      title: "Document Intelligence & Extraction",
      category: "Document Processing",
      summary:
        "Structured extraction from invoices, contracts, medical forms, and bills of lading into validated database records.",
      pipelineInput: "PDF, scanned image, or multi-page spreadsheet upload",
      pipelineProcess: "OCR layout parsing, schema mapping, confidence scoring",
      pipelineOutcome: "Verified JSON payload routed to ERP or accounting ledger",
      guardrails: [
        "Field-level confidence thresholds routing low-certainty rows to review",
        "Original bounding-box page references preserved alongside extracted values",
      ],
      supportedModels: ["Python", "PyTorch", "Gemini", "OpenAI"],
    },
    {
      id: "ai-conversational",
      slug: "conversational-ai",
      title: "Conversational AI & Domain Copilots",
      category: "Customer & Team Copilots",
      summary:
        "Context-aware conversational interfaces embedded inside web portals, support desks, and messaging channels.",
      pipelineInput: "Natural-language customer or employee query",
      pipelineProcess: "Intent routing, session context assembly, policy-checked response synthesis",
      pipelineOutcome: "Grounded answer or direct workflow execution in real time",
      guardrails: [
        "Strict fallback to human support when intent falls outside policy",
        "PII redaction prior to external model inference",
      ],
      supportedModels: ["OpenAI", "Claude", "Gemini", "Node.js"],
    },
    {
      id: "ai-rag",
      slug: "enterprise-knowledge-assistants",
      title: "Enterprise Knowledge Assistants",
      category: "Retrieval-Augmented Generation",
      summary:
        "Private semantic search and Q&A across internal SOPs, engineering docs, legal archives, and product specifications.",
      pipelineInput: "Internal repositories, Confluence/Drive exports, PDFs",
      pipelineProcess: "Incremental chunk indexing, vector + BM25 hybrid retrieval, citation synthesis",
      pipelineOutcome: "Source-linked answers respecting document-level permissions",
      guardrails: [
        "Access control filtering applied before vector similarity ranking",
        "Mandatory inline citations to exact source documents",
      ],
      supportedModels: ["Vector Databases", "LangChain", "Python", "PostgreSQL"],
    },
    {
      id: "ai-multimodal",
      slug: "multimodal-ai",
      title: "Multimodal AI Systems",
      category: "Vision, Audio & Text",
      summary:
        "Unified pipelines combining visual inspection, audio transcription, and structured text reasoning for field and retail teams.",
      pipelineInput: "Product images, inspection photos, or voice notes",
      pipelineProcess: "Cross-modal encoding, anomaly classification, structured summary generation",
      pipelineOutcome: "Categorized inspection report or searchable catalog record",
      guardrails: [
        "Deterministic JSON output validation before downstream storage",
        "Human verification queue for edge-case classifications",
      ],
      supportedModels: ["Gemini", "OpenAI", "PyTorch", "TensorFlow"],
    },
    {
      id: "ai-automation",
      slug: "business-automation",
      title: "Business Workflow Automation",
      category: "Operations Orchestration",
      summary:
        "Event-driven bridges uniting email inboxes, billing systems, logistics trackers, and internal approval queues.",
      pipelineInput: "Webhook stream, inbox queue, or scheduled batch job",
      pipelineProcess: "Classification, enrichment, conditional rule & LLM routing",
      pipelineOutcome: "Synchronized operational records across disconnected tools",
      guardrails: [
        "Dead-letter queues with automatic retry backoff",
        "Real-time failure alerting and manual replay controls",
      ],
      supportedModels: ["FastAPI", "Node.js", "Redis", "LangChain"],
    },
  ],
  industries: [
    {
      id: "ind-healthcare",
      slug: "healthcare",
      name: "Healthcare",
      sectorCode: "IND-01",
      summary:
        "Clinical workflow tools, patient intake automation, and privacy-conscious document indexing for clinics and health-tech platforms.",
      operationalChallenges: [
        "Manual transcription of patient intake forms and referral packets",
        "Fragmented scheduling across practitioner calendars and diagnostic labs",
      ],
      solutionsBuilt: [
        "Patient onboarding portals and appointment orchestration engines",
        "Structured clinical document parsing with role-scoped audit trails",
      ],
      aiUseCases: [
        "Medical record summarization for clinician pre-visit review",
        "Automated triage routing and FAQ assistants for patient portals",
      ],
    },
    {
      id: "ind-fintech",
      slug: "fintech",
      name: "FinTech",
      sectorCode: "IND-02",
      summary:
        "High-integrity financial dashboards, KYC document verification flows, reconciliation pipelines, and ledger-backed APIs.",
      operationalChallenges: [
        "Slow manual document checks during merchant and borrower onboarding",
        "Reconciling settlement files across multiple payment gateways",
      ],
      solutionsBuilt: [
        "Double-entry ledger microservices and automated settlement dashboards",
        "Encrypted document vaults with webhook-driven verification workflows",
      ],
      aiUseCases: [
        "KYB/KYC statement extraction and anomaly flagging for analysts",
        "Natural-language querying over internal compliance policies",
      ],
    },
    {
      id: "ind-ecommerce",
      slug: "ecommerce-and-retail",
      name: "E-commerce and Retail",
      sectorCode: "IND-03",
      summary:
        "Custom storefronts, semantic product search, inventory synchronization, and post-purchase support automation.",
      operationalChallenges: [
        "Keyword-only storefront search failing on conversational buyer queries",
        "Inventory drift across web storefronts, marketplaces, and warehouses",
      ],
      solutionsBuilt: [
        "High-speed Next.js storefronts with multi-warehouse inventory APIs",
        "Order management portals and automated return workflows",
      ],
      aiUseCases: [
        "Attribute enrichment and catalog normalization from supplier sheets",
        "Hybrid semantic + attribute product discovery assistants",
      ],
    },
    {
      id: "ind-education",
      slug: "education",
      name: "Education",
      sectorCode: "IND-04",
      summary:
        "Learning management platforms, adaptive practice engines, and administrative workflow portals for institutions and EdTechs.",
      operationalChallenges: [
        "Static course content unable to adapt to individual learner pacing",
        "Heavy administrative effort grading open-ended submissions and rubrics",
      ],
      solutionsBuilt: [
        "Multi-cohort LMS portals with live progress and assessment analytics",
        "Mobile study companions built in Flutter and React Native",
      ],
      aiUseCases: [
        "Curriculum-grounded study assistants locked to approved textbooks",
        "Draft rubric feedback tools for instructors",
      ],
    },
    {
      id: "ind-logistics",
      slug: "logistics-and-supply-chain",
      name: "Logistics and Supply Chain",
      sectorCode: "IND-05",
      summary:
        "Fleet visibility systems, freight document extraction, warehouse dispatch tools, and demand forecasting.",
      operationalChallenges: [
        "Unstructured customs paperwork, bills of lading, and carrier updates",
        "Delayed exception detection when shipments stall mid-transit",
      ],
      solutionsBuilt: [
        "Real-time dispatch consoles and driver mobile companion apps",
        "Multi-carrier tracking aggregators with exception alerts",
      ],
      aiUseCases: [
        "Automated extraction from commercial invoices and packing lists",
        "Predictive ETA variance alerts built on historical lane data",
      ],
    },
    {
      id: "ind-manufacturing",
      slug: "manufacturing",
      name: "Manufacturing",
      sectorCode: "IND-06",
      summary:
        "Custom MES/ERP extensions, equipment maintenance logs, quality inspection workflows, and supplier portals.",
      operationalChallenges: [
        "Paper-based shop-floor checklists delaying quality issue visibility",
        "Disconnected procurement, BOM tracking, and production scheduling",
      ],
      solutionsBuilt: [
        "Shop-floor tablet web apps and custom ERP integration middleware",
        "Vendor quality management and preventive maintenance trackers",
      ],
      aiUseCases: [
        "Visual defect classification pilots from production line cameras",
        "Maintenance manual copilots for field technicians",
      ],
    },
    {
      id: "ind-realestate",
      slug: "real-estate",
      name: "Real Estate",
      sectorCode: "IND-07",
      summary:
        "Property listing engines, lease abstraction pipelines, broker CRMs, and investor reporting portals.",
      operationalChallenges: [
        "Manual review of lengthy commercial lease agreements and amendments",
        "Slow lead qualification across fragmented property portals",
      ],
      solutionsBuilt: [
        "Custom property discovery platforms with map and spatial filtering",
        "Developer CRM and channel-partner commission portals",
      ],
      aiUseCases: [
        "Automated extraction of key lease clauses, dates, and escalations",
        "Conversational property matching assistants for buyer inquiries",
      ],
    },
    {
      id: "ind-startups",
      slug: "startups-and-enterprises",
      name: "Startups and Enterprises",
      sectorCode: "IND-08",
      summary:
        "0-to-1 MVP engineering for venture-backed startups alongside legacy modernization and internal AI enablement for enterprises.",
      operationalChallenges: [
        "Startups needing reliable production foundations without over-engineering",
        "Enterprises needing secure AI pilots that integrate with legacy auth and data",
      ],
      solutionsBuilt: [
        "Rapid SaaS MVP launches built on clean, extensible TypeScript/Python stacks",
        "Enterprise API gateways and internal AI platform tooling",
      ],
      aiUseCases: [
        "Internal knowledge copilots connected to SSO and existing permissions",
        "Workflow automation bridging legacy ERPs and modern cloud tools",
      ],
    },
  ],
  projects: [
    {
      id: "proj-origintra-exim",
      slug: "origintra-exim-export-website-crm-erp",
      title: "Origintra Exim Export Website, CRM & ERP",
      category: "Export Web, CRM & ERP",
      isDemonstration: false,
      clientLabel: "Origintra Exim · Indian Spices Exporter",
      summary:
        "Complete export website, custom CRM, invoice and export-documentation ERP, and social media work built for an Indian spices exporter.",
      challenge:
        "Origintra Exim needed a global-facing website for international spice buyers alongside internal tools to manage client deals and prepare commercial invoices and export shipping documentation.",
      technicalSolution:
        "SpaceOn Technology delivered the full corporate export website, a custom CRM to manage buyers, clients, and active deals, an ERP system for invoice creation and exporter documentation, and supporting social media creative work.",
      techStack: ["Export Website", "Custom CRM", "Invoice ERP", "Export Documentation", "Social Media"],
      targetOutcomes: [
        "Centralized CRM workflow tracking international spice buyers, contacts, and active deals",
        "Structured ERP module generating export invoices and shipment documentation",
        "Complete digital brand website and social media assets tailored for global buyers",
      ],
      mockupType: "commerce",
      imageSrc: "/images/case-origintra.png",
      imageCaption: "Origintra Exim Website, CRM & Export ERP",
      clientLogoSrc: "/images/clients/origintra-exim-white.png",
      liveUrl: "https://www.origintra.com",
      modules: [
        {
          title: "Global Export Website",
          detail:
            "Brand-aligned export storefront presenting Indian spices, global buyer trust markers, quote triggers, and scheduling links.",
        },
        {
          title: "Custom Client & Deal CRM",
          detail:
            "Dedicated CRM workspace enabling Origintra Exim teams to manage buyer clients, inquiries, and active export deals.",
        },
        {
          title: "Invoice & Export ERP",
          detail:
            "Integrated ERP tools built to manage records and generate commercial invoices and exporter shipping documentation.",
        },
        {
          title: "Social Media & Brand Collateral",
          detail:
            "Supporting social media creative work reinforcing consistent export positioning across digital buyer channels.",
        },
      ],
    },
    {
      id: "proj-ashish-vidhyalay",
      slug: "ashish-vidhyalay-school-portal-management-system",
      title: "Ashish Vidhyalay Portal & 3-Panel School System",
      category: "EdTech & School ERP",
      isDemonstration: false,
      clientLabel: "Ashish Vidhyalay · Education Institution",
      summary:
        "School information website and app paired with a three-panel School Management System for Admin, Teacher, and Student coursework and operations.",
      challenge:
        "School administrators, teachers, and students needed an accessible institutional website and web app together with structured digital panels to coordinate daily coursework and school administration.",
      technicalSolution:
        "SpaceOn Technology built the school website and information app alongside a three-panel School Management System featuring separate Admin, Teacher, and Student workspaces to manage coursework and institutional operations.",
      techStack: ["School Website & App", "Admin Panel", "Teacher Panel", "Student Panel", "Coursework Management"],
      targetOutcomes: [
        "Public school website and app providing instant institutional, transport, and admissions details",
        "Dedicated Admin, Teacher, and Student panels with clear role-based workflows",
        "Streamlined digital management of academic coursework and school records",
      ],
      mockupType: "telemetry",
      imageSrc: "/images/case-ashish-vidhyalay.png",
      imageCaption: "Ashish Vidhyalay Website & 3-Panel Management System",
      clientLogoSrc: "/images/clients/ashish-vidhyalay.png",
      liveUrl: "https://www.ashishvidhyalay.com",
      modules: [
        {
          title: "School Website & Information App",
          detail:
            "Accessible institutional portal and app covering transport facilities, faculty highlights, classrooms, admissions, and parent information.",
        },
        {
          title: "Admin Management Panel",
          detail:
            "Central administrative panel controlling academic operations, records, and day-to-day school management tasks.",
        },
        {
          title: "Teacher Panel",
          detail:
            "Role-scoped faculty dashboard built for organizing coursework, class materials, and instructional workflows.",
        },
        {
          title: "Student Panel",
          detail:
            "Dedicated student portal providing straightforward access to assigned coursework and institutional updates.",
        },
      ],
    },
    {
      id: "proj-ijtema-india",
      slug: "ijtema-india-all-india-gathering-portal",
      title: "Ijtema India (ijtema.in) Gathering Portal",
      category: "Public Information Portal",
      isDemonstration: false,
      clientLabel: "Ijtema India · ijtema.in",
      summary:
        "All India Tablighi Jamaat Ijtema information portal providing IST timings, day-wise bayaan schedules, campus maps, multilingual updates, and khidmat volunteer coordination.",
      challenge:
        "Attendees, families, elderly visitors, and travelling jamaats across Indian states and districts needed one clear, dependable portal for upcoming, ongoing, and completed gathering details across multiple regional languages.",
      technicalSolution:
        "Built ijtema.in with state and district gathering search, IST start and Final Dua timings, day-wise bayaan schedules and speakers, campus layout maps and route directions, attendee travel guides, verified announcements in English, Hindi, Gujarati, and Urdu, and state/district-wise unpaid khidmat volunteer coordination.",
      techStack: ["State & District Directory", "IST Schedules", "Campus Maps", "Multilingual (EN/HI/GU/UR)", "Khidmat Volunteers"],
      targetOutcomes: [
        "Verified gathering announcements available in English, Hindi, Gujarati, and Urdu",
        "Clear IST Final Dua timings, day-wise bayaan schedules, speaker listings, and route guides",
        "State-wise and district-wise unpaid khidmat volunteer participation keeping venue info accurate",
      ],
      mockupType: "logistics",
      imageSrc: "/images/case-ijtema-india.png",
      imageCaption: "Ijtema India (ijtema.in) Multilingual Gathering Portal",
      clientLogoSrc: "/images/clients/ijtema-india.png",
      liveUrl: "https://www.ijtema.in",
      modules: [
        {
          title: "All-India State & District Index",
          detail:
            "Filterable directory tracking upcoming, ongoing, and completed Tablighi Jamaat Ijtema gatherings by state, district, or city.",
        },
        {
          title: "IST Timings, Bayaan Schedules & Maps",
          detail:
            "Verified start and Final Dua timings in Indian Standard Time (IST), day-wise bayaan schedules, speaker details, campus layout maps, and route guides.",
        },
        {
          title: "Multilingual Public Updates",
          detail:
            "Accessible announcements and travel guidance supporting English, Hindi, Gujarati, and Urdu for families, elderly visitors, and travelling jamaats.",
        },
        {
          title: "Khidmat Volunteer Network",
          detail:
            "State-wise and district-wise unpaid community volunteer workflow keeping local schedules and venue details accurate.",
        },
      ],
    },
    {
      id: "proj-docflow",
      slug: "freight-document-intelligence-platform",
      title: "Freight Document Intelligence Platform",
      category: "AI & Logistics Automation",
      isDemonstration: true,
      clientLabel: "DEMONSTRATION CASE STUDY (Reference Architecture)",
      summary:
        "A demonstration multi-stage extraction pipeline converting scanned bills of lading, commercial invoices, and customs declarations into validated ERP records.",
      challenge:
        "Freight coordinators frequently spend hours re-keying multi-page shipping PDFs with inconsistent vendor layouts into legacy dispatch databases.",
      technicalSolution:
        "We architected a reference workflow combining layout-aware OCR, LLM structured schema extraction, confidence scoring, and a side-by-side human review queue with bounding-box highlights.",
      techStack: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Gemini", "Redis"],
      targetOutcomes: [
        "[DEMONSTRATION TARGET] Side-by-side verification UI cutting manual data entry steps",
        "[DEMONSTRATION TARGET] Deterministic JSON validation before ERP webhook dispatch",
        "[DEMONSTRATION TARGET] Complete audit trail linking every field back to source PDF coordinates",
      ],
      mockupType: "pipeline",
    },
    {
      id: "proj-knowledge-core",
      slug: "enterprise-rag-knowledge-workspace",
      title: "Enterprise Knowledge & Policy Assistant",
      category: "Enterprise RAG & Copilots",
      isDemonstration: true,
      clientLabel: "DEMONSTRATION CASE STUDY (Reference Architecture)",
      summary:
        "A permission-aware retrieval assistant built to answer technical and operational queries across internal engineering docs and standard operating procedures.",
      challenge:
        "Distributed teams lose productive hours searching across scattered wikis, PDF manuals, and ticket threads while risking exposure of restricted documents.",
      technicalSolution:
        "Implemented a hybrid BM25 + vector search index paired with document-level access control filters evaluated prior to LLM synthesis, enforcing inline source citations on every answer.",
      techStack: ["React", "Next.js", "Python", "LangChain", "Vector Databases", "PostgreSQL", "Docker"],
      targetOutcomes: [
        "[DEMONSTRATION TARGET] Permission-filtered retrieval enforcing user role boundaries",
        "[DEMONSTRATION TARGET] Verifiable inline citations pointing to exact document sections",
        "[DEMONSTRATION TARGET] Automated regression evaluation suite for answer groundedness",
      ],
      mockupType: "telemetry",
    },
    {
      id: "proj-saas-ledger",
      slug: "multi-tenant-b2b-operations-saas",
      title: "Multi-Tenant Operations & Billing SaaS",
      category: "SaaS & Cloud Architecture",
      isDemonstration: true,
      clientLabel: "DEMONSTRATION CASE STUDY (Reference Architecture)",
      summary:
        "A reference multi-tenant SaaS portal featuring strict tenant data isolation, role-based permissions, metered usage tracking, and automated CI/CD container deployment.",
      challenge:
        "Growing B2B service operators outgrow shared spreadsheets and need isolated customer workspaces, usage billing, and reliable API integrations.",
      technicalSolution:
        "Engineered a PostgreSQL row-isolated data layer, background job queues in Redis, modular Next.js dashboard views, and containerized deployment templates for AWS.",
      techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker", "AWS"],
      targetOutcomes: [
        "[DEMONSTRATION TARGET] Tenant-scoped API boundaries and audit event logging",
        "[DEMONSTRATION TARGET] Real-time background queue monitoring with safe retries",
        "[DEMONSTRATION TARGET] Keyboard-accessible operational tables and mobile workflows",
      ],
      mockupType: "commerce",
    },
    {
      id: "proj-dispatch-mobile",
      slug: "field-operations-mobile-dispatch",
      title: "Offline-First Field Dispatch Companion",
      category: "Mobile & Custom Software",
      isDemonstration: true,
      clientLabel: "DEMONSTRATION CASE STUDY (Reference Architecture)",
      summary:
        "A cross-platform Flutter and API platform concept allowing field technicians to inspect work orders, capture photo evidence, and sync offline queues.",
      challenge:
        "Field technicians working in industrial zones and basements regularly lose cellular connectivity, causing lost inspection forms and duplicated dispatch calls.",
      technicalSolution:
        "Designed an offline-first local state queue in Flutter synchronized with a Laravel and PostgreSQL backend via idempotent delta endpoints.",
      techStack: ["Flutter", "Laravel", "PHP", "PostgreSQL", "Redis", "Docker"],
      targetOutcomes: [
        "[DEMONSTRATION TARGET] Zero data loss during intermittent connectivity",
        "[DEMONSTRATION TARGET] Single codebase targeting iOS and Android field devices",
        "[DEMONSTRATION TARGET] Automated supervisor notifications upon checklist completion",
      ],
      mockupType: "logistics",
    },
  ],
  articles: [
    {
      id: "art-rag-eval",
      slug: "designing-production-rag-systems-with-permission-boundaries",
      title: "Designing Production RAG Systems With Strict Permission Boundaries",
      category: "Artificial Intelligence",
      excerpt:
        "Why naive vector similarity fails enterprise security reviews, and how pre-retrieval ACL filtering and hybrid search keep knowledge assistants grounded.",
      readingTime: "8 min read",
      authorName: "Spaceon Engineering Team",
      authorRole: "AI Systems Architecture",
      publishedAt: "2026-11-18",
      architectureSummary:
        "Production enterprise search cannot rely on prompt-level instructions to enforce document secrecy. Access control must execute inside the retrieval index itself before any candidate chunk enters the language model context window, paired with hybrid ranking and verifiable chunk-level citations.",
      keyTakeaways: [
        "Filter vector and keyword candidates against live caller principals before semantic similarity scoring completes.",
        "Pair dense vector embeddings with BM25 lexical scoring so SKUs, HS codes, and clause IDs never drop out of top-K recall.",
        "Bind every generated sentence to returned document IDs and page offsets that the authorization layer already validated.",
      ],
      relatedPractice: {
        label: "AI & Machine Learning Practice",
        href: "/services/artificial-intelligence-machine-learning",
      },
      sections: [
        {
          heading: "The hidden risk in naive vector indexing",
          summary:
            "Why post-retrieval prompt filtering leaks confidential fragments during semantic lookup.",
          paragraphs: [
            "Many early retrieval-augmented generation prototypes index an entire shared drive into one vector collection and rely on system prompt instructions to avoid leaking restricted data. Prompt instructions are probabilistic text guidance, not access controls.",
            "In production software, authorization has to happen inside the retrieval query itself before candidate chunks ever reach the model context window. If restricted HR memos, supplier pricing sheets, or board minutes sit inside top-K context, jailbreaks or indirect prompt injection inside external PDFs can extract them.",
          ],
          callout: {
            title: "Core Security Invariant",
            body: "Never perform top-K similarity across unpartitioned embeddings and filter afterward in application memory. Filtering after top-K shrinks result sets to near zero for restricted users or accidentally leaks confidential neighbors inside shared chunk summaries.",
          },
        },
        {
          heading: "Enforcing pre-retrieval ACL boundaries",
          summary:
            "Propagating identity provider groups, tenant IDs, and revocation events into every indexed chunk.",
          paragraphs: [
            "Every ingested chunk must carry immutable authorization metadata derived from its source repository: owning tenant identifier, explicit group or role principals allowed to read the document, and source classification level.",
            "At query time, the API gateway resolves the signed user session into an exact set of security principals directly from the identity store rather than trusting client-supplied role flags. Both vector search and keyword queries receive this mandatory predicate filter.",
          ],
          codeBlock: {
            title: "Pre-Retrieval Filtered Search Contract (TypeScript)",
            code: `export async function searchAuthorizedChunks(
  session: VerifiedSession,
  queryEmbedding: number[],
  lexicalQuery: string
) {
  return vectorStore.hybridQuery({
    embedding: queryEmbedding,
    text: lexicalQuery,
    topK: 12,
    mandatoryFilter: {
      tenantId: session.tenantId,
      allowedPrincipals: { anyOf: session.effectiveGroupIds },
      archived: false,
    },
  });
}`,
          },
          bullets: [
            "Propagate permission changes through incremental CDC webhooks instead of waiting for nightly full re-indexing.",
            "Store parent document IDs alongside every derived table summary or image caption so OCR sub-chunks inherit parent ACLs.",
            "Fail closed when identity group resolution times out rather than falling back to default workspace permissions.",
          ],
        },
        {
          heading: "Hybrid retrieval and deterministic citations",
          summary:
            "Unifying conceptual recall with exact identifier precision and reviewer-verifiable sources.",
          paragraphs: [
            "Pure semantic embeddings struggle with exact part numbers, HS codes, internal SKUs, and legal clause IDs. Combining dense vector search with keyword BM25 ranking recovers exact identifiers while preserving conceptual recall across paraphrased questions.",
            "Every synthesized answer should carry clickable document IDs and page markers drawn strictly from the post-permission retrieval set. When no passing chunk meets the similarity and lexical threshold, the assistant should decline to speculate and surface the closest authorized search links.",
          ],
          comparisonTable: {
            caption: "Retrieval strategy trade-offs inside regulated enterprise knowledge assistants",
            columns: ["Retrieval Approach", "Strength", "Failure Mode Without Guardrails"],
            rows: [
              [
                "Dense Vector Only",
                "Strong paraphrase and concept matching across prose",
                "Misses exact HS codes, SKU numbers, and short acronyms",
              ],
              [
                "BM25 Lexical Only",
                "Deterministic matching on IDs, clauses, and error codes",
                "Fails when buyers phrase symptoms without shared jargon",
              ],
              [
                "Hybrid + Pre-ACL Filter",
                "Preserves exact identifiers and enforces principal scope before LLM synthesis",
                "Requires synchronized permission metadata on CDC updates",
              ],
            ],
          },
        },
        {
          heading: "Continuous evaluation and regression gates",
          summary:
            "Testing permission isolation alongside citation accuracy before shipping prompt or model updates.",
          paragraphs: [
            "Before promoting a chunking adjustment, reranker model, or system prompt change, run an automated golden set that includes negative permission test cases alongside positive domain questions.",
            "Each negative test evaluates whether a lower-privileged user role receives zero chunks from restricted folders, confirming that authorization holds end to end across embedding upgrades and schema changes.",
          ],
        },
      ],
      implementationChecklist: [
        "Verify every ingestion connector stamps tenantId and explicit reader principals onto every chunk.",
        "Run positive and cross-tenant negative permission assertions in CI before deploying retriever changes.",
        "Log retrieved chunk IDs, user principal hash, and model response ID in immutable audit logs.",
        "Configure an explicit abstinence response when authorized evidence scores below threshold.",
      ],
    },
    {
      id: "art-multi-tenant",
      slug: "multi-tenant-saas-architecture-patterns-for-b2b-products",
      title: "Multi-Tenant SaaS Architecture Patterns for B2B Products",
      category: "Software Engineering",
      excerpt:
        "Evaluating shared-schema isolation, tenant-scoped connection contexts, and background queue fairness when building B2B SaaS platforms.",
      readingTime: "8 min read",
      authorName: "Spaceon Engineering Team",
      authorRole: "Platform Architecture",
      publishedAt: "2026-11-04",
      architectureSummary:
        "Multi-tenant B2B software succeeds or fails on clean isolation boundaries. Combining PostgreSQL row-level security, scoped transaction helpers, and weighted background queues lets engineering teams ship quickly without risking cross-tenant leakage or noisy-neighbor outages.",
      keyTakeaways: [
        "Enforce tenant isolation inside the database via Row-Level Security rather than relying solely on ORM where-clauses.",
        "Require a verified TenantContext object on every repository method and background job payload.",
        "Partition heavy bulk imports onto dedicated fair queues so interactive auth and webhooks never queue behind batch jobs.",
      ],
      relatedPractice: {
        label: "SaaS Product Development",
        href: "/services/saas-product-development",
      },
      sections: [
        {
          heading: "Choosing the right isolation boundary early",
          summary:
            "Balancing operational simplicity against strict enterprise data segregation.",
          paragraphs: [
            "Over-provisioning a dedicated database cluster per tenant on day one creates heavy migration and connection-pooling drag. Conversely, relying only on developers remembering to add tenant_id filters across dozens of services and cron workers creates severe data exposure risks.",
            "A disciplined middle path pairs PostgreSQL row-level security (RLS) policies in a shared schema with typed repository helpers that bind the authenticated tenant ID inside each transaction before running queries.",
          ],
          comparisonTable: {
            caption: "Comparing tenant isolation models for growing B2B SaaS platforms",
            columns: ["Isolation Model", "Operational Overhead", "Best Suited Stage"],
            rows: [
              [
                "Shared Schema + RLS",
                "Single migration stream and shared connection pool",
                "Seed to mid-market SaaS needing strict safety at low cost",
              ],
              [
                "Schema per Tenant",
                "Per-tenant DDL rollouts and larger metadata catalog",
                "Regional deployments requiring independent restore points",
              ],
              [
                "Dedicated Database",
                "Separate pools, secrets, and billing units per enterprise",
                "Regulated financial or healthcare accounts requiring physical separation",
              ],
            ],
          },
        },
        {
          heading: "Binding tenant scope inside database transactions",
          summary:
            "Making cross-tenant reads structurally impossible even during developer mistakes.",
          paragraphs: [
            "When connection poolers like PgBouncer reuse pooled connections in transaction mode, session-level settings must never leak between requests. Setting SET LOCAL inside an explicit transaction block ensures the tenant identifier resets automatically on commit or rollback.",
          ],
          codeBlock: {
            title: "Scoped Transaction Wrapper (PostgreSQL RLS)",
            code: `export async function withTenantTx<T>(
  tenantId: string,
  fn: (tx: DbClient) => Promise<T>
): Promise<T> {
  return db.transaction(async (tx) => {
    await tx.execute(sql\`SELECT set_config('app.current_tenant_id', \${tenantId}, true)\`);
    return fn(tx);
  });
}`,
          },
        },
        {
          heading: "Preventing noisy-neighbor queues",
          summary:
            "Isolating heavy bulk imports from latency-sensitive interactive workflows.",
          paragraphs: [
            "When one customer uploads 50,000 inventory rows or generates end-of-month PDF invoices, other tenants must not experience delayed password resets, SSO logins, or outgoing webhooks.",
            "Separate interactive workloads from heavy batch lanes in Redis or SQS, and apply per-tenant concurrency caps at the worker level so one organization cannot saturate shared CPU or third-party rate limits.",
          ],
          bullets: [
            "Run dedicated worker pools for interactive jobs (auth emails, billing webhooks) vs bulk ingestion.",
            "Attach tenantId metadata to every queued job and pass it explicitly into withTenantTx on execution.",
            "Meter storage, API calls, and background compute by tenant key for transparent billing and quota enforcement.",
          ],
        },
        {
          heading: "Zero-downtime migrations and tenant-safe caching",
          summary:
            "Keeping shared schemas backwards compatible and cache keys collision-free.",
          paragraphs: [
            "Prefix every Redis cache key and object storage path with the immutable tenant ID rather than mutable organization slugs. Pair expand-and-contract database migrations with dual-read rollouts so blue-green deployments never break running tenants.",
          ],
        },
      ],
      implementationChecklist: [
        "Verify RLS policies are enabled AND forced (FORCE ROW LEVEL SECURITY) on every multi-tenant table.",
        "Audit every Redis cache key and S3 prefix for mandatory tenantId namespacing.",
        "Split bulk import queues away from latency-critical auth and webhook workers.",
        "Include automated cross-tenant isolation tests in the integration suite.",
      ],
    },
    {
      id: "art-agent-guardrails",
      slug: "human-in-the-loop-checkpoints-for-ai-workflow-automation",
      title: "Human-in-the-Loop Checkpoints for AI Workflow Automation",
      category: "Business Automation",
      excerpt:
        "How to structure confidence thresholds, idempotent tool calls, and approval queues so autonomous agents speed up operations safely.",
      readingTime: "7 min read",
      authorName: "Spaceon Engineering Team",
      authorRole: "Automation Engineering",
      publishedAt: "2026-10-21",
      architectureSummary:
        "Reliable workflow automation does not hand full database write access to an LLM loop. Separating read, draft, and committed-write tools behind deterministic schema validation and lightweight human approval queues preserves speed without risking financial or customer harm.",
      keyTakeaways: [
        "Classify every agent tool explicitly as read-only, staged draft, or committed external write.",
        "Enforce idempotency keys on every external side effect so retries never double-send invoices or emails.",
        "Present the structured diff and source citation inside the approval queue so reviewers decide in seconds.",
      ],
      relatedPractice: {
        label: "AI Solutions & Agents",
        href: "/ai-solutions",
      },
      sections: [
        {
          heading: "Separate read actions from state-changing writes",
          summary:
            "Applying least-privilege execution tiers to every tool callable by an agent.",
          paragraphs: [
            "An agent looking up order status, reading shipment manifests, or summarizing customer ticket history carries low operational risk. An agent issuing refunds, modifying ERP stock balances, or dispatching external vendor notices carries direct financial and reputational risk.",
            "By classifying tools into explicit permission tiers, engineering teams capture speed on data gathering and synthesis while gating irreversible state mutations behind deterministic rules or human sign-off.",
          ],
          comparisonTable: {
            caption: "Operational permission tiers for production workflow agents",
            columns: ["Tool Tier", "Allowed Autonomous Action", "Required Verification Gate"],
            rows: [
              [
                "Read-Only",
                "Fetch ERP orders, CRM records, and knowledge docs",
                "Scoped session RBAC + strict output length limits",
              ],
              [
                "Staged Draft",
                "Create pending PO drafts, email drafts, or ticket tags",
                "JSON Schema validation + immutable audit trail",
              ],
              [
                "Committed Write",
                "Post accounting ledger entries or dispatch external emails",
                "Human reviewer sign-off + idempotency token check",
              ],
            ],
          },
        },
        {
          heading: "Designing idempotent tool interfaces",
          summary:
            "Making retries safe across network timeouts and multi-step orchestration failures.",
          paragraphs: [
            "Language model orchestrators frequently retry tool calls after transient network drops or parser corrections. Every state-mutating endpoint invoked by an agent must require a deterministic idempotency key derived from the workflow run ID and step index.",
          ],
          codeBlock: {
            title: "Typed Approval Queue Item Schema",
            code: `export interface WorkflowCheckpoint {
  runId: string;
  stepKey: string;
  idempotencyKey: string;
  proposedAction: "issue_credit_note" | "update_erp_dispatch";
  confidenceScore: number;
  sourceEvidenceIds: string[];
  payloadPreview: Record<string, unknown>;
  status: "pending_review" | "approved" | "rejected";
}`,
          },
        },
        {
          heading: "Fast review ergonomics without queue fatigue",
          summary:
            "Surfacing structured before/after diffs and raw source evidence for instant reviewer confidence.",
          paragraphs: [
            "Approval checkpoints fail operationally when reviewers have to open three legacy tabs just to verify one draft. Every queued item should display the original document snippet, extracted fields side by side, and one-click approve, edit, or reject actions.",
          ],
          bullets: [
            "Route routine low-variance requests by explicit business thresholds (for example, dollar cap or validated SKU match) rather than blind confidence numbers alone.",
            "Expire stale checkpoints automatically when underlying source records change before approval.",
            "Track reviewer edit rates per field to pinpoint weak prompts or noisy OCR inputs.",
          ],
        },
      ],
      implementationChecklist: [
        "Partition agent credentials so read workers lack write scopes on external APIs.",
        "Attach deterministic idempotency keys to every state-changing webhook or ERP call.",
        "Include source document references in every human approval payload.",
        "Log reviewer overrides to build regression datasets for prompt and parser updates.",
      ],
    },
    {
      id: "art-core-web-vitals",
      slug: "engineering-high-speed-nextjs-platforms-with-3d-visuals",
      title: "Engineering High-Speed Next.js Platforms With Interactive 3D Visuals",
      category: "Product Development",
      excerpt:
        "Practical patterns for loading Three.js canvases lazily, honoring reduced-motion settings, and keeping main-thread input latency low.",
      readingTime: "7 min read",
      authorName: "Spaceon Engineering Team",
      authorRole: "Frontend Architecture",
      publishedAt: "2026-10-08",
      architectureSummary:
        "Interactive motion and visual telemetry should never tax initial page paint or freeze mobile scrolling. Isolating heavy graphics behind dynamic boundaries, reserving explicit container aspect ratios, and adapting cleanly to hardware budgets keeps Core Web Vitals green.",
      keyTakeaways: [
        "Render server-first HTML, navigation, and hero typography synchronously before loading interactive 3D or canvas chunks.",
        "Lock explicit container height and aspect ratios upfront to keep Cumulative Layout Shift at zero.",
        "Clamp device pixel ratio and pause off-screen animation loops using IntersectionObserver and prefers-reduced-motion.",
      ],
      relatedPractice: {
        label: "Web Development Practice",
        href: "/services/web-development",
      },
      sections: [
        {
          heading: "Keep the critical path lightweight",
          summary:
            "Separating initial document hydration from optional GPU scene initialization.",
          paragraphs: [
            "Heavy WebGL and physics bundles should never block initial headline typography, navigation controls, or above-the-fold CTAs. Structure routes with React Server Components so layout HTML and semantic text arrive cleanly on the first byte.",
            "Dynamically import canvas scenes with ssr: false inside dedicated client islands once the shell mounts, showing a lightweight static poster or clean geometric fallback inside the reserved box until scripts initialize.",
          ],
          codeBlock: {
            title: "Deferred Client Boundary With Fixed Aspect Container",
            code: `const InteractiveScene = dynamic(
  () => import("@/components/InteractiveScene"),
  {
    ssr: false,
    loading: () => <div className="aspect-[16/9] w-full rounded-2xl bg-[#0B1410]" />,
  }
);`,
          },
        },
        {
          heading: "Protecting main-thread responsiveness on mobile",
          summary:
            "Preventing shader compilation spikes and background loop battery drain.",
          paragraphs: [
            "Mobile GPUs handle high-DPI fill rates very differently from workstation desktops. Rendering at un-clamped devicePixelRatio multipliers multiplies fragment shader cost several times over with negligible visual gain.",
          ],
          bullets: [
            "Clamp renderer pixelRatio to Math.min(window.devicePixelRatio, 1.5) or 2.",
            "Pause requestAnimationFrame or GSAP tickers automatically whenever the canvas scrolls out of viewport bounds.",
            "Honor window.matchMedia('(prefers-reduced-motion: reduce)') by rendering a calm initial frame instead of continuous motion.",
          ],
        },
        {
          heading: "Reserving layout geometry before media arrives",
          summary:
            "Eliminating content jumps across fonts, deferred embeds, and high-resolution assets.",
          paragraphs: [
            "Every visual container whether image, video, canvas, or accordion needs explicit dimensions or aspect-ratio styling in initial CSS. Never inject banners or dynamic height adjustments above existing readable paragraphs after hydration.",
          ],
          comparisonTable: {
            caption: "Rendering budget controls across interactive Next.js sections",
            columns: ["Metric Risk", "Common Cause", "Architectural Mitigation"],
            rows: [
              [
                "Delayed LCP",
                "Hero image hidden behind client JS bundle or lazy flag",
                "Serve above-the-fold hero media in HTML with priority loading",
              ],
              [
                "Elevated INP",
                "Heavy WebGL setup blocking initial main thread",
                "Split canvas behind dynamic import and hydrate on idle/visibility",
              ],
              [
                "Layout Shift (CLS)",
                "Unsized poster frames or unreserved dynamic widgets",
                "Fix container aspect-ratio and reserve fallback skeleton height",
              ],
            ],
          },
        },
      ],
      implementationChecklist: [
        "Verify initial JS bundle excludes heavy 3D libraries from static route chunks.",
        "Confirm explicit width/height or aspect-ratio on every media and canvas wrapper.",
        "Test interactive controls and scroll smoothness on mid-tier mobile throttling.",
        "Validate instant readable fallback under prefers-reduced-motion: reduce.",
      ],
    },
    {
      id: "art-legacy-modernization",
      slug: "incremental-modernization-for-legacy-enterprise-erps",
      title: "Incremental Modernization for Legacy Enterprise ERPs",
      category: "Digital Transformation",
      excerpt:
        "Replacing brittle monolithic portals step by step using strangler-fig API gateways instead of risky all-at-once rewrites.",
      readingTime: "7 min read",
      authorName: "Spaceon Engineering Team",
      authorRole: "Enterprise Systems",
      publishedAt: "2026-09-25",
      architectureSummary:
        "Multi-year big-bang ERP rewrites stall product delivery while accumulating edge-case parity debt. Wrapping legacy modules behind an API gateway and migrating high-friction workflows incrementally delivers measurable operational upgrades without interrupting daily billing or dispatch.",
      keyTakeaways: [
        "Audit active database writes and undocumented side effects before decomposing any legacy ERP screen.",
        "Place a routing facade in front of legacy endpoints so traffic shifts module by module safely.",
        "Run shadow-write or parity reconciliation checks whenever both old and new systems share customer data.",
      ],
      relatedPractice: {
        label: "Custom Software Development",
        href: "/services/custom-software-development",
      },
      sections: [
        {
          heading: "Why big-bang rewrites stall",
          summary:
            "Hidden edge cases inside decades-old accounting and dispatch scripts derail multi-year rewrites.",
          paragraphs: [
            "Attempting to rewrite ten years of undocumented tax calculations, custom discount rules, and freight validations in a single release freezes new operational improvements and concentrates cutover risk into one stressful weekend.",
            "Wrapping existing relational databases and SOAP or desktop back-offices behind clean REST or GraphQL facades lets engineering teams ship modern web interfaces, role-based CRM modules, and mobile capture flows incrementally.",
          ],
          callout: {
            title: "De-Risking Discovery Rule",
            body: "Before replacing any legacy ERP screen, trace every stored procedure and nightly batch job reading from its tables. Most rewrite regressions come from secondary reporting jobs expecting implicit legacy column updates.",
          },
        },
        {
          heading: "The strangler-fig migration sequence",
          summary:
            "Routing user requests incrementally between modern microservices and existing ERP core tables.",
          paragraphs: [
            "Start with high-visibility workflows where legacy interfaces hurt productivity most: quotation creation, invoice export generation, dealer portals, or dispatch tracking, while leaving deep general-ledger core logic intact until its supporting boundaries are clean.",
          ],
          comparisonTable: {
            caption: "Phased module migration path using a strangler facade",
            columns: ["Phase", "Owned by Modern Stack", "Retained in Legacy Core"],
            rows: [
              [
                "Phase 1: Read & Portal Layer",
                "Buyer portal UI, search API, auth, PDF document rendering",
                "Pricing engine, inventory ledger, general accounting",
              ],
              [
                "Phase 2: Workflow Extraction",
                "CRM deals, order drafts, validation rules, webhook events",
                "Final ERP invoice posting via idempotent sync adapter",
              ],
              [
                "Phase 3: Core Cutover",
                "Full module ownership + unified PostgreSQL/API domain",
                "Read-only historical archive for statutory audits",
              ],
            ],
          },
        },
        {
          heading: "Keeping dual-run data synchronized",
          summary:
            "Avoiding split-brain inventory and customer balances during multi-month transitions.",
          paragraphs: [
            "Establish one clear system of record per entity at every milestone. Never let both legacy desktop clients and the new web portal overwrite the same inventory row concurrently without a single authoritative write API or outbox event stream.",
          ],
          bullets: [
            "Use transactional outbox tables or CDC streams to push verified legacy state updates to modern search caches.",
            "Automate nightly row-count and total-amount reconciliation reports between modern and legacy tables.",
            "Maintain reversible feature flags at the gateway layer for instant rollback during early module rollouts.",
          ],
        },
      ],
      implementationChecklist: [
        "Map every external report, tax script, and cron job linked to target legacy tables.",
        "Establish a single authoritative write path per domain entity during co-existence.",
        "Ship daily automated parity checks verifying financial totals across systems.",
        "Keep gateway-level routing flags in place until legacy UI access drops to zero.",
      ],
    },
    {
      id: "art-multimodal-ops",
      slug: "where-multimodal-models-fit-in-field-and-supply-chain-ops",
      title: "Where Multimodal Models Fit in Field and Supply Chain Operations",
      category: "Emerging Technologies",
      excerpt:
        "Evaluating vision and audio inputs in warehouse intake, equipment diagnostics, and proof-of-delivery verification.",
      readingTime: "6 min read",
      authorName: "Spaceon Engineering Team",
      authorRole: "Applied AI Research",
      publishedAt: "2026-09-10",
      architectureSummary:
        "Logistics and inspection teams already capture photos and voice notes on mobile devices. Well-scoped multimodal pipelines convert those raw captures into pre-filled structured records while keeping low-confidence captures routed to quick dispatcher review.",
      keyTakeaways: [
        "Replace long mobile typing forms with single-photo + optional voice note intake that outputs structured JSON drafts.",
        "Validate extracted lot numbers, weights, and container IDs deterministically against live ERP purchase orders.",
        "Store original compressed captures alongside extracted fields so compliance auditors can always verify raw evidence.",
      ],
      relatedPractice: {
        label: "Custom Software & Mobile",
        href: "/services/custom-software-development",
      },
      sections: [
        {
          heading: "From raw photos to structured exception logs",
          summary:
            "Turning messy dockside captures into clean database rows without extra manual data entry.",
          paragraphs: [
            "Field drivers and warehouse inspectors already take photos of damaged cartons, container seals, serial plates, and stamped delivery receipts on WhatsApp or mobile cameras. The bottleneck is rarely taking the photo; it is manually typing lot numbers and mismatch codes afterward.",
            "Multimodal vision-language models paired with strict JSON schema extraction convert raw mobile captures into structured draft incident logs in one step, letting field staff confirm values with a single tap.",
          ],
          bullets: [
            "Pre-compress captures cleanly on-device before upload so cellular dock networks do not drop submissions.",
            "Queue captures locally in mobile offline storage when cold-storage warehouses lose signal.",
            "Combine ambient voice memos with photos so inspectors speak condition notes hands-free.",
          ],
        },
        {
          heading: "Validating vision output against ERP ground truth",
          summary:
            "Catching OCR misreads on handwritten quantities and faded shipping stamps before posting.",
          paragraphs: [
            "Vision models occasionally transpose digits on smudged dot-matrix packing slips or shadowed container stamps. Never post vision extractions directly to financial ledgers without cross-checking checksums, expected PO quantities, and SKU dictionaries.",
          ],
          codeBlock: {
            title: "Structured Dock Intake Extraction Output",
            code: `{
  "poReference": "PO-2026-4812",
  "containerSealNumber": "IND-994201",
  "observedDamage": true,
  "damageCategory": "moisture_outer_carton",
  "discrepancyFlag": "requires_supervisor_check",
  "rawImageAssetId": "img_dock_88312"
}`,
          },
        },
        {
          heading: "Practical limits and fallback routing",
          summary:
            "Knowing when barcode scanning or deterministic OCR outperforms generative vision models.",
          paragraphs: [
            "For crisp 1D/QR labels on assembly lines, native mobile barcode scanners remain faster, cheaper, and completely deterministic. Reserve multimodal models for messy unstructured scenes: damaged packaging classification, multi-layout foreign invoices, and handwritten weighbridge slips.",
          ],
          comparisonTable: {
            caption: "Selecting the right capture engine per warehouse workflow",
            columns: ["Capture Task", "Recommended Engine", "Why"],
            rows: [
              [
                "Clean SKU / QR Pallet Labels",
                "On-device native barcode scanner",
                "Instant offline decode with zero API cost",
              ],
              [
                "Multi-page supplier packing lists",
                "Layout OCR + structured LLM parser",
                "Preserves multi-row table structure across varied vendors",
              ],
              [
                "Damaged cargo / equipment visual check",
                "Multimodal vision + human confirm",
                "Classifies physical defects alongside freeform field notes",
              ],
            ],
          },
        },
      ],
      implementationChecklist: [
        "Cross-verify extracted PO and container numbers against active ERP lookup tables.",
        "Preserve immutable raw photos alongside parsed JSON fields for dispute audits.",
        "Support offline queue retry for low-signal warehouse and transit zones.",
        "Measure field correction rate per input type to spot camera angle or lighting issues.",
      ],
    },
  ],
  testimonials: [],
  jobs: [
    {
      id: "job-fullstack",
      title: "Senior Full-Stack Engineer (Next.js / TypeScript / Python)",
      department: "Product Engineering",
      location: "Ahmedabad, India (Hybrid)",
      employmentType: "Full-time",
      summary:
        "Architect and ship end-to-end web platforms, multi-tenant SaaS backends, and clean API integrations.",
      requirements: [
        "Production experience with React, Next.js App Router, and TypeScript",
        "Strong relational database modeling in PostgreSQL or MySQL",
        "Comfortable collaborating directly on system architecture and code reviews",
      ],
      isOpen: true,
    },
    {
      id: "job-ai-engineer",
      title: "Applied AI Engineer (LLM Systems & Agents)",
      department: "AI Engineering",
      location: "Ahmedabad, India / Remote",
      employmentType: "Full-time",
      summary:
        "Build retrieval-augmented pipelines, tool-using agents, evaluation harnesses, and FastAPI inference services.",
      requirements: [
        "Hands-on experience with Python, FastAPI, LangChain, and structured LLM outputs",
        "Familiarity with vector indexing, hybrid search, and prompt/output evaluation",
        "Focus on latency, observability, and reliable error recovery",
      ],
      isOpen: true,
    },
    {
      id: "job-product-designer",
      title: "UI/UX Product Designer",
      department: "Design Systems",
      location: "Ahmedabad, India (Hybrid)",
      employmentType: "Full-time",
      summary:
        "Design complex operational dashboards, component systems, and interactive user flows that translate cleanly into production UI.",
      requirements: [
        "Portfolio demonstrating B2B web apps, design systems, and responsive layouts",
        "Strong grasp of typography hierarchy, WCAG contrast, and interactive states",
        "Experience prototyping interactive flows and working alongside frontend engineers",
      ],
      isOpen: true,
    },
  ],
};
