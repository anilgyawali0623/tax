import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const attorneys = [
  {
    name: 'Jonathan Mercer',
    title: 'Founding Partner',
    specialty: 'Corporate Law & Litigation',
    education: 'Harvard Law School, J.D.',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
  },
  {
    name: 'Diana Osei',
    title: 'Senior Partner',
    specialty: 'Family Law & Estate Planning',
    education: 'Yale Law School, J.D.',
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
  },
  {
    name: 'Marcus Rivera',
    title: 'Partner',
    specialty: 'Criminal Defense',
    education: 'Columbia Law School, J.D.',
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
  },
  {
    name: 'Priya Nair',
    title: 'Associate Partner',
    specialty: 'Real Estate & Commercial Law',
    education: 'NYU School of Law, J.D.',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
  },
];

const values = [
  { icon: '🎯', title: 'Precision', desc: 'Every detail matters. We approach each case with meticulous attention to facts, law, and strategy.' },
  { icon: '🤝', title: 'Integrity', desc: 'Our reputation is built on honesty. We tell clients what they need to hear, not what they want to hear.' },
  { icon: '💡', title: 'Innovation', desc: 'We embrace modern legal tools and creative approaches to give clients every possible advantage.' },
  { icon: '❤', title: 'Commitment', desc: 'Our clients are not case numbers. We invest personally in every outcome we pursue.' },
];

export default function About() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="pt-20">

      {/* Header */}
      <section className="relative py-24 px-6 text-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #040A14 0%, #0A1428 100%)' }}>
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)'
        }} />
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#C9A84C', letterSpacing: '0.2em' }}>Our Firm</p>
          <h1 className="font-serif text-5xl mb-6" style={{ color: '#f0e8d8' }}>YogaTax solutions</h1>
          <div className="section-divider w-20 mx-auto mb-6" />
          <p className="text-stone-400 font-light leading-relaxed text-lg">
            Yoga Tax provides reliable tax filling and advisory services led by an IRS Austin experienced Tax Examining Technican, ensuring accurate , compliant and personalized tax solutions for individuals and businesses. 
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#C9A84C' }}>Our Story</p>
          <h2 className="font-serif text-4xl mb-6" style={{ color: '#f0e8d8', lineHeight: 1.2 }}>
            Founded on <em className="gold-text not-italic">Principle</em>
          </h2>
          <p className="text-stone-400 font-light leading-relaxed mb-5">
            Jonathan Mercer founded Mercer & Associates in 1993 with a singular vision: to build a law firm that treated every client — from individuals to Fortune 500 companies — with the same fierce dedication to justice.
          </p>
          <p className="text-stone-400 font-light leading-relaxed mb-5">
            Starting as a two-attorney boutique in Midtown Manhattan, we have grown to a team of 15 exceptional legal professionals spanning six practice areas. What hasn't changed is our ethos: every client deserves the best, every time.
          </p>
          <p className="text-stone-400 font-light leading-relaxed">
            Today, Mercer & Associates is recognized as one of New York's premier law firms, consistently ranked among the top 50 litigation practices in the state.
          </p>
        </div>
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80"
            alt="Law firm office"
            className="w-full object-cover"
            style={{ height: '440px', borderRadius: '2px', filter: 'brightness(0.75)' }}
          />
          <div className="absolute inset-0" style={{ border: '1px solid rgba(201,168,76,0.25)', borderRadius: '2px' }} />
        </div>
      </section>

      {/* Values */}
      <section style={{ background: 'rgba(15,30,60,0.3)', borderTop: '1px solid rgba(201,168,76,0.1)', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#C9A84C' }}>What Drives Us</p>
            <h2 className="font-serif text-4xl" style={{ color: '#f0e8d8' }}>Our Core Values</h2>
            <div className="section-divider w-24 mx-auto mt-5" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(v => (
              <div key={v.title} className="glass-card p-7 text-center" style={{ borderRadius: '2px' }}>
                <div className="text-3xl mb-4">{v.icon}</div>
                <h4 className="font-serif text-lg mb-3" style={{ color: '#C9A84C' }}>{v.title}</h4>
                <p className="text-sm text-stone-400 font-light leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#C9A84C' }}>Our Attorneys</p>
          <h2 className="font-serif text-4xl" style={{ color: '#f0e8d8' }}>Meet the Team</h2>
          <div className="section-divider w-24 mx-auto mt-5" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {attorneys.map(a => (
            <div key={a.name} className="group">
              <div className="overflow-hidden mb-5" style={{ borderRadius: '2px' }}>
                <img
                  src={a.img}
                  alt={a.name}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  style={{ height: '300px', filter: 'brightness(0.8) grayscale(0.2)' }}
                />
              </div>
              <h4 className="font-serif text-lg" style={{ color: '#f0e8d8' }}>{a.name}</h4>
              <p className="text-xs mb-1 mt-1" style={{ color: '#C9A84C' }}>{a.title}</p>
              <p className="text-xs text-stone-400 font-light">{a.specialty}</p>
              <p className="text-xs text-stone-500 font-light mt-1">{a.education}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'rgba(201,168,76,0.05)', borderTop: '1px solid rgba(201,168,76,0.15)' }}>
        <div className="max-w-3xl mx-auto px-6 py-20 text-center">
          <h2 className="font-serif text-3xl mb-4" style={{ color: '#f0e8d8' }}>Ready to Work With Us?</h2>
          <p className="text-stone-400 font-light mb-8">Let's discuss how YogaTax Solutions can help you achieve the outcome you deserve.</p>
          <Link to="/contact"
            className="inline-block px-10 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-200 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7A1E)', color: '#060D1C', letterSpacing: '0.15em' }}>
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
