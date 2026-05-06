import { useEffect } from 'react';
import PlaceholderComing from '../components/PlaceholderComing';

export default function Testimonials() {
  useEffect(() => {
    document.title = 'Testimonials | Ishwashri Technology';
  }, []);

  return (
    <main className="flex-1">
      {/* Header */}
      <section className="bg-brand-navy py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white text-center">Testimonials</h1>
        </div>
      </section>

      <PlaceholderComing
        title="Client Testimonials Coming Soon"
        subtitle="We are collecting feedback from our early clients. Check back soon."
      />
    </main>
  );
}
