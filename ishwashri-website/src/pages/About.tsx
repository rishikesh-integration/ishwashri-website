import { useEffect } from 'react';

export default function About() {
  useEffect(() => {
    document.title = 'About | Ishwashri Technology';
  }, []);

  return (
    <main className="flex-1">
      {/* Section 1 — Header */}
      <section className="bg-brand-navy py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white text-center">About Us</h1>
        </div>
      </section>

      {/* Section 2 — Company Story */}
      <section className="bg-white py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-navy mb-6">Who We Are</h2>
          <p className="text-brand-text text-base leading-relaxed mb-4">
            Ishwashri Technology was founded by technologists who saw a gap in the market: most IT
            consulting firms optimise for speed of delivery at the expense of long-term code quality
            and maintainability. We set out to do both — deliver fast and build right.
          </p>
          <p className="text-brand-text text-base leading-relaxed">
            We are a specialist IT consulting firm working with mid-market and enterprise clients
            across industries. Our focus areas — Salesforce, Data, AI, Pricing, and Integration —
            reflect the technology layers that drive modern business operations.
          </p>
        </div>
      </section>

      {/* Section 3 — Mission and Vision */}
      <section className="bg-brand-surface py-16 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-white rounded-2xl p-10 border border-brand-border">
              <p className="text-xs font-semibold text-brand-blue uppercase tracking-widest mb-3">
                Our Mission
              </p>
              <h3 className="text-2xl font-bold text-brand-navy mb-4">
                Deliver with precision, build for longevity.
              </h3>
              <p className="text-brand-text text-sm leading-relaxed">
                We help organisations implement technology solutions that are right-sized for today
                and ready for tomorrow — cutting unnecessary complexity while maintaining the
                flexibility to evolve.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-2xl p-10 border border-brand-border">
              <p className="text-xs font-semibold text-brand-blue uppercase tracking-widest mb-3">
                Our Vision
              </p>
              <h3 className="text-2xl font-bold text-brand-navy mb-4">
                A world where technology debt doesn't hold businesses back.
              </h3>
              <p className="text-brand-text text-sm leading-relaxed">
                We believe the best technology investment is one that pays dividends long after
                go-live. Our vision is to be the firm that enterprises trust to keep their
                technology estate lean, modern, and competitive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — Values Strip */}
      <section className="bg-brand-navy py-16 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">What We Stand For</h2>
          <div className="grid grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-lg font-bold text-brand-blue mb-2">Innovation</h3>
              <p className="text-sm text-slate-300">
                We adopt modern approaches early — when it benefits our clients.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-brand-blue mb-2">Sustainability</h3>
              <p className="text-sm text-slate-300">
                We write code that's maintainable, documented, and extensible.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-brand-blue mb-2">Transparency</h3>
              <p className="text-sm text-slate-300">
                We tell clients what they need to hear, not what they want to hear.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-brand-blue mb-2">Partnership</h3>
              <p className="text-sm text-slate-300">
                We work as an extension of your team, not as an external vendor.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
