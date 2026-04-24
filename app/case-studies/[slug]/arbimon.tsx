/**
 * ArbimonCaseStudy
 *
 * Purpose:
 * Full case study deep-dive for the Arbimon Visualizer redesign — a
 * bioacoustics analysis platform managed by Rainforest Connection (RFCx)
 * for wildlife conservation researchers.
 *
 * Responsibilities:
 * - Compose the case study narrative using reusable template components
 * - Adapt content from the deprecated portfolio (src/pages/Arbimon.tsx)
 *   into the "Atmospheric Narrative" structure used across the new site:
 *   context → challenge → approach → key design moves → reflection
 *
 * Data sources:
 * - Static content adapted from the deprecated Arbimon case study
 * - Image paths from /image/case-studies/arbimon/
 *
 * UX notes:
 * - Hero uses the cinematic backdrop variant so the high-fidelity
 *   prototype fills the viewport as an immersive first impression,
 *   consistent with the other case study hero treatments.
 * - All visuals are public student/early-career artifacts, so the case
 *   preview tile opts out of the confidentiality disclaimer.
 *
 * Domain notes:
 * - Arbimon enables researchers to upload and analyze audio recordings
 *   for species detection using machine learning. The redesign focused on
 *   reducing redundancy in how users find data-rich recordings to feed
 *   into the underlying ML algorithms.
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

const IMG = "/image/case-studies/arbimon";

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
  { id: "challenge", label: "Challenge" },
  { id: "approach", label: "Approach" },
  { id: "ideate", label: "Ideation" },
  { id: "design", label: "Design" },
  { id: "reflection", label: "Reflection" },
];

export default function ArbimonCaseStudy() {
  const { data: casePreview } = useCasePreview("arbimon");

  return (
    <CaseStudyPage toc={TOC_SECTIONS} revealTocAfterId="hero">
      {/* ——— Hero ——— Cinematic backdrop variant. The hi-fi prototype
          fills the viewport so the reader immediately sees the finished
          product at full scale before the narrative unfolds. */}
      <HeroSection
        id="hero"
        title={
          casePreview?.title ||
          "Streamlining Bioacoustic Discovery for Conservation Researchers"
        }
        subtitle={
          casePreview?.caseSummary ||
          "Improving workflow efficiency in a bioacoustics visualization platform for wildlife conservation"
        }
        heroBackdrop={`${IMG}/hifi1.png`}
        heroBackdropAlt="Arbimon Visualizer redesigned interface — interactive spectrogram and recording gallery"
        fillBackdrop
      />

      {/* ——— Overview ——— Role, timeline, team, and headline framings —
          isolated from the hero so recruiters get the highest-signal
          answers up front in one scannable block. */}
      <OverviewSection
        id="overview"
        role="Sr. Product Designer"
        meta={[
          { label: "Timeline", value: "4 Months" },
          { label: "Domain", value: "Conservation Tech" },
          { label: "Team", value: "3 Jr. Product Designers + myself" },
        ]}
        impact={[
          { value: "3", label: "Distinct User Personas" },
          { value: "5 → 3", label: "Concept Funnel" },
        ]}
      />

      {/* ——— Context ——— */}
      <SectionBlock
        id="context"
        label="Context"
        title="Listening to Nature's Data"
      >
        <ContentBlock>
          <p>
            The Arbimon Visualizer is an in-house software managed by Rainforest
            Connection (RFCx), a non-profit established to support global
            efforts in wildlife conservation and preventing deforestation.
            Arbimon enables scientists and researchers to upload and analyze
            audio recordings for the presence of species in their local sites
            with the help of machine learning algorithms.
          </p>
        </ContentBlock>
        <TwoColumn>
          <ContentBlock heading="The Problem">
            <p>
              To leverage the ML algorithms for species detection, users have to
              manually parse through hundreds of recordings to find relevant and
              information-rich ones to feed in. With limited filters and
              difficulty browsing through recording spectrograms, redundancy in
              the typical user flow hindered the usability of the platform.
            </p>
          </ContentBlock>
          <ContentBlock heading="The Objective">
            <p>
              Correct Arbimon&apos;s usability flaws and streamline user
              workflows by reducing redundancy in spectrogram browsing — while
              respecting the trust and familiarity existing users had built with
              the original interface.
            </p>
          </ContentBlock>
        </TwoColumn>
        <ImageBlock
          src={`${IMG}/arbimon_before.png`}
          alt="Original Arbimon Visualizer interface before redesign"
          caption="The original Arbimon Visualizer interface prior to the redesign"
        />
      </SectionBlock>

      {/* ——— Challenge ——— Sharpen the problem framing with market
          context. The SWOT lives here because it directly informed the
          design constraints, not as a generic process artifact. */}
      <SectionBlock
        id="challenge"
        label="Challenge"
        title="Designing Within a Crowded Bioacoustics Market"
      >
        <ContentBlock>
          <p>
            To ground the redesign strategy, we first looked at adjacent
            bioacoustics tools to understand where Arbimon stood in the market
            and where the strongest differentiation opportunities were.
          </p>
        </ContentBlock>
        <TwoColumn>
          <ContentBlock heading="Competitors Studied">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Raven</li>
              <li>Merlin Bird ID</li>
              <li>Kaleidoscope</li>
              <li>EcoObs</li>
            </ul>
          </ContentBlock>
          <ContentBlock heading="SWOT Insights">
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                Avoid showing too much at once — denser interfaces overwhelm
                less technical users.
              </li>
              <li>
                Easy-to-use features attract a broad audience but can feel too
                simple for advanced workflows. Find the balance.
              </li>
              <li>
                Users place real value on customizing their visual experience
                with the data — color and contrast matter.
              </li>
            </ol>
          </ContentBlock>
        </TwoColumn>
        <ImageBlock
          src={`${IMG}/competitors.png`}
          alt="Competitor SWOT analysis across bioacoustics platforms"
          caption="Competitor SWOT analysis across the broader bioacoustics tooling landscape"
          width="115%"
        />
      </SectionBlock>

      {/* ——— Approach ——— User research grounding: interviews →
          affinity mapping → key findings → personas. Compressed from the
          original chronological narrative into a single approach beat. */}
      <SectionBlock
        id="approach"
        label="Approach"
        title="Grounding Decisions in Real User Behavior"
      >
        <ContentBlock>
          <p>
            To better understand the audience and the current interface, we
            interviewed users about how they actually used the platform.
            Interview demographics spanned the full range of Arbimon&apos;s user
            base.
          </p>
        </ContentBlock>
        <TwoColumn>
          <ContentBlock heading="Interview Demographics">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>PhD students</li>
              <li>Scientists</li>
              <li>Research fellows</li>
              <li>Environmental activists</li>
            </ul>
          </ContentBlock>
          <ContentBlock heading="Key Findings">
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                Heavy redundancy in the current flow — constant scrolling and
                clicks discouraged sustained engagement.
              </li>
              <li>
                Information barriers (unfamiliar terminology) prevented
                inexperienced users from learning and using the platform
                effectively.
              </li>
              <li>
                Finding the small subset of recordings with valuable data was
                difficult, with very few tools to parse hundreds of recordings.
              </li>
              <li>
                Users worked with Arbimon in distinct ways — a layout that
                worked for one rarely worked for another, signaling a clear
                demand for customizability.
              </li>
            </ol>
          </ContentBlock>
        </TwoColumn>
        <ImageBlock
          src={`${IMG}/interviews.png`}
          alt="Synthesized interview insights across user types"
          caption="Synthesized interview insights across PhD students, scientists, research fellows, and environmental activists"
          width="115%"
        />
        <ImageBlock
          src={`${IMG}/affmap.png`}
          alt="Affinity diagram clustering interview observations into themes"
          caption="Affinity mapping clustered raw observations into the four themes that drove the redesign"
          width="115%"
        />
        <ContentBlock heading="Defining the Users">
          <p>
            Based on the interviews and the behavioral patterns that emerged, we
            built three user personas reflecting the distinct ways people
            interacted with the Visualizer.
          </p>
          <ul className="list-disc pl-5 space-y-3 mt-4">
            <li>
              <strong className="text-primary font-medium">
                Sam the Scientist
              </strong>{" "}
              — an expert biologist with substantial bioacoustics experience who
              needs quicker, more efficient ways to interact with large
              recording sets.
            </li>
            <li>
              <strong className="text-primary font-medium">
                Stella the Student Researcher
              </strong>{" "}
              — has a solid scientific foundation but is new to bioacoustics;
              wants a platform she can pick up quickly to support her academic
              work.
            </li>
            <li>
              <strong className="text-primary font-medium">
                Benito the Bio-enthusiast
              </strong>{" "}
              — minimal background in bioacoustics; wants a simple, intuitive
              interface to better understand local biodiversity and engage their
              community.
            </li>
          </ul>
        </ContentBlock>
        <ImageBlock
          src={`${IMG}/personas.png`}
          alt="User persona cards: Sam the Scientist, Stella the Student Researcher, Benito the Bio-enthusiast"
          caption="Three personas anchored every design decision in real user contexts"
          width="115%"
        />
      </SectionBlock>

      {/* ——— Ideation ——— Feature ideation + lo-fi testing as a
          single beat. The "what worked / didn't work / improve" rubric
          replaces the original three-column layout but keeps the same
          honest read on tradeoffs. */}
      <SectionBlock
        id="ideate"
        label="Ideation"
        title="From Five Ideas to Three Tested Solutions"
      >
        <ContentBlock>
          <p>
            I guided the team in composing a preliminary feature set drawn
            directly from the discovery findings. Each candidate addressed a
            specific pain point uncovered during interviews.
          </p>
          <ul className="list-disc pl-5 space-y-3 mt-4">
            <li>
              <strong className="text-primary font-medium">
                Improved Filtering
              </strong>{" "}
              — extensive filters to surface data-rich recordings.
            </li>
            <li>
              <strong className="text-primary font-medium">
                Sliding Side Panel
              </strong>{" "}
              — resize the recording panel for flexibility in how many
              recordings are shown at once.
            </li>
            <li>
              <strong className="text-primary font-medium">
                Timeline Gallery
              </strong>{" "}
              — streamline parsing through recordings via a scrollable,
              hover-driven timeline of spectrograms.
            </li>
            <li>
              <strong className="text-primary font-medium">Tooltips</strong> —
              reduce friction for novice users without strong technical or
              scientific backgrounds.
            </li>
            <li>
              <strong className="text-primary font-medium">
                Spotlight Search
              </strong>{" "}
              — minimize cognitive load for users focused on a narrow set of
              tasks who don&apos;t need the full feature surface.
            </li>
          </ul>
          <p className="mt-4">
            These ideas were developed into low-fidelity prototypes and tested
            with three users over Zoom.
          </p>
        </ContentBlock>
        <ImageBlock
          src={[`${IMG}/lofi1.png`, `${IMG}/lofi2.png`]}
          alt={[
            "Low-fidelity prototype exploring filtering and sliding panels",
            "Low-fidelity prototype exploring the timeline gallery and spectrogram tools",
          ]}
          caption="Low-fidelity prototypes that carried each idea into testable interactions"
          width="115%"
        />
        <ContentBlock heading="What the Lo-Fi Round Surfaced">
          <p>
            Direct user feedback was essential — several promising concepts
            failed to land, and the strongest features turned out to be the most
            familiar. The clearest signals shaped what we carried into high
            fidelity.
          </p>
        </ContentBlock>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-3 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <span className="text-label-sm font-label font-medium uppercase tracking-label text-brand-primary-muted">
              What Worked
            </span>
            <ul className="list-disc pl-5 space-y-2 text-body leading-body text-secondary">
              <li>Strong demand for more filtering and sorting options</li>
              <li>The sliding panel offered welcome flexibility</li>
              <li>Excitement around contrast and color theme controls</li>
              <li>Quick-flip arrows could meaningfully speed up workflows</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <span className="text-label-sm font-label font-medium uppercase tracking-label text-muted">
              What Didn&apos;t Work
            </span>
            <ul className="list-disc pl-5 space-y-2 text-body leading-body text-secondary">
              <li>
                Users were unfamiliar with the timeline&apos;s hover
                interactions
              </li>
              <li>No buy-in for the spotlight search</li>
              <li>Preference for intuitive UI over leaning on tooltips</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <span className="text-label-sm font-label font-medium uppercase tracking-label text-muted">
              What to Improve
            </span>
            <ul className="list-disc pl-5 space-y-2 text-body leading-body text-secondary">
              <li>
                Move the sliding panel to the bottom for easier navigation
              </li>
              <li>Make filter and sort controls more visible</li>
              <li>Lean into visual engagement and customization</li>
            </ul>
          </div>
        </div>
      </SectionBlock>

      {/* ——— Design ——— Three key design moves carry the final
          solution. Each move connects a problem from the discovery
          findings to a concrete decision and the principle behind it. */}
      <SectionBlock id="design" label="Design" title="Finalizing the Solution">
        <ContentBlock>
          <p>
            Based on testing feedback and desirability discussions with users,
            the team narrowed the design around three core features. The final
            prototype was refined through two further moderated usability tests.
          </p>
        </ContentBlock>
        <ImageBlock
          src={`${IMG}/arbimon_figma.png`}
          alt="High-fidelity Figma overview of the redesigned Arbimon Visualizer"
          caption="The team produced interactive high-fidelity prototypes for the core feature sets tested and validated with users"
          width="115%"
        />

        {/* Move 1: Filters and Sorting */}
        <DesignMove
          title="From Manual Scanning → Filtered Recording Discovery"
          problem="Researchers had to manually parse through hundreds of recordings to find data-rich ones for the ML pipeline, with very few tools to narrow the field."
          decision="Added a dropdown of filters across time, species, contributors, and annotations, plus a sort option using similar metrics. Testing surfaced an additional hour-by-hour filter need to isolate species active at specific times."
          impact="Reduced the time required to extract relevant data from large recording batches and acknowledged that filter variety is fundamentally use-case dependent — the system had to flex with the workflow, not the other way around."
        />
        <ImageBlock
          src={`${IMG}/filters.png`}
          alt="Filters and sorting controls in the redesigned Visualizer"
          caption="Filtering and sorting consolidated into a single, scannable control surface"
          width="45%"
        />

        {/* Move 2: Expandable Gallery */}
        <DesignMove
          title="From Fixed Layout → Expandable Spectrogram Gallery"
          problem="The original interface forced users into one rigid layout that didn't fit different workflows — skimming many recordings vs. focusing on one demanded different views."
          decision="Made the spectrogram gallery resizable so users can show more or fewer recordings on demand: enlarge to skim quickly, minimize to focus on the recording at hand."
          impact="Gave each persona — from advanced scientist to novice enthusiast — control over information density without forcing a one-size-fits-all interface."
        />
        <ImageBlock
          src={`${IMG}/gallery.png`}
          alt="Expandable spectrogram gallery showing multiple recordings"
          caption="The expandable gallery lets each persona dial in their preferred level of density"
          width="115%"
        />

        {/* Move 3: Interactive Spectrogram */}
        <DesignMove
          title="From Static Spectrograms → Customizable Analysis Workspace"
          problem="Spectrogram analysis is inherently visual, but the original gave users no way to adjust how they saw the data — limiting both efficiency and accessibility for users with visual impairments."
          decision="Equipped selected recordings with a suite of analysis tools: optional color themes, quick-flip arrows for rapid navigation between recordings, and frequency + contrast sliders for focusing on specific waveform regions."
          impact="Let users stay visually engaged with dense data, sped up consecutive-recording review, and addressed accessibility needs we initially underestimated — without altering the underlying analytical model."
        />
        <ImageBlock
          src={`${IMG}/hifi1.png`}
          alt="Interactive spectrogram with color themes, contrast controls, and quick-flip navigation"
          caption="The interactive spectrogram window — color, contrast, and navigation controls in one workspace"
          width="115%"
        />
      </SectionBlock>

      {/* ——— Reflection ——— */}
      <ReflectionSection
        id="reflection"
        intro="Redesigning a tool that researchers already trusted meant balancing ambition against familiarity at every step."
        reflections={[
          {
            title: "Be Innovative but Practical.",
            content:
              "As with any redesign, it's important to consider a broad range of options — from small fixes targeting pressing issues to large-scale revamps that overhaul existing paradigms. The best solutions usually live in the middle. The challenge is finding the right balance between introducing new ways of interacting with the interface and respecting the familiarity and trust users have built with the original.",
          },
          {
            title: "Accessibility Is a First-Class Concern.",
            content:
              "Given the wide range of users on the platform, we have an obligation to design for greater accessibility and inclusiveness. We were excited about restructuring how users searched recordings via a scrollable timeline, but the horizontal scrolling and hover interactions weren't accessible across devices. And because spectrogram analysis is so visual, we made a deliberate effort to support users with visual impairments through contrast sliders and customizable spectrogram color themes.",
          },
        ]}
      />

      {/* ——— Next Case / Navigation ——— */}
      <NextCaseNav
        nextSlug="amplifi"
        nextTitle="Helping Households Take Control of Their Energy Costs"
      />
    </CaseStudyPage>
  );
}
