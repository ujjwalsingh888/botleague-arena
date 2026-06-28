import { motion } from 'framer-motion'

const sponsorList = [
  { img: '/images/nit-delhi.png', name: 'NIT DELHI' },
  { img: '/images/indian-bit.png', name: 'INDIAN BIT' },
  { img: '/images/nit-silchar.png', name: 'NIT SILCHAR' },
  { img: '/images/delhivery.png', name: 'ROBO COMPANY' },
  { img: '/images/iit-bombay.png', name: 'IIT BOMBAY' },
  { img: '/images/general-robotics.png', name: 'ROBO COMPANY' },
]

export default function Sponsors() {
  return (
    <section className="max-w-7xl mx-auto px-5 py-12">
      <h2
        className="font-display text-white mb-10"
        style={{ fontWeight: 700, fontSize: 'clamp(1.5rem, 3.5vw, 36px)', letterSpacing: '0.02em' }}
      >
        SPONSORS
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10">
        {sponsorList.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-4"
          >
            <img
              src={s.img}
              alt={s.name}
              className="h-16 w-16 object-contain flex-shrink-0"
            />
            <span className="font-tech font-semibold text-base text-[#9a9aa2]">{s.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}