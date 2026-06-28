import { motion } from 'framer-motion'
import { upcomingEvents, pastResults } from '../data/content'

export default function Competitions() {
  return (
    <section id="programs" className="max-w-7xl mx-auto px-5 py-16">
      <h2
        className="font-display text-white mb-10"
        style={{ fontWeight: 700, fontSize: 'clamp(2rem, 5vw, 50px)', letterSpacing: '0.02em', lineHeight: 1 }}
      >
        COMPETITIONS &amp; EVENTS
      </h2>

      <div className="grid lg:grid-cols-3 gap-6 items-stretch">
        {/* LIVE NOW — bracket */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3
            className="font-display text-[#ff3b30] mb-4"
            style={{ fontWeight: 500, fontSize: '30px', letterSpacing: '0.02em' }}
          >
            LIVE NOW
          </h3>
          <div className="bg-[#141417] border border-[#2a2a30] rounded-[10px] p-5" style={{ minHeight: '480px' }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="font-tech font-semibold text-white text-lg">Bengaluru Regionals</p>
                <p className="font-tech text-sm text-[#5a5a62]">Lorem Ipsum</p>
              </div>
              <span className="font-tech text-xs text-white bg-[#ff3b30] px-2.5 py-1 rounded">Ongoing</span>
            </div>

            {/* Tournament bracket with red connectors */}
            <div className="relative" style={{ height: '300px' }}>
              {/* Round 1 — 4 seeds, evenly spaced */}
              <div className="absolute left-0 top-0 h-full flex flex-col justify-between" style={{ width: '85px' }}>
                <div className="bg-[#1c1c20] border border-[#2a2a30] rounded h-8" />
                <div className="bg-[#1c1c20] border border-[#2a2a30] rounded h-8" />
                <div className="bg-[#1c1c20] border border-[#2a2a30] rounded h-8" />
                <div className="bg-[#1c1c20] border border-[#2a2a30] rounded h-8" />
              </div>

              {/* Round 2 — 2 slots, centered between each pair */}
              <div className="absolute h-full flex flex-col justify-around" style={{ left: '130px', width: '80px' }}>
                <div className="bg-[#1c1c20] border border-[#2a2a30] rounded h-8" />
                <div className="bg-[#1c1c20] border border-[#2a2a30] rounded h-8" />
              </div>

              {/* Final — 1 slot, vertically centered */}
              <div className="absolute h-full flex items-center" style={{ left: '245px', width: '80px' }}>
                <div className="bg-[#1c1c20] border border-[#ff3b30] rounded h-8 w-full" />
              </div>

              {/* Red connectors */}
              {/* seed1 -> junction */}
              <div className="absolute bg-[#ff3b30]" style={{ left: '85px', top: '12.5%', width: '22px', height: '2px' }} />
              {/* seed2 -> junction */}
              <div className="absolute bg-[#ff3b30]" style={{ left: '85px', top: '37.5%', width: '22px', height: '2px' }} />
              {/* vertical join pair 1 */}
              <div className="absolute bg-[#ff3b30]" style={{ left: '107px', top: '12.5%', width: '2px', height: '25%' }} />
              {/* junction -> R2 slot1 */}
              <div className="absolute bg-[#ff3b30]" style={{ left: '107px', top: 'calc(25% - 1px)', width: '23px', height: '2px' }} />

              {/* seed3 -> junction */}
              <div className="absolute bg-[#ff3b30]" style={{ left: '85px', top: '62.5%', width: '22px', height: '2px' }} />
              {/* seed4 -> junction */}
              <div className="absolute bg-[#ff3b30]" style={{ left: '85px', top: '87.5%', width: '22px', height: '2px' }} />
              {/* vertical join pair 2 */}
              <div className="absolute bg-[#ff3b30]" style={{ left: '107px', top: '62.5%', width: '2px', height: '25%' }} />
              {/* junction -> R2 slot2 */}
              <div className="absolute bg-[#ff3b30]" style={{ left: '107px', top: 'calc(75% - 1px)', width: '23px', height: '2px' }} />

              {/* R2 slot1 -> final junction */}
              <div className="absolute bg-[#ff3b30]" style={{ left: '210px', top: '25%', width: '15px', height: '2px' }} />
              {/* R2 slot2 -> final junction */}
              <div className="absolute bg-[#ff3b30]" style={{ left: '210px', top: '75%', width: '15px', height: '2px' }} />
              {/* vertical join final */}
              <div className="absolute bg-[#ff3b30]" style={{ left: '225px', top: '25%', width: '2px', height: '50%' }} />
              {/* junction -> final slot */}
              <div className="absolute bg-[#ff3b30]" style={{ left: '227px', top: 'calc(50% - 1px)', width: '18px', height: '2px' }} />
            </div>
          </div>
        </motion.div>

        {/* UPCOMING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <h3
            className="font-display text-white mb-4"
            style={{ fontWeight: 500, fontSize: '30px', letterSpacing: '0.02em' }}
          >
            UPCOMING
          </h3>
          <div className="flex flex-col gap-5" style={{ minHeight: '480px' }}>
            {upcomingEvents.map((event, i) => (
              <div key={i} className="bg-[#141417] border border-[#2a2a30] rounded-[10px] p-5 flex-1">
                <p className="font-tech font-semibold text-white text-lg mb-4">{event.title}</p>
                <div className="grid grid-cols-3 gap-2 mb-5">
                  <div>
                    <p className="font-tech text-xs text-[#5a5a62]">Date</p>
                    <p className="font-tech text-sm text-white">{event.date}</p>
                  </div>
                  <div>
                    <p className="font-tech text-xs text-[#5a5a62]">Location</p>
                    <p className="font-tech text-sm text-white">{event.location}</p>
                  </div>
                  <div>
                    <p className="font-tech text-xs text-[#5a5a62]">Category</p>
                    <p className="font-tech text-sm text-white">{event.category}</p>
                  </div>
                </div>
                <button className="w-full font-tech font-bold text-white bg-[#ff3b30] py-3 hover:bg-[#c41e1e] transition-colors rounded">
                  REGISTER
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* PAST RESULTS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <h3
            className="font-display text-white mb-4"
            style={{ fontWeight: 500, fontSize: '30px', letterSpacing: '0.02em' }}
          >
            PAST RESULTS
          </h3>
          <div className="bg-[#141417] border border-[#2a2a30] rounded-[10px] p-6 space-y-5" style={{ minHeight: '480px' }}>
            {pastResults.map((result, i) => (
              <div key={i} className="border-b border-[#2a2a30] last:border-0 pb-5 last:pb-0">
                <p className="font-tech font-semibold text-white text-lg">{result}</p>
                <p className="font-tech text-sm text-[#5a5a62]">Lorem Ipsum</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}