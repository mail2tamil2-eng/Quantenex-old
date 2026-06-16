const COL = [
  {
    title: 'Products',
    links: ['Cognitive AI', 'Quantum Shield', 'Hardware Trust', 'Mobile SDK', 'Admin Console'],
  },
  {
    title: 'Solutions',
    links: ['Enterprise', 'Financial Services', 'Government & Defense', 'Healthcare', 'Education'],
  },
  {
    title: 'Developers',
    links: ['Documentation', 'SDK Reference', 'API Explorer', 'Quickstart Guide', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['Our Team', 'About Us', 'Research', 'Blog', 'Careers', 'Contact'],
  },
]

const SOCIALS = ['𝕏', 'in', 'GH', 'YT']

export default function Footer() {
  return (
    <footer style={{ background: '#04091A' }} className="text-white/55">
      <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-8">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-12 border-b pb-14" style={{ borderColor:'rgba(255,255,255,0.07)' }}>

          {/* Brand */}
          <div>
            <img src="/logo-dark.png" alt="QuantaNex" className="h-9 w-auto mb-5" />
            <p className="text-[14px] leading-relaxed max-w-[260px] mb-5" style={{ color:'rgba(255,255,255,0.45)' }}>
              The Cognitive Layer for Digital Trust. Post-quantum ready authentication for the enterprise of tomorrow.
            </p>
            <p className="text-[13px] mb-5 flex items-center gap-2" style={{ color:'rgba(255,255,255,0.28)' }}>
              <span>📍</span> Greenwich, Connecticut
            </p>
            <div className="flex gap-3">
              {SOCIALS.map(s => (
                <a key={s} href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-[14px] font-bold transition-all duration-200 hover:-translate-y-0.5"
                  style={{ background:'rgba(255,255,255,0.06)', color:'rgba(255,255,255,0.45)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(29,110,227,0.22)'; e.currentTarget.style.color = '#1D6EE3' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.45)' }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COL.map(col => (
            <div key={col.title}>
              <h5 className="text-white text-[12.5px] font-bold uppercase tracking-[0.7px] mb-5">{col.title}</h5>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-[13.5px] transition-colors duration-200 hover:text-white"
                      style={{ color:'rgba(255,255,255,0.45)' }}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
          <span className="text-[13px]" style={{ color:'rgba(255,255,255,0.28)' }}>
            © 2025 QuantaNex Inc. All rights reserved.
          </span>
          <div className="flex flex-wrap gap-6">
            {['Privacy Policy', 'Terms of Service', 'Security', 'Trust Center'].map(l => (
              <a key={l} href="#" className="text-[13px] transition-colors duration-200 hover:text-white/70"
                style={{ color:'rgba(255,255,255,0.28)' }}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
