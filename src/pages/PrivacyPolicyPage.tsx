const sections = [
  {
    title: 'Overview',
    content: (
      <p>
        World Cup 2026 is a fan-built web app for browsing tournament data,
        making score predictions, and viewing AI-generated match forecasts. This
        policy explains what information the app uses and how it is handled.
      </p>
    ),
  },
  {
    title: 'Information We Collect',
    content: (
      <>
        <p className="mb-3">
          We do not require an account, and we do not ask for your name, email,
          or payment details.
        </p>
        <p>
          If you use <strong className="text-gray-200">My Picks</strong>, your
          score predictions are saved in your browser&apos;s local storage on
          your device only. This data never leaves your device unless you clear
          your browser data or use a different browser or device.
        </p>
      </>
    ),
  },
  {
    title: 'Third-Party Data Sources',
    content: (
      <>
        <p className="mb-3">
          The app fetches public tournament data from third-party services,
          including:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <a
              href="https://worldcup26.ir"
              target="_blank"
              rel="noreferrer"
              className="text-wc-green hover:underline"
            >
              worldcup26.ir
            </a>{' '}
            — teams, groups, matches, and stadiums
          </li>
          <li>
            ESPN — odds and scoreboard data used for AI match predictions
          </li>
        </ul>
        <p className="mt-3">
          When you use the app, your browser may send standard request
          information (such as your IP address and browser type) to these
          services according to their own privacy policies.
        </p>
      </>
    ),
  },
  {
    title: 'Cookies & Analytics',
    content: (
      <p>
        The app itself does not set tracking cookies or run analytics. If you
        deploy or host this app through a third-party platform (for example
        Vercel or Netlify), that host may collect usage or performance data as
        described in their privacy policy.
      </p>
    ),
  },
  {
    title: 'Data Retention & Deletion',
    content: (
      <p>
        Predictions stored in local storage remain on your device until you
        remove them by clearing the prediction for a match, clearing site data in
        your browser, or uninstalling/clearing browser storage for this site.
      </p>
    ),
  },
  {
    title: "Children's Privacy",
    content: (
      <p>
        This app is intended for general audiences. We do not knowingly collect
        personal information from children. Because no personal accounts are
        created, no child-specific data is stored on our servers.
      </p>
    ),
  },
  {
    title: 'Changes to This Policy',
    content: (
      <p>
        We may update this privacy policy from time to time. The latest version
        will always be available on this page. Continued use of the app after
        changes are posted means you accept the updated policy.
      </p>
    ),
  },
  {
    title: 'Contact',
    content: (
      <p>
        Questions about this policy? Reach out via{' '}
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

export default function PrivacyPolicyPage() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Privacy Policy</h2>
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
