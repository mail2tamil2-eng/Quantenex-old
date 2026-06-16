import { useState } from 'react'
import { useInView } from '../hooks/useInView'

const TABS = [
  {
    id: 'enterprise',
    label: 'Enterprise',
    visual: { icon: '🏢', subtitle: '50,000+ users, zero passwords' },
    title: 'Secure your entire workforce — without friction',
    desc: 'Enterprise identity is broken. Employees juggle dozens of passwords, IT resets them constantly, and breaches still happen. QuantaNex replaces all of it with a cognitive layer that knows who is typing — no passwords required.',
    features: [
      'Single sign-on across all enterprise applications',
      'Continuous authentication — re-verify automatically without interrupting work',
      'Integrates with Active Directory, Okta, Azure AD, and more',
      'Zero-trust architecture with device attestation',
      'SCIM provisioning and automated lifecycle management',
    ],
  },
  {
    id: 'financial',
    label: 'Financial Services',
    visual: { icon: '🏦', subtitle: 'PSD2 compliant • Zero fraud' },
    title: 'Meet compliance and stop fraud simultaneously',
    desc: 'Financial institutions face mounting regulatory pressure and sophisticated fraud. QuantaNex delivers PSD2 SCA compliance, SOX audit trails, and behavioral fraud detection — all through a single authentication layer.',
    features: [
      'PSD2 Strong Customer Authentication (SCA) compliant',
      'Real-time transaction-level behavioral risk scoring',
      'AML and KYC integration support',
      'Full audit trail for SOX and PCI-DSS compliance',
      'Low-latency auth for high-frequency trading environments',
    ],
  },
  {
    id: 'government',
    label: 'Government & Defense',
    visual: { icon: '🛡️', subtitle: 'FedRAMP • CMMC • NIST 800-63' },
    title: 'Nation-state grade security for critical infrastructure',
    desc: 'Government agencies and defense contractors require the highest level of identity assurance. QuantaNex meets CMMC, FedRAMP, and NIST SP 800-63 requirements with quantum-safe cryptography designed for classified environments.',
    features: [
      'CMMC Level 2 and 3 compliance ready',
      'FedRAMP authorization pathway',
      'NIST SP 800-63 AAL3 identity assurance level',
      'Air-gapped deployment options available',
      'PIV / CAC card integration',
    ],
  },
  {
    id: 'healthcare',
    label: 'Healthcare',
    visual: { icon: '🏥', subtitle: 'HIPAA • Hands-free auth • EHR ready' },
    title: 'Protect patient data without slowing down care',
    desc: 'Healthcare providers need fast, hands-free authentication that doesn\'t slow clinical workflows. QuantaNex uses passive behavioral biometrics so clinicians stay authenticated continuously — while HIPAA compliance is maintained automatically.',
    features: [
      'HIPAA-compliant audit logs and access controls',
      'Hands-free continuous authentication for clinicians',
      'Epic, Cerner, and major EHR system integrations',
      'Shared workstation support with instant re-authentication',
      'HL7 FHIR API security layer',
    ],
  },
]

export default function Solutions() {
  const [active, setActive] = useState(0)
  const tab = TABS[active]
  const [ref, visible] = useInView()

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-[1200px] mx-auto px-6">

        {/* Header */}
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 bg-blue-50 text-brand text-[12.5px] font-bold uppercase tracking-widest rounded-full mb-4">
            Industry Solutions
          </span>
          <h2 className="text-4xl lg:text-[46px] font-extrabold text-slate-900 leading-tight tracking-tight">
            Built for your <span className="gradient-text">industry's unique challenges</span>
          </h2>
          <p className="text-[17.5px] text-slate-500 mt-4 max-w-[560px] mx-auto leading-relaxed">
            Every sector has different compliance requirements, threat models, and user experiences. QuantaNex adapts to all of them.
          </p>
        </div>

        {/* Tab buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className={`px-5 py-2.5 rounded-full text-[13.5px] font-semibold border-2 transition-all duration-200 ${
                active === i
                  ? 'bg-brand border-brand text-white shadow-blue'
                  : 'bg-white border-slate-200 text-slate-500 hover:border-brand hover:text-brand'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab panel */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div key={tab.id} className="animate-[fadeIn_.4s_ease]">
            <h3 className="text-[30px] font-extrabold text-slate-900 mb-3 leading-tight">{tab.title}</h3>
            <p className="text-[16px] text-slate-500 leading-relaxed mb-7">{tab.desc}</p>
            <ul className="space-y-3 mb-8">
              {tab.features.map(f => (
                <li key={f} className="flex items-start gap-3 text-[15px] text-slate-700">
                  <span className="w-5 h-5 rounded-full border-2 border-emerald-300 bg-emerald-50 flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] text-emerald-600 font-bold">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <a href="#" className="inline-flex items-center gap-2 px-7 py-3.5 bg-grad-brand text-white font-semibold rounded-xl shadow-blue hover:shadow-blue-lg hover:-translate-y-0.5 transition-all duration-200">
              Explore {tab.label} →
            </a>
          </div>

          {/* Visual */}
          <div
            className="rounded-2xl aspect-[4/3] flex items-center justify-center relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0A1628, #0F1E36)' }}
          >
            {/* grid */}
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(rgba(29,110,227,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(29,110,227,0.07) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }} />
            <div className="relative z-10 text-center text-white">
              <div className="text-7xl mb-4 drop-shadow-lg">{tab.visual.icon}</div>
              <h4 className="text-[20px] font-bold mb-2">{tab.label}</h4>
              <p className="text-white/45 text-[13px]">{tab.visual.subtitle}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
