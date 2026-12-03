import { CAPACITY, sprint, usd } from "../data/offers";
import { SCORECARD_PATH } from "../data/scorecard";
import About from "./startup/About";
import CaseStudy from "./startup/CaseStudy";
import FinalCta from "./startup/FinalCta";
import FoundingClients from "./startup/FoundingClients";
import HeroCard from "./startup/HeroCard";
import Objections from "./startup/Objections";
import OfferPath from "./startup/OfferPath";
import PageHero from "./startup/PageHero";
import Problems from "./startup/Problems";
import { shortTitle } from "./startup/shortTitle";

const Home = () => (
  <>
    <PageHero
      eyebrow="AI strategy for pre-seed to Series B startups"
      title="Get your startup's AI strategy in line, from an engineer who ships it."
      highlight="in line"
      subtitle="For founders and CTOs who are spending on AI and can't yet say what it's returning."
      note={`Free. I take at most ${CAPACITY.retainers} retainer clients and ${CAPACITY.sprints} sprint at a time.`}
      facts
      secondary={{
        href: SCORECARD_PATH,
        label: "Not ready for a call? Score your startup's AI in 5 minutes →",
      }}
      aside={
        <HeroCard
          label={sprint.name}
          title="What you finish with"
          items={sprint.deliverables.map((item) => shortTitle(item.title))}
          figure={usd(sprint.price)}
          figureUnit="fixed"
          note="Full refund guarantee"
        />
      }
    />
    <Problems />
    <OfferPath />
    <About />
    <CaseStudy />
    <FoundingClients />
    <Objections />
    <FinalCta
      title="Start with 20 minutes"
      highlight="20 minutes"
      body="Tell me where your AI work stands. You'll know by the end of the call if the Sprint is worth it for you."
    />
  </>
);

export default Home;
