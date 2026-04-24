/**
 * InsightsCaseStudy
 *
 * Purpose:
 * Full case study deep-dive for the Education Perfect Insights 2.0 redesign.
 * Re-frames the project through the "Atmospheric Narrative" template —
 * leading with outcome, framing a sharp problem, showing structured thinking,
 * and tying decisions to impact.
 *
 * Responsibilities:
 * - Compose the case study narrative using reusable template components
 * - Present the Insights redesign story: context → discovery → approach →
 *   key design moves → validation → reflection
 *
 * Data sources:
 * - Static content and image paths from /image/case-studies/insights/
 *
 * UX notes:
 * - Images are loaded from the old portfolio's asset set, copied into the
 *   new project's public directory.
 * - The narrative is restructured from the original chronological format
 *   into the template's outcome-first, decision-driven structure.
 *
 * Domain notes:
 * - Education Perfect is an EdTech scale-up in Australia & New Zealand.
 * - "Insights" is EP's analytics product for educators to monitor student
 *   engagement, learning progress, and assessment performance.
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

const IMG = "/image/case-studies/insights";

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
  { id: "structure", label: "Structure" },
  { id: "design", label: "Design" },
  { id: "impact", label: "Impact" },
  { id: "reflection", label: "Reflection" },
];

export default function InsightsCaseStudy() {
  const { data: casePreview } = useCasePreview("insights");

  return (
    <CaseStudyPage toc={TOC_SECTIONS} revealTocAfterId="hero">
      {/* ——— Hero ——— Cinematic backdrop. Title + subtitle only — all
          credits and impact metrics live in the Overview section below
          so the hero stays focused. */}
      <HeroSection
        id="hero"
        title={
          casePreview?.title ||
          "Redesigning Learning Analytics for Decisive Teaching"
        }
        subtitle={
          casePreview?.caseSummary ||
          "Transforming fragmented student data into clear, actionable signals for educators"
        }
        heroBackdrop="/image/case-mockup/insights.png"
        heroBackdropAlt="Education Perfect Insights 2.0 — analytics dashboard for educators"
      />

      {/* ——— Overview ——— Role, timeline, team, and headline impact —
          isolated from the hero so recruiters get the highest-signal
          answers up front in one scannable block. */}
      <OverviewSection
        id="overview"
        role="Product Designer"
        meta={[
          { label: "Timeline", value: "8 Weeks" },
          { label: "Domain", value: "EdTech / Analytics" },
          { label: "Team", value: "PM + Data Engineer" },
        ]}
        impact={[
          { value: "~90%", label: "Task Success" },
          { value: "7.5/10", label: "User Satisfaction" },
          { value: "3→1", label: "User Groups Simplified" },
        ]}
      />

      {/* ——— 2. Context Snapshot ——— */}
      <SectionBlock id="context" label="Context" title="Learning Down Under">
        <ContentBlock>
          <p>
            Education Perfect (EP) is an edtech scale-up based in Australia
            &amp; New Zealand. offering a digital learning platform with an
            integrated learning management system. As a summer intern at EP, I
            partnered with a PM and a data engineer to redesign Insights —
            EP&apos;s analytics product used by educators to monitor engagement,
            learning progress, and assessment performance.
          </p>
        </ContentBlock>
        <TwoColumn>
          <ContentBlock heading="The Problem">
            <p>
              Educators need to interpret student performance across multiple
              dimensions: engagement, learning, and assessment. However, the
              existing interface merely exposed data without structure or
              prioritization. As a result, critical signals were buried beneath
              dense tables and inflexible views, forcing teachers to manually
              piece together information to gather insights and make decisions.
            </p>
          </ContentBlock>
          <ContentBlock heading="The Objective">
            <p>
              Redesign EP Insights into a fleixble, teachers-first experience
              that enables educators to quickly identify learning gaps, adapt
              instruction, and act with confidence. Integrate with EP&apos;s
              updated design system for a cohesive experience.
            </p>
          </ContentBlock>
        </TwoColumn>
      </SectionBlock>

      {/* ——— 3. The Challenge ——— */}
      <SectionBlock
        id="challenge"
        label="Challenge"
        title="Three Audiences, One Interface"
      >
        <ContentBlock>
          <p>
            Insights served three distinct user groups — teachers, school
            administrators, and internal EP staff — each requiring different
            datasets on a single interface. This led to overcrowding that
            diluted the value for everyone. School admins and internal staff
            relied more on ad hoc reporting than Insights, and with plans to
            develop a separate admin panel, the PM and I decided to reprioritize
            Insights as a teachers-first product.
          </p>
        </ContentBlock>
        <ImageBlock
          src={`${IMG}/insights_before.png`}
          alt="Original Insights interface before redesign"
          caption="The original interface tried to serve all user groups simultaneously"
        />
      </SectionBlock>

      {/* ——— 4. Approach ——— */}
      <SectionBlock
        id="approach"
        label="Approach"
        title="Understanding the Ecosystem"
      >
        <ContentBlock>
          <p>
            Before touching any designs, I conducted internal research to
            understand how users interacted with Insights and the underlying
            datasets. I spoke with key stakeholders across departments to
            contextualize the product within current and future business goals.
          </p>
        </ContentBlock>
        <TwoColumn>
          <ContentBlock heading="Interviewee Roles">
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Operations</li>
              <li>Product Ops</li>
              <li>Product Marketing</li>
              <li>Sales &amp; Customer Success</li>
              <li>Business Development</li>
              <li>Data Engineering</li>
              <li>Teacher Consultant</li>
            </ul>
          </ContentBlock>
          <ContentBlock heading="Key Takeaways">
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                EP needs to more clearly show school leaders that using the
                product leads to tangible improvements in learning.
              </li>
              <li>
                Generalizability across regions is critical as EP expands into
                new geographic markets.
              </li>
              <li>
                Keep designs simple — don&apos;t burden teachers with additional
                cognitive load to manage their data.
              </li>
              <li>
                Language and visualizations have outsized impact on
                interpretability (e.g. &quot;mark&quot; and &quot;grade&quot;
                are not interchangeable).
              </li>
            </ol>
          </ContentBlock>
        </TwoColumn>
        <ImageBlock
          src={`${IMG}/reporting.png`}
          alt="Map of reporting research across stakeholder domains"
        />
        <ContentBlock heading="Defining the User">
          <p>
            With admin and internal users deprioritized, I mapped the remaining
            teacher personas to understand how educators interact with student
            data across different contexts and class sizes.
          </p>
        </ContentBlock>
        <ImageBlock
          src={`${IMG}/personas.png`}
          alt="User persona cards for teacher archetypes"
        />
      </SectionBlock>

      {/* ——— 5. System Thinking: Information Architecture ——— */}
      <SectionBlock
        id="structure"
        label="Structure"
        title="A Simpler Information Architecture"
      >
        <ContentBlock>
          <p>
            With users clearly defined, the next step was organizing data so
            teachers could quickly reach whatever was relevant for any task. The
            revised information architecture divides Insights into three
            distinct categories from the available data.
          </p>
        </ContentBlock>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <h4 className="text-title font-semibold text-primary">
              Engagement
            </h4>
            <p className="text-body leading-body text-secondary">
              High-level data on the extent students are engaging with assigned
              content
            </p>
          </div>
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <h4 className="text-title font-semibold text-primary">Learning</h4>
            <p className="text-body leading-body text-secondary">
              Student progress within assigned units and lessons with accuracy
              scores upon completion
            </p>
          </div>
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <h4 className="text-title font-semibold text-primary">
              Assessment
            </h4>
            <p className="text-body leading-body text-secondary">
              Examination scores from each student across classes
            </p>
          </div>
        </div>
        <ImageBlock
          src={`${IMG}/infoarch.png`}
          alt="Revised information architecture diagram"
          caption="The new IA organizes data around teacher workflows, not system structure"
        />
      </SectionBlock>

      {/* ——— 6. Key Design Moves ——— */}
      <SectionBlock id="design" label="Design" title="Key Design Moves">
        <ContentBlock>
          <p>
            Following the new information architecture, I iterated on prototypes
            in Figma. Data was carefully organized into distinct tabs and tables
            with filtering capabilities for more intuitive navigation.
          </p>
        </ContentBlock>

        {/* Move 1: Graph Toggling */}
        <DesignMove
          title="From Raw Metrics → Meaningful Trend Context"
          problem="The existing graph only showed 'hours online' alongside raw metrics like activities and questions answered — data users found neither meaningful nor actionable."
          decision="Replaced the graph with four curated variables (logins, time spent, tasks completed, assessments completed) using a single-toggle interface. Added percentage change from the previous period with on-hover tooltips explaining the reference window."
          impact="Single-toggle tested significantly better than multi-select. Teachers could spot trends at a glance rather than constructing comparisons manually."
        />
        <ImageBlock
          src={[`${IMG}/engagement_before.png`, `${IMG}/engagement_tab.gif`]}
          alt={[
            "Engagement tab before redesign",
            "Engagement tab after redesign with graph toggling",
          ]}
          caption="Before (left) vs. after — the redesigned engagement graph with toggle controls"
        />

        {/* Move 2: Class Table */}
        <DesignMove
          title="Layered Data with Collapsible Detail"
          problem="The engagement table displayed all metrics at once with no way to adjust granularity, making it hard for teachers to quickly compare across classes."
          decision="Made the table collapsible with two layers: collapsed view shows platform and content engagement across classes with column averages; expanded view reveals raw totals for identifying individual unengaged students."
          impact="Teachers could scan class-level patterns in the collapsed view and drill into specifics only when needed, reducing cognitive load for the most common task."
        />
        <ImageBlock
          src={`${IMG}/Engagement_table.gif`}
          alt="Collapsible engagement table interaction"
          caption="Collapsible layers let teachers choose their level of detail"
        />

        {/* Move 3: Learning Tab */}
        <DesignMove
          title="From Nested Accordions → Unit-Based Columns"
          problem="Nested accordions for task data avoided horizontal scrolling but created too many dropdown layers, making large datasets unreadable. Green progress bars were also misinterpreted by users."
          decision="Replaced accordions with unit-based columns using segmented progress bars for contained lessons. Progress bars shifted to a neutral blue with low accuracy highlighted in red. Expanding a unit shows individual lesson detail."
          impact="The flat column structure was immediately more scannable. Neutral colors removed false confidence signals, and red highlights drew attention where it was actually needed."
        />
        <ImageBlock
          src={[`${IMG}/learning1.png`, `${IMG}/learning_tab.gif`]}
          alt={[
            "Early learning tab with nested accordions",
            "Final learning tab with unit-based columns",
          ]}
          caption="Iteration from nested accordions (left) to unit-based columns (right)"
          width="120%"
        />

        {/* Move 4: Assessment Tab */}
        <DesignMove
          title="Simple Gradebook with Growth Focus"
          problem="Teachers cared more about growth across assessments than individual scores, but the interface had no way to compare performance over time."
          decision="Adopted a simple gradebook-style layout without score color-coding. Built a pairwise comparison tool leveraging EP's pre/post-test feature — when discovery rates tested low, created an alternative showing pairwise assessments together by default."
          impact="The minimal gradebook reduced noise. Surfacing pairwise comparisons by default increased feature discovery and aligned with how teachers actually think about growth."
        />
        <ImageBlock
          src={`${IMG}/assessment1.png`}
          alt="Assessment gradebook design"
          caption="Clean gradebook layout prioritizing growth patterns over individual scores"
        />
        <ImageBlock
          src={[`${IMG}/assessment1.gif`, `${IMG}/assessment3.png`]}
          alt={[
            "Pairwise comparison interaction",
            "Alternative gradebook with default pairwise view",
          ]}
          caption="Original click-to-compare (left) vs. default pairwise layout (right) after testing"
        />
      </SectionBlock>

      {/* ——— 7. Impact ——— */}
      <SectionBlock id="impact" label="Impact" title="Validating with Users">
        <ContentBlock>
          <p>
            Early design sprints concluded with live usability testing with
            internal users, uncovering bugs and refining data presentation. The
            final prototype was deployed on Maze for unmoderated testing where
            users completed tasks and answered survey questions on dataset
            usefulness and accessibility.
          </p>
        </ContentBlock>
        <ImageBlock
          src={`${IMG}/testing_results.png`}
          alt="Maze testing results overview"
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <span className="text-2xl font-semibold bg-gradient-to-r from-brand-secondary to-brand-primary-muted bg-clip-text text-transparent">
              ~90%
            </span>
            <p className="text-body leading-body text-secondary">
              Task success rate — most errors stemmed from unclear
              microinteractions addressed with alternative designs
            </p>
          </div>
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <span className="text-2xl font-semibold bg-gradient-to-r from-brand-secondary to-brand-primary-muted bg-clip-text text-transparent">
              7.5/10
            </span>
            <p className="text-body leading-body text-secondary">
              Average satisfaction score — most users preferred the redesigned
              experience over the current interface
            </p>
          </div>
          <div className="flex flex-col gap-2 p-5 lg:p-6 border border-stroke rounded-xl bg-surface-1/30">
            <span className="text-2xl font-semibold bg-gradient-to-r from-brand-secondary to-brand-primary-muted bg-clip-text text-transparent">
              Full Handoff
            </span>
            <p className="text-body leading-body text-secondary">
              Research artifacts and Figma prototypes thoroughly annotated with
              design justifications for the engineering team
            </p>
          </div>
        </div>
        <ImageBlock
          src={`${IMG}/documentation.png`}
          alt="Annotated design handoff documentation"
          caption="Annotated research artifacts and Figma prototypes for engineering handoff"
        />
      </SectionBlock>

      {/* ——— 8. Reflection ——— */}
      <ReflectionSection
        id="reflection"
        reflections={[
          {
            title: "Validate. Validate. Validate.",
            content:
              "Data visualization requires careful validation of every UI element. Even small wording changes can greatly impact users' interpretation of data. With many datasets but limited screen space, selecting the most valuable information was challenging and required direct user feedback to ensure relevance.",
          },
          {
            title: "Don't Design in a Vacuum.",
            content:
              "Working in a scale-up with many teams advancing their own projects, I had to consider how my designs impacted others and vice versa. Maintaining close contact with stakeholders across departments was essential to ensure alignment. I adapted designs to account for a restructured curriculum, expansion into the Canadian market, and the release of Insights Pro.",
          },
          {
            title: "Keep It Simple, Stupid.",
            content:
              "Complexity doesn't always translate to better usability. For the Insights redesign, simplicity proved key. Users were accustomed to the old interface, so changes needed to be necessary yet familiar. With large amounts of data, quick and efficient interactions were essential to help users access information rapidly.",
          },
        ]}
      />

      {/* ——— 9. Next Case / Navigation ——— */}
      <NextCaseNav
        nextSlug="arbimon"
        nextTitle="Streamlining Bioacoustic Discovery for Conservation Researchers"
      />
    </CaseStudyPage>
  );
}
