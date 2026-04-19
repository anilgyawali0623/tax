import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';

const stats = [
  { value: '30+', label: 'Years of Experience' },
  { value: '2,400+', label: 'Cases Won' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '15', label: 'Expert Attorneys' },
];

const services = [
  {
    icon: '🧑‍💼',
    title: 'IRS-Experienced Professional',
    desc: 'Work with experienced tax professionals who understand IRS procedures, audits, and compliance requirements to protect your financial interests.'
  },
  {
    icon: '🧾',
    title: 'Accurate Tax Filing',
    desc: 'We ensure precise and timely tax filing for individuals and businesses, helping you maximize deductions and avoid costly errors.'
  },
  {
    icon: '🤝',
    title: 'Personalized Client Support',
    desc: 'Dedicated one-on-one support tailored to your financial situation, ensuring clear guidance throughout the entire tax process.'
  },
  {
    icon: '💰',
    title: 'Transparent Pricing Policy',
    desc: 'No hidden fees or surprise charges — we offer clear, upfront pricing so you always know what you are paying for.'
  },
  {
    icon: '🔒',
    title: 'Secure Confidential Service',
    desc: 'Your financial data is handled with strict confidentiality using secure systems and industry-standard protection measures.'
  },
  {
    icon: '📊',
    title: 'Up-to-Date Tax Compliance',
    desc: 'We stay updated with the latest IRS rules and tax regulations to ensure your filings are always compliant and accurate.'
  },
];

const testimonials = [
  {
    quote: "Mercer & Associates handled our merger with exceptional precision. Their attention to detail saved us millions.",
    name: "James Harrington",
    title: "CEO, Harrington Group"
  },
  {
    quote: "I felt supported every step of the way. Their family law team is compassionate and fiercely effective.",
    name: "Sarah Mitchell",
    title: "Client"
  },
  {
    quote: "Top-tier litigation. They turned a complex dispute around in our favor when others couldn't.",
    name: "Robert Chen",
    title: "CFO, TechNova Inc."
  },
];

export default function Home() {
  const heroRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #040A14 0%, #0A1428 50%, #060D1C 100%)' }}>

        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #C9A84C 0, #C9A84C 1px, transparent 0, transparent 50%)',
          backgroundSize: '24px 24px'
        }} />

        {/* Radial glow */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(201,168,76,0.08) 0%, transparent 70%)'
        }} />

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-28 pb-20 grid md:grid-cols-2 gap-16 items-center">

          {/* Text side */}
          <div>
            <p className="text-xs tracking-widest uppercase mb-6 animate-fade-in-up animate-delay-100"
              style={{ color: '#C9A84C', letterSpacing: '0.2em' }}>
              Established 2026 · Austin Texas
            </p>
            <h1 className="font-serif text-5xl md:text-6xl leading-tight mb-6 animate-fade-in-up animate-delay-200"
              style={{ color: '#f0e8d8', lineHeight: 1.15 }}>
              Tax services<br />
              <em className="gold-text not-italic">With Precision.</em>
            </h1>
           
            <div className="flex flex-wrap gap-4 animate-fade-in-up animate-delay-400">
              <Link to="/contact"
                className="px-8 py-3.5 text-sm tracking-widest uppercase font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #C9A84C, #9A7A1E)',
                  color: '#060D1C',
                  letterSpacing: '0.12em'
                }}>
                Booking
              </Link>
              <Link to="/services"
                className="px-8 py-3.5 text-sm tracking-widest uppercase font-light transition-all duration-200 hover:border-yellow-600"
                style={{ border: '1px solid rgba(201,168,76,0.4)', color: '#C9A84C', letterSpacing: '0.12em' }}>
                Our Services
              </Link>
            </div>
          </div>

          {/* Image side */}
          <div className="relative animate-fade-in-up animate-delay-300">
            <div className="relative overflow-hidden" style={{ borderRadius: '2px' }}>
              <img
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=700&q=80"
                alt="Law firm interior"
                className="w-full object-cover"
                style={{ height: '480px', filter: 'brightness(0.85) contrast(1.05)' }}
              />
              {/* Gold frame overlay */}
              <div className="absolute inset-0" style={{
                border: '1px solid rgba(201,168,76,0.3)',
                boxShadow: 'inset 0 0 40px rgba(0,0,0,0.4)'
              }} />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -left-5 glass-card px-6 py-4"
              style={{ borderRadius: '2px' }}>
              <p className="text-2xl font-serif font-semibold" style={{ color: '#C9A84C' }}>30+</p>
              <p className="text-xs text-stone-400 uppercase tracking-widest">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section style={{ background: 'rgba(201,168,76,0.06)', borderTop: '1px solid rgba(201,168,76,0.15)', borderBottom: '1px solid rgba(201,168,76,0.15)' }}>
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <p className="font-serif text-3xl font-bold mb-1" style={{ color: '#C9A84C' }}>{s.value}</p>
              <p className="text-xs text-stone-400 uppercase tracking-widest font-light">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#C9A84C' }}>Why Choose Us</p>
          <h2 className="font-serif text-4xl" style={{ color: '#f0e8d8' }}>Our Practice Areas</h2>
          <div className="section-divider w-24 mx-auto mt-5" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(s => (
            <div key={s.title} className="glass-card p-7 group hover:border-yellow-600 transition-all duration-300 cursor-pointer"
              style={{ borderRadius: '2px' }}>
              <div className="text-3xl mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">{s.icon}</div>
              <h3 className="font-serif text-lg mb-3" style={{ color: '#f0e8d8' }}>{s.title}</h3>
              <p className="text-sm text-stone-400 font-light leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/services"
            className="text-sm tracking-widest uppercase font-light transition-colors duration-200"
            style={{ color: '#C9A84C', borderBottom: '1px solid rgba(201,168,76,0.4)', paddingBottom: '2px' }}>
            View All Services →
          </Link>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section style={{ background: 'rgba(15,30,60,0.3)', borderTop: '1px solid rgba(201,168,76,0.1)', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>
        <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1521791055366-0d553872952f?w=700&q=80"
              alt="Attorneys at work"
              className="w-full object-cover"
              style={{ height: '420px', borderRadius: '2px', filter: 'brightness(0.8)' }}
            />
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#C9A84C' }}>Why Mercer</p>
            <h2 className="font-serif text-4xl mb-6" style={{ color: '#f0e8d8', lineHeight: 1.2 }}>
              A Legacy Built on <em className="gold-text not-italic">Trust</em>
            </h2>
            <p className="text-stone-400 font-light leading-relaxed mb-8">
              At Mercer & Associates, we don't just practice law — we architect outcomes. Every case is approached with the rigor of scholarship and the tenacity of a champion.
            </p>
            {[
              'Personalized strategy for every client',
              'Transparent communication at every stage',
              'Track record of landmark victories',
              'Multilingual legal team',
            ].map(item => (
              <div key={item} className="flex items-start gap-3 mb-4">
                <span className="mt-1 w-4 h-4 flex-shrink-0 flex items-center justify-center text-xs font-bold"
                  style={{ color: '#C9A84C' }}>✓</span>
                <p className="text-sm text-stone-300 font-light">{item}</p>
              </div>
            ))}
            <Link to="/about"
              className="inline-block mt-4 px-7 py-3 text-sm tracking-widest uppercase font-light transition-all duration-200 hover:scale-105"
              style={{ border: '1px solid rgba(201,168,76,0.4)', color: '#C9A84C', letterSpacing: '0.1em' }}>
              Meet the Team
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#C9A84C' }}>Testimonials</p>
          <h2 className="font-serif text-4xl" style={{ color: '#f0e8d8' }}>What Clients Say</h2>
          <div className="section-divider w-24 mx-auto mt-5" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(t => (
            <div key={t.name} className="glass-card p-8" style={{ borderRadius: '2px' }}>
              <p className="text-4xl font-serif mb-4" style={{ color: '#C9A84C', opacity: 0.4 }}>"</p>
              <p className="text-stone-300 font-light leading-relaxed mb-6 text-sm italic">{t.quote}</p>
              <div className="section-divider mb-4" />
              <p className="text-sm font-medium" style={{ color: '#C9A84C' }}>{t.name}</p>
              <p className="text-xs text-stone-500 font-light mt-1">{t.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.12), rgba(201,168,76,0.04))', borderTop: '1px solid rgba(201,168,76,0.2)', borderBottom: '1px solid rgba(201,168,76,0.2)' }}>
        <div className="max-w-3xl mx-auto px-6 py-20 text-center">
          <h2 className="font-serif text-4xl mb-5" style={{ color: '#f0e8d8' }}>
            Ready to Discuss Your Case?
          </h2>
          <p className="text-stone-400 font-light mb-8 leading-relaxed">
            Schedule a confidential consultation with one of our senior attorneys. No obligation — just expert guidance.
          </p>
          <Link to="/contact"
            className="inline-block px-10 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-200 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #C9A84C, #9A7A1E)',
              color: '#060D1C',
              letterSpacing: '0.15em'
            }}>
            Booking
          </Link>
        </div>
      </section>
    </div>
  );
}
