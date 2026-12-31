export interface SquadAgent {
  id: string;
  name: string;
  line: string;
}

export interface SquadContent {
  previousLabel: string;
  nextLabel: string;
  agents: SquadAgent[];
}

export const squad: SquadContent = {
  previousLabel: "Previous agent",
  nextLabel: "Next agent",
  agents: [
    {
      id: "orchestrator",
      name: "Orchestrator",
      line: "Routes every request and decides which agents get to move, in what order, and when the work pauses for human intervention",
    },
    {
      id: "storyteller",
      name: "Storyteller",
      line: "Maps out who we build for and what they need before anything is drawn",
    },
    {
      id: "influencer",
      name: "Influencer",
      line: "Knows which proven patterns from other products are worth applying, and where",
    },
    {
      id: "inventor",
      name: "Inventor",
      line: "Turns one problem into several distinct directions, each answering the design question differently",
    },
    {
      id: "composer",
      name: "Composer",
      line: "Turns researched and pressure tested designs into production UI from the product's own components",
    },
    {
      id: "animator",
      name: "Animator",
      line: "Decides how motion and microinteractions can lift a product's appeal and, ultimately, its usability",
    },
    {
      id: "warden",
      name: "Warden",
      line: "Holds every build to the shared design language and blocks anything that drifts from going through",
    },
    {
      id: "inspector",
      name: "Inspector",
      line: "Walks the running product like a user and reports what feels off",
    },
    {
      id: "polisher",
      name: "Polisher",
      line: "Brings the visual polish and creative touches that make a screen feel finished and cohesive",
    },
    {
      id: "architect",
      name: "Architect",
      line: "Owns the design foundations every other agent builds on",
    },
    {
      id: "student",
      name: "Student",
      line: "Remembers corrections, so over time the work drifts less toward the default and more toward the designer's taste",
    },
  ],
};

export function agentImageSrc(id: string): string {
  return `/image/case-studies/agentic-harness/agents/${id}.png`;
}

const IMAGE_ROOT = "/image/case-studies/agentic-harness";

export interface BeatVisual {
  src: string;
  alt: string;
}

// A passage is split at sentence ends so the layout can set its parts at
// different sizes. A pull line is the passage's last sentence, never a repeat.
export interface Passage {
  lead: string;
  /** One string per paragraph when a passage needs a break. */
  body?: string | string[];
}

export interface PulledPassage extends Passage {
  pull: string;
}

export interface BeatContent<P extends Passage = Passage> {
  passage: P;
  visual?: BeatVisual;
}

// Exactly two paragraphs: each is set beside its own image.
export interface CanvasContent {
  passage: { lead: string; body: [string, string] };
  before: BeatVisual;
  after: BeatVisual;
}

export interface LoopVisual {
  poster: string;
  mp4: string;
  alt: string;
}

export interface BeatsContent {
  hero: { thesis: string; standfirst: string; splashSrc: string };
  canvas: CanvasContent;
  speed: BeatContent<PulledPassage>;
  consistency: BeatContent;
  lineup: { statement: string; turn: string };
  sight: { passage: Passage; visual: LoopVisual };
  exit: { closing: string; nextSlug: string; nextTitle: string };
}

export const beats: BeatsContent = {
  hero: {
    thesis:
      "Design at the speed of thought. Products at the speed of judgment.",
    standfirst:
      "Rethinking the role of a product designer in the age of agentic AI",
    splashSrc: `${IMAGE_ROOT}/harness-run.webp`,
  },
  canvas: {
    passage: {
      lead: "The prototype was always just an elaborate approximation.",
      body: [
        "While sketches and mockups let us test an idea before committing engineering time, they demanded considerable labor of their own. To make ideas believable, we often needed dozens of frames to bring just a handful of flows to life. Engineers then rebuilt the design from scratch, and the prototype remained only a reference.",
        "Today's tooling makes the collaboration between design and engineering seamless for designers with technical depth. They can work in code directly, and go further by building the tools that effectively turn code itself into a canvas. The path from idea to product collapses into a single turbocharged environment.",
      ],
    },
    before: {
      src: `${IMAGE_ROOT}/canvas-before.webp`,
      alt: "A design canvas crowded with dozens of linked prototype frames, blurred.",
    },
    after: {
      src: `${IMAGE_ROOT}/canvas-after.webp`,
      alt: "A live product screen with design notes pinned to its components and a layout panel open on one card.",
    },
  },
  speed: {
    passage: {
      lead: "Choice puts a premium on taste.",
      body: "Put AI to work on that canvas and exploring an idea takes a fraction of the effort it once did. Multiple concepts can now be pursued and compared at full fidelity in a single morning. Each answers the brief in its own way, and the designer's work lies in tracing those answers back to what users need from this product, keeping the decisions that serve those needs and letting the rest go.",
      pull: "Options are cheap now. Choosing well is not.",
    },
    visual: {
      src: `${IMAGE_ROOT}/speed-directions-cards.webp`,
      alt: "Three versions of the same exception feed side by side, each giving confirmed and inferred items a different weight, with two small cards listing its advantages and disadvantages.",
    },
  },
  consistency: {
    passage: {
      lead: "Speed without a shared language invites drift.",
      body: "Pursuing many concepts at once only works if each option remains a recognizable extension of the same product. A design system kept in code, cataloged in Storybook, mirrored in Figma and written down rule by rule gives designers, engineers and agents the same reference, and the product stays recognizably one product.",
    },
    visual: {
      src: `${IMAGE_ROOT}/consistency-stack-v3.webp`,
      alt: "An exploded stack of four layers: a live product screen, its components, its color and type tokens, and its written design rules, with a thread tracing one AI tag through every layer. Beside each layer sits a small screenshot of where it lives: the running app, Storybook and Figma, the token file and Figma variables, and the design document.",
    },
  },
  lineup: {
    statement:
      "A shared foundation also allows the craft to be divided and delegated among specialist agents.",
    turn: "Every agent owns a part. Only the designer owns the whole.",
  },
  sight: {
    passage: {
      lead: "Delegation happens in plain sight.",
      body: "Delegating does not remove the choices. It multiplies them, and keeping each one visible as it is made changes what a designer spends their time on. Less of it goes into producing each piece, and more into following how the pieces come together and deciding which of them belong in the product.",
    },
    visual: {
      poster: `${IMAGE_ROOT}/harness-network-poster.webp`,
      mp4: `${IMAGE_ROOT}/harness-network.mp4`,
      alt: "A network of agents drawn as spheres. A few at a time take shape as figures while they work, then return to spheres.",
    },
  },
  exit: {
    closing:
      "However the work is divided and however quickly it returns, what finally reaches people is decided by someone who knows what good looks like.",
    nextSlug: "flight-ops",
    nextTitle: "From Reactive Fixes to End-to-End Optimization",
  },
};
