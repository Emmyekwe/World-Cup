import { Link } from 'react-router-dom'

const sections = [
  {
    title: 'Overview',
    content: (
      <p>
        This Cookies Policy explains how World Cup 2026 uses cookies and similar
        technologies. It should be read alongside our{' '}
        <Link to="/privacy" className="text-wc-green hover:underline">
          Privacy Policy
        </Link>
        .
      </p>
    ),
  },
  {
    title: 'What Are Cookies?',
    content: (
      <p>
        Cookies are small text files stored on your device when you visit a
        website. They help sites remember preferences, keep sessions secure, or
        understand how a site is used. Similar technologies include local
        storage, session storage, and pixels.
      </p>
    ),
  },
  {
    title: 'Cookies We Use',
    content: (
      <>
        <p className="mb-3">
          The app itself does <strong className="text-gray-200">not</strong> set
          advertising, analytics, or tracking cookies.
        </p>
        <p>
          We do not use cookie banners because we do not deploy first-party
          cookies for tracking or marketing purposes in the application code.
        </p>
      </>
    ),
  },
  {
    title: 'Local Storage',
    content: (
      <p>
        If you use <strong className="text-gray-200">My Picks</strong>, your
        score predictions are stored in your browser&apos;s local storage under
        the key <code className="text-gray-300">wc2026-score-predictions</code>.
        This is not a cookie, but it is stored on your device in a similar way
        and persists until you clear it or remove site data for this app.
      </p>
    ),
  },
  {
    title: 'Third-Party Cookies',
    content: (
      <>
        <p className="mb-3">
          When the app loads data from external services, those providers may set
          their own cookies or collect technical information according to their
          policies. This may include:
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
            — tournament data API
          </li>
          <li>ESPN — odds and scoreboard data for AI predictions</li>
        </ul>
        <p className="mt-3">
          We do not control third-party cookies. Please review each
          provider&apos;s cookie and privacy policies for details.
        </p>
      </>
    ),
  },
  {
    title: 'Hosting & Infrastructure',
    content: (
      <p>
        If this app is hosted on a platform such as Vercel, Netlify, or
        Cloudflare, that provider may use cookies or similar technologies for
        security, performance, or traffic analytics. Those cookies are governed by
        the host&apos;s policies, not by this application directly.
      </p>
    ),
  },
  {
    title: 'Managing Cookies & Storage',
    content: (
      <>
        <p className="mb-3">You can control cookies and stored data through your browser:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Block or delete cookies in your browser settings</li>
          <li>Clear site data or local storage for this website</li>
          <li>Use private or incognito mode for a temporary session</li>
        </ul>
        <p className="mt-3">
          Clearing local storage will remove your saved score predictions on
          that device.
        </p>
      </>
    ),
  },
  {
    title: 'Changes to This Policy',
    content: (
      <p>
        We may update this Cookies Policy if our use of cookies or similar
        technologies changes. The latest version will always be available on
        this page.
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

export default function CookiesPolicyPage() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Cookies Policy</h2>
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
