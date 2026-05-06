import { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  service?: string;
  message?: string;
}

const initialFormData: FormData = {
  name: '',
  email: '',
  company: '',
  phone: '',
  service: '',
  message: '',
};

const inputBase =
  'w-full border border-brand-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue bg-white';
const inputError = 'border-red-400';

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(data: FormData): FormErrors {
    const errs: FormErrors = {};

    if (!data.name.trim()) {
      errs.name = 'Name is required.';
    }
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errs.email = 'A valid email address is required.';
    }
    if (!data.company.trim()) {
      errs.company = 'Company is required.';
    }
    if (data.phone.trim() && !/^\+?[\d\s\-(). ]{7,20}$/.test(data.phone)) {
      errs.phone = 'Please enter a valid phone number.';
    }
    if (!data.service || data.service === '') {
      errs.service = 'Please select a service.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters.';
    }

    return errs;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for field as user edits
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(formData);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  }

  function handleReset() {
    setFormData(initialFormData);
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-brand-border p-10 text-center">
        <h3 className="text-2xl font-bold text-brand-navy mb-4">
          Thank you, {formData.name}!
        </h3>
        <p className="text-brand-muted text-sm leading-relaxed">
          We've received your message and will be in touch within 2 business days.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-8 bg-brand-blue text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-brand-text mb-1" htmlFor="name">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          className={`${inputBase} ${errors.name ? inputError : ''}`}
          placeholder="Jane Smith"
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-brand-text mb-1" htmlFor="email">
          Email <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          className={`${inputBase} ${errors.email ? inputError : ''}`}
          placeholder="jane@company.com"
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      {/* Company */}
      <div>
        <label className="block text-sm font-medium text-brand-text mb-1" htmlFor="company">
          Company <span className="text-red-500">*</span>
        </label>
        <input
          id="company"
          name="company"
          type="text"
          value={formData.company}
          onChange={handleChange}
          className={`${inputBase} ${errors.company ? inputError : ''}`}
          placeholder="Acme Corp"
        />
        {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium text-brand-text mb-1" htmlFor="phone">
          Phone <span className="text-brand-muted text-xs">(optional)</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="text"
          value={formData.phone}
          onChange={handleChange}
          className={`${inputBase} ${errors.phone ? inputError : ''}`}
          placeholder="+1 555 000 0000"
        />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>

      {/* Service of Interest */}
      <div>
        <label className="block text-sm font-medium text-brand-text mb-1" htmlFor="service">
          Service of Interest <span className="text-red-500">*</span>
        </label>
        <select
          id="service"
          name="service"
          value={formData.service}
          onChange={handleChange}
          className={`${inputBase} ${errors.service ? inputError : ''}`}
        >
          <option value="" disabled>-- Select a service --</option>
          <option value="Salesforce">Salesforce</option>
          <option value="Data">Data</option>
          <option value="AI">AI</option>
          <option value="Pricing">Pricing</option>
          <option value="Integration">Integration</option>
          <option value="Other">Other</option>
        </select>
        {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-brand-text mb-1" htmlFor="message">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          className={`${inputBase} ${errors.message ? inputError : ''}`}
          placeholder="Tell us about your project or challenge..."
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
      </div>

      <div>
        <button
          type="submit"
          className="bg-brand-blue text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Send Message
        </button>
      </div>
    </form>
  );
}
