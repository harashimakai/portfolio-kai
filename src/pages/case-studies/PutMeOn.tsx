import {
  Accent,
  Banner,
  Body,
  Bullets,
  Callout,
  Cards,
  CaseStudy,
  Columns,
  Numbered,
  Group,
  Options,
  Section,
} from "../../features/case-study";
import usePageTitle from "../../hooks/usePageTitle";
import usePreload from "../../hooks/usePreload";
import type { ImageSource, VideoSource } from "../../types/media";

// Assets

import cover from "../../assets/optimized/putmeon-cover-poster.webp";
import coverVideo from "../../assets/case-studies/putmeon/cover.mp4";
import bannerSolution from "../../assets/optimized/putmeon-banner-solution.webp";
import home1 from "../../assets/optimized/putmeon-home1.webp";
import home2 from "../../assets/optimized/putmeon-home2.webp";
import home3 from "../../assets/case-studies/putmeon/home3.mp4";
import home3Poster from "../../assets/optimized/putmeon-home3-poster.webp";
import homePopup from "../../assets/optimized/putmeon-home-popup.webp";
import account1 from "../../assets/optimized/putmeon-account1.webp";
import account2 from "../../assets/optimized/putmeon-account2.webp";
import account3 from "../../assets/case-studies/putmeon/account3.mp4";
import account3Poster from "../../assets/optimized/putmeon-account3-poster.webp";
import library from "../../assets/optimized/putmeon-library.webp";
import onboarding from "../../assets/case-studies/putmeon/onboarding.mp4";
import onboardingPoster from "../../assets/optimized/putmeon-onboarding-poster.webp";

// Media

const SCREEN = { width: 402, height: 874 };

const image = (src: string, alt: string): ImageSource => ({
  src,
  alt,
  ...SCREEN,
});

const video = (src: string, poster: string, label: string): VideoSource => ({
  src,
  poster,
  label,
  ...SCREEN,
});

const COVER: ImageSource = {
  src: cover,
  alt: "Put Me On",
  width: 1600,
  height: 900,
};

const BANNER_SOLUTION: ImageSource = {
  src: bannerSolution,
  alt: "Solution: The Weekly Recommendation",
  width: 1572,
  height: 510,
};

const FIRST_SCREEN = [COVER.src];

// Content

const META = [
  { label: "Team", lines: ["Solo Project"] },
  { label: "Role", lines: ["Product Designer"] },
  { label: "Timeline", lines: ["2 Weeks"] },
  {
    label: "Tools & Skills",
    lines: ["UX Research", "Figma", "Visual Design", "Rapid Prototyping"],
  },
];

// Page

export default function PutMeOn() {
  const ready = usePreload(FIRST_SCREEN);

  usePageTitle("Put Me On");

  if (!ready) return <div className="site-shell-pending" />;

  return (
    <CaseStudy
      slug="putmeon"
      title="A social music discovery app built around one weekly pick"
      cover={COVER}
      video={coverVideo}
      meta={META}
    >
      <Section
        label="Overview"
        title={
          <>
            Problem: Music discovery currently feels{" "}
            <Accent>impersonal</Accent> and <Accent>algorithmic.</Accent>
          </>
        }
      >
        <Body>
          <p>
            Platforms like Spotify optimize for engagement with infinite,
            reels-style feeds, and the personal side of sharing music gets
            lost.
          </p>
        </Body>
        <Callout label="Objective">
          How might we help users <Accent>escape repetitive listening</Accent>{" "}
          habits and <Accent>discover new music</Accent> through friends and
          fellow music lovers?
        </Callout>
      </Section>
      <Section
        label="Process"
        title="How I approached the problem"
      >
        <Columns
          items={[
            {
              title: "Research",
              text: "Ran five user interviews and reviewed online discussions to map the problem space.",
            },
            {
              title: "Ideation",
              text: "Synthesized findings into key pain points and design priorities.",
            },
            {
              title: "Prototyping",
              text: "Wireframed a solution for each pain point, then built a high-fidelity prototype in Figma.",
            },
            {
              title: "Iteration",
              text: "Iterated through three versions of the home and account screens to reduce friction and refine the visual design.",
            },
          ]}
        />
      </Section>
      <Section
        label="User Research"
        title="Key insights from user interviews"
      >
        <Cards
          items={[
            {
              title: "1.",
              text: "Users dislike music apps that copy TikTok-style feeds to maximize screen time over listening.",
            },
            {
              title: "2.",
              text: "Users feel information overload: podcast and audiobook recommendations crowd the discovery page and bury new music.",
            },
            {
              title: "3.",
              text: "Users want more emphasis on album art and social aspects of music discovery.",
            },
          ]}
        />
        <Group title="I identified two distinct user bases, and the goals they share">
          <Cards
            items={[
              {
                title: "Enjoyers",
                bullets: [
                  "Love music, but don't chase discovery",
                  "Want a new favorite song without effort",
                  "Trust their friends' taste more than playlists",
                ],
              },
              {
                title: "Both",
                bullets: [
                  "Want to see what their friends are loving right now",
                  "Discover music without having to search through extensive playlists",
                  "Connect and stay in touch with friends through music",
                ],
              },
              {
                title: "Explorers",
                bullets: [
                  "Want to diversify their taste",
                  "Actively seek new genres and artists",
                  "Feel like their recommendations are too algorithmic",
                ],
              },
            ]}
          />
        </Group>
      </Section>
      <Section
        label="Ideation"
        title="Based on user feedback, what are my priorities?"
      >
        <Columns
          items={[
            {
              title: "Key Elements",
              bullets: [
                "Make discovery socially driven",
                "Make finding friends frictionless",
                "Counter information overload so users slow down and listen",
                "Put album art front and center",
              ],
            },
            {
              title: "Additional Features",
              bullets: [
                "Added onboarding flow to introduce new features and reduce friction",
                "Added 'Save' feature integrated with music platforms so users can save songs without leaving the app",
              ],
            },
          ]}
        />
        <Group
          title={
            <>
              Solution: The <Accent>Weekly Recommendation</Accent>
            </>
          }
        >
          <Banner image={BANNER_SOLUTION} />
          <Body>
            <p>
              Each friend shares <Accent>one pick</Accent> per week. Your home
              page shows you your friends’ recommendations, one song at a time.
              Limiting everyone to one pick a week makes each recommendation
              intentional. There’s no infinite feed and no algorithm: every
              song is chosen by someone you know.
            </p>
          </Body>
        </Group>
      </Section>
      <Section
        label="Iteration"
        title="Home page iterations"
      >
        <Options
          items={[
            {
              title: "Iteration 1",
              media: image(home1, "Home page, iteration 1"),
              pros: ["Each friend's pick gets its own card with album art"],
              cons: [
                "Stacked cards lead to information overload",
                "There's no way to actually listen to the recommendations",
              ],
            },
            {
              title: "Iteration 2",
              media: image(home2, "Home page, iteration 2"),
              pros: [
                "The record player motif shows off the album art",
                "Only showing one song at a time forces listeners to slow down",
              ],
              cons: ["Full-width navbar adds visual weight"],
            },
            {
              title: "Final prototype",
              media: video(home3, home3Poster, "Home page, final prototype"),
              final: true,
              pros: [
                "Pill navbar floats over the page, reducing visual weight",
                "Album art and the current pick stay in focus",
              ],
            },
          ]}
        />
        <Group title="Account page iterations">
          <Options
            items={[
              {
                title: "Iteration 1",
                media: image(account1, "Account page, iteration 1"),
                pros: ["Weekly pick and past picks live in one place"],
                cons: [
                  "Past picks are a plain text list that takes effort to read",
                  "No way to find or add friends",
                ],
              },
              {
                title: "Iteration 2",
                media: image(account2, "Account page, iteration 2"),
                pros: [
                  "Record player matches the home page",
                  "Album thumbnails make past picks quick to scan",
                ],
                cons: ["Still no way to connect with friends"],
              },
              {
                title: "Final prototype",
                media: video(
                  account3,
                  account3Poster,
                  "Account page, final prototype",
                ),
                final: true,
                pros: [
                  "Sync contacts and share profile make connecting frictionless",
                  "Visual history of past picks means less to read",
                ],
              },
            ]}
          />
        </Group>
      </Section>
      <Section
        label="Final Screens"
        title="The finishing touches"
      >
        <Options
          items={[
            {
              title: "Library page",
              media: image(library, "Library page, final"),
            },
            {
              title: "Onboarding page",
              media: video(
                onboarding,
                onboardingPoster,
                "Onboarding flow, final",
              ),
            },
            {
              title: "Save to library toast",
              media: image(
                homePopup,
                "Home page with a saved-to-library toast",
              ),
            },
          ]}
        />
      </Section>
      <Section
        label="Reflection"
        title="What I’d do next"
      >
        <Bullets
          items={[
            "Explore more wireframe directions, especially the library page’s information architecture.",
            "Test the concept as a feature inside Spotify instead of a standalone app.",
            "Validate with structured research, such as a survey with a larger sample.",
          ]}
        />
        <Group title="Takeaways">
          <Numbered
            items={[
              {
                title: (
                  <>
                    Learning <Accent>Figma</Accent> fast
                  </>
                ),
                text: "Picked up Figma in two weeks, going from using squares instead of frames to fully animated components by learning from more experienced designers.",
              },
              {
                title: (
                  <>
                    Running an <Accent>end-to-end UX process</Accent>
                  </>
                ),
                text: "Learned how a UX case study comes together — navigating brainstorming, user research, and iterations while building lo-fi and hi-fi prototypes along the way.",
              },
              {
                title: (
                  <>
                    Designing with <Accent>empathy</Accent>
                  </>
                ),
                text: "Good design goes beyond aesthetics: every decision should be intentional and grounded in what users need.",
              },
            ]}
          />
        </Group>
      </Section>
    </CaseStudy>
  );
}
