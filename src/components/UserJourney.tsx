import { motion } from 'framer-motion'
import { FaTools, FaLandmark, FaTrophy, FaUsers } from 'react-icons/fa'
import { journeySteps } from '../data/content'

const iconMap: Record<string, React.ReactNode> = {
  tools: <FaTools />,
  map: <FaLandmark />,
  chart: <FaTrophy />,
  users: <FaUsers />,
}

export default function UserJourney() {
  return (
    <section className="bg-gradient-to-b from-[#1a0d0d] to-[#0a0a0c] py-16 border-y border-[#2a2a30]">
      <div className="max-w-7xl mx-auto px-5 text-center">
        <p className="font-tech font-semibold text-sm text-[#ff3b30] tracking-widest mb-2">USER JOURNEY</p>
        <h2 className="font-display font-black text-2xl md:text-4xl text-white mb-2">YOUR PATH TO THE LEAGUE</h2>
        <p className="font-tech text-sm text-[#5a5a62] mb-14">Lorem Ipsum Lorem Ipsum Lorem Ipsum</p>

        <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 max-w-5xl mx-auto">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-[2px] bg-gradient-to-r from-[#2563eb]/40 via-[#2563eb] to-[#2563eb]/40" />

          {journeySteps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="relative flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#0a0a0c] border-[3px] border-[#2563eb] flex items-center justify-center text-2xl text-white mb-4 relative z-10 shadow-[0_0_20px_rgba(37,99,235,0.4)]">
                {iconMap[step.icon]}
              </div>
              <p className="font-tech font-bold text-sm text-[#ff3b30] tracking-widest mb-1">{step.step}</p>
              <p className="font-tech font-semibold text-sm text-white max-w-[150px] leading-snug">{step.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
