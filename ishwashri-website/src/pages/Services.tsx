import { useEffect } from 'react';
import { serviceDomains } from '../lib/services-data';
import ServiceCard from '../components/ServiceCard';

export default function Services() {
  useEffect(() => {
    document.title = 'Services | Ishwashri Technology';
  }, []);

  return (
    <main className="flex-1">
      {/* Hero Header */}
      <section className="bg-brand-navy py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white text-center">Our Services</h1>
          <p className="text-slate-300 text-center mt-4">
            Deep expertise across five technology domains.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="bg-brand-surface py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 gap-8">
            {serviceDomains.map((domain) => (
              <ServiceCard key={domain.id} domain={domain} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
