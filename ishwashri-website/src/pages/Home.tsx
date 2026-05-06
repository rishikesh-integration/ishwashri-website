import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { serviceDomains } from '../lib/services-data';

export default function Home() {
  useEffect(() => {
    document.title = 'Ishwashri Technology';
  }, []);

  return (
    <main className="flex-1">
      {/* Section 1 — Hero */}
      <section className="bg-brand-navy py-32 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-white leading-tight">
            Smarter Technology. Sustainable Results.
          </h1>
          <p className="text-lg text-slate-300 mt-6 max-w-2xl mx-auto">
            Ishwashri Technology helps enterprises modernise their Salesforce ecosystems, data
            platforms, and AI capabilities — built to last, optimised to evolve.
          </p>
          <div className="mt-10 flex gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-brand-blue text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Contact Us
            </Link>
            <Link
              to="/services"
              className="border border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-brand-navy transition-colors"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2 — Services Overview Strip */}
      <section className="bg-brand-surface py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-navy text-center mb-12">What We Do</h2>
          <div className="grid grid-cols-5 gap-6">
            {serviceDomains.map((domain) => (
              <div
                key={domain.id}
                className="bg-white rounded-xl border border-brand-border p-6 text-center"
              >
                <p className="text-lg font-bold text-brand-navy">{domain.name}</p>
                <p className="text-xs text-brand-muted mt-2">{domain.tagline}</p>
                <Link
                  to="/services"
                  className="text-brand-blue text-xs font-medium mt-4 inline-block hover:underline"
                >
                  Learn more
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Value Proposition */}
      <section className="bg-white py-20 px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-navy text-center mb-12">
            Built for the Long Run
          </h2>
          <div className="grid grid-cols-3 gap-10">
            <div className="text-center">
              <h3 className="text-lg font-bold text-brand-navy mb-3">Innovation First</h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                We adopt proven, modern technologies early — giving you a competitive edge without
                unnecessary risk.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-brand-navy mb-3">Sustainable Architecture</h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Every solution we design is optimised for future maintainability, reducing the total
                cost of ownership.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-brand-navy mb-3">Full-Cycle Expertise</h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                From strategy through testing, our teams own delivery end-to-end — one partner,
                complete accountability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — CTA Banner */}
      <section className="bg-brand-blue py-16 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to modernise your technology stack?
          </h2>
          <p className="text-white/80 mt-4">Let's talk about your goals.</p>
          <Link
            to="/contact"
            className="bg-white text-brand-blue font-semibold px-8 py-3 rounded-lg mt-8 inline-block hover:bg-slate-100 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
