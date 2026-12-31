/**
 * CaseStudyRoute
 *
 * Purpose:
 * Dynamic route handler for individual case study deep-dive pages.
 * Maps URL slugs to their corresponding case study components.
 *
 * Responsibilities:
 * - Resolve the slug parameter from the URL
 * - Render the matching case study component
 * - Show a 404-style fallback for unknown slugs
 *
 * Data sources:
 * - URL params (slug)
 * - Static registry of case study components
 *
 * UX notes:
 * - Uses client-side rendering to maintain the framer-motion animation
 *   ecosystem shared with the rest of the portfolio.
 */

"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import InsightsCaseStudy from "./insights";
import FlightOpsCaseStudy from "./flight-ops";
import OffshoreLogisticsCaseStudy from "./offshore-logistics";
import ArbimonCaseStudy from "./arbimon";
import AmplifiCaseStudy from "./amplifi";
import AgenticHarnessCaseStudy from "./agentic-harness";

/**
 * Registry mapping URL slugs to case study components.
 *
 * Why:
 * A static map keeps routing explicit and avoids dynamic imports that
 * would complicate the client-side animation handoff. New case studies
 * are added here as they are built.
 */
const CASE_STUDIES: Record<string, React.ComponentType> = {
  insights: InsightsCaseStudy,
  "flight-ops": FlightOpsCaseStudy,
  "offshore-logistics": OffshoreLogisticsCaseStudy,
  arbimon: ArbimonCaseStudy,
  amplifi: AmplifiCaseStudy,
  "agentic-harness": AgenticHarnessCaseStudy,
};

export default function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const CaseStudy = CASE_STUDIES[slug];

  if (!CaseStudy) {
    notFound();
  }

  return <CaseStudy />;
}
