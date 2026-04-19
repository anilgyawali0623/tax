import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const practices = [
  {
    icon: '🧾',
    title: 'Individual Tax Filing',
    desc: 'We help individuals accurately prepare and file their tax returns while ensuring maximum deductions and full compliance with IRS regulations. Our goal is to make tax filing simple and stress-free.',
    areas: ['Income Tax Filing', 'Tax Deductions', 'Tax Planning', 'Refund Optimization', 'IRS Compliance'],
  },
  {
    icon: '📬',
    title: 'IRS Notices Review & Response',
    desc: 'We analyze IRS notices, identify issues, and respond on your behalf with accurate documentation and strategic solutions to resolve tax disputes efficiently.',
    areas: ['IRS Notice Handling', 'Tax Dispute Resolution', 'Penalty Abatement', 'Audit Support', 'Response Preparation'],
  },
  {
    icon: '✏️',
    title: 'Tax Corrections & Amendments',
    desc: 'We assist in correcting previously filed tax returns and submitting amended returns to ensure your records are accurate and compliant with tax regulations.',
    areas: ['Amended Returns', 'Error Corrections', 'Missed Income Reporting', 'Refund Adjustments', 'Compliance Fixes'],
  },
  {
    icon: '📊',
    title: 'Bookkeeping & Payroll Management',
    desc: 'We provide reliable bookkeeping and payroll services to help businesses maintain accurate financial records, manage employee payments, and stay tax compliant.',
    areas: ['Bookkeeping Services', 'Payroll Processing', 'Financial Reporting', 'Expense Tracking', 'Tax Ready Accounts'],
  },
  {
    icon: '🔐',
    title: 'Secure IRS E-Filing',
    desc: 'We offer secure and efficient electronic tax filing services to ensure your returns are submitted safely, quickly, and in full compliance with IRS requirements.',
    areas: ['E-Filing Support', 'Secure Submission', 'Tax Return Processing', 'Fast Refund Filing', 'IRS Submission Compliance'],
  },
];

export default function Services() {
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
          <p className="text-xs tracking-widest uppercase mb-4" style={{ color: '#C9A84C', letterSpacing: '0.2em' }}>Practice Areas</p>
          <h1 className="font-serif text-5xl mb-6" style={{ color: '#f0e8d8' }}>Our Tax Services</h1>
          <div className="section-divider w-20 mx-auto mb-6" />
          <p className="text-stone-400 font-light leading-relaxed text-lg">
            Yoga tax solutions offers a full spectrum of tax  services, each backed by deep expertise and an unwavering commitment to client success.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practices.map(p => (
            <div key={p.title} className="glass-card p-8 group hover:border-yellow-600 transition-all duration-300"
              style={{ borderRadius: '2px' }}>
              <div className="text-4xl mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">{p.icon}</div>
              <h3 className="font-serif text-xl mb-3" style={{ color: '#f0e8d8' }}>{p.title}</h3>
              <p className="text-stone-400 font-light text-sm leading-relaxed mb-5">{p.desc}</p>
              <div className="section-divider mb-5" />
              <ul className="flex flex-col gap-2">
                {p.areas.map(a => (
                  <li key={a} className="flex items-center gap-2 text-xs text-stone-400 font-light">
                    <span style={{ color: '#C9A84C' }}>›</span> {a}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

     

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2 className="font-serif text-3xl mb-4" style={{ color: '#f0e8d8' }}>Need Tax Advice?</h2>
      
        <Link to="/contact"
          className="inline-block px-10 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-200 hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #C9A84C, #9A7A1E)', color: '#060D1C', letterSpacing: '0.15em' }}>
          Contact Us
        </Link>
      </section>
    </div>
  );
}
