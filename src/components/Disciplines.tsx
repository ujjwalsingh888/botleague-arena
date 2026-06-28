import { motion } from 'framer-motion'
import { disciplines } from '../data/content'

const images: Record<string, string> = {
  'Robo Race': '/images/robo-race.png',
  'Line Follower': '/images/line-follower.png',
  'RC Racing': '/images/rc-racing.png',
  'FPV Drone Racing & Aeromodelling': '/images/fpv-drone.png',
  'Robo Hockey': '/images/robo-hockey.png',
  'Robo War': '/images/robo-war.png',
}

export default function Disciplines() {
  return (
    <section className="bg-[#111114] border-y border-[#1c1c20]">
      <div className="max-w-7xl mx-auto px-5 py-16">
        <p className="font-tech font-semibold text-sm text-[#ff3b30] tracking-widest mb-1">SPORTS</p>
        <h2
          className="font-display text-white mb-8"
          style={{ fontWeight: 700, fontSize: 'clamp(1.8rem, 4.5vw, 50px)', letterSpacing: '0.02em' }}
        >
          COMPETITION DISCIPLINES
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {disciplines.map((d, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group rounded-lg overflow-hidden border border-[#2a2a30] bg-[#141417]"
            >
              {/* Image on top */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={images[d.name]}
                  alt={d.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              {/* Dark caption bar below */}
              <div className="bg-[#141417] px-4 py-3">
                <p className="font-tech font-semibold text-base text-white">{d.name}</p>
              </div>
            </motion.div>
          ))}

          {/* Circuit decoration filling the last 2 cells — faded into background */}
          <div className="hidden md:block md:col-span-2 relative overflow-hidden">
            <img
              src="/images/circuit-bg.png"
              alt=""
              className="w-full h-full object-cover opacity-40"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent, black 30%, black 70%, transparent), linear-gradient(to bottom, transparent, black 30%, black 70%, transparent)',
                maskComposite: 'intersect',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent, black 30%, black 70%, transparent), linear-gradient(to bottom, transparent, black 30%, black 70%, transparent)',
                WebkitMaskComposite: 'source-in',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}