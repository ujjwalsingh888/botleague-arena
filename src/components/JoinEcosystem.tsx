import { useState } from 'react'
import { motion } from 'framer-motion'
import { signupForms } from '../data/content'

function SignupCard({ role, delay }: { role: string; delay: number }) {
  const [form, setForm] = useState({ name: '', location: '', enroll: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (form.name && form.location && form.enroll) {
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 2500)
      setForm({ name: '', location: '', enroll: '' })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-[#141417] border border-[#2a2a30] rounded-lg p-6"
    >
      <h3 className="font-tech font-bold text-sm text-white tracking-wide mb-5">{role}</h3>
      <div className="space-y-3">
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full bg-[#0a0a0c] border border-[#2a2a30] rounded px-3 py-2.5 font-tech text-sm text-white placeholder:text-[#5a5a62] focus:border-[#ff3b30] outline-none transition-colors"
        />
        <input
          type="text"
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          className="w-full bg-[#0a0a0c] border border-[#2a2a30] rounded px-3 py-2.5 font-tech text-sm text-white placeholder:text-[#5a5a62] focus:border-[#ff3b30] outline-none transition-colors"
        />
        <input
          type="text"
          placeholder="Enroll"
          value={form.enroll}
          onChange={(e) => setForm({ ...form, enroll: e.target.value })}
          className="w-full bg-[#0a0a0c] border border-[#2a2a30] rounded px-3 py-2.5 font-tech text-sm text-white placeholder:text-[#5a5a62] focus:border-[#ff3b30] outline-none transition-colors"
        />
        <button
          onClick={handleSubmit}
          className="w-full font-tech font-bold text-sm text-white bg-[#ff3b30] py-2.5 rounded hover:bg-[#c41e1e] transition-colors"
        >
          {submitted ? '✓ SIGNED UP' : 'SIGN UP'}
        </button>
      </div>
    </motion.div>
  )
}

export default function JoinEcosystem() {
  return (
    <section className="max-w-7xl mx-auto px-5 py-16">
      <h2 className="font-display font-black text-2xl md:text-4xl text-white mb-10">JOIN THE ECOSYSTEM</h2>
      <div className="grid md:grid-cols-3 gap-5">
        {signupForms.map((f, i) => (
          <SignupCard key={i} role={f.role} delay={i * 0.1} />
        ))}
      </div>
    </section>
  )
}
