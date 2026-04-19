import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#040A14', borderTop: '1px solid rgba(201,168,76,0.15)' }}>
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 flex items-center justify-center"
                style={{ border: '1px solid #C9A84C' }}>
                <span className="gold-text font-serif font-bold text-sm">M</span>
              </div>
              <span className="font-serif text-lg text-stone-100">
                Mercer <span style={{ color: '#C9A84C' }}>&</span> Associates
              </span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed font-light">
              Trusted legal counsel with decades of excellence. Protecting your rights, securing your future.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-5" style={{ color: '#C9A84C' }}>Navigate</h4>
            <div className="flex flex-col gap-3">
              {[['/', 'Home'], ['/services', 'Services'], ['/about', 'About Us'], ['/contact', 'Contact']].map(([to, label]) => (
                <Link key={to} to={to}
                  className="text-sm text-stone-400 hover:text-stone-200 transition-colors duration-200 font-light w-fit">
                  {label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs tracking-widest uppercase mb-5" style={{ color: '#C9A84C' }}>Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-stone-400 font-light">
              <p>123 Justice Avenue, Suite 800<br />New York, NY 10001</p>
              <p>+1 (212) 555-0192</p>
              <p>info@mercerassociates.com</p>
              <p className="text-xs mt-1">Mon–Fri: 9:00 AM – 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="section-divider mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-stone-600 font-light">
          <p>© {new Date().getFullYear()} Mercer & Associates. All rights reserved.</p>
          <p>Attorney Advertising. Prior results do not guarantee a similar outcome.</p>
        </div>
      </div>
    </footer>
  );
}
