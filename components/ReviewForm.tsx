'use client'

import { useState } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { Star, Loader2 } from 'lucide-react'

export default function ReviewForm() {
  const [loading, setLoading] = useState(false)
  const [rating, setRating] = useState(5)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await addDoc(collection(db, 'reviews'), {
        ...formData,
        rating,
        timestamp: serverTimestamp(),
        approved: false,
      })

      toast.success('Thank you for your review!')
      setFormData({ name: '', message: '' })
      setRating(5)
    } catch (error) {
      toast.error('Failed to submit review. Please try again.')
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
      <h3 className="text-2xl font-serif font-bold text-[#7A1E1E] mb-2">Share Your Experience</h3>
      <p className="text-[#6B5B4E] text-sm mb-6">Your feedback helps us serve you better</p>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-[#2B2B2B] mb-3">Your Rating</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  size={32}
                  className={
                    star <= (hoveredRating || rating)
                      ? 'text-[#D4A017] fill-[#D4A017]'
                      : 'text-[#E4D9CC]'
                  }
                />
              </button>
            ))}
          </div>
        </div>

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
          <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">Your Review</label>
          <textarea
            required
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-[#E4D9CC] focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20 outline-none transition resize-none"
            placeholder="Tell us about your experience..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#7A1E1E] text-white px-6 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#5C1515] transition disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Star size={20} />
              Submit Review
            </>
          )}
        </button>
      </div>
    </motion.form>
  )
}
