import { Link } from 'react-router-dom'

const sections = [
  {
    title: 'Acceptance of Terms',
    content: (
      <p>
        By accessing or using World Cup 2026, you agree to these Terms of Use.
        If you do not agree, please do not use the app.
      </p>
    ),
  },
  {
    title: 'About This App',
    content: (
      <p>
        World Cup 2026 is an unofficial fan-built web application for browsing
        tournament information, saving personal score predictions, and viewing
        AI-generated match forecasts. It is not affiliated with, endorsed by, or
        sponsored by FIFA, any national football association, or any official
        World Cup organizer.
      </p>
    ),
  },
  {
    title: 'Eligibility',
    content: (
      <p>
        You must be able to form a binding agreement under the laws that apply to
        you. If you are under the age required in your jurisdiction, you may use
        the app only with permission from a parent or legal guardian.
      </p>
    ),
  },
  {
    title: 'Permitted Use',
    content: (
      <>
        <p className="mb-3">You may use the app for personal, non-commercial purposes. You agree not to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Use the app for any unlawful purpose</li>
          <li>Attempt to disrupt, overload, or reverse engineer the app</li>
          <li>Scrape or redistribute data in a way that violates third-party terms</li>
          <li>Misrepresent the app as an official FIFA or World Cup product</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Third-Party Content & Services',
    content: (
      <>
        <p className="mb-3">
          Match data, team information, and related content may be sourced from
          third parties, including{' '}
          <a
            href="https://worldcup26.ir"
            target="_blank"
            rel="noreferrer"
            className="text-wc-green hover:underline"
          >
            worldcup26.ir
          </a>{' '}
          and ESPN. We do not guarantee the accuracy, completeness, or
          timeliness of third-party data.
        </p>
        <p>
          Your use of third-party services is subject to their own terms and
          policies.
        </p>
      </>
    ),
  },
  {
    title: 'Predictions & AI Forecasts',
    content: (
      <>
        <p className="mb-3">
          <strong className="text-gray-200">My Picks</strong> lets you save score
          predictions locally in your browser. Points and rankings are for
          entertainment only.
        </p>
        <p>
          <strong className="text-gray-200">AI Picks</strong> are generated from
          odds, standings, and statistical models. They are estimates only and
          should not be treated as betting advice, financial guidance, or
          guaranteed outcomes.
        </p>
      </>
    ),
  },
  {
    title: 'Intellectual Property',
    content: (
      <p>
        Team names, logos, trademarks, and official tournament branding belong to
        their respective owners. The app&apos;s layout, code, and original content
        are provided by the project author unless otherwise noted. Do not copy or
        reuse materials from this app without permission where required.
      </p>
    ),
  },
  {
    title: 'Disclaimer of Warranties',
    content: (
      <p>
        The app is provided &quot;as is&quot; and &quot;as available&quot; without
        warranties of any kind, whether express or implied. We do not warrant that
        the app will be uninterrupted, error-free, or free of harmful components.
      </p>
    ),
  },
  {
    title: 'Limitation of Liability',
    content: (
      <p>
        To the fullest extent permitted by law, the app operator will not be liable
        for any indirect, incidental, special, consequential, or punitive
        damages arising from your use of the app, including reliance on match
        data, predictions, or AI forecasts.
      </p>
    ),
  },
  {
    title: 'Changes to These Terms',
    content: (
      <p>
        We may update these Terms of Use from time to time. The latest version will
        always be available on this page. Continued use of the app after changes
        are posted means you accept the updated terms.
      </p>
    ),
  },
  {
    title: 'Privacy',
    content: (
      <p>
        Your use of the app is also governed by our{' '}
        <Link to="/privacy" className="text-wc-green hover:underline">
          Privacy Policy
        </Link>
        , which explains how data is handled.
      </p>
    ),
  },
  {
    title: 'Contact',
    content: (
      <p>
        Questions about these terms? Reach out via{' '}
        <a
          href="https://github.com/Emmyekwe"
          target="_blank"
          rel="noreferrer"
          className="text-wc-gold hover:underline"
        >
          GitHub (Emmyekwe)
        </a>
        .
      </p>
    ),
  },
]

export default function TermsOfUsePage() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Terms of Use</h2>
        <p className="mt-1 text-gray-400">Last updated: June 14, 2026</p>
      </div>

      <div className="space-y-6">
        {sections.map(({ title, content }) => (
          <section
            key={title}
            className="rounded-xl border border-wc-border bg-wc-card/60 p-6 backdrop-blur-sm"
          >
            <h3 className="mb-3 text-lg font-semibold text-white">{title}</h3>
            <div className="text-sm leading-relaxed text-gray-400">{content}</div>
          </section>
        ))}
      </div>
    </div>
  )
}
