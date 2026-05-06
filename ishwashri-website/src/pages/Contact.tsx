import { useEffect } from 'react';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact | Ishwashri Technology';
  }, []);

  return (
    <main className="flex-1">
      {/* Header */}
      <section className="bg-brand-navy py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white text-center">Contact Us</h1>
          <p className="text-slate-300 text-center mt-4">
            Tell us about your project and we'll get back to you within 2 business days.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-brand-surface py-16 px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-2 gap-16 items-start">
          {/* Left column — contact info */}
          <div>
            <h2 className="text-2xl font-bold text-brand-navy mb-6">Let's Talk</h2>
            <p className="text-brand-text text-sm leading-relaxed">
              Whether you're starting a new initiative or looking to improve an existing system,
              we'd love to hear from you.
            </p>

            <div className="flex gap-3 items-start mt-6 text-sm text-brand-text">
              <span className="font-bold min-w-fit">Email</span>
              <span>contact@ishwashritech.com</span>
            </div>
            <div className="flex gap-3 items-start mt-6 text-sm text-brand-text">
              <span className="font-bold min-w-fit">Response Time</span>
              <span>Within 2 business days</span>
            </div>
            <div className="flex gap-3 items-start mt-6 text-sm text-brand-text">
              <span className="font-bold min-w-fit">Engagements</span>
              <span>Mid-market and enterprise clients globally</span>
            </div>
          </div>

          {/* Right column — contact form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
