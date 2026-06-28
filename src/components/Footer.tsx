import { FaYoutube, FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa'
import { footerLinks } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-[#ff3b30]/30 mt-8">
      <div className="max-w-7xl mx-auto px-5 py-12">
        <div className="grid md:grid-cols-[1fr_1fr_1fr] gap-8">
          {/* Quick links */}
          <div>
            <h4 className="font-tech font-bold text-sm text-white tracking-widest mb-4">QUICK LINKS</h4>
            <ul className="space-y-2">
              {footerLinks.quick.map((link) => (
                <li key={link}>
                  <a href="#" className="font-tech text-sm text-[#9a9aa2] hover:text-[#ff3b30] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div>
            <ul className="space-y-2 md:mt-9">
              {footerLinks.support.map((link) => (
                <li key={link}>
                  <a href="#" className="font-tech text-sm text-[#9a9aa2] hover:text-[#ff3b30] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:text-right">
            <h4 className="font-tech font-bold text-sm text-white tracking-widest mb-4">SOCIAL MEDIA</h4>
            <div className="flex gap-3 md:justify-end">
              {[FaYoutube, FaInstagram, FaFacebookF, FaTwitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-[#141417] border border-[#2a2a30] flex items-center justify-center text-[#9a9aa2] hover:text-white hover:border-[#ff3b30] transition-colors"
                  aria-label="Social media"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#2a2a30] flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1">
            <span className="font-display font-black text-sm text-[#ff3b30]">BOT</span>
            <span className="font-display font-black text-sm text-white">LEAGUE</span>
          </div>
          <p className="font-tech text-xs text-[#5a5a62]">© 2026 BotLeague. India's Ultimate Robotics Arena.</p>
        </div>
      </div>
    </footer>
  )
}
