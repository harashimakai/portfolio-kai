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
  Figures,
  Group,
  Media,
  Numbered,
  Options,
  Prompts,
  Quotes,
  Section,
  Stats,
  Subheading,
  Titled,
} from "../../features/case-study";
import usePageTitle from "../../hooks/usePageTitle";
import type { ImageSource } from "../../types/media";

// Placeholders

const placeholder = (label: string, width: number, height: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
      `<rect width="100%" height="100%" fill="#f6f6f8"/>` +
      `<rect x="2" y="2" width="${width - 4}" height="${height - 4}" fill="none" stroke="#b9bbc2" stroke-width="2" stroke-dasharray="10 10"/>` +
      `<text x="50%" y="50%" fill="#797c86" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(width / 28)}" letter-spacing="3" text-anchor="middle" dominant-baseline="middle">${label}</text>` +
      `</svg>`,
  )}`;

const image = (label: string, width: number, height: number): ImageSource => ({
  src: placeholder(label, width, height),
  alt: "",
  width,
  height,
});

const banner = (label: string) => image(`BANNER: ${label}`, 1572, 511);
const screen = (label: string) => image(label, 1600, 1000);
const preview = (label: string) => image(label, 1476, 720);
const phone = (label: string) => image(label, 390, 844);

const LOGO = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>`,
)}`;

// Content

const META = [
  { label: "Team", lines: ["Team or company"] },
  { label: "Role", lines: ["Your title"] },
  { label: "Timeline", lines: ["e.g. 4 months"] },
  { label: "Tools & Skills", lines: ["Figma", "User research", "Prototyping"] },
];

const PROMPTS = [
  "An example of what a user might type",
  "A second example request",
  "A third example request",
];

// Page

export default function Template() {
  usePageTitle("Template");

  return (
    <CaseStudy
      slug="template"
      title="One-line description of the product or case study"
      cover={image("COVER", 1572, 885)}
      meta={META}
    >
      <Section
        label="Overview"
        title={
          <>
            [Product name] helps [who] <Accent>[do what]</Accent>.
          </>
        }
        banner={banner("OVERVIEW")}
      >
        <Prompts
          label="Try asking:"
          prompts={PROMPTS}
        />
        <Body>
          <p>
            Two or three sentences of context: the product, the team, and where
            your work fit in.
          </p>
          <p>Say what you owned, end to end, in plain words.</p>
        </Body>
        <Group>
          <Banner image={banner("PROBLEM")} />
          <h3 className="study-heading">
            Problem: [what users want] keeps losing to{" "}
            <Accent>[what gets in the way]</Accent>
          </h3>
          <Body>
            <p>
              Describe the tension, not the solution. Ground it in one concrete
              baseline if you have it.
            </p>
          </Body>
          <Callout label="How might we...">
            [Outcome for users] without{" "}
            <Accent>[the constraint that made it hard]</Accent>?
          </Callout>
        </Group>
        <Stats
          items={[
            { value: "8", label: "User interviews" },
            { value: "40+", label: "Screens designed" },
            { value: "3", label: "Rounds of testing" },
          ]}
        />
      </Section>
      <Section
        label="Research"
        title="Based on [method], here's what I found"
        banner={banner("RESEARCH")}
      >
        <Body>
          <p>One paragraph on what you looked at and why.</p>
        </Body>
        <Titled title="In their words">
          <Quotes
            items={[
              "A real thing a participant said that captures the problem.",
              "A second quote that shows a different side of it.",
              "A third quote, ideally one that surprised you.",
            ]}
          />
        </Titled>
        <Titled title="Key insights">
          <Cards
            items={[
              {
                title: "Insight one",
                note: "A short claim",
                text: "One sentence of evidence.",
              },
              {
                title: "Insight two",
                bullets: ["Supporting point", "Another supporting point"],
              },
              {
                title: "Insight three",
                image: image("IMAGE", 396, 360),
                text: "A card can carry an image too.",
              },
            ]}
          />
        </Titled>
        <Cards
          items={[
            {
              title: "Competitor A",
              logo: LOGO,
              text: "One sentence on what they do and the idea you borrowed.",
            },
            {
              title: "Competitor B",
              logo: LOGO,
              text: "One sentence on what they do and the idea you borrowed.",
            },
            {
              title: "Competitor C",
              logo: LOGO,
              text: "One sentence on what they do and the idea you borrowed.",
            },
          ]}
        />
        <Titled title="What do they have in common?">
          <Bullets
            items={[
              "A pattern you noticed across them",
              "A second pattern",
              "A third pattern",
            ]}
          />
        </Titled>
        <Group>
          <Subheading logo={LOGO}>Deep Dive: [one product's flow]</Subheading>
          <Columns
            level={4}
            items={[
              {
                title: "1: Enter",
                text: "Where the flow starts and what the user sees first.",
              },
              {
                title: "2: Digest",
                text: "How the response is structured and what stands out.",
              },
              { title: "3: Explore", text: "Where the user goes next." },
            ]}
          />
        </Group>
      </Section>
      <Section
        label="Prototyping"
        title="Putting the research into practice"
      >
        <Body>
          <p>What you tried first, and the question that came out of it.</p>
        </Body>
        <Titled title="Options explored:">
          <Options
            items={[
              {
                title: "Option A",
                media: screen("OPTION A"),
                pros: ["What it did well"],
                cons: ["Why it didn't work", "A second drawback"],
              },
              {
                title: "Option B",
                media: screen("OPTION B"),
                final: true,
                pros: ["Why this one won", "A second strength"],
              },
            ]}
          />
        </Titled>
      </Section>
      <Section
        label="Key Decision"
        title="Key Decision: [the question that shaped the design]"
        banner={banner("KEY DECISION")}
      >
        <Columns
          items={[
            {
              title: "Problem: [name it]",
              text: "What wasn't working, and the evidence that showed it.",
            },
          ]}
        />
        <Options
          items={[
            {
              title: "Approach A",
              media: screen("APPROACH A"),
              pros: ["What it did well"],
              cons: ["Why it didn't work"],
            },
            {
              title: "Approach B",
              media: screen("APPROACH B"),
              pros: ["What it did well"],
              cons: ["Why it didn't work"],
            },
          ]}
        />
      </Section>
      <Section
        label="Solution"
        title={
          <>
            Solution: <Accent>[what you did about it]</Accent>
          </>
        }
        banner={banner("SOLUTION")}
      >
        <Body>
          <p>
            What you changed, why it was the right trade-off, and what you gave
            up.
          </p>
        </Body>
        <Options
          side
          items={[
            {
              title: "The chosen approach",
              media: image("FINAL APPROACH", 1572, 980),
              final: true,
              pros: ["Why this one won", "A second strength", "A third strength"],
            },
          ]}
        />
        <Carousel
          label="Components"
          items={[
            {
              title: "Component Highlight: Component one",
              image: preview("COMPONENT ONE"),
              text: "What question it answers and what it shows.",
            },
            {
              title: "Component Highlight: Component two",
              image: preview("COMPONENT TWO"),
              text: "What question it answers and what it shows.",
            },
            {
              title: "Component Highlight: Component three",
              image: preview("COMPONENT THREE"),
              text: "What question it answers and what it shows.",
            },
          ]}
        />
        <Callout label="Why it holds up">
          One or two sentences on how the solution scales or what it makes
          possible next.
        </Callout>
      </Section>
      <Section
        label="Iteration"
        title="[Screen name]: iteration process"
      >
        <Figures
          items={[
            { media: phone("SCREEN 1"), label: "Iteration 1" },
            { media: phone("SCREEN 2"), label: "Iteration 2" },
            { media: phone("SCREEN 3"), label: "Final prototype" },
          ]}
        />
        <Group title="Key changes">
          <Columns
            items={[
              {
                title: "What changed",
                bullets: [
                  "A change between versions, and the feedback behind it",
                  "A second change and why it mattered",
                ],
              },
              {
                title: "What stayed",
                bullets: [
                  "Something testing confirmed",
                  "A second thing that held up",
                ],
              },
            ]}
          />
        </Group>
        <Banner label="Text banner">
          A banner can also be live text over the study’s color
        </Banner>
      </Section>
      <Section
        label="Final Design"
        title="The final design"
      >
        <Media media={screen("FINAL DESIGN")} />
        <Figures
          items={[
            { media: screen("DETAIL ONE"), label: "Detail one" },
            { media: screen("DETAIL TWO"), label: "Detail two" },
          ]}
        />
      </Section>
      <Section
        label="Outcomes"
        title="What happened after launch"
      >
        <Stats
          items={[
            { value: "100k+", label: "Users reached" },
            { value: "−60%", label: "Time to complete setup" },
            { value: "4.8", label: "Average rating" },
          ]}
        />
        <Body>
          <p>
            Pair each number with what it means. If it didn’t ship, say so
            plainly and share the strongest evidence it works.
          </p>
        </Body>
      </Section>
      <Section
        label="Takeaways"
        title="What I learned"
      >
        <Numbered
          items={[
            {
              title: (
                <>
                  A lesson, with one word in <Accent>accent</Accent>
                </>
              ),
              text: "What you learned and how it changed the way you work.",
            },
            {
              title: "A second lesson",
              text: "Specific to this project, not a generic design truth.",
            },
            {
              title: "A third lesson",
              text: "Something you would do differently next time.",
            },
          ]}
        />
      </Section>
    </CaseStudy>
  );
}
