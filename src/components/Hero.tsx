import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="events" className="relative pt-20">
      <div className="max-w-7xl mx-auto px-5 pt-6">
        <div className="relative overflow-hidden rounded-lg min-h-[520px] flex items-center bg-[#0a0a0c]">
          {/* Car image sits on the RIGHT half */}
          <img
            src="/images/hero-arena.png"
            alt="Robotics arena battle"
            className="absolute right-0 top-0 h-full w-[65%] object-cover object-center"
          />
          {/* Dark slate extends the background to the LEFT and fades over the image */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c] from-35% via-[#0a0a0c]/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent" />

          

          {/* Live banner */}
          <div className="absolute top-6 right-6 flex items-center gap-2 bg-[#0a0a0c]/80 backdrop-blur px-3 py-1.5 rounded">
            <span className="w-2 h-2 rounded-full bg-[#ff3b30] animate-pulse" />
            <span className="font-tech font-semibold text-xs text-[#ff3b30]">LIVE</span>
            <span className="font-tech text-xs text-[#9a9aa2]">: Episode 14 &middot; Bengaluru Regionals</span>
            <span className="font-tech font-bold text-xs text-[#ff3b30] pl-1">WATCH LIVE</span>
          </div>

          {/* Content */}
          <div className="relative z-10 px-6 md:px-12 w-full max-w-4xl">
             <div style={{ width: '110px', height: '5px', background: '#ff4c4c', marginBottom: '24px' }} />
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-display text-white whitespace-nowrap"
              style={{ fontWeight: 600, letterSpacing: '0.02em', fontSize: 'clamp(2rem, 5.2vw, 72px)', lineHeight: 1.05 }}
            >
              INDIA'S ULTIMATE<br />ROBOTICS ARENA
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-tech text-base md:text-lg text-white/90 mt-5"
            >
              Build.Compete.Rank.The National<br />Ecosystem for Robotics Arena
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <button className="font-tech font-semibold text-sm text-white bg-[#ff3b30] px-6 py-3 hover:bg-[#c41e1e] transition-colors">
                CREATE ACCOUNT
              </button>
              <button className="font-tech font-semibold text-sm text-white border border-white/40 px-6 py-3 hover:bg-white/10 transition-colors">
                EXPLORE EVENTS
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}