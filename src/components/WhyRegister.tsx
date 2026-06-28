import { motion } from 'framer-motion'
import { advantages } from '../data/content'

const advImages: Record<string, string> = {
  medal: '/images/icon-recognition.png',
  gavel: '/images/icon-judging.png',
  briefcase: '/images/icon-career.png',
  bolt: '/images/icon-energy.png',
}

export default function WhyRegister() {
  return (
    <section id="ranks" className="max-w-7xl mx-auto px-5 py-16">
      <p className="font-tech font-semibold text-sm text-[#ff3b30] tracking-widest mb-1">WHY REGISTER?</p>
      <h2
        className="font-display text-white mb-12"
        style={{ fontWeight: 700, fontSize: 'clamp(1.8rem, 4.5vw, 50px)', letterSpacing: '0.02em' }}
      >
        THE LEAGUE ADVANTAGE
      </h2>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Advantages list */}
        <div className="space-y-7">
          {advantages.map((adv, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4"
            >
              <img
                src={advImages[adv.icon]}
                alt=""
                className="w-9 h-9 object-contain mt-1 flex-shrink-0"
              />
              <div>
                <h3 className="font-tech font-bold text-lg text-white mb-1">{adv.title}</h3>
                <p className="font-tech text-base text-[#9a9aa2] leading-snug">"{adv.desc}"</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Leaderboard image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src="/images/leaderboard.png"
            alt="Leaderboard"
            className="w-full max-w-md object-contain"
          />
        </motion.div>
      </div>
    </section>
  )
}