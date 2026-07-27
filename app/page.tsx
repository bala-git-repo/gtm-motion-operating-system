"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Stage = {
  number: string;
  short: string;
  title: string;
  kicker: string;
};

type Source = {
  publisher: string;
  title: string;
  url: string;
  caveat: string;
};

const stages: Stage[] = [
  {
    number: "01",
    short: "Motion",
    title: "GTM is a decision system",
    kicker: "Choose the path before choosing the stack",
  },
  {
    number: "02",
    short: "Execution",
    title: "The motion decides where humans enter",
    kicker: "Turn the strategy into operating lanes",
  },
  {
    number: "03",
    short: "Channels",
    title: "Channels have jobs",
    kicker: "Create, capture, convert and compound demand",
  },
  {
    number: "04",
    short: "Journey",
    title: "There is no universal funnel",
    kicker: "Every lane needs its own state machine",
  },
  {
    number: "05",
    short: "Identity",
    title: "Automation starts with identity",
    kicker: "Connect people, accounts, workspaces and revenue",
  },
  {
    number: "06",
    short: "Decisioning",
    title: "Decisioning turns signals into work",
    kicker: "Keep signal components separate and explainable",
  },
  {
    number: "07",
    short: "Handoffs",
    title: "The handoff is an operating contract",
    kicker: "Make ownership, clocks and outcomes auditable",
  },
  {
    number: "08",
    short: "Metrics",
    title: "Metrics reveal whether the motion works",
    kicker: "Measure each lane, then rewrite the system",
  },
];

const sources: Source[] = [
  {
    publisher: "McKinsey & Company",
    title: "2024 B2B Pulse: five fundamental truths",
    url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/five-fundamental-truths-how-b2b-winners-keep-growing",
    caveat:
      "The rule of thirds describes mixed channel preferences. It does not imply that every journey should be self-service.",
  },
  {
    publisher: "Gartner",
    title: "B2B buyers and rep-free buying",
    url: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience",
    caveat:
      "Buyers prefer self-service for generic tasks and seller input for contextual fit. Use it as stage-level guidance.",
  },
  {
    publisher: "Stripe Atlas",
    title: "The SaaS business model",
    url: "https://stripe.com/en-sg/guides/atlas/business-of-saas",
    caveat:
      "Its low-touch and high-touch ACV bands are illustrative SaaS examples, not universal thresholds.",
  },
  {
    publisher: "Atlassian",
    title: "2024 Annual Report",
    url: "https://investors.atlassian.com/files/doc_downloads/agm/2024/Oct/TEAM-2024-Annual-Report.pdf",
    caveat:
      "A real-world example of self-service landing, sales-assisted expansion and partner delivery operating together.",
  },
  {
    publisher: "Amplitude",
    title: "Product analytics documentation",
    url: "https://amplitude.com/docs/analytics/product-analytics",
    caveat:
      "Supports the operating link between onboarding, value moments, engagement and retention.",
  },
  {
    publisher: "HubSpot",
    title: "Inbound methodology and lifecycle scoring",
    url: "https://www.hubspot.com/inbound-marketing",
    caveat:
      "Shows how content, lifecycle automation and sales notification combine. Product-specific terminology varies.",
  },
  {
    publisher: "GitLab",
    title: "Sales Development handbook",
    url: "https://handbook.gitlab.com/handbook/marketing/sales-development/",
    caveat:
      "A public operating example of scoring, response SLAs, qualification fields and BDR-to-AE handoffs.",
  },
  {
    publisher: "Salesforce",
    title: "Lead assignment rules",
    url: "https://help.salesforce.com/s/articleView?id=customize_leadrules.htm&language=en_US&type=5",
    caveat:
      "Documents automated user and queue routing. The routing policy still needs to be designed by the GTM team.",
  },
  {
    publisher: "Microsoft Partner Center",
    title: "Manage co-sell opportunities",
    url: "https://learn.microsoft.com/en-us/partner-center/referrals/manage-co-sell-opportunities",
    caveat:
      "Supports the partner workflow from accept or decline through shared lifecycle and deal registration.",
  },
  {
    publisher: "AWS Marketplace",
    title: "Procurement system integration",
    url: "https://docs.aws.amazon.com/marketplace/latest/buyerguide/procurement-system-integration.html",
    caveat:
      "Shows procurement as a distinct workflow that can require external approvals after product evaluation.",
  },
  {
    publisher: "LinkedIn B2B Institute",
    title: "The 95-5 rule",
    url: "https://business.linkedin.com/marketing-solutions/b2b-institute/b2b-research/trends/95-5-rule",
    caveat:
      "Use as a market-memory planning model, not as a prediction of individual account purchase timing.",
  },
];

const executionLanes = [
  {
    code: "SELF",
    title: "Self-service",
    detail: "The user reaches value and buys with product, billing and lifecycle guidance.",
    accent: "cyan",
  },
  {
    code: "INBD",
    title: "Inbound",
    detail: "Marketing educates and captures demand. Humans enter after readiness or a hand-raise.",
    accent: "violet",
  },
  {
    code: "OUT",
    title: "Outbound",
    detail: "A finite account universe is identified, researched and approached directly.",
    accent: "amber",
  },
  {
    code: "ABM",
    title: "Account-based",
    detail: "Buying groups receive coordinated marketing and sales treatment at account level.",
    accent: "amber",
  },
  {
    code: "PLS",
    title: "Product-led sales",
    detail: "Product value is proven first. Sales enters on fit, usage and commercial signals.",
    accent: "cyan",
  },
  {
    code: "ENT",
    title: "Enterprise sales",
    detail: "AE, SE and procurement orchestration are part of the buying experience.",
    accent: "rose",
  },
  {
    code: "PRTNR",
    title: "Partner-assisted",
    detail: "A partner adds reach, trust, implementation, procurement or local delivery.",
    accent: "violet",
  },
];

const channelJobs = [
  {
    title: "Create demand",
    code: "01 / MEMORY",
    items: ["Content", "LinkedIn", "Communities", "Paid social", "Partnerships"],
    note: "Build problem and category memory before active evaluation.",
  },
  {
    title: "Capture demand",
    code: "02 / INTENT",
    items: ["SEO", "Paid search", "Content", "Referrals", "Review sites"],
    note: "Meet buyers when they research, compare or raise a hand.",
  },
  {
    title: "Convert demand",
    code: "03 / ACTION",
    items: ["Cold email", "LinkedIn", "Product trial", "Partners", "Sales calls"],
    note: "Create the next measurable buyer action for the selected lane.",
  },
  {
    title: "Compound growth",
    code: "04 / LOOP",
    items: ["Product virality", "Communities", "Referrals", "Integrations", "Partners"],
    note: "Turn customer value, distribution and advocacy into new demand.",
  },
];

const journeys = [
  {
    name: "Product-led",
    label: "Value before seller",
    accent: "cyan",
    steps: [
      "Discovery",
      "Signup",
      "Setup",
      "Activation",
      "PQL or upgrade",
      "Conversion",
      "Retention",
      "Expansion",
    ],
  },
  {
    name: "Marketing-led",
    label: "Education before handoff",
    accent: "violet",
    steps: [
      "Discovery",
      "Engagement",
      "Known lead",
      "Qualification",
      "Sales handoff or nurture",
      "Conversion",
      "Onboarding",
      "Retention",
      "Expansion",
    ],
  },
  {
    name: "Sales-led",
    label: "Coordination before value",
    accent: "amber",
    steps: [
      "Target or discovery",
      "Qualification",
      "Evaluation",
      "Consensus",
      "Security and legal",
      "Procurement",
      "Conversion",
      "Onboarding",
      "Activation",
      "Expansion",
    ],
  },
  {
    name: "Partner-assisted",
    label: "Shared route to market",
    accent: "rose",
    steps: [
      "Referral",
      "Account match",
      "Conflict check",
      "Accept or decline",
      "Co-sell",
      "Conversion",
      "Delivery",
      "Expansion",
    ],
  },
];

const identities = [
  ["PERSON", "Contact", "Email, role, consent, activity"],
  ["ACCOUNT", "Company", "Domain, segment, region, hierarchy"],
  ["WORKSPACE", "Product instance", "Users, activation, usage, limits"],
  ["OPPORTUNITY", "Buying initiative", "Product, stage, value, next step"],
  ["SUBSCRIPTION", "Revenue object", "Plan, seats, renewal, expansion"],
  ["PARTNER", "Route object", "Referral, role, registration, influence"],
];

const signalGroups = [
  ["FIT", "Who they are", "Industry · size · segment · geography"],
  ["VALUE", "What they achieved", "Activation · adoption · breadth · limits"],
  ["ENGAGE", "What they consumed", "Visits · replies · events · content"],
  ["INTENT", "What they asked for", "Demo · pricing · trial · security"],
  ["TIME", "How current it is", "Recency · velocity · stage age"],
  ["EXCLUDE", "Who must not route", "Customer · competitor · suppression"],
  ["NEGATIVE", "What lowers priority", "Churn risk · inactivity · bad fit"],
];

const handoffs = [
  {
    code: "PQL",
    title: "Product-qualified account",
    trigger: "Activation plus qualified account context",
    rule: "Product value and fit pass. Commercial intent stays separate.",
    owner: "PLS queue",
    clock: "Same business day",
    resolution: "Accept · nurture · keep self-service",
  },
  {
    code: "Q-IN",
    title: "Qualified inbound",
    trigger: "Hand-raise or fit plus declared readiness",
    rule: "Direct hand-raises bypass generic engagement thresholds.",
    owner: "Inbound SDR or AE",
    clock: "Immediate priority queue",
    resolution: "Accept · recycle · disqualify",
  },
  {
    code: "SAO",
    title: "Sales-accepted opportunity",
    trigger: "Qualified meeting plus required opportunity fields",
    rule: "Problem, stakeholder, next step and initiative are explicit.",
    owner: "Account executive",
    clock: "Clock starts on complete handoff",
    resolution: "Accept · return with reason",
  },
  {
    code: "PRT",
    title: "Partner referral",
    trigger: "Referral received and account matched",
    rule: "Conflict, partner role and deal-registration eligibility checked.",
    owner: "Partner or alliance queue",
    clock: "Accept or decline SLA",
    resolution: "Co-sell · refer back · decline",
  },
  {
    code: "EXP",
    title: "Expansion signal",
    trigger: "Seat, usage, limit or new-team threshold",
    rule: "Healthy adoption and expansion potential both present.",
    owner: "AM or CS owner",
    clock: "Lifecycle-defined SLA",
    resolution: "Assist · automate · monitor",
  },
];

const laneMetrics = [
  {
    lane: "Product-led",
    accent: "cyan",
    metrics: [
      "Activation rate",
      "Time-to-value",
      "PQL → paid",
      "Self-serve CAC",
      "Cohort retention",
    ],
  },
  {
    lane: "Marketing-led",
    accent: "violet",
    metrics: [
      "Visitor → qualified",
      "Acceptance rate",
      "Sourced pipeline",
      "CAC by channel",
      "Cycle to revenue",
    ],
  },
  {
    lane: "Sales-led",
    accent: "amber",
    metrics: [
      "Account coverage",
      "Meeting → opportunity",
      "Qualified pipeline",
      "Win rate",
      "Sales cycle",
    ],
  },
  {
    lane: "All lanes",
    accent: "rose",
    metrics: [
      "CAC payback",
      "Contribution margin",
      "GRR and NRR",
      "Retention",
      "Expansion revenue",
    ],
  },
];

function StageHeader({
  stage,
  index,
}: {
  stage: Stage;
  index: number;
}) {
  return (
    <header className="stage-header">
      <span className="stage-node" aria-hidden="true">
        {stage.number}
      </span>
      <p className="stage-kicker">Post {stage.number} · {stage.kicker}</p>
      <h2 id={`stage-title-${index + 1}`}>{stage.title}</h2>
    </header>
  );
}

function StageSection({
  index,
  activeStage,
  fullMap,
  children,
}: {
  index: number;
  activeStage: number;
  fullMap: boolean;
  children: React.ReactNode;
}) {
  const state = fullMap
    ? "is-revealed"
    : index === activeStage
      ? "is-current"
      : index < activeStage
        ? "is-past"
        : "is-future";

  return (
    <section
      id={`post-${index + 1}`}
      className={`flow-stage ${state}`}
      data-stage-index={index}
      aria-labelledby={`stage-title-${index + 1}`}
    >
      <StageHeader stage={stages[index]} index={index} />
      <div className="stage-content">{children}</div>
    </section>
  );
}

export default function Home() {
  const [activeStage, setActiveStage] = useState(0);
  const [fullMap, setFullMap] = useState(false);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const sourceButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const goToStage = useCallback((index: number) => {
    const safeIndex = Math.max(0, Math.min(stages.length - 1, index));
    setFullMap(false);
    setActiveStage(safeIndex);
    const target = document.querySelector<HTMLElement>(
      `[data-stage-index="${safeIndex}"]`,
    );
    target?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    window.history.replaceState(null, "", `#post-${safeIndex + 1}`);
  }, []);

  useEffect(() => {
    const hashIndex = Number(window.location.hash.replace("#post-", "")) - 1;
    if (Number.isInteger(hashIndex) && hashIndex >= 0 && hashIndex < stages.length) {
      setActiveStage(hashIndex);
    }

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-stage-index]"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        if (fullMap) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = Number(
          (visible.target as HTMLElement).dataset.stageIndex,
        );
        setActiveStage(index);
        window.history.replaceState(null, "", `#post-${index + 1}`);
      },
      {
        rootMargin: "-24% 0px -48% 0px",
        threshold: [0.08, 0.25, 0.5],
      },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [fullMap]);

  useEffect(() => {
    if (!sourcesOpen) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSourcesOpen(false);
        sourceButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sourcesOpen]);

  const closeSources = () => {
    setSourcesOpen(false);
    sourceButtonRef.current?.focus();
  };

  return (
    <main className={`gtm-page ${fullMap ? "is-full-map" : ""}`}>
      <a className="skip-link" href="#post-1">
        Skip to the GTM map
      </a>

      <div className="star-field" aria-hidden="true" />
      <div className="ambient-glow" aria-hidden="true" />

      <header className="topbar">
        <a href="#page-top" className="wordmark" aria-label="GTM Motion OS home">
          GTM<span>/OS</span>
        </a>
        <p>Practitioner systems map · 2026</p>
        <button
          ref={sourceButtonRef}
          type="button"
          className="text-button"
          onClick={() => setSourcesOpen(true)}
          aria-haspopup="dialog"
          data-testid="open-sources"
        >
          Evidence <span>11</span>
        </button>
      </header>

      <section id="page-top" className="hero" aria-labelledby="page-title">
        <p className="hero-label">GTM MOTION OPERATING SYSTEM</p>
        <h1 id="page-title">
          From growth motion
          <span>to complete GTM execution.</span>
        </h1>
        <p className="hero-intro">
          A practitioner map for turning product and market constraints into
          channels, workflows, data, automation and measurable handoffs.
        </p>
        <div className="operating-equation" aria-label="GTM operating equation">
          <span>SEGMENT</span>
          <b>→</b>
          <span>MOTION</span>
          <b>→</b>
          <span>LANE</span>
          <b>→</b>
          <span>STATE</span>
          <b>→</b>
          <span>OWNER</span>
          <b>→</b>
          <span>OUTCOME</span>
        </div>
        <aside className="example-banner">
          <span>ILLUSTRATIVE MODEL</span>
          <strong>B2B workflow product</strong>
          <p>
            SMB self-service · assisted mid-market · enterprise procurement
          </p>
        </aside>
        <p className="hero-thesis">
          Your primary motion is the path of least required coordination from
          first awareness to first value.
        </p>
        <div className="scroll-cue" aria-hidden="true">
          <span />
          Follow the build
        </div>
      </section>

      <nav className="progress-controller" aria-label="Post sequence controls">
        <div className="progress-count" aria-live="polite">
          <strong>{stages[activeStage].number}</strong>
          <span>/08</span>
        </div>
        <div className="progress-track" aria-hidden="true">
          <span style={{ width: `${((activeStage + 1) / stages.length) * 100}%` }} />
        </div>
        <div className="stage-jumps">
          {stages.map((stage, index) => (
            <button
              key={stage.number}
              type="button"
              className={index === activeStage ? "is-active" : ""}
              aria-current={index === activeStage ? "step" : undefined}
              aria-label={`Post ${stage.number}: ${stage.title}`}
              title={`${stage.number} · ${stage.short}`}
              onClick={() => goToStage(index)}
              data-testid={`stage-jump-${index + 1}`}
            >
              {stage.number}
            </button>
          ))}
        </div>
        <div className="controller-actions">
          <button
            type="button"
            onClick={() => goToStage(activeStage - 1)}
            disabled={activeStage === 0}
            aria-label="Previous post"
            data-testid="previous-stage"
          >
            ←
          </button>
          <button
            type="button"
            className="full-map-button"
            aria-pressed={fullMap}
            onClick={() => setFullMap((value) => !value)}
            data-testid="full-map"
          >
            {fullMap ? "Focus map" : "Full map"}
          </button>
          <button
            type="button"
            onClick={() => goToStage(activeStage + 1)}
            disabled={activeStage === stages.length - 1}
            aria-label="Next post"
            data-testid="next-stage"
          >
            →
          </button>
        </div>
      </nav>

      <div className="flow-shell">
        <div className="feedback-loop-line" aria-hidden="true">
          <span>MEASURE → REWRITE</span>
        </div>

        <StageSection index={0} activeStage={activeStage} fullMap={fullMap}>
          <div className="input-card primary-input">
            <span className="card-code">INPUT / SEGMENT</span>
            <strong>Who is this motion for?</strong>
            <p>
              Select one segment with one buying context. Never choose a single
              motion for the whole company by default.
            </p>
            <div className="segment-pills" aria-label="Illustrative segments">
              <span>SMB</span>
              <span>Mid-market</span>
              <span>Enterprise</span>
            </div>
          </div>

          <div className="down-connector" aria-hidden="true">
            <span>APPLY FOUR GATES</span>
          </div>

          <div className="gate-grid">
            <article className="system-card gate-card cyan-card">
              <span className="card-code">GATE 01 / VALUE</span>
              <h3>Can they reach meaningful value independently?</h3>
              <p>Product complexity · time-to-value · setup · assistance</p>
              <div className="binary-row">
                <span>Product can lead</span>
                <span>Human must lead</span>
              </div>
            </article>
            <article className="system-card gate-card rose-card">
              <span className="card-code">GATE 02 / BURDEN</span>
              <h3>Does buying or deployment need orchestration?</h3>
              <p>Committee · security · legal · integration · procurement</p>
              <div className="binary-row">
                <span>Low burden</span>
                <span>High burden</span>
              </div>
            </article>
            <article className="system-card gate-card violet-card">
              <span className="card-code">GATE 03 / DEMAND</span>
              <h3>Is demand discoverable at scale?</h3>
              <p>Search · category education · community · finite accounts</p>
              <div className="binary-row">
                <span>Buyer discovers</span>
                <span>Seller creates</span>
              </div>
            </article>
            <article className="system-card gate-card amber-card">
              <span className="card-code">GATE 04 / ECONOMICS</span>
              <h3>Can the economics fund the human touch?</h3>
              <p>Contribution margin · LTV · CAC payback · delivery cost</p>
              <div className="binary-row">
                <span>Automate touch</span>
                <span>Fund touch</span>
              </div>
            </article>
          </div>

          <div className="principle-strip">
            <span>ACV IS A SERVICE-COST ENVELOPE</span>
            <strong>Not a motion selector.</strong>
          </div>

          <div className="down-connector" aria-hidden="true">
            <span>SELECT DOMINANT PATH</span>
          </div>

          <div className="motion-grid">
            <article className="motion-card cyan-card">
              <span>PRODUCT-LED</span>
              <h3>Product delivers and converts value</h3>
              <p>Preserve a clean self-service path. Add sales only on explicit signals.</p>
            </article>
            <article className="motion-card violet-card">
              <span>MARKETING-LED</span>
              <h3>Education creates and captures demand</h3>
              <p>Marketing leads acquisition. Qualification decides when a person enters.</p>
            </article>
            <article className="motion-card amber-card">
              <span>SALES-LED</span>
              <h3>Humans coordinate demand and conversion</h3>
              <p>Discovery, consensus, proof and procurement are part of the product experience.</p>
            </article>
            <article className="motion-card rose-card">
              <span>HYBRID</span>
              <h3>Different segments need explicit lanes</h3>
              <p>Hybrid means routing, precedence, ownership and SLAs. Not “do everything”.</p>
            </article>
          </div>

          <div className="three-layer-model">
            <div>
              <span>01</span>
              <strong>Demand acquisition</strong>
              <p>Marketing-led · sales-led · mixed</p>
            </div>
            <div>
              <span>02</span>
              <strong>Value and conversion</strong>
              <p>Product-led · human-led · hybrid</p>
            </div>
            <div>
              <span>03</span>
              <strong>Route to market</strong>
              <p>Direct · partner-assisted · partner-primary</p>
            </div>
          </div>
        </StageSection>

        <StageSection index={1} activeStage={activeStage} fullMap={fullMap}>
          <div className="routing-summary">
            <div>
              <span>SMB</span>
              <strong>Self-service</strong>
              <p>Product carries the common path</p>
            </div>
            <div>
              <span>MID-MARKET</span>
              <strong>Product-led sales</strong>
              <p>Usage creates the sales context</p>
            </div>
            <div>
              <span>ENTERPRISE</span>
              <strong>Enterprise + partner</strong>
              <p>Humans remove organisational friction</p>
            </div>
          </div>

          <div className="down-connector" aria-hidden="true">
            <span>WHERE DOES HUMAN WORK ENTER?</span>
          </div>

          <div className="execution-grid">
            {executionLanes.map((lane) => (
              <article
                key={lane.code}
                className={`system-card execution-card ${lane.accent}-card`}
              >
                <span className="card-code">{lane.code} / LANE</span>
                <h3>{lane.title}</h3>
                <p>{lane.detail}</p>
              </article>
            ))}
          </div>

          <div className="partner-note">
            <span>PARTNER CHECK</span>
            <p>
              Partner-led becomes primary only when the partner owns demand,
              sale, procurement and delivery. Otherwise it is an execution
              overlay.
            </p>
          </div>
        </StageSection>

        <StageSection index={2} activeStage={activeStage} fullMap={fullMap}>
          <div className="principle-strip wide">
            <span>CHANNEL ≠ MOTION</span>
            <strong>One channel can do different jobs across multiple lanes.</strong>
          </div>

          <div className="channel-grid">
            {channelJobs.map((job, index) => (
              <article className="channel-card" key={job.title}>
                <span className="card-code">{job.code}</span>
                <h3>{job.title}</h3>
                <ul>
                  {job.items.map((item) => (
                    <li key={`${job.title}-${item}`}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p>{job.note}</p>
              </article>
            ))}
          </div>

          <div className="channel-routing-map">
            <div className="channel-row">
              <strong>PLG</strong>
              <span>SEO</span>
              <span>Content</span>
              <span>Communities</span>
              <span>Virality</span>
              <span>Outbound assist</span>
            </div>
            <div className="channel-row">
              <strong>MLG</strong>
              <span>Content</span>
              <span>Paid</span>
              <span>SEO</span>
              <span>LinkedIn</span>
              <span>Referrals</span>
            </div>
            <div className="channel-row">
              <strong>SLG</strong>
              <span>Cold email</span>
              <span>LinkedIn</span>
              <span>ABM paid</span>
              <span>Events</span>
              <span>Partner referrals</span>
            </div>
          </div>
        </StageSection>

        <StageSection index={3} activeStage={activeStage} fullMap={fullMap}>
          <div className="journey-grid">
            {journeys.map((journey) => (
              <article
                className={`journey-card ${journey.accent}-card`}
                key={journey.name}
              >
                <header>
                  <span>{journey.label}</span>
                  <h3>{journey.name}</h3>
                </header>
                <ol>
                  {journey.steps.map((step, index) => (
                    <li key={`${journey.name}-${step}`}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <strong>{step}</strong>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>

          <div className="merge-connector" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className="convergence-card">
            <span className="card-code">CONVERGENCE / AFTER VALUE OR PURCHASE</span>
            <div>
              <strong>Deeper activation</strong>
              <b>→</b>
              <strong>Retention</strong>
              <b>→</b>
              <strong>Expansion</strong>
            </div>
            <p>
              The order before conversion differs by motion. The operating loop
              converges only after adoption becomes measurable.
            </p>
          </div>
        </StageSection>

        <StageSection index={4} activeStage={activeStage} fullMap={fullMap}>
          <div className="identity-grid">
            {identities.map(([code, title, detail]) => (
              <article className="identity-card" key={code}>
                <span className="identity-icon" aria-hidden="true">
                  {code.slice(0, 2)}
                </span>
                <div>
                  <span className="card-code">{code}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="down-connector" aria-hidden="true">
            <span>BUILD THE IDENTITY GRAPH</span>
          </div>

          <div className="data-pipeline">
            {["Capture", "Resolve", "Enrich", "Set state", "Sync"].map(
              (step, index) => (
                <div key={step}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{step}</strong>
                </div>
              ),
            )}
          </div>

          <div className="system-stack">
            <article>
              <span>PRODUCT EVENTS</span>
              <strong>Behaviour and value</strong>
              <p>PostHog · Amplitude · Segment</p>
            </article>
            <article>
              <span>ENRICHMENT</span>
              <strong>Context and identity</strong>
              <p>Clay · People Data Labs · Crustdata</p>
            </article>
            <article>
              <span>CRM + ROUTING</span>
              <strong>Ownership and revenue</strong>
              <p>HubSpot · Salesforce · Close</p>
            </article>
            <article>
              <span>LIFECYCLE</span>
              <strong>State-based messaging</strong>
              <p>Customer.io · HubSpot · Braze</p>
            </article>
            <article>
              <span>SALES ENGAGEMENT</span>
              <strong>Human execution</strong>
              <p>Smartlead · Instantly · Outreach</p>
            </article>
            <article>
              <span>BILLING + SUCCESS</span>
              <strong>Revenue and adoption</strong>
              <p>Stripe · Chargebee · Gainsight</p>
            </article>
          </div>
          <p className="tool-caveat">
            Example operating tools, not a recommended stack. The data contracts
            matter more than the logos.
          </p>
        </StageSection>

        <StageSection index={5} activeStage={activeStage} fullMap={fullMap}>
          <div className="principle-strip wide">
            <span>NO MEGA-SCORE</span>
            <strong>Preserve the reason behind every routing decision.</strong>
          </div>

          <div className="signal-grid">
            {signalGroups.map(([code, title, detail]) => (
              <article key={code}>
                <span>{code}</span>
                <strong>{title}</strong>
                <p>{detail}</p>
              </article>
            ))}
          </div>

          <div className="down-connector" aria-hidden="true">
            <span>APPLY ELIGIBILITY + PRECEDENCE</span>
          </div>

          <div className="decision-engine">
            <header>
              <span className="card-code">RULES ENGINE / EXPLAINABLE</span>
              <h3>What should happen next?</h3>
            </header>
            <div className="rule-rows">
              <div>
                <span>Hand-raise</span>
                <b>→</b>
                <strong>Immediate human review</strong>
              </div>
              <div>
                <span>Activated + qualified fit</span>
                <b>→</b>
                <strong>PLS queue</strong>
              </div>
              <div>
                <span>High fit, not ready</span>
                <b>→</b>
                <strong>Nurture or ABM</strong>
              </div>
              <div>
                <span>High organisational burden</span>
                <b>→</b>
                <strong>AE + SE lane</strong>
              </div>
              <div>
                <span>Partner preference</span>
                <b>→</b>
                <strong>Co-sell queue</strong>
              </div>
            </div>
          </div>

          <div className="decision-output">
            <div>
              <span>01</span>
              <strong>Owner or queue</strong>
            </div>
            <b>→</b>
            <div>
              <span>02</span>
              <strong>Lifecycle automation</strong>
            </div>
            <b>→</b>
            <div>
              <span>03</span>
              <strong>Sales engagement</strong>
            </div>
          </div>
        </StageSection>

        <StageSection index={6} activeStage={activeStage} fullMap={fullMap}>
          <div className="contract-schema" aria-label="Handoff contract fields">
            {[
              "Entry event",
              "Required data",
              "Decision rule",
              "Owner",
              "SLA",
              "Next state",
              "Resolution path",
              "Audit metric",
            ].map((field, index) => (
              <span key={field}>
                <b>{String(index + 1).padStart(2, "0")}</b>
                {field}
              </span>
            ))}
          </div>

          <div className="handoff-list">
            {handoffs.map((handoff) => (
              <article className="handoff-card" key={handoff.code}>
                <header>
                  <span>{handoff.code}</span>
                  <h3>{handoff.title}</h3>
                </header>
                <dl>
                  <div>
                    <dt>Entry</dt>
                    <dd>{handoff.trigger}</dd>
                  </div>
                  <div>
                    <dt>Rule</dt>
                    <dd>{handoff.rule}</dd>
                  </div>
                  <div>
                    <dt>Owner</dt>
                    <dd>{handoff.owner}</dd>
                  </div>
                  <div>
                    <dt>SLA</dt>
                    <dd>{handoff.clock}</dd>
                  </div>
                  <div>
                    <dt>Resolution</dt>
                    <dd>{handoff.resolution}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="ownership-key">
            <span>OPPORTUNITY UNIQUENESS KEY</span>
            <strong>
              Account × product or business unit × buying initiative
            </strong>
            <p>
              Large accounts can hold valid parallel deals. Ownership must be
              unambiguous by object and stage, not forced into one open
              opportunity.
            </p>
          </div>
        </StageSection>

        <StageSection index={7} activeStage={activeStage} fullMap={fullMap}>
          <div className="metric-grid">
            {laneMetrics.map((group) => (
              <article
                className={`metric-card ${group.accent}-card`}
                key={group.lane}
              >
                <header>
                  <span>LANE METRICS</span>
                  <h3>{group.lane}</h3>
                </header>
                <ul>
                  {group.metrics.map((metric, index) => (
                    <li key={metric}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <strong>{metric}</strong>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="metric-principle">
            <div>
              <span>LEADING</span>
              <strong>Activation · qualification · engagement</strong>
            </div>
            <div>
              <span>EFFICIENCY</span>
              <strong>CAC · payback · stage velocity</strong>
            </div>
            <div>
              <span>REVENUE</span>
              <strong>Pipeline · win rate · ACV</strong>
            </div>
            <div>
              <span>DURABILITY</span>
              <strong>GRR · NRR · expansion</strong>
            </div>
          </div>

          <div className="feedback-card">
            <span className="feedback-badge">08 → 01</span>
            <p>THE SYSTEM IS NEVER FINISHED</p>
            <h3>Observed performance rewrites the motion.</h3>
            <div className="feedback-items">
              <span>Segment choice</span>
              <span>Human-touch design</span>
              <span>Channel mix</span>
              <span>Routing rules</span>
              <span>Handoff SLAs</span>
            </div>
            <p className="feedback-close">
              Strategy becomes operational only when every edge has data, every
              handoff has an owner and every lane has a measurable outcome.
            </p>
          </div>

          <div className="closed-loop-stamp">
            <span>GTM MOTION OS</span>
            <strong>CLOSED LOOP / READY TO OPERATE</strong>
          </div>
        </StageSection>
      </div>

      <footer className="site-footer">
        <div>
          <strong>GTM Motion Operating System</strong>
          <p>Built for practitioner-to-practitioner breakdowns.</p>
        </div>
        <button type="button" onClick={() => setSourcesOpen(true)}>
          View research notes
        </button>
        <a href="#page-top">Back to top ↑</a>
      </footer>

      {sourcesOpen && (
        <div
          className="source-overlay"
          role="presentation"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) closeSources();
          }}
        >
          <aside
            className="source-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sources-title"
            data-testid="sources-drawer"
          >
            <header>
              <div>
                <p>RESEARCH LAYER / 11 SOURCES</p>
                <h2 id="sources-title">Evidence and caveats</h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeSources}
                aria-label="Close sources"
                data-testid="close-sources"
              >
                ×
              </button>
            </header>
            <p className="source-intro">
              These sources support the operating model. Benchmarks are
              directional, and vendor documentation illustrates workflows
              rather than universal policy.
            </p>
            <ol>
              {sources.map((source) => (
                <li key={source.publisher}>
                  <span>{source.publisher}</span>
                  <a href={source.url} target="_blank" rel="noreferrer">
                    {source.title} ↗
                  </a>
                  <p>{source.caveat}</p>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      )}
    </main>
  );
}
