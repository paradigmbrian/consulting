import { CAPACITY } from "../data/offers";
import About from "./startup/About";
import CaseStudy from "./startup/CaseStudy";
import FinalCta from "./startup/FinalCta";
import FoundingClients from "./startup/FoundingClients";
import Objections from "./startup/Objections";
import OfferPath from "./startup/OfferPath";
import PageHero from "./startup/PageHero";
import Problems from "./startup/Problems";
import ScorecardSignup from "./startup/ScorecardSignup";

const Home = () => (
  <>
    <PageHero
      eyebrow="AI strategy for pre-seed to Series B startups"
      title="Get your startup's AI strategy in line, from a staff AI engineer who ships it."
      subtitle="For founders and CTOs who are spending on AI and can't yet say what it's returning."
      note={`Free. I take at most ${CAPACITY.retainers} retainer clients and ${CAPACITY.sprints} sprint at a time.`}
    />
    <Problems />
    <OfferPath />
    <About />
    <CaseStudy />
    <FoundingClients />
    <ScorecardSignup />
    <Objections />
    <FinalCta
      title="Start with 20 minutes"
      body="Tell me where your AI work stands. You'll know by the end of the call if the Sprint is worth it for you."
    />
  </>
);

export default Home;
