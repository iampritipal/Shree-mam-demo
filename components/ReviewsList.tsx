'use client'

import { useEffect, useState } from 'react'
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

interface Review {
  id: string
  name: string
  message: string
  rating: number
  timestamp: any
}

export default function ReviewsList() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const q = query(
          collection(db, 'reviews'),
          where('approved', '==', true),
          orderBy('timestamp', 'desc'),
          limit(6)
        )
        const snapshot = await getDocs(q)
        const reviewsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Review[]
        setReviews(reviewsData)
      } catch (error) {
        console.error('Error fetching reviews:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchReviews()
  }, [])

  if (loading) {
    return (
      <div className="grid md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-2xl p-8 shadow-[0_4px_16px_rgba(0,0,0,0.05)] animate-pulse">
            <div className="h-4 bg-[#E4D9CC] rounded w-20 mb-5" />
            <div className="space-y-3 mb-6">
              <div className="h-3 bg-[#E4D9CC] rounded" />
              <div className="h-3 bg-[#E4D9CC] rounded w-5/6" />
            </div>
            <div className="h-3 bg-[#E4D9CC] rounded w-24" />
          </div>
        ))}
      </div>
    )
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-[#6B5B4E] text-lg">No reviews yet. Be the first to share your experience!</p>
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {reviews.map((review, idx) => (
        <motion.div
          key={review.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1, duration: 0.5 }}
          className="bg-white rounded-2xl p-8 shadow-[0_4px_16px_rgba(0,0,0,0.05)] relative hover:shadow-[0_8px_24px_rgba(0,0,0,0.1)] transition-shadow"
        >
          <div className="text-[60px] font-serif text-[#D4A017]/20 leading-none absolute top-4 right-6">&ldquo;</div>

          <div className="flex gap-1 mb-5">
            {[...Array(review.rating)].map((_, i) => (
              <Star key={i} size={16} className="text-[#D4A017]" fill="#D4A017" />
            ))}
          </div>

          <p className="text-[#2B2B2B] text-[15px] leading-[1.7] mb-6 italic">
            &ldquo;{review.message}&rdquo;
          </p>

          <div className="border-t border-[#E4D9CC] pt-4">
            <div className="font-serif font-bold text-[#7A1E1E] text-[16px]">{review.name}</div>
            <div className="text-[#6B5B4E] text-sm mt-0.5">Verified Customer</div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
