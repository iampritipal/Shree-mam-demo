'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Image from 'next/image'
import { Phone, MapPin, Star, ChefHat, Leaf, Clock, Users, Truck } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-serif font-bold">Shree Mam</div>
          <nav className="hidden md:flex gap-8">
            <a href="#about" className="hover:text-accent transition">About</a>
            <a href="#products" className="hover:text-accent transition">Products</a>
            <a href="#why-us" className="hover:text-accent transition">Why Us</a>
            <a href="#catering" className="hover:text-accent transition">Catering</a>
            <a href="#contact" className="hover:text-accent transition">Contact</a>
          </nav>
          <a href="tel:+919428756002" className="bg-accent text-accent-foreground px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition">
            Call Now
          </a>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        <Image
          src="/sweets.jpg"
          alt="Authentic Indian sweets"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-2xl px-4">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 text-balance">
              Taste the Tradition of Authentic Indian Sweets
            </h1>
            <p className="text-lg md:text-xl mb-8 text-balance">
              Freshly made sweets & namkeen loved by families in Kukarwada
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center mb-8">
              <a href="tel:+919428756002" className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-bold text-lg hover:shadow-lg transition inline-block">
                Call Now
              </a>
              <a href="#contact" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold text-lg hover:shadow-lg transition border-2 border-accent inline-block">
                Visit Store
              </a>
            </div>
            <div className="flex items-center justify-center gap-2 text-yellow-300">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <span className="text-white font-semibold">4.6 Rating | 100+ Happy Customers</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-6">
              Our Story of Quality & Trust
            </h2>
            <p className="text-lg leading-relaxed text-foreground mb-6">
              For years, Shree Mam has been serving sweetness that brings families together. We believe in the power of tradition—each sweet is made with premium quality ingredients and prepared with the same care and love that defines our brand.
            </p>
            <p className="text-lg leading-relaxed text-foreground mb-8">
              Our commitment to consistency, affordability, and excellence has made us the trusted neighborhood sweet shop for families, celebrations, and everyday moments that matter.
            </p>
            <div className="text-accent text-xl font-serif italic">
              "Serving sweetness that brings families together."
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS / MENU SECTION */}
      <section id="products" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-center text-primary mb-12">
            Our Products
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Sweets */}
            <Card className="overflow-hidden hover:shadow-xl transition">
              <div className="relative h-64">
                <Image
                  src="/sweets.jpg"
                  alt="Traditional Indian Sweets"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-primary mb-2">Traditional Sweets</h3>
                <p className="text-foreground mb-4">Handmade sweets including barfi, gulab jamun, laddu, jalebi, and more—all made fresh daily with premium ingredients.</p>
                <p className="text-accent font-semibold">✓ Freshly Made Daily</p>
              </div>
            </Card>

            {/* Namkeen */}
            <Card className="overflow-hidden hover:shadow-xl transition">
              <div className="relative h-64">
                <Image
                  src="/namkeen.jpg"
                  alt="Indian Namkeen & Savory Snacks"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-primary mb-2">Namkeen & Snacks</h3>
                <p className="text-foreground mb-4">Wide variety of traditional savory snacks—chakli, mathri, bhakri, and more. Perfect for tea time or gifting.</p>
                <p className="text-accent font-semibold">✓ Freshly Made Daily</p>
              </div>
            </Card>

            {/* Bakery Items */}
            <Card className="overflow-hidden hover:shadow-xl transition">
              <div className="relative h-64">
                <Image
                  src="/bakery.jpg"
                  alt="Fresh Bakery Items"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-primary mb-2">Bakery Items</h3>
                <p className="text-foreground mb-4">Fresh bread, biscuits, pastries, and bakery specialties made daily. Perfect for breakfast or anytime snacking.</p>
                <p className="text-accent font-semibold">✓ Freshly Made Daily</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section id="why-us" className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-center text-primary mb-12">
            Why Choose Shree Mam
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="text-center">
              <div className="bg-accent text-accent-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Leaf size={32} />
              </div>
              <h3 className="text-lg font-serif font-bold text-primary mb-2">Premium Quality</h3>
              <p className="text-foreground">Finest ingredients selected for authentic taste and quality</p>
            </div>
            <div className="text-center">
              <div className="bg-accent text-accent-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users size={32} />
              </div>
              <h3 className="text-lg font-serif font-bold text-primary mb-2">Trusted Brand</h3>
              <p className="text-foreground">Loved by families in Kukarwada for consistent quality</p>
            </div>
            <div className="text-center">
              <div className="bg-accent text-accent-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <ChefHat size={32} />
              </div>
              <h3 className="text-lg font-serif font-bold text-primary mb-2">Expert Crafted</h3>
              <p className="text-foreground">Traditional recipes prepared with expert skill</p>
            </div>
            <div className="text-center">
              <div className="bg-accent text-accent-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock size={32} />
              </div>
              <h3 className="text-lg font-serif font-bold text-primary mb-2">Affordable Prices</h3>
              <p className="text-foreground">Premium quality at reasonable, fair prices</p>
            </div>
            <div className="text-center">
              <div className="bg-accent text-accent-foreground rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Truck size={32} />
              </div>
              <h3 className="text-lg font-serif font-bold text-primary mb-2">Catering Services</h3>
              <p className="text-foreground">Professional service for weddings and events</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CATERING / SPECIAL ORDERS */}
      <section id="catering" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6">
                  Catering Services
                </h2>
                <p className="text-lg text-foreground mb-6">
                  Let us make your special moments even more special. Shree Mam provides professional catering services for all your celebrations.
                </p>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3">
                    <span className="text-accent text-2xl">✓</span>
                    <span className="text-foreground font-semibold">Weddings & Engagements</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-accent text-2xl">✓</span>
                    <span className="text-foreground font-semibold">Festivals & Celebrations</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-accent text-2xl">✓</span>
                    <span className="text-foreground font-semibold">Corporate Events</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-accent text-2xl">✓</span>
                    <span className="text-foreground font-semibold">Custom Orders</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-accent text-2xl">✓</span>
                    <span className="text-foreground font-semibold">Bulk Discounts Available</span>
                  </li>
                </ul>
                <a href="tel:+919428756002" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold text-lg hover:shadow-lg transition inline-block">
                  Book Catering
                </a>
              </div>
              <div className="relative h-96">
                <Image
                  src="/catering.jpg"
                  alt="Catering Display"
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-center text-primary mb-12">
            What Our Customers Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} className="text-accent" fill="currentColor" />)}
              </div>
              <p className="text-foreground italic mb-4">
                "Great taste and quality! We've been customers for years. The sweets are always fresh and delicious. Highly recommended!"
              </p>
              <p className="font-semibold text-primary">— Rajesh & Family</p>
            </Card>
            <Card className="p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} className="text-accent" fill="currentColor" />)}
              </div>
              <p className="text-foreground italic mb-4">
                "Best sweets and namkeen variety in the area. Affordable prices and excellent customer service. Perfect for all occasions!"
              </p>
              <p className="font-semibold text-primary">— Priya Sharma</p>
            </Card>
            <Card className="p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} className="text-accent" fill="currentColor" />)}
              </div>
              <p className="text-foreground italic mb-4">
                "Reliable service and fresh products every day. We trust Shree Mam for our wedding catering. Absolutely fantastic!"
              </p>
              <p className="font-semibold text-primary">— Jayesh Patel</p>
            </Card>
          </div>
        </div>
      </section>

      {/* 7. GALLERY */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-center text-primary mb-12">
            Our Shop & Products
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="relative h-72 rounded-lg overflow-hidden">
              <Image
                src="/sweets.jpg"
                alt="Sweets Display"
                fill
                className="object-cover hover:scale-105 transition"
              />
            </div>
            <div className="relative h-72 rounded-lg overflow-hidden">
              <Image
                src="/shop-interior.jpg"
                alt="Shop Interior"
                fill
                className="object-cover hover:scale-105 transition"
              />
            </div>
            <div className="relative h-72 rounded-lg overflow-hidden">
              <Image
                src="/namkeen.jpg"
                alt="Namkeen Display"
                fill
                className="object-cover hover:scale-105 transition"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. LOCATION & CONTACT */}
      <section id="contact" className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-center text-primary mb-12">
            Find Us
          </h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <MapPin className="text-accent flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-serif font-bold text-primary text-lg mb-2">Address</h3>
                    <p className="text-foreground">
                      Ground Floor, Old Market Yard<br />
                      Near Bus Stop, Kukarwada<br />
                      Mehsana, Gujarat – 384530
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <Phone className="text-accent flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-serif font-bold text-primary text-lg mb-2">Phone</h3>
                    <a href="tel:+919428756002" className="text-accent font-semibold hover:underline">
                      +91 94287 56002
                    </a>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <Clock className="text-accent flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h3 className="font-serif font-bold text-primary text-lg mb-2">Working Hours</h3>
                    <p className="text-foreground">
                      7:00 AM – Evening<br />
                      <span className="text-accent font-semibold">Peak Hours: 6:00 PM</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-primary rounded-lg p-8 text-primary-foreground">
              <h3 className="text-2xl font-serif font-bold mb-4">Get Directions</h3>
              <p className="mb-6">Visit us at Old Market Yard, Kukarwada. We&apos;re easy to find near the main bus stop!</p>
              <a 
                href="https://maps.google.com/maps/search/Shree+Mam+Kukarwada+Mehsana+384530" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-bold hover:shadow-lg transition inline-block"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA SECTION */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            Visit Us Today for Fresh & Delicious Sweets
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Experience the authentic taste of traditional Indian sweets and namkeen. Fresh daily, affordable prices, trusted quality.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a href="tel:+919428756002" className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-bold text-lg hover:shadow-lg transition inline-block">
              Call Now
            </a>
            <a href="#contact" className="bg-primary-foreground text-primary px-8 py-3 rounded-lg font-bold text-lg hover:shadow-lg transition inline-block border-2 border-accent">
              Visit Store
            </a>
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-primary text-primary-foreground py-8 border-t border-accent">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-4">Shree Mam</h3>
              <p className="text-accent">Authentic Taste, Trusted Quality</p>
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="hover:text-accent transition">About</a></li>
                <li><a href="#products" className="hover:text-accent transition">Products</a></li>
                <li><a href="#catering" className="hover:text-accent transition">Catering</a></li>
                <li><a href="#contact" className="hover:text-accent transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg mb-4">Contact</h4>
              <p className="mb-2">
                <a href="tel:+919428756002" className="hover:text-accent transition">
                  +91 94287 56002
                </a>
              </p>
              <p className="text-sm">
                Ground Floor, Old Market Yard<br />
                Kukarwada, Mehsana – 384530
              </p>
            </div>
          </div>
          <div className="border-t border-accent pt-6 text-center text-sm">
            <p>&copy; 2024 Shree Mam. All rights reserved. Authentic Indian Sweets & Namkeen.</p>
          </div>
        </div>
      </footer>

      {/* Sticky Call Button for Mobile */}
      <a 
        href="tel:+919428756002" 
        className="fixed bottom-6 right-6 md:hidden bg-accent text-accent-foreground rounded-full w-16 h-16 flex items-center justify-center shadow-lg hover:shadow-xl transition"
        aria-label="Call Shree Mam"
      >
        <Phone size={24} />
      </a>
    </div>
  )
}
