import { motion } from 'framer-motion'
import { FaArrowRight } from 'react-icons/fa'
import { features, categories } from '../data/content'

export default function About() {
  return (
    <section id="community">
      {/* What is BotLeague — semi-dark band */}
      <div className="bg-[#111114] border-y border-[#1c1c20]">
        <div className="max-w-7xl mx-auto px-5 py-16">
          <h2
            className="font-display text-white mb-10"
            style={{ fontWeight: 700, fontSize: 'clamp(1.8rem, 4.5vw, 50px)', letterSpacing: '0.02em' }}
          >
            WHAT IS BOTLEAGUE?
          </h2>

          <div className="grid md:grid-cols-[1fr_1fr_auto] gap-8 items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 md:col-span-2">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <p className="font-display font-bold text-lg text-[#ff3b30] mb-1">{f.num}</p>
                  <h3 className="font-tech font-bold text-base text-white mb-1">{f.title}</h3>
                  <p className="font-tech text-sm text-[#9a9aa2] leading-snug">"{f.desc}"</p>
                </motion.div>
              ))}
            </div>

            {/* Tech graphic image */}
            <div className="hidden md:flex items-center justify-center">
              <img
                src="/images/botleague-tech.png"
                alt="BotLeague ecosystem"
                className="w-64 h-64 object-contain opacity-90"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-5 py-16">
        <h2
          className="font-display text-white mb-8"
          style={{ fontWeight: 700, fontSize: 'clamp(1.6rem, 4vw, 40px)', letterSpacing: '0.02em' }}
        >
          CATEGORIES
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`border rounded-lg p-5 group transition-colors ${
                i === 0
                  ? 'border-[#f5b41a]/60 bg-gradient-to-b from-[#f5b41a]/15 to-[#141417]'
                  : 'border-[#2a2a30] bg-[#141417] hover:border-[#f5b41a]/50'
              }`}
            >
              <img
                src={`/images/cat-${i + 1}.png`}
                alt={cat.name}
                className="h-16 w-16 object-contain mb-6"
              />
              <h3 className="font-tech font-bold text-base text-white mb-1">{cat.name}</h3>
              <p className="font-tech text-xs text-[#9a9aa2] mb-4 leading-snug">{cat.tagline}</p>
              <a href="#" className="font-tech font-bold text-xs text-[#ff3b30] inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                LEARN MORE <FaArrowRight size={9} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}