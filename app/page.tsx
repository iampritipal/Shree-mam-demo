'use client'

import Image from 'next/image'
import { Phone, MapPin, Star, ChefHat, Leaf, Clock, Users, Truck, MessageCircle, ArrowRight, Heart, Menu, X, ShoppingCart } from 'lucide-react'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import ContactForm from '@/components/ContactForm'
import OrderForm from '@/components/OrderForm'

export default function Home() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Intersection Observer for reveal animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    )

    const sections = document.querySelectorAll('[data-reveal]')
    sections.forEach(s => observer.observe(s))

    return () => observer.disconnect()
  }, [])

  const isVisible = (id: string) => visibleSections.has(id)

  return (
    <div className="min-h-screen bg-[#F8F5F0] text-[#2B2B2B] overflow-x-hidden">
      <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
      
      <AnimatePresence>
        {selectedProduct && (
          <OrderForm
            productName={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>

      {/* ============================== */}
      {/* NAVIGATION                     */}
      {/* ============================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-2 bg-[#7A1E1E]/95 backdrop-blur-md shadow-lg'
            : 'py-4 bg-[#7A1E1E]'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-[#D4A017] flex items-center justify-center text-[#2B1810] font-serif font-bold text-lg group-hover:scale-105 transition-transform">
              श्री
            </div>
            <div>
              <div className="text-xl font-serif font-bold text-white tracking-wide">Shree Mam</div>
              <div className="text-[10px] text-[#D4A017] tracking-[3px] uppercase font-medium -mt-0.5">Mam Kukarwada</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {['About', 'Products', 'Why Us', 'Catering', 'Reviews', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-white/80 hover:text-[#D4A017] transition-colors duration-300 text-[15px] font-medium relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-[#D4A017] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/919428756002?text=Hi%20Shree%20Mam!%20I%20would%20like%20to%20order%20sweets."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium bg-[#D4A017] text-[#2B1810] px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2"
            >
              <MessageCircle size={16} />
              Order on WhatsApp
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#7A1E1E] border-t border-white/10 animate-fade-in">
            <div className="max-w-[1200px] mx-auto px-6 py-6 flex flex-col gap-4">
              {['About', 'Products', 'Why Us', 'Catering', 'Reviews', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white/90 hover:text-[#D4A017] text-lg font-medium py-1 transition"
                >
                  {item}
                </a>
              ))}
              <a
                href="https://wa.me/919428756002?text=Hi%20Shree%20Mam!%20I%20would%20like%20to%20order%20sweets."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium bg-[#D4A017] text-[#2B1810] px-5 py-3 rounded-xl font-semibold text-center flex items-center justify-center gap-2 mt-2"
              >
                <MessageCircle size={16} />
                Order on WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ============================== */}
      {/* HERO SECTION                   */}
      {/* ============================== */}
      <section className="relative min-h-[100vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/sweets.jpg"
            alt="Freshly made Indian mithai"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2B1810]/85 via-[#2B1810]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2B1810]/40 to-transparent" />
        </div>

        {/* Content — LEFT ALIGNED */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 w-full pt-32 pb-20">
          <div className="max-w-[620px]">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-2 mb-8 animate-fade-up">
              <Heart size={14} className="text-[#D4A017]" fill="#D4A017" />
              <span className="text-white/90 text-sm font-medium">Loved by families in Kukarwada</span>
            </div>

            {/* Headline */}
            <h1 className="text-[42px] sm:text-[52px] md:text-[60px] leading-[1.1] font-serif font-bold text-white mb-6 animate-fade-up stagger-1">
              Authentic Mithai,{' '}
              <span className="text-gradient-gold" style={{ WebkitTextFillColor: 'unset', color: '#D4A017' }}>
                Made Fresh
              </span>
              <br />
              Every Morning
            </h1>

            {/* Subtext */}
            <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-4 max-w-[540px] animate-fade-up stagger-2" style={{ lineHeight: '1.6' }}>
              Handcrafted with love using time-honored recipes. Every bite carries the warmth of tradition and the taste your family trusts.
            </p>

            {/* Hindi emotional line */}
            <p className="text-[#D4A017] text-lg font-serif italic mb-8 animate-fade-up stagger-3">
              &ldquo;हर मिठाई में घर का स्वाद&rdquo;
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10 animate-fade-up stagger-4">
              <a
                href="https://wa.me/919428756002?text=Hi%20Shree%20Mam!%20I%20would%20like%20to%20order%20sweets."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium bg-[#D4A017] text-[#2B1810] px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3"
              >
                <MessageCircle size={20} />
                Order Fresh Sweets Now
              </a>
              <a
                href="#contact"
                className="btn-premium bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold text-lg border border-white/20 flex items-center justify-center gap-2 hover:bg-white/20"
              >
                <MapPin size={18} />
                Visit Our Store
              </a>
            </div>

            {/* Trust Signals */}
            <div className="flex items-center gap-6 animate-fade-up stagger-5">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-[#D4A017]" fill="#D4A017" />
                  ))}
                </div>
                <span className="text-white/90 font-semibold text-sm">4.6 Rating</span>
              </div>
              <div className="w-px h-5 bg-white/30" />
              <span className="text-white/70 text-sm">100+ Happy Families</span>
              <div className="w-px h-5 bg-white/30 hidden sm:block" />
              <span className="text-white/70 text-sm hidden sm:block">Fresh Daily Since Years</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* ABOUT SECTION — text left, image right */}
      {/* ============================== */}
      <section
        id="about"
        data-reveal
        className="py-20 md:py-[80px] bg-[#F8F5F0] pattern-overlay"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${isVisible('about') ? 'opacity-100' : 'opacity-0'}`} style={{ transition: 'opacity 0.6s ease' }}>
            {/* Text — Left */}
            <div className={isVisible('about') ? 'animate-slide-left' : ''}>
              <div className="divider-gold mb-6" />
              <h2 className="text-[36px] md:text-[40px] font-serif font-bold text-[#7A1E1E] leading-tight mb-6">
                Serving Sweetness That Brings Families Together
              </h2>
              <p className="text-[#2B2B2B] text-[17px] leading-[1.7] mb-5 max-w-[560px]">
                For years, Shree Mam has been the heart of Kukarwada&rsquo;s sweet traditions. What started as a small family kitchen has grown into the neighborhood&rsquo;s most trusted mithai shop — yet, every sweet is still made with the same love and care.
              </p>
              <p className="text-[#6B5B4E] text-[16px] leading-[1.7] mb-8 max-w-[560px]">
                We don&rsquo;t just sell sweets. We craft memories — for your festivals, your celebrations, and those quiet evenings when a <em>gulab jamun</em> makes everything better.
              </p>

              {/* Stats Row */}
              <div className="flex gap-8 mb-8">
                <div>
                  <div className="text-[32px] font-serif font-bold text-[#D4A017]">100+</div>
                  <div className="text-sm text-[#6B5B4E]">Happy Families</div>
                </div>
                <div className="w-px bg-[#E4D9CC]" />
                <div>
                  <div className="text-[32px] font-serif font-bold text-[#D4A017]">50+</div>
                  <div className="text-sm text-[#6B5B4E]">Mithai Varieties</div>
                </div>
                <div className="w-px bg-[#E4D9CC]" />
                <div>
                  <div className="text-[32px] font-serif font-bold text-[#D4A017]">4.6★</div>
                  <div className="text-sm text-[#6B5B4E]">Google Rating</div>
                </div>
              </div>

              <p className="text-[#7A1E1E] font-serif italic text-lg">
                &ldquo;Har mithai mein ghar ka swaad&rdquo;
              </p>
            </div>

            {/* Image — Right */}
            <div className={`relative ${isVisible('about') ? 'animate-slide-right' : ''}`}>
              <div className="relative rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
                <Image
                  src="/shop-interior.jpg"
                  alt="Inside Shree Mam sweet shop in Kukarwada"
                  width={600}
                  height={480}
                  className="object-cover w-full h-[400px] lg:h-[480px]"
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-[#7A1E1E] text-white rounded-2xl px-6 py-4 shadow-lg">
                <div className="text-sm font-medium text-[#D4A017]">Trusted By</div>
                <div className="text-lg font-serif font-bold">Kukarwada Families</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* PRODUCTS SECTION               */}
      {/* ============================== */}
      <section
        id="products"
        data-reveal
        className="py-20 md:py-[80px] bg-[#F3EDE4]"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          {/* Section Header — left aligned */}
          <div className={`mb-14 ${isVisible('products') ? 'animate-fade-up' : 'opacity-0'}`}>
            <div className="divider-gold mb-6" />
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <h2 className="text-[36px] md:text-[40px] font-serif font-bold text-[#7A1E1E] leading-tight">
                  Our Handcrafted Collection
                </h2>
                <p className="text-[#6B5B4E] text-[17px] mt-3 max-w-[500px]">
                  Every item is prepared fresh each morning with premium ingredients and traditional recipes.
                </p>
              </div>
              <a
                href="https://wa.me/919428756002?text=Hi!%20Can%20I%20see%20your%20full%20menu?"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium bg-[#7A1E1E] text-white px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 w-fit"
              >
                View Full Menu
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Product Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Traditional Sweets',
                tag: '⭐ Best Seller',
                tagColor: 'bg-[#D4A017] text-[#2B1810]',
                image: '/sweets.jpg',
                desc: 'Handcrafted barfi, laddu, gulab jamun, jalebi & more — made fresh daily using pure ghee and premium ingredients.',
                freshTag: 'Made Fresh Every Morning'
              },
              {
                title: 'Namkeen & Snacks',
                tag: '🔥 Fresh Today',
                tagColor: 'bg-[#7A1E1E] text-white',
                image: '/namkeen.jpg',
                desc: 'Crispy chakli, mathri, bhakri & crunchy snack mixes — perfect for tea time, gifting, or anytime cravings.',
                freshTag: 'Crunchy & Fresh Daily'
              },
              {
                title: 'Bakery Delights',
                tag: '🆕 Popular',
                tagColor: 'bg-[#6B5B4E] text-white',
                image: '/bakery.jpg',
                desc: 'Fresh bread, biscuits, cakes & pastries baked each morning. Perfect for breakfast or a sweet afternoon treat.',
                freshTag: 'Baked Fresh Today'
              }
            ].map((product, idx) => (
              <div
                key={product.title}
                className={`card-hover bg-white rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.06)] ${
                  isVisible('products') ? 'animate-fade-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                {/* Image Container */}
                <div className="relative h-[280px] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover img-zoom"
                  />
                  {/* Category Tag */}
                  <div className={`absolute top-4 left-4 ${product.tagColor} px-3 py-1.5 rounded-lg text-xs font-bold`}>
                    {product.tag}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-[22px] font-serif font-bold text-[#7A1E1E] mb-3">{product.title}</h3>
                  <p className="text-[#2B2B2B] text-[15px] leading-[1.65] mb-4">{product.desc}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[#D4A017]">
                      <Clock size={14} />
                      <span className="text-sm font-semibold">{product.freshTag}</span>
                    </div>
                    <button
                      onClick={() => setSelectedProduct(product.title)}
                      className="bg-[#7A1E1E] text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-[#5C1515] transition"
                    >
                      <ShoppingCart size={16} />
                      Order
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className={`mt-12 text-center ${isVisible('products') ? 'animate-fade-up' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
            <a
              href="https://wa.me/919428756002?text=Hi%20Shree%20Mam!%20I%20would%20like%20to%20order%20sweets."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium inline-flex items-center gap-3 bg-[#D4A017] text-[#2B1810] px-8 py-4 rounded-xl font-bold text-lg"
            >
              <MessageCircle size={20} />
              Order Fresh Sweets Now
            </a>
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* WHY CHOOSE US — 3+2 Grid       */}
      {/* ============================== */}
      <section
        id="why-us"
        data-reveal
        className="py-20 md:py-[80px] bg-[#F8F5F0] pattern-overlay"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className={`mb-14 ${isVisible('why-us') ? 'animate-fade-up' : 'opacity-0'}`}>
            <div className="divider-gold mb-6" />
            <h2 className="text-[36px] md:text-[40px] font-serif font-bold text-[#7A1E1E] leading-tight">
              Why Families Choose Shree Mam
            </h2>
            <p className="text-[#6B5B4E] text-[17px] mt-3 max-w-[520px]">
              It&rsquo;s not just about sweets. It&rsquo;s about the trust we&rsquo;ve built, one family at a time.
            </p>
          </div>

          {/* 3 + 2 Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            {[
              { icon: <Leaf size={28} />, title: 'Pure Ingredients', desc: 'Only pure desi ghee, premium dry fruits & fresh milk — no shortcuts, no compromise.' },
              { icon: <ChefHat size={28} />, title: 'Handcrafted Daily', desc: 'Every mithai is made fresh each morning by experienced halwais using traditional methods.' },
              { icon: <Users size={28} />, title: 'Family Trusted', desc: 'Loved by 100+ families in Kukarwada. Our repeat customers are our proudest achievement.' },
            ].map((item, idx) => (
              <div
                key={item.title}
                className={`card-hover bg-white rounded-2xl p-8 shadow-[0_4px_16px_rgba(0,0,0,0.05)] ${
                  isVisible('why-us') ? 'animate-fade-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${(idx + 1) * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-[#7A1E1E]/[0.08] flex items-center justify-center text-[#7A1E1E] mb-5">
                  {item.icon}
                </div>
                <h3 className="text-[19px] font-serif font-bold text-[#7A1E1E] mb-3">{item.title}</h3>
                <p className="text-[#2B2B2B] text-[15px] leading-[1.65]">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: <Clock size={28} />, title: 'Honest Prices', desc: 'Premium quality at reasonable, fair prices. No premium markups — just great value for families.' },
              { icon: <Truck size={28} />, title: 'Event Catering', desc: 'Professional catering for weddings, festivals & corporate events with bulk order discounts.' },
            ].map((item, idx) => (
              <div
                key={item.title}
                className={`card-hover bg-white rounded-2xl p-8 shadow-[0_4px_16px_rgba(0,0,0,0.05)] ${
                  isVisible('why-us') ? 'animate-fade-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${(idx + 4) * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-[#D4A017]/10 flex items-center justify-center text-[#D4A017] mb-5">
                  {item.icon}
                </div>
                <h3 className="text-[19px] font-serif font-bold text-[#7A1E1E] mb-3">{item.title}</h3>
                <p className="text-[#2B2B2B] text-[15px] leading-[1.65]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* CATERING — image left, text right */}
      {/* ============================== */}
      <section
        id="catering"
        data-reveal
        className="py-20 md:py-[80px] bg-[#7A1E1E] relative overflow-hidden"
      >
        {/* Subtle pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${isVisible('catering') ? 'opacity-100' : 'opacity-0'}`} style={{ transition: 'opacity 0.6s ease' }}>
            {/* Image — Left */}
            <div className={isVisible('catering') ? 'animate-slide-left' : ''}>
              <div className="relative rounded-2xl overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.3)]">
                <Image
                  src="/catering.jpg"
                  alt="Shree Mam catering service for weddings and events"
                  width={600}
                  height={480}
                  className="object-cover w-full h-[380px] lg:h-[460px]"
                  style={{ width: '100%', height: 'auto' }}
                />
                {/* Badge overlay */}
                <div className="absolute top-4 right-4 bg-[#D4A017] text-[#2B1810] px-4 py-2 rounded-xl text-sm font-bold">
                  🎉 Perfect for Weddings & Events
                </div>
              </div>
            </div>

            {/* Text — Right */}
            <div className={isVisible('catering') ? 'animate-slide-right' : ''}>
              <div className="w-[80px] h-[3px] rounded-full bg-[#D4A017] mb-6" />
              <h2 className="text-[36px] md:text-[40px] font-serif font-bold text-white leading-tight mb-6">
                Make Your Celebrations
                <span className="text-[#D4A017]"> Unforgettable</span>
              </h2>
              <p className="text-white/80 text-[17px] leading-[1.7] mb-8 max-w-[500px]">
                From intimate family gatherings to grand wedding feasts — we bring the same freshness, quality, and love to every event we cater.
              </p>

              <div className="space-y-4 mb-10">
                {[
                  'Weddings & Engagements',
                  'Festivals & Religious Ceremonies',
                  'Corporate Events & Meetings',
                  'Custom Orders & Bulk Discounts',
                ].map((item, idx) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#D4A017]/20 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-[#D4A017]" />
                    </div>
                    <span className="text-white/90 font-medium text-[16px]">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/919428756002?text=Hi!%20I%20want%20to%20book%20catering%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-premium bg-[#D4A017] text-[#2B1810] px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3"
                >
                  <MessageCircle size={20} />
                  Book Catering Today
                </a>
                <a
                  href="tel:+919428756002"
                  className="btn-premium bg-white/10 text-white px-6 py-4 rounded-xl font-semibold border border-white/20 flex items-center justify-center gap-2 hover:bg-white/20"
                >
                  <Phone size={18} />
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* CUSTOMER REVIEWS               */}
      {/* ============================== */}
      <section
        id="reviews"
        data-reveal
        className="py-20 md:py-[80px] bg-[#F8F5F0]"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className={`mb-14 ${isVisible('reviews') ? 'animate-fade-up' : 'opacity-0'}`}>
            <div className="divider-gold mb-6" />
            <h2 className="text-[36px] md:text-[40px] font-serif font-bold text-[#7A1E1E] leading-tight">
              What Our Families Say
            </h2>
            <p className="text-[#6B5B4E] text-[17px] mt-3 max-w-[480px]">
              Real words from the families who trust us with their sweetest moments.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: '"We have been ordering from Shree Mam for every family occasion. The taste is consistent — pure, fresh, and authentic. It feels like homemade!"',
                name: 'Rajesh & Family',
                context: 'Regular customer, Kukarwada',
                rating: 5
              },
              {
                text: '"Best sweets in the area, hands down. Their barfi and laddu are exceptional. And the prices are very fair for the quality you get."',
                name: 'Priya Sharma',
                context: 'Ordered for Diwali celebration',
                rating: 5
              },
              {
                text: '"We trusted Shree Mam with our wedding catering and they exceeded expectations. Fresh sweets, great service, and everyone loved the food!"',
                name: 'Jayesh Patel',
                context: 'Wedding catering, Mehsana',
                rating: 5
              }
            ].map((review, idx) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible('reviews') ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: idx * 0.15, duration: 0.5 }}
                className="card-hover bg-white rounded-2xl p-8 shadow-[0_4px_16px_rgba(0,0,0,0.05)] relative"
              >
                {/* Big quote mark */}
                <div className="text-[60px] font-serif text-[#D4A017]/20 leading-none absolute top-4 right-6">&ldquo;</div>

                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-[#D4A017]" fill="#D4A017" />
                  ))}
                </div>

                <p className="text-[#2B2B2B] text-[15px] leading-[1.7] mb-6 italic">
                  {review.text}
                </p>

                <div className="border-t border-[#E4D9CC] pt-4">
                  <div className="font-serif font-bold text-[#7A1E1E] text-[16px]">{review.name}</div>
                  <div className="text-[#6B5B4E] text-sm mt-0.5">{review.context}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* GALLERY — Organic Grid          */}
      {/* ============================== */}
      <section
        data-reveal
        id="gallery"
        className="py-20 md:py-[80px] bg-[#F3EDE4]"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className={`mb-14 text-center ${isVisible('gallery') ? 'animate-fade-up' : 'opacity-0'}`}>
            <div className="divider-gold mb-6 mx-auto" />
            <h2 className="text-[36px] md:text-[40px] font-serif font-bold text-[#7A1E1E] leading-tight">
              A Glimpse of Our World
            </h2>
          </div>

          <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ${isVisible('gallery') ? 'animate-fade-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isVisible('gallery') ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="relative rounded-2xl overflow-hidden h-[280px] sm:h-[320px] shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
            >
              <Image src="/sweets.jpg" alt="Fresh mithai display" fill className="object-cover img-zoom" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isVisible('gallery') ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="relative rounded-2xl overflow-hidden h-[280px] sm:h-[320px] shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
            >
              <Image src="/namkeen.jpg" alt="Namkeen varieties" fill className="object-cover img-zoom" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isVisible('gallery') ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="relative rounded-2xl overflow-hidden h-[280px] sm:h-[320px] shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
            >
              <Image src="/bakery.jpg" alt="Fresh bakery items" fill className="object-cover img-zoom" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isVisible('gallery') ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="relative rounded-2xl overflow-hidden h-[280px] sm:h-[320px] sm:col-span-2 lg:col-span-3 shadow-[0_4px_16px_rgba(0,0,0,0.06)]"
            >
              <Image src="/shop-interior.jpg" alt="Shree Mam shop interior" fill className="object-cover img-zoom" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* CONTACT — text left, map right  */}
      {/* ============================== */}
      <section
        id="contact"
        data-reveal
        className="py-20 md:py-[80px] bg-[#F8F5F0]"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 ${isVisible('contact') ? 'opacity-100' : 'opacity-0'}`} style={{ transition: 'opacity 0.6s ease' }}>
            {/* Left — Contact Info */}
            <div className={isVisible('contact') ? 'animate-slide-left' : ''}>
              <div className="divider-gold mb-6" />
              <h2 className="text-[36px] md:text-[40px] font-serif font-bold text-[#7A1E1E] leading-tight mb-3">
                Come Visit Us
              </h2>
              <p className="text-[#6B5B4E] text-[17px] mb-10 max-w-[460px]">
                We&rsquo;d love to welcome you. Drop by our shop or reach out anytime.
              </p>

              <div className="space-y-8">
                {/* Address */}
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-[#7A1E1E]/[0.08] flex items-center justify-center text-[#7A1E1E] flex-shrink-0">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-[#7A1E1E] text-[17px] mb-1.5">Our Address</h3>
                    <p className="text-[#2B2B2B] text-[15px] leading-relaxed">
                      Ground Floor, Old Market Yard<br />
                      Near Bus Stop, Kukarwada<br />
                      Mehsana, Gujarat – 384530
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-[#7A1E1E]/8 flex items-center justify-center text-[#7A1E1E] flex-shrink-0">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-[#7A1E1E] text-[17px] mb-1.5">Call or WhatsApp</h3>
                    <a href="tel:+919428756002" className="text-[#D4A017] font-bold text-lg hover:underline transition">
                      +91 94287 56002
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-[#7A1E1E]/8 flex items-center justify-center text-[#7A1E1E] flex-shrink-0">
                    <Clock size={22} />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-[#7A1E1E] text-[17px] mb-1.5">Opening Hours</h3>
                    <p className="text-[#2B2B2B] text-[15px]">
                      7:00 AM – Evening, Daily
                    </p>
                    <p className="text-[#D4A017] text-sm font-semibold mt-1">
                      ⏰ Peak freshness at 6:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right — Contact Form */}
            <div className={isVisible('contact') ? 'animate-slide-right' : ''}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* FINAL CTA BANNER               */}
      {/* ============================== */}
      <section className="py-20 md:py-[80px] bg-gradient-to-br from-[#7A1E1E] via-[#8B2525] to-[#5C1515] relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#D4A017]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-[#D4A017]/5 rounded-full blur-[80px]" />

        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="max-w-[700px] mx-auto text-center">
            <div className="w-[80px] h-[3px] rounded-full bg-[#D4A017] mb-8 mx-auto" />
            <h2 className="text-[36px] md:text-[44px] font-serif font-bold text-white leading-tight mb-6">
              Ready to Taste the
              <span className="text-[#D4A017]"> Tradition?</span>
            </h2>
            <p className="text-white/75 text-lg mb-4 leading-relaxed">
              Experience authentic mithai made with love, served with pride. Fresh daily, affordable always.
            </p>
            <p className="text-[#D4A017] font-serif italic text-xl mb-10">
              &ldquo;हर मिठाई में घर का स्वाद&rdquo;
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/919428756002?text=Hi%20Shree%20Mam!%20I%20would%20like%20to%20order%20sweets."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium bg-[#D4A017] text-[#2B1810] px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3"
              >
                <MessageCircle size={20} />
                Chat on WhatsApp
              </a>
              <a
                href="tel:+919428756002"
                className="btn-premium bg-white/10 text-white px-8 py-4 rounded-xl font-semibold text-lg border border-white/20 flex items-center justify-center gap-2 hover:bg-white/20"
              >
                <Phone size={18} />
                Call +91 94287 56002
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== */}
      {/* FOOTER                         */}
      {/* ============================== */}
      <footer className="bg-[#1A0D0D] text-white/80 pt-16 pb-8">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#D4A017] flex items-center justify-center text-[#2B1810] font-serif font-bold text-lg">
                  श्री
                </div>
                <div>
                  <div className="text-xl font-serif font-bold text-white">Shree Mam</div>
                  <div className="text-[10px] text-[#D4A017] tracking-[3px] uppercase">Mam Kukarwada</div>
                </div>
              </div>
              <p className="text-white/50 text-[15px] leading-relaxed max-w-[360px] mb-4">
                Authentic Indian mithai, namkeen & bakery delights — handcrafted fresh every morning with love and tradition.
              </p>
              <p className="text-[#D4A017] font-serif italic text-sm">
                &ldquo;Har mithai mein ghar ka swaad&rdquo;
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-serif font-bold text-white text-lg mb-5">Explore</h4>
              <ul className="space-y-3">
                {['About', 'Products', 'Catering', 'Reviews', 'Contact'].map(item => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-white/50 hover:text-[#D4A017] transition text-[15px]">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-serif font-bold text-white text-lg mb-5">Get in Touch</h4>
              <div className="space-y-3">
                <a href="tel:+919428756002" className="text-[#D4A017] font-semibold hover:underline block text-[15px]">
                  +91 94287 56002
                </a>
                <p className="text-white/50 text-[14px] leading-relaxed">
                  Ground Floor, Old Market Yard<br />
                  Kukarwada, Mehsana – 384530
                </p>
                <p className="text-white/40 text-[14px]">
                  Open: 7:00 AM – Evening, Daily
                </p>
              </div>
            </div>
          </div>

          {/* Divider + Copyright */}
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm">
              &copy; 2025 Shree Mam. Handcrafted with ❤️ in Kukarwada.
            </p>
            <p className="text-white/20 text-xs">
              Authentic Indian Sweets & Namkeen
            </p>
          </div>
        </div>
      </footer>

      {/* ============================== */}
      {/* STICKY WHATSAPP BUTTON          */}
      {/* ============================== */}
      <a
        href="https://wa.me/919428756002?text=Hi%20Shree%20Mam!%20I%20would%20like%20to%20order%20sweets."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn animate-pulse-gold fixed bottom-6 right-6 z-50 w-[60px] h-[60px] rounded-full flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  )
}
