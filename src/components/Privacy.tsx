/* Draft, pending lawyer review. */
/*
 * The text is the "Privacy Policy" section of the vault doc
 * Consulting/contracts/privacy-policy.md, with formatting edits only. The
 * analytics, cookies and hosting lines are filled from a scan of this site on
 * 2 Dec 2026: no analytics or tracking script, hosted on Netlify. If analytics
 * is ever added, the "Visit the site" row, the provider list and the Cookies
 * section must change first.
 */
import type { ReactNode } from "react";
import {
  HOSTING_PROVIDER,
  PRIVACY_LAST_UPDATED,
  PRIVACY_TITLE,
} from "../data/privacy";
import { CONTACT_EMAIL, LEGAL_NAME, LEGAL_STATE } from "../data/terms";
import "./shared-sections.css";
import "./Terms.css";

const Email = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

const collected: { when: ReactNode; collect: string; use: string }[] = [
  {
    when: <strong>Take a scorecard or quiz</strong>,
    collect:
      "First name, email, the business details the form asks for, and your answers and score",
    use: "Show and email your results, send a short follow-up email series and occasional emails about AI and automation for your business",
  },
  {
    when: (
      <>
        <strong>Book a call</strong> (via Calendly)
      </>
    ),
    collect:
      "Name, email, your answers to the booking questions, and the time you pick",
    use: "Schedule and prepare for the call",
  },
  {
    when: (
      <>
        <strong>Book the free lead call</strong> (via Calendly)
      </>
    ),
    collect:
      "Name, email, business type, the tools you use, and where leads slip through the cracks",
    use: "Prepare for the call",
  },
  {
    when: <strong>Buy a Lead Leak Check</strong>,
    collect:
      "Call history from your phone carrier or system, exports from your job software, or data from a temporary tracking number set up in your own account. These records may include your customers' phone numbers",
    use: "Do the Check and write your report. Used only for the Check, never to contact your customers, and deleted within 30 days after your report unless you start a Setup",
  },
  {
    when: (
      <>
        <strong>Join our email list</strong> (via MailerLite)
      </>
    ),
    collect:
      "Email, name and the details above, plus whether you open or click our emails",
    use: "Send emails you signed up for and see which ones are useful",
  },
  {
    when: (
      <>
        <strong>Buy a service</strong> (via Stripe)
      </>
    ),
    collect: "Name, email, billing details and payment information",
    use: "Take payment, send receipts, run subscriptions and keep tax and accounting records",
  },
  {
    when: <strong>Email us or become a client</strong>,
    collect:
      "Whatever you send us, and the information you share during an engagement",
    use: "Reply to you and deliver the work. Client information is also covered by the confidentiality terms in your agreement",
  },
  {
    when: <strong>Visit the site</strong>,
    collect:
      "We don't use analytics or tracking tools. Our hosting provider keeps standard server logs (such as IP address, browser type and pages visited) for security and to keep the site running.",
    use: "Keep the site secure and working",
  },
];

const Privacy = () => (
  <>
    <section className="tm-header">
      <div className="container">
        <p className="wf-eyebrow">{LEGAL_NAME}</p>
        <h1>{PRIVACY_TITLE}</h1>
        <p className="tm-updated">Last updated: {PRIVACY_LAST_UPDATED}</p>
      </div>
    </section>

    <div className="tm-body">
      <div className="tm-intro">
        <p>
          {LEGAL_NAME} (&quot;Paradigm Shift&quot;, &quot;we&quot;, &quot;us&quot;)
          is a {LEGAL_STATE} limited liability company. We run
          paradigmshiftdev.io and provide AI and automation services to startups
          and small businesses.
          This policy explains what personal information we collect, why, who
          helps us handle it, and the choices you have.
        </p>
        <p>
          Questions or requests: email <Email />.
        </p>
      </div>

      <section className="tm-section" id="short-version">
        <h2>The short version</h2>
        <ul>
          <li>
            We only collect what you give us (or what&apos;s needed to run the
            site and take payments).
          </li>
          <li>
            We use it to send you what you asked for, run calls, deliver our
            services and occasionally email you about AI and automation for
            your business.
          </li>
          <li>
            We <strong>don&apos;t sell</strong> your personal information, and we
            don&apos;t share it for advertising.
          </li>
          <li>
            You can unsubscribe from emails at any time, and you can ask us to
            see or delete your information.
          </li>
        </ul>
      </section>

      <section className="tm-section" id="what-we-collect">
        <h2>What we collect and why</h2>
        <div className="tm-table-wrap">
          <table className="tm-table">
            <thead>
              <tr>
                <th scope="col">When you...</th>
                <th scope="col">We collect</th>
                <th scope="col">We use it to</th>
              </tr>
            </thead>
            <tbody>
              {collected.map((row) => (
                <tr key={row.collect}>
                  <th scope="row">{row.when}</th>
                  <td data-label="We collect">{row.collect}</td>
                  <td data-label="We use it to">{row.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          We don&apos;t ask for sensitive information (such as health, financial
          account or government ID numbers). Please don&apos;t send it to us.{" "}
          <strong>We never see your full card or bank details.</strong> Stripe
          handles those directly.
        </p>
      </section>

      <section className="tm-section" id="client-systems">
        <h2>Client systems</h2>
        <p>
          When we set up or monitor call answering, texting or lead forms for a
          client, the calls, recordings, transcripts and messages belong to the
          client and stay in the client&apos;s accounts. We access them only to
          set up, test, monitor and fix the system, and never use them to train
          AI or contact the client&apos;s customers.
        </p>
      </section>

      <section className="tm-section" id="providers">
        <h2>Who helps us (service providers)</h2>
        <p>
          We use a small number of trusted services to run the business. They
          handle your information on our behalf and under their own privacy and
          security terms:
        </p>
        <ul>
          <li>
            <strong>Tally</strong> (forms) runs the scorecard form.
          </li>
          <li>
            <strong>Zapier</strong> (automation) passes scorecard sign-ups to
            our email tool.
          </li>
          <li>
            <strong>MailerLite</strong> (email) stores our email list and sends
            our emails.
          </li>
          <li>
            <strong>Calendly</strong> (scheduling) handles call bookings.
          </li>
          <li>
            <strong>Stripe</strong> (payments) processes payments and
            subscriptions.
          </li>
          <li>
            <strong>Google Workspace</strong> for email.
          </li>
          <li>
            <strong>{HOSTING_PROVIDER}</strong> hosts the website.
          </li>
        </ul>
        <p>
          We may also share information if the law requires it, to protect our
          rights or someone&apos;s safety, or as part of selling or reorganizing
          the business (in which case this policy would continue to apply).
        </p>
        <p>
          <strong>AI tools.</strong> We use AI tools in our own work. We do not
          put client or prospect information into AI tools that train on that
          data.
        </p>
      </section>

      <section className="tm-section" id="cookies">
        <h2>Cookies</h2>
        <p>
          Our site doesn&apos;t use analytics, advertising or tracking cookies.
          Embedded tools (like the Tally form or Calendly booking page) may set
          their own cookies needed for them to work. You can block cookies in
          your browser settings.
        </p>
      </section>

      <section className="tm-section" id="emails">
        <h2>Emails</h2>
        <p>
          If you take the scorecard or sign up for our emails, we&apos;ll send
          your results, a short follow-up series and occasional emails about AI
          and automation for your business. Every email has an <strong>unsubscribe</strong> link.
          You can also email us to be removed. We&apos;ll stop marketing emails
          promptly but may still send messages about a purchase or engagement.
        </p>
      </section>

      <section className="tm-section" id="retention">
        <h2>How long we keep it</h2>
        <ul>
          <li>Email list: until you unsubscribe or ask us to delete it.</li>
          <li>
            Scorecard and booking details: up to 2 years from your last contact
            with us, unless you become a client.
          </li>
          <li>
            Client and payment records: as long as needed for the engagement and
            for tax and legal reasons (usually up to 7 years).
          </li>
        </ul>
      </section>

      <section className="tm-section" id="your-rights">
        <h2>Your choices and rights</h2>
        <p>You can ask us to:</p>
        <ul>
          <li>
            tell you what personal information we have about you and give you a
            copy,
          </li>
          <li>correct it,</li>
          <li>delete it,</li>
          <li>stop sending you marketing emails.</li>
        </ul>
        <p>
          Email <Email /> with your request. We&apos;ll reply within 30 days
          (sooner if we can) and may need to confirm your identity first. We
          won&apos;t treat you differently for making a request. Depending on
          where you live (for example in some US states, the UK or the EU), you
          may have additional rights under local law, and we&apos;ll honor them.
          If you&apos;re unhappy with how we handled a request, you can tell us,
          and you may also contact your local data protection authority.
        </p>
      </section>

      <section className="tm-section" id="security">
        <h2>Security</h2>
        <p>
          We use reputable providers, strong passwords and two-factor
          authentication on our accounts, and we limit access to your
          information to the people who need it (right now, that&apos;s Brian).
          No system is perfectly secure, but we&apos;ll tell you if a breach
          affects your information, as the law requires.
        </p>
      </section>

      <section className="tm-section" id="storage">
        <h2>Where your information is stored</h2>
        <p>
          We&apos;re based in the United States and our providers mostly store
          data in the US. If you&apos;re outside the US, your information will be
          transferred to and processed in the US.
        </p>
      </section>

      <section className="tm-section" id="children">
        <h2>Children</h2>
        <p>
          Our site and services are for businesses and adults. We don&apos;t
          knowingly collect information from anyone under 16. If you think a
          child has given us information, email us and we&apos;ll delete it.
        </p>
      </section>

      <section className="tm-section" id="changes">
        <h2>Changes to this policy</h2>
        <p>
          We may update this policy as the business changes. The &quot;Last
          updated&quot; date at the top shows when. If we make a significant
          change, we&apos;ll note it on this page and, if you&apos;re on our
          email list, let you know by email.
        </p>
      </section>

      <section className="tm-section" id="contact">
        <h2>Contact</h2>
        <address className="tm-address">
          {LEGAL_NAME}
          <br />
          5900 Balcones Drive, Ste 100
          <br />
          Austin, TX 78731
          <br />
          United States
          <br />
          <Email />
        </address>
      </section>
    </div>
  </>
);

export default Privacy;
