import type { ServiceDomain } from '../lib/services-data';

interface ServiceCardProps {
  domain: ServiceDomain;
}

export default function ServiceCard({ domain }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-brand-border shadow-sm p-8">
      <h3 className="text-2xl font-bold text-brand-navy">{domain.name}</h3>
      <p className="text-brand-muted text-sm mt-1 mb-6">{domain.tagline}</p>
      <div className="grid grid-cols-2 gap-4">
        {domain.subServices.map((sub) => (
          <div key={sub.name} className="bg-brand-surface rounded-xl p-4">
            <p className="text-sm font-semibold text-brand-blue">{sub.name}</p>
            <p className="text-xs text-brand-text mt-1">{sub.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
