import usePageTitle from "../../hooks/usePageTitle";
import usePreload from "../../hooks/usePreload";
import {
  Accent,
  Banner,
  Body,
  Bullets,
  Callout,
  Cards,
  Carousel,
  CaseStudy,
  Columns,
  Group,
  Media,
  Options,
  Prompts,
  Section,
  Subheading,
  Titled,
} from "../../features/case-study";
import type { ImageSource, VideoSource } from "../../types/media";

// Assets

import cover from "../../assets/optimized/cuapts-cover.webp";
import coverVideo from "../../assets/case-studies/cuapts/cover.mp4";
import aiPage from "../../assets/optimized/cuapts-ai-page-v1.webp";
import modeSwitch from "../../assets/case-studies/cuapts/mode-switch.mp4";
import modeSwitchPoster from "../../assets/optimized/cuapts-mode-switch-poster.webp";
import listingGrid from "../../assets/optimized/cuapts-answer-grid.webp";
import textAnswer from "../../assets/optimized/cuapts-answer-text.webp";
import composedAnswer from "../../assets/optimized/cuapts-answer-modular.webp";
import listingCards from "../../assets/optimized/cuapts-component-listing-cards.webp";
import accordionTable from "../../assets/optimized/cuapts-component-accordion-table.webp";
import inlineQuotes from "../../assets/optimized/cuapts-component-inline-quotes.webp";
import results from "../../assets/case-studies/cuapts/results.mp4";
import resultsPoster from "../../assets/optimized/cuapts-results-poster.webp";
import logoClaude from "../../assets/case-studies/cuapts/logos/claude.svg";
import logoChatgpt from "../../assets/case-studies/cuapts/logos/openai.svg";
import logoPerplexity from "../../assets/case-studies/cuapts/logos/perplexity.svg";
import logoGoogle from "../../assets/case-studies/cuapts/logos/google.svg";

import bannerOverview from "../../assets/optimized/cuapts-banner-overview.webp";
import bannerProblem from "../../assets/optimized/cuapts-banner-problem.webp";
import bannerResearch from "../../assets/optimized/cuapts-banner-research.webp";
import bannerDecision from "../../assets/optimized/cuapts-banner-decision.webp";
import bannerSolution from "../../assets/optimized/cuapts-banner-solution.webp";

// Media

const BANNER_OVERVIEW: ImageSource = {
  src: bannerOverview,
  alt: "Overview: Find your next place at Cornell, described in your own words",
  width: 1572,
  height: 511,
};

const BANNER_PROBLEM: ImageSource = {
  src: bannerProblem,
  alt: "Problem: The housing search is overwhelming",
  width: 1572,
  height: 511,
};

const BANNER_RESEARCH: ImageSource = {
  src: bannerResearch,
  alt: "Market Research: Learning from existing AI products",
  width: 1572,
  height: 511,
};

const BANNER_DECISION: ImageSource = {
  src: bannerDecision,
  alt: "Key Decision: How should AI search differ from normal search?",
  width: 1572,
  height: 511,
};

const BANNER_SOLUTION: ImageSource = {
  src: bannerSolution,
  alt: "Solution: Let AI build the answer",
  width: 1572,
  height: 511,
};

const COVER: ImageSource = {
  src: cover,
  alt: "CUApts LLM Search",
  width: 1572,
  height: 885,
};

const AI_PAGE: ImageSource = {
  src: aiPage,
  alt: "A separate AI search page with its own headline, listing cards and a map",
  width: 1600,
  height: 1000,
};

const MODE_SWITCH: VideoSource = {
  src: modeSwitch,
  poster: modeSwitchPoster,
  label: "The CUApts home page switching into AI search",
  width: 1440,
  height: 900,
};

const LISTING_GRID: ImageSource = {
  src: listingGrid,
  alt: "AI search results shown as a grid of listing cards",
  width: 1143,
  height: 936,
};

const TEXT_ANSWER: ImageSource = {
  src: textAnswer,
  alt: "AI search results shown as a plain-text answer",
  width: 1143,
  height: 936,
};

const COMPOSED_ANSWER: ImageSource = {
  src: composedAnswer,
  alt: "AI search results pairing a short explanation with listing cards",
  width: 1572,
  height: 980,
};

const LISTING_CARDS: ImageSource = {
  src: listingCards,
  alt: "Three listing cards under a short explanation",
  width: 1476,
  height: 706,
};

const ACCORDION_TABLE: ImageSource = {
  src: accordionTable,
  alt: "A table of properties with estimated price and key features",
  width: 1476,
  height: 727,
};

const INLINE_QUOTES: ImageSource = {
  src: inlineQuotes,
  alt: "Neighborhood summaries, each with a link to search that area",
  width: 1476,
  height: 714,
};

const RESULTS: VideoSource = {
  src: results,
  poster: resultsPoster,
  label: "AI search results for 4-person rentals close to West Campus",
  width: 1440,
  height: 900,
};

// Content

const FIRST_SCREEN = [COVER.src];

const PROMPTS = [
  "4-person rentals close to West Campus",
  "Small studio apartment under $3000",
  "Cheapest studio near Statler",
  "2 bedroom in Collegetown under $1.5K",
];

const META = [
  { label: "Team", lines: ["Cornell DTI · CUApts"] },
  { label: "Role", lines: ["Product Designer"] },
  { label: "Timeline", lines: ["April-May 2026"] },
  { label: "Tools & Skills", lines: ["Figma", "Market Research", "LLM UI/UX"] },
];

// Page

export default function CuApts() {
  const ready = usePreload(FIRST_SCREEN);

  usePageTitle("CUApts");

  if (!ready) return <div className="site-shell-pending" />;

  return (
    <CaseStudy
      slug="cuapts"
      title="Helping college students navigate housing with AI"
      cover={COVER}
      video={coverVideo}
      meta={META}
    >
      <Section
        label="Overview"
        title={
          <>
            Find your next place at Cornell, described in{" "}
            <Accent>your own words</Accent>.
          </>
        }
        banner={BANNER_OVERVIEW}
      >
        <Prompts
          label="Try asking:"
          prompts={PROMPTS}
        />
        <Body>
          <p>
            <a
              className="study-link"
              href="https://www.cuapts.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              CUApts
            </a>{" "}
            is a Cornell DTI product that helps students find off-campus housing
            through reviews from fellow Cornellians.
          </p>
          <p>
            I designed its AI search: students describe what they want in
            natural language, and CUApts returns a structured answer (top picks,
            budget comparisons, or apartments by neighborhood) tailored to the
            request.
          </p>
        </Body>
        <Group>
          <Banner image={BANNER_PROBLEM} />
          <h3 className="study-heading">
            Problem: the housing search is <Accent>overwhelming</Accent>
          </h3>
          <Body>
            <p>
              First-time renters face endless listings and competing priorities.
              Stacking filters or searching by address adds friction instead of
              reducing it.
            </p>
          </Body>
          <Callout label="How might we...">
            Help users navigate <Accent>complex constraints</Accent> and
            preferences to find the best apartments for them?
          </Callout>
        </Group>
      </Section>
      <Section
        label="Market Research"
        title="Learning from existing AI search products"
        banner={BANNER_RESEARCH}
      >
        <Body>
          <p>
            AI search is new enough that its UX conventions are still forming,
            so I ran a competitive analysis of how leading AI products onboard
            users and structure their responses.
          </p>
        </Body>
        <Cards
          items={[
            {
              title: "Claude",
              logo: logoClaude,
              text: "Builds graphs, tables, and other “artifacts” inline to make responses easier to scan than text alone.",
            },
            {
              title: "ChatGPT",
              logo: logoChatgpt,
              text: "Suggested prompts below the input show users what to ask, lowering the learning curve.",
            },
            {
              title: "Perplexity",
              logo: logoPerplexity,
              text: "Search modes switch inside the same input so users never leave the page.",
            },
          ]}
        />
        <Titled title="What do they have in common?">
          <Bullets
            items={[
              "Sectioned responses for scannability",
              "Open-ended input, so users ask in natural language",
              "A glow motif that signals AI",
            ]}
          />
        </Titled>
        <Group>
          <Subheading logo={logoGoogle}>
            User Flow Deep Dive: Google AI Mode
          </Subheading>
          <Columns
            level={4}
            items={[
              {
                title: "1: Enter",
                text: 'Open "AI Mode" from the default search bar and ask AI in a standard open-question format.',
              },
              {
                title: "2: Digest",
                text: "Response structured by category, including breakdowns based on the user’s request.",
              },
              {
                title: "3: Explore",
                text: "Links to relevant pages for further research.",
              },
            ]}
          />
        </Group>
      </Section>
      <Section
        label="Prototyping"
        title="Applying research insights"
      >
        <Body>
          <p>
            Following those patterns, I added a glowing outline to the search
            bar with rotating example prompts such as “studio near campus under
            $900.” Google’s AI Mode opens on a separate page, but I wanted a
            more seamless entry point.
          </p>
        </Body>
        <Titled title="Refining the entry point’s user flow:">
          <Options
            items={[
              {
                title: "Separate AI page",
                media: AI_PAGE,
                pros: ["A dedicated space for AI search"],
                cons: [
                  "Two search pages are redundant and add cognitive load",
                  "Harder to return to manual search",
                ],
              },
              {
                title: "Same-page mode switch",
                media: MODE_SWITCH,
                final: true,
                pros: [
                  'Kept the "Search with AI" button (standard among AI search)',
                  "The button changes the header, so users stay on the same page",
                  "One click back to manual search",
                ],
              },
            ]}
          />
        </Titled>
      </Section>
      <Section
        label="Key Decision"
        title="Key Decision: How should AI search differ from normal search?"
        banner={BANNER_DECISION}
      >
        <Columns
          items={[
            {
              title: "Problem: Unhelpful Results",
              text: "Students search with several constraints at once: roommates, distance to campus, budget. A plain grid of results doesn’t show how each apartment fits them or where the tradeoffs are. A long text answer explains the tradeoffs but makes scanning difficult and isn’t actionable.",
            },
          ]}
        />
        <Options
          early
          items={[
            {
              title: "Grid of listing cards",
              media: LISTING_GRID,
              pros: ["Familiar and easy to browse"],
              cons: [
                "Identical to normal search",
                "Doesn't explain reasoning behind the results",
              ],
            },
            {
              title: "Plain-text answer",
              media: TEXT_ANSWER,
              pros: ["Explains budget and location tradeoffs"],
              cons: ["Hard to scan + compare", "Disconnected from real listings"],
            },
          ]}
        />
      </Section>
      <Section
        label="Solution"
        title={
          <>
            Solution: <Accent>Let AI build the answer</Accent>
          </>
        }
        banner={BANNER_SOLUTION}
      >
        <Body>
          <p>
            To show how each apartment fits the request and where the tradeoffs
            are, the LLM assembles every answer from a library of prebuilt
            components (graphs, accordion tables, apartment cards), choosing
            whichever best fit the results.
          </p>
        </Body>
        <Options
          side
          items={[
            {
              title: "Modular, component-based system",
              media: COMPOSED_ANSWER,
              final: true,
              pros: [
                "Visually different from normal search",
                "Shows listings in the context of the user's constraints",
                "Combination of text and components makes scanning easy while still providing reasoning",
              ],
            },
          ]}
        />
        <Carousel
          label="Answer components"
          items={[
            {
              title: "Component Highlight: Listing Cards",
              image: LISTING_CARDS,
              text: "Displays apartments in the same card format users are already familiar with, so getting to the ones they like feels intuitive.",
            },
            {
              title: "Component Highlight: Accordion Table",
              image: ACCORDION_TABLE,
              text: "Sets objective metrics like price and key features side by side for easy comparison. Each row expands into the full listing, so users can narrow in on apartments they like.",
            },
            {
              title: "Component Highlight: Descriptive Cards",
              image: INLINE_QUOTES,
              text: "Explains more subjective details, like the differences of each neighborhood, with a link that lets users narrow their search to that area.",
            },
          ]}
        />
        <Callout label="Built to Scale">
          Each new CUApts feature can become another component in the AI’s
          library, so the system scales with the platform.
        </Callout>
      </Section>
      <Section label="Final Design">
        <Media media={RESULTS} />
      </Section>
      <Section
        label="Takeaways"
        title="What I learned"
      >
        <Columns
          items={[
            {
              title: (
                <>
                  Designing in an <Accent>emerging</Accent> field
                </>
              ),
              text: "AI UX has few settled conventions. Competitive research showed me which patterns are emerging, and how to introduce something new while keeping it intuitive.",
            },
            {
              title: (
                <>
                  Designing <Accent>with</Accent> developers
                </>
              ),
              text: "For handoff, I documented the component system and user flows in detail, then worked with developers to balance design intent against technical feasibility. It gave me a clearer understanding of how design and engineering collaborate in a product environment.",
            },
          ]}
        />
      </Section>
    </CaseStudy>
  );
}
