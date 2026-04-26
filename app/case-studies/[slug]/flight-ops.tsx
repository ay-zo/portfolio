/**
 * FlightOpsCaseStudy
 *
 * Purpose:
 * Editorial deep-dive for the airline crew-recovery scheduling system.
 * Adapted from case-study-skeleton-flight-ops.md — process-led narrative
 * for senior recruiters and lead designers, structured to highlight
 * decision-making craft over UI polish.
 *
 * Responsibilities:
 * - Compose the case study narrative using reusable template components
 * - Stage in artifact placeholders where confidential visuals will be
 *   manually swapped in once sanitized assets are ready
 *
 * Data sources:
 * - Static narrative content adapted from case-study-skeleton-flight-ops.md
 *
 * UX notes:
 * - Process is the central section. The page intentionally devotes the
 *   most vertical real estate to how the work was made (shadowing,
 *   co-creation, rapid iteration), not just what was shipped.
 * - Each artifact callout in the skeleton has a placeholder + caption
 *   so swap-in is a one-line change to <ImageBlock src="..." />.
 *
 * Domain notes:
 * - Confidential client engagement — narrative avoids client-identifying
 *   details. Team breakdown reflects the BCG engagement structure.
 * - Quantitative impact figures match case-previews.json.
 */

"use client";

import {
  CaseStudyPage,
  HeroSection,
  OverviewSection,
  SectionBlock,
  ContentBlock,
  ArtifactPlaceholder,
  DesignMove,
  ReflectionSection,
  NextCaseNav,
  ImageBlock,
  TwoColumn,
} from "@/app/components/case-study-page";

import { useCasePreview } from "@/app/hooks/use-case-previews";

/**
 * Section anchors for the floating table of contents.
 *
 * Why:
 * Each id matches the `id` prop on the corresponding section component
 * below. Labels are short — they need to read at a glance from the page
 * gutter, not as full section titles.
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

export default function FlightOpsCaseStudy() {
  const { data: casePreview } = useCasePreview("flight-ops");

  return (
    <CaseStudyPage toc={TOC_SECTIONS} revealTocAfterId="hero">
      {/* ——— Hero ——— Cinematic backdrop. Title + subtitle only — all
          credits and impact metrics live in the Overview section below
          so the hero stays focused. */}
      <HeroSection
        id="hero"
        title={casePreview?.title || "Crew Recovery Optimization"}
        subtitle={
          casePreview?.caseSummary ||
          "Designing a rules-based recovery workflow for high-stakes airline operations"
        }
        heroBackdrop="/image/case-studies/flight-ops/flightops-hero.png"
        heroBackdropAlt="Crew recovery scheduling system — multi-day Gantt reconstruction"
        fillBackdrop={true}
      />

      {/* ——— Overview ——— Role, timeline, team, and headline impact —
          isolated from the hero so recruiters get the highest-signal
          answers up front in one scannable block. */}
      <OverviewSection
        id="overview"
        role="UX Designer"
        meta={[
          { label: "Timeline", value: "15 Weeks" },
          { label: "Domain", value: "Airline Operations" },
          { label: "Team", value: " Data Scientists, AI Engineers, Ops SMEs" },
        ]}
        impact={[
          { value: "~75%", label: "Faster Recovery" },
          { value: "$18–22M", label: "Annual Savings" },
          {
            value: "Solutions in Seconds",
            label: "vs 10-15 Min For Manual Repairs",
          },
        ]}
      />

      {/* ——— Context ——— */}
      <SectionBlock
        id="context"
        label="Context"
        title="The Delicate Web of Airline Operations"
      >
        <ContentBlock>
          <p>
            Airline disruptions ripple across tightly-connected, multi-day
            schedules. Crew schedulers for a major carrier were managing these
            disruptions across very fragmented tools and manual trackers, with
            limited-to-no visibility on the cost, legality, and downstream
            impact of their decisions, which are often made under severe time
            pressure.
          </p>
        </ContentBlock>
        <ContentBlock heading="In Practice, Schedulers Relied On">
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Back-and-forth manual scanning of dense Gantt charts</li>
            <li>
              Cross-checking multiple tabs of information across multiple
              systems
            </li>
            <li>Trial-and-error search for any feasible solutions</li>
          </ul>
        </ContentBlock>

        <ImageBlock
          src={`/image/case-studies/flight-ops/flightops-as-is-flows.jpg`}
          alt="As-Is User Flows"
          caption="The current workflow was very convoluted and required a lot of manual effort to identify and validate solutions."
          width="115%"
        />
      </SectionBlock>

      {/* ——— Problem ——— */}
      <SectionBlock
        id="problem"
        label="Problem"
        title="Manual Recovery Didn't Scale with Scheduling Complexity"
      >
        <ContentBlock>
          <p>
            The existing workflow relied on heavily manual repair processes that
            followed a largely guess-and-check approach. Schedulers responded to
            disruptions across multi-day schedules by matching uncrewed, open
            flights with legal and available pilots, all the while validating
            constraints in real time.
          </p>
        </ContentBlock>
        <ContentBlock heading="The Workflow Pushed Users Toward the Easy Path">
          <p className="mt-3">In practice, this meant they needed to:</p>

          <ul className="list-disc pl-5 space-y-1.5 mt-2">
            <li>
              Rebuild <strong>entire trips spanning multiple days</strong>
            </li>

            <li>
              Balance <strong>cost, legality, and downstream impact</strong>{" "}
              simultaneously
            </li>

            <li>
              Avoid creating new disruptions while resolving the immediate issue
            </li>
          </ul>
        </ContentBlock>
        <ContentBlock>
          <blockquote className="border-l-2 border-brand-primary/40 pl-5 text-headline leading-headline text-primary italic">
            To maintain operational stability, schedulers defaulted to what was
            easiest, not what was optimal.
          </blockquote>
        </ContentBlock>
        <ImageBlock
          src={`/image/case-studies/flight-ops/flightops-as-is-journey.png`}
          alt="As-Is User Journey"
          caption="The as-is user journey was very procedural with the repair process being very lengthy and difficult to optimize with limited tooling."
          width="115%"
          className="lg: pt-8"
        />
      </SectionBlock>

      {/* ——— Process ———
          Two-beat narrative: (1) Co-Creation with Power Users — how the
          workflow knowledge was built, what surfaced from it, and the
          artifact that captured the evolution; (2) Rapid Iteration in
          Live Operations — the cadence that let those findings ship
          inside the operational environment within days. */}
      <SectionBlock
        id="process"
        label="Process"
        title="A Collaboration-driven Working Model"
      >
        <ContentBlock>
          <p>
            The work was grounded in live operations and continuous
            collaboration with schedulers, with power users involved from day 1.
            Design decisions were shaped directly within the environments where
            disruptions were happening.
          </p>
        </ContentBlock>

        {/* Beat 1 — Co-Creation with Power Users */}
        <ContentBlock heading="Co-Creation with Power Users">
          <p>
            I worked closely with lead schedulers through a combination of live
            shadowing 1-on-1's and structured working sessions every week to
            understand the problem from the frontline users and cocreate
            solutions.
          </p>
          <p className="mt-3">
            This wasn’t traditional research followed by design, it was{" "}
            <em className="text-primary not-italic font-medium">
              an end-to-end design process grounded in operational realities.
            </em>
          </p>
        </ContentBlock>

        <TwoColumn>
          <ContentBlock heading="What This Looked Like">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Observing schedulers handle live disruptions to understand
                actual decision patterns
              </li>
              <li>
                Mapping workflows step-by-step based on how decisions were
                actually made
              </li>
              <li>
                Iterating directly on flows and UI prototypes with power users
              </li>
              <li>
                Stress-testing edge cases within real operational constraints
                and business rules
              </li>
            </ul>
          </ContentBlock>

          <ContentBlock heading="What We Uncovered">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Heavy reliance on{" "}
                <strong className="text-primary font-medium">
                  visual scanning, memory, and tribal knowledge
                </strong>{" "}
                to work across dense Gantt charts
              </li>
              <li>
                Frequent{" "}
                <strong className="text-primary font-medium">
                  context switching across many tabs and systems
                </strong>{" "}
                to validate pilot-flight feasibility
              </li>
              <li>
                No clear and reliable way to evaluate{" "}
                <strong className="text-primary font-medium">
                  tradeoffs or downstream impact
                </strong>
              </li>
            </ul>
          </ContentBlock>
        </TwoColumn>

        {/* Artifact — Workshop / Flow Mapping Board.
            ImageBlock placeholder src; swap-in is a one-line change once the
            sanitized Miro export is ready. */}
        <ImageBlock
          src="/image/case-studies/flight-ops/flightops-workshop-sample.png"
          alt="Workflow mapping and co-creation board with schedulers"
          caption="The project started with interactive journey mapping sessions with power users, grounding early design decisions in real operational workflows."
          width="130%"
          className="lg:-mt-16 lg:pb-8"
        />

        {/* Beat 2 — Rapid Iteration in Live Operations */}
        <ContentBlock heading="Rapid Iteration in Live Operations">
          <p>
            Design and validation happened in parallel, directly in the
            operational environment.
          </p>
          <p className="mt-3">Each week:</p>
          <ul className="list-disc pl-5 space-y-1.5 mt-2">
            <li>
              New logic and UI changes were introduced into the tool based on
              real feedback
            </li>
            <li>Schedulers tested solutions against real disruptions</li>
            <li>Feedback was incorporated within days, not weeks</li>
          </ul>
          <p className="mt-3">
            The system grew and evolved as we stress tested it in real
            operations, encouraging buy-in from even the most skeptical users as
            we progressively rolled out the solution.
          </p>
        </ContentBlock>
      </SectionBlock>

      {/* ——— Solution ——— */}
      <SectionBlock
        id="solution"
        label="Solution"
        title="From Single-Flight Recovery to Full-Trip Reconstruction"
      >
        <ContentBlock>
          <p>
            The solution evolved in two phases aligned with client leadership to
            ensure proper scoping and timely delivery. First, we focused on
            reducing manual search and guesswork for individual disruptions and
            providing cost transparency, subsequently expanding into full-trip
            reconstruction to support more system-level decisions that supported
            end-to-end optimization.
          </p>
        </ContentBlock>
        <ContentBlock heading="Wave 1 — Guided Recovery for a Single Open Flight">
          <p>
            The first phase replaced fragmented manual search with a centralized
            decision space for resolving one open flight at a time.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 mt-3">
            <li>Centralized open flights into one prioritization view</li>
            <li>
              Surfaced eligible crew with immediate legality and cost visibility
            </li>
            <li>
              Reduced guesswork in identifying feasible options via a robust
              rules engine
            </li>
          </ul>
        </ContentBlock>
        <ImageBlock
          src={["/image/case-studies/flight-ops/flightops-w1-prototype.png"]}
          alt="Wave 1 prototype showing open flights table and crew options table"
          caption="Wave 1 established a single decision space for identifying open flights, evaluating crew options, and comparing tradeoffs."
          width="100%"
        />
        <ContentBlock heading="Wave 2 — Full-Trip Reconstruction">
          <p>
            The second phase followed immediately after the first, expanding the
            system from single-flight recovery into multi-day trip
            reconstruction, allowing schedulers to evaluate and implement
            complete solutions.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 mt-3">
            <li>
              Generated <strong>full-trip options</strong> across multiple days
            </li>
            <li>
              Extended visibility and comparison on{" "}
              <strong>cost, legality, and downstream impact</strong> between the
              old and new schedules
            </li>
            <li>
              Allowed users to <strong>refine system outputs</strong> via
              interactive filtering and exploration
            </li>
            <li>
              Supported <strong>flight reassignment</strong>, using poorly
              strung flights in previously intact schedules to rebuild new and
              better trips
            </li>
            <li>
              Introduced <strong>pending crew</strong>, a queue of pilots with
              broken schedules to reoptimize with the developed trip building
              engine, working hand-in-hand with flight reassignment to drive
              business value
            </li>
          </ul>
        </ContentBlock>
        <ImageBlock
          src={[
            "/image/case-studies/flight-ops/flightops-w2-prototype.png",
            "/image/case-studies/flight-ops/flightops-w2-pending-crew.png",
          ]}
          alt={[
            "Full-trip Gantt view showing reconstructed multi-day schedule with cost visibility and override options",
          ]}
          caption="Wave 2 shifted the product from single-flight recovery to system-guided trip reconstruction. 
          A full-trip engine also enabled inefficient pilot schedules to be purposefully broken up and rebuilt."
          width="120%"
        />
      </SectionBlock>

      {/* ——— Impact ——— */}
      <SectionBlock
        id="impact"
        label="Impact"
        title="From Reactive Fixes to System-Guided Optimization"
      >
        <ContentBlock>
          <p>
            The product shipped in two consecutive phases and changed how
            schedulers approach recovery, across both metrics and behavior.
          </p>
        </ContentBlock>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <span className="text-label-sm font-label font-medium uppercase tracking-label text-brand-primary-muted">
              Operational Efficiency
            </span>
            <span className="text-2xl font-semibold bg-gradient-to-r from-brand-secondary to-brand-primary-muted bg-clip-text text-transparent">
              ~75% Faster
            </span>
            <p className="text-body leading-body text-secondary">
              Recovery decisions completed in seconds rather than 10-15 minutes
              of manual searches.
            </p>
          </div>
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <span className="text-label-sm font-label font-medium uppercase tracking-label text-brand-primary-muted">
              Financial Impact
            </span>
            <span className="text-2xl font-semibold bg-gradient-to-r from-brand-secondary to-brand-primary-muted bg-clip-text text-transparent">
              $18–22M
            </span>
            <p className="text-body leading-body text-secondary">
              Annual savings from improved decision quality and reduced reliance
              on high-cost fallback options
            </p>
          </div>
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <span className="text-label-sm font-label font-medium uppercase tracking-label text-brand-primary-muted">
              Behavioral Shift
            </span>
            <span className="text-2xl font-semibold bg-gradient-to-r from-brand-secondary to-brand-primary-muted bg-clip-text text-transparent">
              Reactive → Guided
            </span>
            <p className="text-body leading-body text-secondary">
              Schedulers moved from feasibility-first scrambling to
              system-guided optimization across scenarios
            </p>
          </div>
        </div>
        <ContentBlock heading="A new way of working">
          <p>
            Prior to our solution, schedulers rarely thought of costs, if at
            all, when building out trips. With solutions identified in mere
            seconds, it meant not only schedulers could repair trips but also
            ensure that trips are efficienct and optimize how available pilots
            are used, driving significant business value for the client.
          </p>
        </ContentBlock>
      </SectionBlock>

      {/* ——— Reflection ——— */}
      <ReflectionSection
        id="reflection"
        intro="This wasn't just about making decisions faster, it was a significant shift in how decisions are made."
        reflections={[
          {
            title: "Observing Real Workflows Uncovered Hidden Complexity.",
            content:
              "Live shadowing surfaced patterns that workshops and documentation alone never could. There were so many workarounds, memory-intensive tasks, and silent context switches that defined the real workflow.",
          },
          {
            title: "Co-Creation Drove Adoption.",
            content:
              "Power users who helped shape the workflows had already bought into the design before the solution was released to the wider user base. Adoption was a consequence of how the work was done, not just what was made.",
          },
          {
            title: "Structuring Decisions Created the Real Value.",
            content:
              "Designing the system and process mattered more than designing the screens. The success of the project was a direct result of collective efforts in building the tool but also managing a very complex organizational process change that involved robust value testing and adoption strategies.",
          },
        ]}
      />

      {/* ——— Next Case / Navigation ——— */}
      <NextCaseNav
        nextSlug="offshore-logistics"
        nextTitle="Building an AI-powered decision system for offshore logistics"
      />
    </CaseStudyPage>
  );
}
