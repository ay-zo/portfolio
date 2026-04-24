/**
 * AmplifiCaseStudy
 *
 * Purpose:
 * Full case study deep-dive for Amplifi — a concept mobile application
 * for monitoring and optimizing household energy consumption, developed
 * as a product design exercise.
 *
 * Responsibilities:
 * - Compose the case study narrative using reusable template components
 * - Adapt content from the deprecated portfolio (src/pages/Amplifi.tsx)
 *   into the "Atmospheric Narrative" structure: context → challenge →
 *   approach → ideation → design → reflection
 *
 * Data sources:
 * - Static content adapted from the deprecated Amplifi case study
 * - Image paths from /image/case-studies/amplifi/
 *
 * UX notes:
 * - Hero uses the cinematic backdrop variant with the Figma overview
 *   filling the viewport so the reader immediately sees the breadth
 *   of the product concept at full scale.
 * - This is a 0→1 product design project (not a redesign), so the narrative
 *   emphasizes the concept funnel and hypothesis testing that narrowed
 *   20 initial ideas down to a single validated product.
 *
 * Domain notes:
 * - About a third of US households face energy poverty. The product
 *   targets middle-income homeowners who have the means and motivation
 *   to optimize consumption timing — not reduce consumption itself.
 * - The concept combines features from two validated product directions:
 *   smart appliance automation and a usage/cost tracker.
 */

"use client";

import {
  CaseStudyPage,
  HeroSection,
  OverviewSection,
  SectionBlock,
  ContentBlock,
  TwoColumn,
  ImageBlock,
  DesignMove,
  ReflectionSection,
  NextCaseNav,
} from "@/app/components/case-study-page";

import { useCasePreview } from "@/app/hooks/use-case-previews";

const IMG = "/image/case-studies/amplifi";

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
  { id: "approach", label: "Approach" },
  { id: "ideate", label: "Ideation" },
  { id: "design", label: "Design" },
  { id: "limitations", label: "Limitations" },
  { id: "reflection", label: "Reflection" },
];

export default function AmplifiCaseStudy() {
  const { data: casePreview } = useCasePreview("amplifi");

  return (
    <CaseStudyPage toc={TOC_SECTIONS} revealTocAfterId="hero">
      {/* ——— Hero ——— Cinematic backdrop variant. The Figma overview
          fills the viewport so the reader immediately grasps the app's
          scope and screen count before narrative context unfolds. */}
      <HeroSection
        id="hero"
        title={
          casePreview?.title ||
          "Helping Households Take Control of Their Energy Costs"
        }
        subtitle={
          casePreview?.caseSummary ||
          "Mobile application for monitoring and optimizing household energy consumption"
        }
        heroBackdrop={`${IMG}/ampproto.png`}
        heroBackdropAlt="Amplifi — Figma overview of the energy monitoring mobile application"
        fillBackdrop
      />

      {/* ——— Overview ——— */}
      <OverviewSection
        id="overview"
        role="Product Designer"
        meta={[
          { label: "Timeline", value: "5 Weeks" },
          { label: "Domain", value: "Energy / Sustainability" },
          { label: "Team", value: "3 Product Designers + myself" },
        ]}
        impact={[
          { value: "20 → 1", label: "Concept Funnel" },
          { value: "3", label: "Validated Personas" },
          { value: "4", label: "Core Features" },
        ]}
      />

      {/* ——— Context ——— */}
      <SectionBlock
        id="context"
        label="Context"
        title="The Cost of Powering a Home"
      >
        <ContentBlock>
          <p>
            About a third of American households face some degree of energy
            poverty, making basic needs like heating, cooling, and cooking
            financially burdensome. With rising natural gas costs and limited
            efforts to improve energy accessibility, the need for cheaper,
            cleaner energy remains increasingly clear.
          </p>
        </ContentBlock>
        <TwoColumn>
          <ContentBlock heading="The Problem">
            <p>
              US homeowners and renters struggle to reduce their energy bills,
              driven by inaccessibility to data about their usage and a lack of
              information on effective ways to reduce consumption costs without
              reducing consumption itself.
            </p>
          </ContentBlock>
          <ContentBlock heading="The Objective">
            <p>
              Enable US households to optimize their energy consumption via
              actionable data aimed at reducing costs — focusing on{" "}
              <em>when</em> energy is used rather than <em>how much</em>.
            </p>
          </ContentBlock>
        </TwoColumn>
      </SectionBlock>

      {/* ——— Approach ——— Stakeholder interviews, expert insight,
          affinity mapping, and persona definition compressed into a
          single research beat. */}
      <SectionBlock
        id="approach"
        label="Approach"
        title="Research and Needfinding"
      >
        <ContentBlock heading="Expert Foundation">
          <p>
            To kickstart the discovery phase, a teammate and I interviewed a
            professor of Environmental Science and Public Policy, who surfaced
            critical framing insights for the energy sector.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 mt-3">
            <li>
              Electric vehicles need better interfaces for flexible charging
              schedules.
            </li>
            <li>
              Household appliances should communicate alternative run times to
              save on costs.
            </li>
            <li>
              Heating demand peaks when sustainable energy sources are at their
              lowest, calling for better storage systems.
            </li>
            <li>
              <strong className="text-primary font-medium">
                Timing of energy usage should be prioritized over volume.
              </strong>
            </li>
          </ul>
        </ContentBlock>

        <ContentBlock heading="Stakeholder Interviews">
          <p>
            Interviews with a diverse group of homeowners, renters, landlords,
            and energy experts informed us of existing consumption habits, major
            gaps in understanding energy usage, varying incentives for changing
            behavior, and barriers to adopting new habits.
          </p>
        </ContentBlock>
        <ImageBlock
          src={[`${IMG}/affmap1.png`, `${IMG}/affmap2.png`]}
          alt={[
            "Raw interview data clustered on sticky notes",
            "Synthesized affinity map with thematic groupings",
          ]}
          caption="Affinity mapping — from raw interview data to synthesized themes"
          width="115%"
        />

        <ContentBlock heading="Key Findings">
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong className="text-primary font-medium">
                Existing Knowledge
              </strong>{" "}
              — most stakeholders had some understanding of energy payments and
              monitored usage through monthly bills. Some were already trying to
              improve habits via smart appliances or solar panels.
            </li>
            <li>
              <strong className="text-primary font-medium">
                Lack of Information
              </strong>{" "}
              — stakeholders didn&apos;t fully understand how individual actions
              mapped onto their bill. Energy data was difficult to interpret or
              poorly presented.
            </li>
            <li>
              <strong className="text-primary font-medium">
                Varying Incentives
              </strong>{" "}
              — motivations ranged from cost savings to environmental concerns,
              with some stakeholders indifferent altogether.
            </li>
            <li>
              <strong className="text-primary font-medium">
                Barriers to Change
              </strong>{" "}
              — time and effort constraints, combined with uncertainty over
              savings magnitude, prevented many from changing behavior.
            </li>
          </ul>
        </ContentBlock>

        <ContentBlock heading="Defining the Users">
          <p>
            Synthesizing the data from direct stakeholders, I created three user
            personas to clearly distinguish who we were designing for and the
            different needs our product would ultimately address.
          </p>
          <ul className="list-disc pl-5 space-y-3 mt-4">
            <li>
              <strong className="text-primary font-medium">
                Suburban Sarah
              </strong>{" "}
              — a homeowner who wants to reduce costs but lacks visibility into
              how her daily habits affect her bill.
            </li>
            <li>
              <strong className="text-primary font-medium">Frugal Fred</strong>{" "}
              — cost-conscious and willing to change behavior if the effort is
              minimal and the savings are clear.
            </li>
            <li>
              <strong className="text-primary font-medium">
                Conscious Katie
              </strong>{" "}
              — environmentally motivated and eager to adopt tools that align
              energy usage with cleaner sources.
            </li>
          </ul>
        </ContentBlock>
        <ImageBlock
          src={[`${IMG}/persona1.png`, `${IMG}/persona2.png`]}
          alt={["Persona card: Suburban Sarah", "Persona card: Frugal Fred"]}
          width="115%"
        />
        <ImageBlock
          src={`${IMG}/persona3.png`}
          alt="Persona card: Conscious Katie"
          caption="Three personas anchored the product direction: cost-driven, effort-averse, and environmentally motivated"
        />
      </SectionBlock>

      {/* ——— Ideation (concepts) ——— Split into two SectionBlocks
          so the combined height stays within the useInView threshold.
          First block: the four storyboarded concepts. */}
      <SectionBlock
        id="ideate"
        label="Ideation"
        title="From Twenty Ideas to One Validated Product"
      >
        <ContentBlock>
          <p>
            We collectively ideated 20 product concepts and narrowed them down
            to 4 ideas, drafted using a mixture of storyboarding and
            low-fidelity prototypes.
          </p>
        </ContentBlock>

        <ContentBlock heading="Concept 1 — Solar Panel Sharing">
          <p>
            Enables homeowners to redirect excess solar energy to neighbors,
            offering a cheaper, environmentally friendly source of electricity
            with fair compensation for the energy provided.
          </p>
        </ContentBlock>
        <ImageBlock
          src={`${IMG}/concept1.png`}
          alt="Storyboard for solar panel sharing concept"
        />

        <ContentBlock heading="Concept 2 — On-Premise Energy Storage">
          <p>
            An on-premises storage system draws energy during low-cost periods
            and releases it during peaks — reducing bills without requiring any
            behavior change.
          </p>
        </ContentBlock>
        <ImageBlock
          src={`${IMG}/concept2.png`}
          alt="Storyboard for on-premise energy storage concept"
        />

        <ContentBlock heading="Concept 3 — Smart Appliance Automation">
          <p>
            Automatically runs smart appliances during the most energy-efficient
            times based on real-time data, removing the inconvenience of manual
            scheduling.
          </p>
        </ContentBlock>
        <ImageBlock
          src={`${IMG}/concept3.png`}
          alt="Storyboard for smart appliance automation concept"
        />

        <ContentBlock heading="Concept 4 — Usage and Cost Tracker">
          <p>
            Demystifies how electricity usage affects cost with real-time data,
            addressing the demotivating effect of seemingly unmanageable bills.
          </p>
        </ContentBlock>
        <ImageBlock
          src={`${IMG}/concept4.png`}
          alt="Storyboard for usage and cost tracker concept"
        />
      </SectionBlock>

      {/* ——— Ideation (hypothesis testing) ——— Second ideation beat:
          the top-two concepts validated with users before convergence. */}
      <SectionBlock
        id="ideate-validation"
        label="Ideation"
        title="Validating the Top Two Concepts"
      >
        <ContentBlock>
          <p>
            Focusing on the two most promising concepts, we evaluated sets of
            hypotheses for product viability and tested them with potential
            users.
          </p>
        </ContentBlock>

        <TwoColumn>
          <div className="flex flex-col gap-4">
            <h4 className="text-title font-semibold text-primary italic">
              Smart Appliance Automation
            </h4>
            <ImageBlock
              src={`${IMG}/hypothesis1.png`}
              alt="Hypothesis testing matrix for smart appliance automation"
            />
            <ul className="list-disc pl-5 space-y-1.5 text-body leading-body text-secondary">
              <li>
                Mobile control over appliances was a strong pull factor,
                especially with additional scheduling features.
              </li>
              <li>
                Users were only willing to postpone specific appliances and
                unwilling to sacrifice too much convenience.
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-title font-semibold text-primary italic">
              Usage and Cost Tracker
            </h4>
            <ImageBlock
              src={`${IMG}/hypothesis2.png`}
              alt="Hypothesis testing matrix for usage and cost tracker"
            />
            <ul className="list-disc pl-5 space-y-1.5 text-body leading-body text-secondary">
              <li>
                Users would download the app to inform behavior and potentially
                reduce their carbon footprint.
              </li>
              <li>
                Users were selectively willing to enable push notifications and
                wanted frequency customization.
              </li>
              <li>
                Convenience and cost magnitude controlled how much people would
                change their habits.
              </li>
            </ul>
          </div>
        </TwoColumn>
      </SectionBlock>

      {/* ——— Design (intro) ——— IA and framing live in their own
          SectionBlock so the scroll-triggered reveal fires reliably.
          The four feature moves follow as a second SectionBlock to keep
          each block's height within the viewport threshold. */}
      <SectionBlock id="design" label="Design" title="Designing the Product">
        <ContentBlock>
          <p>
            Informed by hypothesis testing and combining standout features from
            the two product concepts, we settled on a mobile application that
            enables users to track the live costs of operating household
            appliances and provides actionables for the optimal times to run
            each appliance throughout the day.
          </p>
          <p className="mt-3">
            Before developing the prototype, I composed an information
            architecture to organize how content and features map across
            screens.
          </p>
        </ContentBlock>
        <ImageBlock
          src={`${IMG}/IA.png`}
          alt="Information architecture for the Amplifi mobile application"
          caption="Information architecture organizing features across the four primary screens"
          width="115%"
        />

        <ContentBlock heading="Core Features">
          <p>
            Emphasizing convenience and user autonomy, the app centers around
            four features that give users a centralized platform with actionable
            insights into when energy costs are low and the best times to run
            home appliances.
          </p>
        </ContentBlock>
      </SectionBlock>

      {/* ——— Design (features) ——— Separated from the intro block
          so the combined height doesn't exceed the useInView threshold
          that SectionBlock relies on (amount: 0.15). */}
      <SectionBlock
        id="design-features"
        label="Design"
        title="Core Feature Set"
      >
        {/* Feature 1: Dashboard */}
        <DesignMove
          title="Dashboard — Actionable Recommendations at a Glance"
          problem="Users lacked visibility into when energy costs were low and what actions they could take to capitalize on cheaper periods."
          decision="A dashboard presenting recommended actions with built-in live cost analysis, so users see exactly what to run and when for maximum savings."
          impact="Reduced the cognitive load of interpreting raw energy data by translating it into concrete, time-specific actions."
        />
        <ImageBlock
          src={`${IMG}/Hifi1.png`}
          alt="Amplifi dashboard showing recommended actions and live cost data"
          caption="The dashboard surfaces time-specific recommendations backed by live cost analysis"
        />

        {/* Feature 2: My Appliances */}
        <DesignMove
          title="My Appliances — From Manual Scheduling to Optional Automation"
          problem="Users wanted mobile control over appliance scheduling but were only willing to postpone specific appliances — convenience was non-negotiable."
          decision="Users select which appliances to integrate and, for smart appliances that don't run continuously, opt into automating when they're run based on optimal cost windows."
          impact="Gave users granular control over how much automation they adopted, respecting the varying willingness to change habits surfaced during research."
        />
        <ImageBlock
          src={`${IMG}/Hifi2.png`}
          alt="My Appliances screen with integration and automation controls"
        />

        {/* Feature 3: Usage Tracker */}
        <DesignMove
          title="Usage Tracker — Making Savings Visible Over Time"
          problem="Users had no way to see whether their behavior changes were actually working — monthly bills offered no feedback loop."
          decision="A tracker charting live and historical statistics on energy costs and savings, providing a continuous feedback signal that reinforces positive changes."
          impact="Closed the motivation gap: users could see savings accumulate in real time rather than waiting weeks for the next bill."
        />
        <ImageBlock
          src={[`${IMG}/Hifi3.png`, `${IMG}/Hifi4.png`]}
          alt={[
            "Usage tracker showing live energy cost data",
            "Historical savings chart showing cumulative behavior impact",
          ]}
          caption="Live tracking and historical savings — a continuous feedback loop for users"
        />

        {/* Feature 4: Push Notifications */}
        <DesignMove
          title="Push Notifications — Timely Nudges, Not Noise"
          problem="Users were selectively willing to receive notifications and strongly preferred frequency customization — unsolicited alerts were a dealbreaker."
          decision="Periodic push notifications alert users when energy costs are low and cost-saving actions are available, with full control over notification frequency and categories."
          impact="Balanced the nudge-vs-noise tension directly informed by hypothesis testing results, keeping the app helpful without becoming intrusive."
        />
        <ImageBlock
          src={`${IMG}/Hifi5.png`}
          alt="Push notification settings and example notification"
          caption="Customizable notifications let users control exactly when and how often they're prompted"
        />
      </SectionBlock>

      {/* ——— Limitations ——— The original "Things to Keep in Mind"
          section reframed as honest constraints — signals maturity
          without buried-in-reflections treatment. */}
      <SectionBlock
        id="limitations"
        label="Limitations"
        title="Constraints to Address"
      >
        <ContentBlock>
          <p>
            Given the short timeline and condensed scope, there are constraints
            to address in order to develop a more refined product concept moving
            forward.
          </p>
        </ContentBlock>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <h4 className="text-title font-semibold text-primary">
              Prototype Testing
            </h4>
            <p className="text-body leading-body text-secondary">
              While initial concepts were validated with stakeholders, the final
              product needs more iterative testing to refine interactions and
              confirm clear incentives for energy-saving behavior.
            </p>
          </div>
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <h4 className="text-title font-semibold text-primary">
              Technical Constraints
            </h4>
            <p className="text-body leading-body text-secondary">
              Seamless integration with smart appliances and energy monitors is
              challenging. The app&apos;s success depends on effective
              communication with various third-party technologies.
            </p>
          </div>
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <h4 className="text-title font-semibold text-primary">
              Data Privacy
            </h4>
            <p className="text-body leading-body text-secondary">
              As a bridge between energy providers and households, the app
              tracks usage behavior. Given sensitivity, it must prioritize
              transparency and give users control over data sharing.
            </p>
          </div>
        </div>
      </SectionBlock>

      {/* ——— Reflection ——— */}
      <ReflectionSection
        id="reflection"
        intro="A five-week sprint that challenged assumptions at every turn and reinforced the value of letting research redirect the product."
        reflections={[
          {
            title: "Be Flexible.",
            content:
              "Initially, we assumed low-income households were the ideal target, as reducing energy costs seemed most beneficial for them. User research challenged that assumption and prompted a pivot toward middle-income homeowners who had both the means and motivation to act on the data. Products sometimes fail due to flawed ideas, but more often, reframing the problem and exploring alternative perspectives is what unlocks the product's true value.",
          },
          {
            title: "Put the User First.",
            content:
              "Recognizing varying willingness to change energy habits, we prioritized convenience and autonomy. Features like optional smart appliance automation, a live energy tracker, and customizable push notification settings were all designed to support user autonomy while integrating seamlessly into daily routines — empowering informed decisions rather than prescribing behavior.",
          },
        ]}
      />

      {/* ——— Next Case / Navigation ——— */}
      <NextCaseNav />
    </CaseStudyPage>
  );
}
