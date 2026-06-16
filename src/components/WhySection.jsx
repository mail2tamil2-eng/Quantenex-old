import { useInView } from '../hooks/useInView'

const METRICS = [
  { num: '99.9%', numClass: 'gradient-text',        label: 'Authentication accuracy with zero false positives in enterprise deployments', accent: true },
  { num: '100%',  numClass: 'text-emerald-400',     label: 'Password-free — no master passwords, no password reset flows' },
  { num: '256-bit', numClass: 'gradient-text',      label: 'Post-quantum key security using NIST-approved ML-KEM lattice cryptography' },
  { num: '3+',    numClass: 'text-violet-400',      label: 'Patents pending across behavioral AI and quantum-safe protocol innovations' },
]

export default function WhySection() {
  const [leftRef, leftVis]   = useInView()
  const [rightRef, rightVis] = useInView()

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: '#050D1E' }}>
      {/* decorative glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(29,110,227,0.14) 0%, transparent 65%)' }} />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6,214,245,0.09) 0%, transparent 65%)' }} />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        {/* Left */}
        <div
          ref={leftRef}
          className={`transition-all duration-700 ${leftVis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="inline-flex px-4 py-1.5 mb-5 rounded-full text-[12.5px] font-bold uppercase tracking-widest"
            style={{ background:'rgba(6,214,245,0.1)', color:'#06D6F5', border:'1px solid rgba(6,214,245,0.2)' }}>
            Why QuantaNex
          </span>
          <h2 className="text-4xl lg:text-[46px] font-extrabold text-white leading-tight tracking-tight mb-5">
            The only platform built for{' '}
            <span className="gradient-text">threats that don't exist yet</span>
          </h2>
          <p className="text-[17px] leading-relaxed mb-9" style={{ color:'rgba(255,255,255,0.55)' }}>
            Quantum computers will break RSA and ECC encryption. QuantaNex is the only authentication platform architected from the ground up with post-quantum algorithms at its core — not bolted on as an afterthought.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a href="#" className="px-7 py-3.5 bg-grad-brand text-white font-semibold rounded-xl shadow-blue hover:shadow-blue-lg hover:-translate-y-0.5 transition-all duration-200">
              See the Architecture
            </a>
            <a href="#"
              className="px-7 py-3.5 text-white font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5"
              style={{ background:'rgba(255,255,255,0.08)', border:'2px solid rgba(255,255,255,0.2)' }}>
              Read the Research
            </a>
          </div>
        </div>

        {/* Right */}
        <div
          ref={rightRef}
          className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-150 ${rightVis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {METRICS.map(m => (
            <div
              key={m.num}
              className={`rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 cursor-default ${
                m.accent ? 'border border-blue-500/30' : 'border border-white/8'
              }`}
              style={{ background: m.accent ? 'rgba(29,110,227,0.14)' : 'rgba(255,255,255,0.05)' }}
            >
              <div className={`text-[38px] font-black leading-none tracking-tight mb-3 ${m.numClass}`}>{m.num}</div>
              <p className="text-[13.5px] leading-relaxed" style={{ color:'rgba(255,255,255,0.48)' }}>{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
