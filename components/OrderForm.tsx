'use client'

import { useState } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { ShoppingCart, Loader2, X } from 'lucide-react'

interface OrderFormProps {
  productName: string
  onClose: () => void
}

export default function OrderForm({ productName, onClose }: OrderFormProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    product: productName,
    quantity: '1',
    notes: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await addDoc(collection(db, 'orders'), {
        ...formData,
        timestamp: serverTimestamp(),
        status: 'pending',
      })

      toast.success('Order placed! We\'ll call you to confirm.')
      setFormData({ name: '', phone: '', product: productName, quantity: '1', notes: '' })
      setTimeout(onClose, 1500)
    } catch (error) {
      toast.error('Failed to place order. Please try WhatsApp.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', duration: 0.5 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#6B5B4E] hover:text-[#7A1E1E] transition"
        >
          <X size={24} />
        </button>

        <h3 className="text-2xl font-serif font-bold text-[#7A1E1E] mb-2">Place Your Order</h3>
        <p className="text-[#6B5B4E] text-sm mb-6">We'll call you to confirm details</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">Product</label>
            <input
              type="text"
              value={formData.product}
              onChange={(e) => setFormData({ ...formData, product: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-[#E4D9CC] bg-[#F8F5F0] outline-none"
              readOnly
            />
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
            <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">Quantity (kg/pieces)</label>
            <input
              type="text"
              required
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-[#E4D9CC] focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20 outline-none transition"
              placeholder="e.g., 1 kg, 500g, 12 pieces"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#2B2B2B] mb-2">Special Notes (Optional)</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-[#E4D9CC] focus:border-[#D4A017] focus:ring-2 focus:ring-[#D4A017]/20 outline-none transition resize-none"
              placeholder="Any specific requirements?"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#D4A017] text-[#2B1810] px-6 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#B8900F] transition disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Placing Order...
              </>
            ) : (
              <>
                <ShoppingCart size={20} />
                Place Order
              </>
            )}
          </button>
        </form>
      </motion.div>
    </motion.div>
  )
}
