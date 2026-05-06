import { useEffect } from 'react';
import PlaceholderComing from '../components/PlaceholderComing';

export default function Blog() {
  useEffect(() => {
    document.title = 'Blog | Ishwashri Technology';
  }, []);

  return (
    <main className="flex-1">
      {/* Header */}
      <section className="bg-brand-navy py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white text-center">Blog</h1>
        </div>
      </section>

      <PlaceholderComing
        title="Insights Coming Soon"
        subtitle="Our team is writing articles on Salesforce, Data, AI, and more. Stay tuned."
      />
    </main>
  );
}
