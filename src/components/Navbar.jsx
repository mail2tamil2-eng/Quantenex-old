import { useState, useEffect } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  {
    label: 'Products',
    children: [
      { icon: '🧠', label: 'Cognitive AI',     desc: 'Behavioral biometrics' },
      { icon: '⚛️', label: 'Quantum Shield',   desc: 'Post-quantum cryptography' },
      { icon: '🔩', label: 'Hardware Trust',   desc: 'FIDO2 secure elements' },
      { icon: '📱', label: 'Mobile SDK',       desc: 'iOS & Android' },
    ],
  },
  {
    label: 'Solutions',
    children: [
      { icon: '🏢', label: 'Enterprise',           desc: 'Workforce identity' },
      { icon: '🏦', label: 'Financial Services',   desc: 'PSD2 & fraud prevention' },
      { icon: '🛡️', label: 'Government & Defense', desc: 'FedRAMP & CMMC' },
      { icon: '🏥', label: 'Healthcare',           desc: 'HIPAA compliant' },
    ],
  },
  {
    label: 'Developers',
    children: [
      { icon: '📦', label: 'SDK Docs',       desc: 'All platforms' },
      { icon: '🔌', label: 'API Reference',  desc: 'REST & GraphQL' },
      { icon: '▶️', label: 'Quickstart',     desc: 'Up in 30 min' },
    ],
  },
  {
    label: 'Company',
    children: [
      { icon: '👥', label: 'Our Team',  desc: 'Meet the founders',  href: '#team' },
      { icon: '🔬', label: 'Research',  desc: 'IEEE & IETF papers', href: '#' },
      { icon: '📰', label: 'Blog',      desc: 'Latest insights',    href: '#' },
      { icon: '💼', label: 'Careers',   desc: "We're hiring",       href: '#' },
    ],
  },
  { label: 'Pricing' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navBase = `fixed top-0 left-0 right-0 z-50 transition-all duration-300`
  const navBg   = scrolled ? 'bg-white shadow-md' : 'bg-transparent'
  const linkCol = scrolled ? 'text-slate-700 hover:text-brand hover:bg-blue-50' : 'text-white/90 hover:text-white hover:bg-white/10'
  const signinCol = scrolled ? 'text-slate-700 hover:bg-slate-100' : 'text-white/85 hover:bg-white/10'

  return (
    <>
      <nav className={`${navBase} ${navBg}`}>
        <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between">

          {/* Logo */}
          <a href="#">
            {scrolled
              ? <img src="/logo-light.png" alt="QuantaNex" className="h-10 w-auto" />
              : <img src="/logo-dark.png"  alt="QuantaNex" className="h-10 w-auto" />}
          </a>

          {/* Desktop menu */}
          <ul className="hidden lg:flex items-center gap-1 list-none">
            {NAV_ITEMS.map(item => (
              <li key={item.label} className="relative group">
                <button
                  className={`flex items-center gap-1 px-3.5 py-2 rounded-lg text-[14.5px] font-medium transition-all duration-200 ${linkCol}`}
                  onMouseEnter={() => setActive(item.label)}
                  onMouseLeave={() => setActive(null)}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown size={14} className="transition-transform duration-200 group-hover:rotate-180" />
                  )}
                </button>

                {item.children && (
                  <div
                    className="absolute top-[calc(100%+8px)] left-0 min-w-[240px] bg-white rounded-xl shadow-2xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-[-6px] group-hover:translate-y-0 transition-all duration-200 z-50"
                    onMouseEnter={() => setActive(item.label)}
                    onMouseLeave={() => setActive(null)}
                  >
                    {/* arrow */}
                    <div className="absolute -top-[5px] left-5 w-3 h-3 bg-white border-l border-t border-slate-100 rotate-45" />
                    <div className="p-2">
                      {item.children.map(child => (
                        <a
                          key={child.label}
                          href={child.href ?? '#'}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-blue-50 transition-colors group/item"
                        >
                          <span className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[15px] flex-shrink-0">
                            {child.icon}
                          </span>
                          <div>
                            <div className="text-[14px] font-600 text-slate-800 font-semibold group-hover/item:text-brand transition-colors">{child.label}</div>
                            <div className="text-[12px] text-slate-400 mt-0.5">{child.desc}</div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-2">
            <a href="#" className={`px-4 py-2 text-[14.5px] font-medium rounded-lg transition-all duration-200 ${signinCol}`}>
              Sign In
            </a>
            <a href="#" className="px-5 py-2.5 bg-grad-brand text-white text-[14px] font-semibold rounded-lg shadow-blue hover:shadow-blue-lg hover:-translate-y-0.5 transition-all duration-200">
              Request Demo
            </a>
          </div>

          {/* Hamburger */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-slate-800' : 'text-white'}`}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 top-[72px] bg-white z-40 p-6 overflow-y-auto lg:hidden">
          {NAV_ITEMS.map(item => (
            <a key={item.label} href="#" className="block py-3.5 text-[16px] font-medium text-slate-700 border-b border-slate-100">
              {item.label}
            </a>
          ))}
          <div className="mt-6 flex flex-col gap-3">
            <a href="#" className="py-3 text-center border-2 border-brand text-brand font-semibold rounded-xl">Sign In</a>
            <a href="#" className="py-3 text-center bg-grad-brand text-white font-semibold rounded-xl">Request Demo</a>
          </div>
        </div>
      )}
    </>
  )
}
