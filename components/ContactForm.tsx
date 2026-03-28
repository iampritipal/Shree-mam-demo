'use client'

import { useState } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Send, Loader2 } from 'lucide-react'

export default function ContactForm() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await addDoc(collection(db, 'inquiries'), {
        ...formData,
        timestamp: serverTimestamp(),
        status: 'new',
      })

      toast.success('Message sent! We\'ll contact you soon.')
      setFormData({ name: '', phone: '', message: '' })
    } catch (error) {
      toast.error('Failed to send message. Please try WhatsApp.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-8 shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
    >
      <h3 className="text-2xl font-serif font-bold text-[#7A1E1E] mb-6">Send us a message</h3>
      
      <div className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">Your Name</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-[#E4D9CC] focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20 outline-none transition"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">Phone Number</label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-[#E4D9CC] focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20 outline-none transition"
            placeholder="+91 XXXXX XXXXX"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">Message</label>
          <textarea
            required
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-[#E4D9CC] focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20 outline-none transition resize-none"
            placeholder="Tell us what you need..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#D4A017] text-[#2B1810] px-6 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#B8900F] transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send size={20} />
              Send Message
            </>
          )}
        </button>
      </div>
    </motion.form>
  )
}
