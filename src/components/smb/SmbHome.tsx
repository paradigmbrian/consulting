import { smbFaq } from "../../data/smbHome";
import SmbAbout from "./SmbAbout";
import SmbFaq from "./SmbFaq";
import SmbFinalCta from "./SmbFinalCta";
import SmbHero from "./SmbHero";
import SmbOffers from "./SmbOffers";
import SmbPains from "./SmbPains";
import SmbSteps from "./SmbSteps";
import SmbWontDo from "./SmbWontDo";
import UseCaseGrid from "./UseCaseGrid";

/**
 * The small business home: /small-business always, and "/" while small
 * business is the active campaign (data/campaign.ts). The order is Brian's
 * (14 Dec 2026). Dark bands (hero, what we won't do, the final call) never touch.
 */
const SmbHome = () => (
  <>
    <SmbHero />
    <SmbPains />
    <SmbSteps />
    <SmbOffers />
    <SmbWontDo />
    <UseCaseGrid />
    <SmbAbout />
    <SmbFaq faq={smbFaq} />
    <SmbFinalCta />
  </>
);

export default SmbHome;
