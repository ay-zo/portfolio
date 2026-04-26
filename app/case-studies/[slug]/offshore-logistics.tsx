/**
 * OffshoreLogisticsCaseStudy
 *
 * Purpose:
 * Editorial deep-dive for the offshore logistics AI planning system.
 * Adapted from logistics.md — leans into the UX engineering angle by
 * emphasizing system mapping, decision logic design, and frontend
 * implementation rather than pure UX design craft.
 *
 * Responsibilities:
 * - Compose the case study narrative using reusable template components
 * - Use ArtifactPlaceholder consistently — all visuals are pending
 *   sanitized assets and will be swapped in by the author later
 *
 * Data sources:
 * - Static narrative content adapted from logistics.md
 * - Optional: useCasePreview("offshore-logistics") for title/summary fallbacks
 *
 * UX notes:
 * - Cohesion target is flight-ops: same TOC sections (Overview → Context →
 *   Problem → Process → Solution → Impact → Reflection) and the same
 *   editorial cadence. The "Process" beat carries the UX-engineering
 *   distinction by foregrounding system understanding and decision-logic
 *   design over the user-research arc that drove flight-ops.
 * - Hero uses the inline variant with an ArtifactPlaceholder so the page
 *   stays fully composed before any client-cleared visual lands. Swap in
 *   `heroBackdrop` once a sanitized hero image is available.
 *
 * Domain notes:
 * - Confidential client engagement. This case study sits behind the
 *   shared password gate (see proxy.ts + /api/case-password) and surfaces
 *   no client-identifying details.
 * - Quantitative impact stays qualitative ("improved OTD", "reduced NPT")
 *   to mirror what is publishable in case-previews.json.
 */

"use client";

import {
  CaseStudyPage,
  HeroSection,
  OverviewSection,
  SectionBlock,
  ContentBlock,
  TwoColumn,
  ArtifactPlaceholder,
  ReflectionSection,
  NextCaseNav,
  ImageBlock,
} from "@/app/components/case-study-page";

import { useCasePreview } from "@/app/hooks/use-case-previews";

/**
 * Section anchors for the floating table of contents.
 *
 * Why:
 * Mirrors flight-ops one-for-one so the two confidential case studies
 * read as a matched pair when navigated back-to-back.
 */
const TOC_SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "context", label: "Context" },
  { id: "problem", label: "Problem" },
  { id: "process", label: "Process" },
  { id: "solution", label: "Solution" },
  { id: "impact", label: "Impact" },
  { id: "reflection", label: "Reflection" },
];

export default function OffshoreLogisticsCaseStudy() {
  const { data: casePreview } = useCasePreview("offshore-logistics");

  return (
    <CaseStudyPage toc={TOC_SECTIONS} revealTocAfterId="hero">
      {/* ——— Hero ———
          Inline variant + ArtifactPlaceholder for the hero visual. Swap to
          the cinematic backdrop variant (heroBackdrop + fillBackdrop) once
          a sanitized hero asset is approved. */}
      <HeroSection
        id="hero"
        title={
          casePreview?.title ||
          "Turning Fragmented Planning Workflows into a Real-Time Decision System"
        }
        subtitle={
          casePreview?.caseSummary ||
          "Designing and engineering an AI-powered platform for operational planning, monitoring, and intervention"
        }
        heroBackdrop="/image/case-studies/offshore-logistics/offshore-logistics-hero.png"
        heroBackdropAlt="2x2 grid of preview images of offshore logistics planning system"
        fillBackdrop
      />

      {/* ——— Overview ———
          Role + meta + headline impact. Two-metric impact strip mirrors the
          publishable summary in case-previews.json — the engagement was
          live but quantitative outcomes remain qualitative for confidentiality. */}
      <OverviewSection
        id="overview"
        role="UX Designer & Frontend Engineer"
        meta={[
          { label: "Timeline", value: "4 Months" },
          { label: "Domain", value: "Offshore Logistics" },
          {
            label: "Team",
            value: "3 Data Scientists, Client Solution Owner + SMEs",
          },
        ]}
        impact={[
          { value: "Improved", label: "On-Time Delivery" },
          { value: "Reduced", label: "Non-Productive Time" },
        ]}
      />

      {/* ——— Context ——— */}
      <SectionBlock
        id="context"
        label="Context"
        title="Fragmented Offshore Planning"
      >
        <ContentBlock>
          <p>
            Planning was managed across spreadsheets, emails, and manual
            coordination. As conditions changed such as weather, cargo
            readiness, and vessel availability, plans quickly became outdated.
            Planners spent most of their time updating, reconciling, and
            coordinating rather than making decisions.
          </p>
          <p className="mt-3">
            The goal was to replace this with a{" "}
            <strong>
              single system that could support planning from end to end
            </strong>{" "}
            and stay in sync with real operations.
          </p>
        </ContentBlock>

        <ContentBlock heading="What Success Looked Like">
          <ul className="list-disc pl-5 space-y-1.5 mt-2">
            <li>
              More consistent on-time delivery without last-minute firefighting
            </li>
            <li>
              Better utilization of resources with fewer unnecessary trips and
              costs
            </li>
            <li>Faster decisions with a clear understanding of trade-offs</li>
            <li>A shift from reactive coordination to structured workflows</li>
          </ul>
        </ContentBlock>
      </SectionBlock>

      {/* ——— Problem ——— */}
      <SectionBlock
        id="problem"
        label="Problem"
        title="No Robust System for Decision-Making"
      >
        <ContentBlock>
          <p>This was not just a tooling issue. Planning lacked structure.</p>
          <p className="mt-3">
            <strong>
              Data was fragmented, inputs were unreliable, and conditions
              changed constantly.{" "}
            </strong>
            Planners were forced into continuous rework instead of structured
            decision-making.
          </p>
        </ContentBlock>

        <TwoColumn>
          <ContentBlock heading="Where Planning Broke Down">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>No single source of truth across tools and data sources</li>
              <li>Prioritization based on unreliable or outdated signals</li>
              <li>Constant replanning from delays and supplier changes</li>
              <li>
                Limited visibility into routes, vessel status, and constraints
              </li>
            </ul>
          </ContentBlock>

          <ContentBlock heading="Where Existing Systems Failed">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Core inputs such as timing and capacity were often inaccurate
              </li>
              <li>
                No support for real-time tracking or proactive issue detection
              </li>
              <li>No guidance for balancing delivery, utilization, and cost</li>
              <li>
                Full automation was not viable since planners needed control
              </li>
            </ul>
          </ContentBlock>
        </TwoColumn>

        <ContentBlock>
          <blockquote className="border-l-2 border-brand-primary/40 pl-5 text-headline leading-headline text-primary italic">
            The challenge was to introduce structure into a complex system and
            support decisions that kept up with the reality of operations.
          </blockquote>
        </ContentBlock>
      </SectionBlock>

      {/* ——— Process ———
          The UX-engineering distinction lives here. Where flight-ops led
          with co-creation and live shadowing, this case study leads with
          system mapping and decision-logic design — designing the workflow
          and engineering it directly against the data and rules that drive
          real outputs. */}
      <SectionBlock
        id="process"
        label="Process"
        title="System First, UI Second"
      >
        <ContentBlock>
          <p>
            This was a system design problem. I worked directly with data
            structures, constraints, and optimization logic to ensure the
            product reflected how the system actually behaved.
          </p>
        </ContentBlock>

        {/* Beat 1 — System Mapping */}
        <ContentBlock heading="Mapping the Workflow">
          <p>
            I mapped the full lifecycle from request intake to replanning. This
            exposed where failures actually occurred: not in isolated steps, but
            in the gaps between planning, execution, and monitoring.
          </p>

          <p className="mt-3">
            The system needed to connect these into a continuous loop.
          </p>
        </ContentBlock>

        <ImageBlock
          src="/image/case-studies/offshore-logistics/offshore-logistics-workflow.jpg"
          alt="End-to-end workflow"
          caption="Mapping the full lifecycle from request intake to replanning revealed where manual coordination, fragmented data, and lack of visibility caused planning to break down."
          width="115%"
        />

        {/* Beat 2 — Decision Logic */}
        {/* <ContentBlock heading="Engineering Decision Logic into the Workflow">
          <p>
            With the system mapped, I structured planning and monitoring as a
            decision-driven sequence — where each step exposed system logic in a
            form users could act on, instead of raw data or opaque outputs.
          </p>
        </ContentBlock>

        <TwoColumn>
          <ContentBlock heading="What This Looked Like in Design">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Surface only cargo that was{" "}
                <strong className="text-primary font-medium">
                  ready and relevant
                </strong>{" "}
                for planning
              </li>
              <li>
                Validate feasibility against real constraints{" "}
                <strong className="text-primary font-medium">
                  before showing options
                </strong>
              </li>
              <li>
                Generate multiple scenarios with explicit trade-offs across key
                metrics
              </li>
              <li>
                Connect live execution signals — delays, vessel state — back
                into impact assessment and replanning
              </li>
            </ul>
          </ContentBlock>

          <ContentBlock heading="What This Looked Like in Code">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Built prototypes directly against{" "}
                <strong className="text-primary font-medium">
                  real data shapes and optimization outputs
                </strong>
                , not mocked content
              </li>
              <li>
                Iterated on visualizations of system state — ready, at risk,
                delayed — in production-shaped components
              </li>
              <li>
                Stress-tested interactions against live constraints and business
                rules before committing the design
              </li>
            </ul>
          </ContentBlock>
        </TwoColumn> */}
        {/* Planning Flow */}

        <ContentBlock heading="Structuring Planning as a Decision Flow">
          <p>Planning was restructured into a sequence of decisions.</p>
          <p className="mt-3">
            The system filters cargo by readiness, allows controlled overrides,
            and generates multiple scenarios with clear KPI trade-offs. Users
            evaluate and select, instead of building plans manually.
          </p>
        </ContentBlock>

        <ImageBlock
          src="/image/case-studies/offshore-logistics/planning-flow.png"
          alt="Planning user flow"
          caption="Planning moves from readiness validation to cargo inclusion decisions, scenario generation, and KPI-based comparison before final confirmation."
          width="115%"
        />

        {/* Monitoring Flow */}

        <ContentBlock heading="Monitoring as an Active Decision Layer">
          <p>
            Monitoring was not treated as merely passive tracking. Instead, it
            continuously evaluates delays, ETA impact, and ROS risk, and guides
            users toward appropriate actions based on severity.
          </p>
        </ContentBlock>

        <ImageBlock
          src="/image/case-studies/offshore-logistics/monitoring-flow.png"
          alt="Monitoring decision flow"
          caption="Live signals are translated into decision paths: from minor deviations to severe disruptions requiring rerouting or reassignment."
          width="115%"
        />

        {/* Decision Framework */}

        <ContentBlock heading="Making System Logic Actionable">
          <p>
            To bridge system logic and user interaction, I defined a decision
            framework that connects inputs, system behaviors, and user actions
            across planning, execution, and replanning.
          </p>

          <p className="mt-3">
            {" "}
            Instead of raw data or black-box outputs, the system exposes logic
            in a way users understand, and can validate and act on.{" "}
          </p>
        </ContentBlock>

        <ImageBlock
          src="/image/case-studies/offshore-logistics/decision-framework.png"
          alt="Decision logic framework"
          caption="Each stage defines inputs (ROS, capacity, constraints), system logic (filtering, ranking, scenario generation), and user actions (override, compare, confirm, intervene)."
          width="115%"
        />
      </SectionBlock>

      {/* ——— Solution ——— */}
      <SectionBlock
        id="solution"
        label="Solution"
        title="A Unified Planning System"
      >
        <ContentBlock>
          <p>
            The final product unified planning, execution, and monitoring into a
            single system where decision logic was visible and actionable at
            every step.
          </p>
        </ContentBlock>

        {/* Desktop UI */}
        <ContentBlock heading="Core Planning and Monitoring Surfaces">
          <p>
            The desktop experience centered around a set of interconnected
            surfaces that supported frontline planners through the full
            workflow, from cargo prioritization to tracking the execution of
            plans.
          </p>
        </ContentBlock>

        {/* Desktop UI placeholders — sanitized screenshots pending. Swap each
            one back to <ImageBlock> with `elevateUI` once the real asset lands.
            Captions are preserved verbatim so the layout/copy stay reviewable. */}
        <ImageBlock
          src="/image/case-studies/offshore-logistics/dashboard.png"
          alt="Planning dashboard"
          caption="Central hub showing planning readiness alerts, KPI performance, and live route status, enabling planners to prioritize actions."
          width="115%"
          elevateUI
        />

        <ImageBlock
          src="/image/case-studies/offshore-logistics/gantt-chart.png"
          alt="Vessel planning Gantt chart"
          caption="Visualizes vessel schedules, routes, and timing across multiple scenarios, allowing planners to compare trade-offs."
          width="115%"
          elevateUI
        />

        <ImageBlock
          src="/image/case-studies/offshore-logistics/cargo-selection.png"
          alt="Cargo selection table"
          caption="Displays planning-eligible cargo filtered by ROS and readiness, with user-controlled inclusion and exclusion logic."
          width="115%"
          elevateUI
        />

        <ImageBlock
          src="/image/case-studies/offshore-logistics/vessel-tracking.png"
          alt="Vessel tracking map"
          caption="Live map with AIS-based tracking, delay indicators, and route overlays to monitor execution and detect disruptions."
          width="115%"
          elevateUI
        />

        {/* Mobile */}
        <ContentBlock heading="Supporting Mobile Access">
          <p>
            A lightweight mobile interface provided access to core planning and
            monitoring capabilities outside of the control room.
          </p>
          <p className="mt-3">
            Remote access enabled senior stakeholders to monitor operations at a
            high level and handle escalations remotely.
          </p>
        </ContentBlock>

        <ImageBlock
          src={[
            "/image/case-studies/offshore-logistics/mobile-dashboard.png",
            "/image/case-studies/offshore-logistics/mobile-gantt.png",
            "/image/case-studies/offshore-logistics/mobile-tracking.png",
          ]}
          alt={[
            "Mobile KPI dashboard",
            "Mobile planning view (Gantt)",
            "Mobile tracking map",
          ]}
          caption="Mobile views for the core planning and monitoring capabilities."
          width="100%"
          elevateUI
        />
      </SectionBlock>

      {/* ——— Impact ——— */}
      <SectionBlock
        id="impact"
        label="Impact"
        title="From Reactive to System-Driven"
      >
        <ContentBlock>
          <p>
            The product was deployed in a live operational environment and
            validated with pilot users on real-world scenarios.
          </p>
        </ContentBlock>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <span className="text-label-sm font-label font-medium uppercase tracking-label text-brand-primary-muted">
              Operational
            </span>
            <span className="text-2xl font-semibold bg-gradient-to-r from-brand-secondary to-brand-primary-muted bg-clip-text text-transparent">
              Static → Live Workflow
            </span>
            <p className="text-body leading-body text-secondary">
              Planning and monitoring became a continuous, real-time process.
            </p>
          </div>
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <span className="text-label-sm font-label font-medium uppercase tracking-label text-brand-primary-muted">
              User
            </span>
            <span className="text-2xl font-semibold bg-gradient-to-r from-brand-secondary to-brand-primary-muted bg-clip-text text-transparent">
              Faster Decisions
            </span>
            <p className="text-body leading-body text-secondary">
              Trade-offs were structured into clear options, reducing cognitive
              load.
            </p>
          </div>
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <span className="text-label-sm font-label font-medium uppercase tracking-label text-brand-primary-muted">
              Business
            </span>
            <span className="text-2xl font-semibold bg-gradient-to-r from-brand-secondary to-brand-primary-muted bg-clip-text text-transparent">
              Proven Value
            </span>
            <p className="text-body leading-body text-secondary">
              Improved utilization, on-time delivery, and operational efficiency
              from pilot testing.
            </p>
          </div>
        </div>

        <ContentBlock heading="A new way of working">
          <p>
            Planning moved from manual coordination to a structured decision
            process supported with AI functionalities to streamline the process,
            and real-time tracking and replanning closed the gap between
            planning and execution.
          </p>
        </ContentBlock>
      </SectionBlock>

      {/* ——— Reflection ——— */}
      <ReflectionSection
        id="reflection"
        intro="Building an AI-enabled planning system changed how I think about design in complex, system-rich environments."
        reflections={[
          {
            title: "Design With the System.",
            content:
              "Working directly with data, constraints, and optimization logic made it clear that UX cannot exist separately from system behavior. Design decisions need to reflect how outcomes are actually computed, not how they are expected to work.",
          },
          {
            title: "Control Builds Trust.",
            content:
              "Users trusted the system because they could understand and adjust it when needed. Visibility, overrides, and feedback loops were critical to making AI outputs usable in real workflows.",
          },
          {
            title: "Systems Thinking Matters More Than Screens.",
            content:
              "The biggest shift was moving from designing interfaces to designing workflows that connect planning, execution, and monitoring. Value came from structuring how decisions are made across the system, not just improving how individual screens look or behave.",
          },
        ]}
      />

      {/* ——— Next Case / Navigation ——— */}
      <NextCaseNav
        nextSlug="flight-ops"
        nextTitle="From Reactive Fixes to End-to-End Optimization"
      />
    </CaseStudyPage>
  );
}
