/* Draft, pending lawyer review. */
/*
 * A plain-English public summary of the two client agreement templates
 * (vault: Consulting/contracts/sprint-agreement.md and
 * fractional-ai-lead-agreement.md). It is not a new contract. Every term here
 * comes from those documents or from Brian directly (the Session refund and
 * the Travis County venue, 2 Dec 2026; the prices, the Check and the two
 * retainer tiers, 5 Dec 2026). The "Small business services" section is
 * Brian's wording of 14 Dec 2026; its terms are in lead-leak-check-agreement.md
 * and lead-catch-setup-and-watch-plan-agreement.md.
 */
import Link from "next/link";
import { buildProject, check, retainer, session, sprint, usd } from "../data/offers";
import { PRIVACY_PATH, PRIVACY_TITLE } from "../data/privacy";
import { catchSetup, leakCheck, teamSession, watchPlan } from "../data/smbOffers";
import {
  CONTACT_EMAIL,
  LEGAL_COUNTY,
  LEGAL_NAME,
  LEGAL_STATE,
  TERMS_LAST_UPDATED,
  TERMS_TITLE,
} from "../data/terms";
import "./shared-sections.css";
import "./Terms.css";

const [lead, leadPlus] = retainer.tiers;

const Terms = () => (
  <>
    <section className="tm-header">
      <div className="container">
        <p className="wf-eyebrow">{LEGAL_NAME}</p>
        <h1>{TERMS_TITLE}</h1>
        <p className="tm-updated">Last updated: {TERMS_LAST_UPDATED}</p>
      </div>
    </section>

    <div className="tm-body">
      <div className="tm-intro">
        <p>
          <strong>Who we are.</strong> {LEGAL_NAME} is a {LEGAL_STATE} limited
          liability company (&quot;we&quot;, &quot;us&quot;). We sell AI and
          automation services for startups and small businesses. To reach us,
          email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <p>
          These terms cover the services on this site. If you have signed a
          written agreement with us, the signed agreement controls where it
          differs from this page.
        </p>
      </div>

      <section className="tm-section" id="services">
        <h2>Services</h2>

        <h3>
          {sprint.name}: {usd(sprint.price)} fixed
        </h3>
        <p>
          A kickoff call, an AI usage and spend review, a ranked roadmap of 3
          to 5 opportunities, a production readiness check, a board-ready
          one-pager, and a walkthrough call. The {sprint.days} days start at the
          kickoff call.
        </p>
        <h3>
          {check.name}: {usd(check.price)} fixed
        </h3>
        <p>
          One week. A read-only look at your AI bills and logs: your cost per
          feature and per customer, the gaps in production visibility, a
          one-page summary with the 3 fixes that matter most, and a 45-minute
          walkthrough. If you start the Sprint within{" "}
          {check.creditWindowDays} days, the {usd(check.price)} is credited
          toward the Sprint.
        </p>

        <h3>
          {retainer.name}, {lead.name}: {usd(lead.monthlyPrice)} a month
        </h3>
        <p>
          Two 60-minute strategy calls a month, async access on Slack or email
          with replies within 1 business day, a monthly AI cost and quality
          summary, and 1 architecture, vendor or design review a month. It
          covers up to 6 hours a month. Unused hours do not roll over.
        </p>

        <h3>
          {retainer.name}, {leadPlus.name}: {usd(leadPlus.monthlyPrice)} a month
        </h3>
        <p>
          Weekly strategy calls of 45 to 60 minutes, async replies the same
          business day, a monthly AI cost and quality summary, up to 3
          architecture, vendor or design reviews a month, hiring help, and
          board and investor AI prep. It covers up to 12 hours a month. Unused
          hours do not roll over. {leadPlus.name} takes one client at a time.
        </p>

        <h3>
          {session.name}: {usd(session.price)}
        </h3>
        <p>One session, with written follow-up notes.</p>

        <h3>
          {buildProject.name}: from {usd(buildProject.fromPrice)}
        </h3>
        <p>
          {buildProject.audience} Each build is quoted separately, with a
          fixed price.
        </p>

        <h3>Out of scope</h3>
        <p>
          Unless we both agree in writing, the services do not include
          production code, on-call or incident response, or managing your
          team. Hiring help is part of {leadPlus.name} only. Hands-on builds
          are quoted separately as an {buildProject.name}.
        </p>
      </section>

      <section className="tm-section" id="small-business">
        <h2>Small business services</h2>

        <h3>
          {leakCheck.name}: {usd(leakCheck.price)}
        </h3>
        <p>
          A two-week count of your own call and lead records, with a one-page
          report and a video walkthrough. The {usd(leakCheck.price)} is
          credited in full toward a {catchSetup.name} signed within 60 days.
          Full refund on written request within 30 days of payment.
        </p>

        <h3>
          {catchSetup.name}: {usd(catchSetup.price)} fixed
        </h3>
        <p>
          One install on the tools you already use. Software is billed to you
          directly. The install is live within 30 days, or work continues at
          no charge. We do not guarantee business results. A signed agreement
          is required before work starts.
        </p>

        <h3>
          {watchPlan.name}: {usd(watchPlan.price)} a month
        </h3>
        <p>
          Month-to-month. Cancel before the next billing date. We give you
          same-day notice of a problem and fix it within 1 business day. The{" "}
          {watchPlan.name} does not include on-call or emergency support.
        </p>

        <h3>
          {teamSession.name}: {usd(teamSession.price)}
        </h3>
        <p>Paid by invoice.</p>
      </section>

      <section className="tm-section" id="payment">
        <h2>Payment</h2>
        <ul>
          <li>You pay for the Sprint, the Check and the Session in full, up front.</li>
          <li>
            The retainer is billed monthly in advance by an automatic Stripe
            subscription.
          </li>
          <li>You can pay by card or by ACH bank transfer, through Stripe.</li>
          <li>
            Retainer work pauses if a payment is more than 10 days late, until
            it is paid.
          </li>
          <li>
            We may change the price of an existing retainer with 60 days&apos;
            written notice.
          </li>
        </ul>
      </section>

      <section className="tm-section" id="refunds">
        <h2>Refunds and guarantee</h2>

        <h3>Sprint</h3>
        <ul>
          <li>
            <strong>Guarantee.</strong> If you don&apos;t think the roadmap is
            worth more than you paid, you get a full refund. Ask in writing
            (email is fine) within {sprint.guaranteeWindowDays} days after the
            walkthrough call.
          </li>
          <li>
            Refunds go back to the original payment method within 10 business
            days.
          </li>
          <li>
            <strong>Ending early.</strong> If we end a Sprint early, you get a
            full refund. If you end it before the walkthrough call, you get a
            refund of the unused share of the fee and keep what we have
            delivered.
          </li>
          <li>
            <strong>Credit.</strong> Your Sprint fee takes{" "}
            {usd(sprint.retainerCredit)} off your first retainer month if you
            start within {sprint.creditWindowDays} days.
          </li>
        </ul>

        <h3>Check</h3>
        <p>
          If you start the Sprint within {check.creditWindowDays} days, the{" "}
          {usd(check.price)} Check fee is credited toward the Sprint.
        </p>
        <p>
          Full refund if you ask in writing within 7 days after the
          walkthrough.
        </p>

        <h3>Retainer</h3>
        <p>
          Either side can cancel at any time with 30 days&apos; written notice
          (email is fine). The current paid month runs to its end. There are no
          partial-month refunds.
        </p>

        <h3>Session</h3>
        <p>
          Full refund if you cancel at least 24 hours before the session.
          Within 24 hours, we&apos;ll reschedule once at no charge.
        </p>
      </section>

      <section className="tm-section" id="scheduling">
        <h2>Scheduling and availability</h2>
        <p>
          This is a part-time practice. Calls happen at times we both agree on.
          We are not available for emergencies or production incidents, so do
          not rely on us for on-call response.
        </p>
        <p>
          If a delay on your side holds up a Sprint, the timeline extends by
          the same amount.
        </p>
      </section>

      <section className="tm-section" id="confidentiality">
        <h2>Confidentiality</h2>
        <p>
          Both sides keep each other&apos;s non-public information confidential,
          and use it only for the work, for 3 years after the work ends. This
          does not cover information that is public, already known,
          independently developed, or that the law requires a side to disclose.
        </p>
        <p>
          We never share your information with other clients or with an
          employer. We never put it into AI tools that train on the data.
        </p>
        <p>
          For how we handle personal information, see our{" "}
          <Link href={PRIVACY_PATH}>{PRIVACY_TITLE}</Link>.
        </p>
      </section>

      <section className="tm-section" id="ownership">
        <h2>Ownership</h2>
        <p>
          Once you have paid, you own the deliverables made for you. We keep
          our pre-existing templates, frameworks and know-how. You get a
          permanent, free license to any of those that appear in your
          deliverables.
        </p>
        <p>
          We may describe the work in anonymized form, with no company name and
          no confidential details.
        </p>
      </section>

      <section className="tm-section" id="advice">
        <h2>Advice, not guarantees</h2>
        <p>
          Our recommendations are advice. You make the final decisions and are
          responsible for what you build and ship. We do not guarantee specific
          business, cost or technical results. If you are unhappy, the refund
          policy above is your remedy.
        </p>
      </section>

      <section className="tm-section" id="liability">
        <h2>Limit of liability</h2>
        <p>
          Each side&apos;s total liability is capped at the fees you paid. For a
          retainer, the cap is the fees paid in the 3 months before the claim.
          Neither side is liable for indirect or lost-profit damages. This does
          not limit liability for breaking confidentiality or for fraud.
        </p>
      </section>

      <section className="tm-section" id="contractor">
        <h2>Independent contractor</h2>
        <p>We are an independent contractor, not your employee.</p>
      </section>

      <section className="tm-section" id="law">
        <h2>Governing law</h2>
        <p>
          {LEGAL_STATE} law governs these terms. The county for disputes is{" "}
          {LEGAL_COUNTY} County, {LEGAL_STATE}.
        </p>
        <p>
          A dispute goes first to a good-faith call. If the call does not
          resolve it within 30 days, it goes to small claims court in{" "}
          {LEGAL_COUNTY} County, {LEGAL_STATE}, or to mediation there if both
          sides agree.
        </p>
      </section>

      <section className="tm-section" id="changes">
        <h2>Changes to these terms</h2>
        <p>
          We may update this page. The &quot;Last updated&quot; date at the top
          shows when. A change does not affect a signed agreement that is
          already in place.
        </p>
      </section>
    </div>
  </>
);

export default Terms;
