import { useInView } from '../hooks/useInView'

const PILLARS = [
  {
    icon: '🧠',
    color: 'bg-blue-50 text-blue-600',
    accent: 'group-hover:border-blue-400/50',
    title: 'Cognitive AI',
    desc: 'Behavioral biometrics that continuously authenticate users through typing patterns, mouse dynamics, and interaction rhythms — invisible to the user, impossible to replicate.',
    tags: ['Continuous Auth', 'Zero Friction', 'ML-Powered'],
    link: 'Explore Cognitive AI',
  },
  {
    icon: '⚛️',
    color: 'bg-cyan-50 text-cyan-600',
    accent: 'group-hover:border-cyan-400/50',
    title: 'Quantum Resilience',
    desc: 'NIST-standardized post-quantum cryptographic protocols (ML-KEM, ML-DSA) embedded at the architecture level, protecting against tomorrow\'s quantum computing threats today.',
    tags: ['NIST PQC', 'ML-DSA', 'Lattice-Based'],
    link: 'Explore Quantum Shield',
  },
  {
    icon: '🔩',
    color: 'bg-violet-50 text-violet-600',
    accent: 'group-hover:border-violet-400/50',
    title: 'Hardware Root of Trust',
    desc: 'FIDO2-compliant security keys with tamper-resistant secure elements and hardware-backed cryptography that keeps private keys locked in silicon, never in software.',
    tags: ['FIDO2 / WebAuthn', 'Secure Enclave', 'TPM 2.0'],
    link: 'Explore Hardware Trust',
  },
]

function PillarCard({ pillar, delay }) {
  const [ref, visible] = useInView()
  return (
    <div
      ref={ref}
      className={`group border-[1.5px] border-slate-200 ${pillar.accent} rounded-2xl p-9 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-default ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms`, transitionDuration: '600ms' }}
    >
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 ${pillar.color}`}>
        {pillar.icon}
      </div>
      <h3 className="text-[21px] font-bold text-slate-900 mb-3">{pillar.title}</h3>
      <p className="text-[15px] text-slate-500 leading-relaxed">{pillar.desc}</p>
      <div className="flex flex-wrap gap-2 mt-5">
        {pillar.tags.map(t => (
          <span key={t} className="px-3 py-1 bg-slate-100 text-slate-500 text-[12px] font-semibold rounded-full">{t}</span>
        ))}
      </div>
      <a href="#" className="inline-flex items-center gap-1.5 mt-5 text-[14px] font-semibold text-brand hover:gap-3 transition-all duration-200">
        {pillar.link} <span>→</span>
      </a>
    </div>
  )
}

export default function Platform() {
  const [ref, visible] = useInView()
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="inline-block px-4 py-1.5 bg-blue-50 text-brand text-[12.5px] font-bold uppercase tracking-widest rounded-full mb-4">
            Core Platform
          </span>
          <h2 className="text-4xl lg:text-[46px] font-extrabold text-slate-900 leading-tight tracking-tight">
            A unified authentication platform<br className="hidden lg:block" /> for the <span className="gradient-text">quantum age</span>
          </h2>
          <p className="text-[17.5px] text-slate-500 leading-relaxed mt-4 max-w-[560px] mx-auto">
            Three interlocking pillars that make QuantaNex the most secure, seamless, and future-proof authentication system available.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PILLARS.map((p, i) => <PillarCard key={p.title} pillar={p} delay={i * 120} />)}
        </div>
      </div>
    </section>
  )
}
