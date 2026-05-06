import { Link } from 'react-router-dom';

export default function Nav() {
  return (
    <nav className="bg-brand-navy sticky top-0 z-50 h-16 flex items-center">
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between w-full">
        <span className="text-white font-bold text-xl">Ishwashri Technology</span>
        <div className="flex gap-8">
          <Link to="/" className="text-white text-sm font-medium hover:text-brand-blue transition-colors">Home</Link>
          <Link to="/services" className="text-white text-sm font-medium hover:text-brand-blue transition-colors">Services</Link>
          <Link to="/about" className="text-white text-sm font-medium hover:text-brand-blue transition-colors">About</Link>
          <Link to="/contact" className="text-white text-sm font-medium hover:text-brand-blue transition-colors">Contact</Link>
          <Link to="/testimonials" className="text-white text-sm font-medium hover:text-brand-blue transition-colors">Testimonials</Link>
          <Link to="/blog" className="text-white text-sm font-medium hover:text-brand-blue transition-colors">Blog</Link>
        </div>
      </div>
    </nav>
  );
}
