import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { products } from '../data/products';
import {
  ArrowRightIcon,
  ChromeIcon,
  ExternalLinkIcon,
  EyeIcon,
  LayersIcon,
  LockIcon,
  MailIcon,
  PuzzleIcon,
  ServerOffIcon,
  ShieldCheckIcon,
  UsersIcon,
} from '../components/icons/Icons';

const accessCheck = products[0];

const inspectionAreas = [
  {
    icon: UsersIcon,
    title: 'Users, Profiles & Permission Sets',
    description:
      'Review user access across profiles, permission sets, and permission set groups in one focused Chrome side panel.',
  },
  {
    icon: LayersIcon,
    title: 'Object & Field Permissions',
    description:
      'Inspect object-level and field-level permissions directly from the Salesforce org open in your browser.',
  },
  {
    icon: EyeIcon,
    title: 'Public Groups & Org Details',
    description:
      'Check public groups and basic org context—complete with a configurable production warning bar and custom org nicknames.',
  },
  {
    icon: LockIcon,
    title: 'Record Ownership & Sharing',
    description:
      'When you add a record, inspect that record’s name, owner, and sharing settings without modifying anything.',
  },
];

const privacyPillars = [
  {
    icon: ShieldCheckIcon,
    title: '100% Read-Only',
    description:
      'Every request the extension makes is read-only. It never edits records, permissions, or metadata in your Salesforce org.',
  },
  {
    icon: ServerOffIcon,
    title: 'No External Server',
    description:
      'All requests go straight from your browser to your own Salesforce org using your existing login. Nothing is sent to Oxtana or third parties.',
  },
  {
    icon: LockIcon,
    title: 'No Analytics or Tracking',
    description:
      'No telemetry, no cookies of our own, and no third-party trackers. Results stay in memory while the side panel is open and clear when it closes.',
  },
];

const permissions = [
  {
    name: 'Cookies on Salesforce domains',
    reason: 'Used solely to read with the Salesforce session already open in your browser.',
  },
  {
    name: 'Access to Salesforce sites',
    reason: 'Needed to call your org’s API and display the optional production warning bar.',
  },
  {
    name: 'Side panel & storage',
    reason:
      'Displays the extension side panel and stores only four local preferences: production warning bar toggle, hiding unused profiles/permission sets, org nicknames, and welcome card state.',
  },
];

const AccessCheckPage: React.FC = () => {
  return (
    <div className="bg-white text-slate-700 font-sans leading-normal tracking-tight min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header isHomePage={false} />

      <main id="main-content" className="flex-grow">
        {/* Hero */}
        <section className="pt-12 pb-20 md:pt-20 md:pb-24 bg-gradient-to-b from-slate-50/80 to-white border-b border-slate-100">
          <div className="container mx-auto px-6 max-w-5xl">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-8">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a href="/" className="hover:text-primary transition-colors">
                    Home
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href="/#products" className="hover:text-primary transition-colors">
                    Products
                  </a>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-slate-900 font-semibold" aria-current="page">
                  Oxtana Access Check
                </li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                <PuzzleIcon className="w-4 h-4" aria-hidden="true" />
                Chrome Extension for Salesforce
              </span>
              <span className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-emerald-200/70">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true"></span>
                Available on Chrome Web Store
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-6">
              Oxtana Access Check
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-3xl mb-10">
              A read-only Chrome side panel extension for Salesforce admins and developers to inspect permissions, groups, and record sharing—directly from your existing browser session with zero external servers.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
              <a
                href={accessCheck.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-primary text-white font-bold py-4 px-8 rounded-xl hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
              >
                <ChromeIcon className="w-5 h-5" aria-hidden="true" />
                Install on Chrome Web Store
                <ExternalLinkIcon className="w-4 h-4 opacity-90" aria-hidden="true" />
              </a>
              <a
                href="/access-check/privacy/"
                className="inline-flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-800 font-bold py-4 px-8 rounded-xl hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-200"
              >
                <ShieldCheckIcon className="w-5 h-5 text-primary" aria-hidden="true" />
                Read Privacy Policy
              </a>
            </div>

            <p className="text-xs text-slate-500">
              Not affiliated with or endorsed by Salesforce. Salesforce is a trademark of Salesforce, Inc.
            </p>
          </div>
        </section>

        {/* What It Reads / Inspects */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-14">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                What It Inspects
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl">
                Open the side panel alongside any Salesforce org you’re logged into and quickly inspect access without leaving your tab.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {inspectionAreas.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:border-primary/25 transition-colors"
                >
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
                  <p className="text-slate-600 leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Privacy by Design */}
        <section className="py-20 bg-slate-50 border-y border-slate-100">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="mb-14">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
                Private &amp; Read-Only by Design
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl">
                Security teams want to know where org metadata goes. With Oxtana Access Check, the answer is simple: nowhere else.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {privacyPillars.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm"
                >
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-2xl flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
                </div>
              ))}
            </div>

            <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 mb-6">
                Permissions Requested
              </h3>
              <dl className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {permissions.map((perm) => (
                  <div key={perm.name}>
                    <dt className="font-bold text-slate-900 mb-2">{perm.name}</dt>
                    <dd className="text-sm text-slate-600 leading-relaxed">{perm.reason}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 pt-6 border-t border-slate-100">
                <a
                  href="/access-check/privacy/"
                  className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-dark transition-colors"
                >
                  View the full privacy policy
                  <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Support / Feedback */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="bg-slate-900 text-white p-10 md:p-14 rounded-[2.5rem] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-3">
                  Questions or feedback?
                </h2>
                <p className="text-slate-300 max-w-xl leading-relaxed">
                  Have a feature request, found a bug, or need help with Oxtana Access Check? Reach out to our product team directly.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 shrink-0">
                <a
                  href="mailto:products@oxtanatech.com"
                  className="inline-flex items-center gap-2 bg-primary text-white font-bold py-3.5 px-7 rounded-xl hover:bg-primary-dark transition-colors"
                >
                  <MailIcon className="w-5 h-5" aria-hidden="true" />
                  products@oxtanatech.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer isHomePage={false} />
    </div>
  );
};

export default AccessCheckPage;
