'use client';
import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Sparkles, MessageCircle, ShieldCheck, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function SparklePlusWebsite() {
  const testimonials = [
    { name: 'Jane D.', text: 'SparklePlus made my house look amazing! Highly recommend.' },
    { name: 'Mark S.', text: 'Professional and reliable office cleaning service.' },
    { name: 'Lucy P.', text: 'Great carpet cleaning, very thorough and fast.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-green-50 text-gray-800 relative">

      {/* Hero Section */}
      <section className="relative py-32 px-6 text-center bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2070&auto=format&fit=crop')" }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-white">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex justify-center mb-4">
              <Sparkles className="w-12 h-12 text-sky-500" />
            </div>
            <h1 className="text-5xl font-bold mb-4 text-sky-600">SparklePlus</h1>
            <p className="text-xl mb-6 max-w-2xl mx-auto">
              Professional Domestic & Commercial Cleaning Services in Wigan & Greater Manchester
            </p>
            <button className="rounded-2xl px-8 py-6 text-lg shadow-lg hover:scale-105 transform transition duration-300 bg-sky-600 text-white hover:bg-sky-700">
              Get a Free Quote
            </button>
          </motion.div>
        </div>
      </section>

      {/* Floating Chat Button */}
      <a href="mailto:info@sparkleplus.co.uk" className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:scale-110 transform transition duration-300 flex items-center space-x-2">
        <MessageCircle className="w-6 h-6" />
        <span className="hidden md:inline font-semibold">Chat with Us</span>
      </a>

      {/* Services Section */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-semibold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {['Domestic Cleaning', 'End of Tenancy', 'Office Cleaning', 'Carpet Cleaning'].map((service, i) => (
            <div key={i} className="rounded-2xl shadow-lg hover:scale-105 transform transition duration-300 p-6">
              <h3 className="text-xl font-semibold mb-2">{service}</h3>
              <p>Reliable, professional and fully insured cleaning tailored to your needs.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto flex justify-around items-center">
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-10 h-10 text-green-500 mb-2" />
            <p>Fully Insured</p>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-10 h-10 text-blue-500 mb-2" />
            <p>DBS Checked</p>
          </div>
          <div className="flex flex-col items-center">
            <Star className="w-10 h-10 text-yellow-400 mb-2" />
            <p>5★ Rated</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-semibold text-center mb-12">What Our Clients Say</h2>
        <div className="max-w-4xl mx-auto space-y-6">
          {testimonials.map((t, i) => (
            <div key={i} className="rounded-2xl shadow-lg p-6 hover:scale-105 transform transition duration-300">
              <p className="italic mb-2">"{t.text}"</p>
              <p className="text-right font-semibold">- {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 px-6 bg-gradient-to-r from-sky-600 to-green-500 text-white text-center rounded-xl mx-6 md:mx-32">
        <h2 className="text-3xl font-semibold mb-4">Stay Updated</h2>
        <p className="mb-6">Subscribe to our newsletter for cleaning tips and special offers!</p>
        <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="flex flex-col md:flex-row justify-center items-center gap-4">
          <input type="email" placeholder="Your email" className="p-3 rounded-md text-black w-full md:w-auto" />
          <button className="rounded-2xl px-6 py-3 bg-yellow-400 text-black hover:bg-yellow-500 hover:scale-105 transform transition duration-300">
            Subscribe
          </button>
        </motion.form>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-semibold text-center mb-8">About SparklePlus</h2>
        <p className="max-w-3xl mx-auto text-center text-gray-700">
          SparklePlus is a professional cleaning company based in Wigan and Greater Manchester. 
          We provide domestic, office, end-of-tenancy, and carpet cleaning services. 
          Our team is fully insured, DBS checked, and committed to making your space sparkle.
        </p>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-6 bg-gray-50">
        <h2 className="text-3xl font-semibold text-center mb-12">Our Pricing</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div className="rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Domestic Cleaning</h3>
            <p className="text-gray-700">£25 per hour</p>
          </div>
          <div className="rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Office Cleaning</h3>
            <p className="text-gray-700">£20 per hour</p>
          </div>
          <div className="rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Carpet Cleaning</h3>
            <p className="text-gray-700">£5 per m²</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 bg-white">
        <h2 className="text-3xl font-semibold text-center mb-8">Contact Us</h2>
        <div className="max-w-3xl mx-auto space-y-4 text-center text-gray-700">
          <p><MapPin className="inline w-5 h-5 mr-2 text-green-500" /> 121-137 Greenside Lane, Droylsden, Manchester, M43 7UT</p>
          <p><Mail className="inline w-5 h-5 mr-2 text-blue-500" /> info@sparkleplus.co.uk</p>
          <p><Phone className="inline w-5 h-5 mr-2 text-sky-500" /> 01234 567 890</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 px-6 bg-gray-800 text-white text-center">
        <p>© {new Date().getFullYear()} SparklePlus. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          <Link href="/terms" className="hover:underline">Terms & Conditions</Link>
        </div>
      </footer>

    </div>
  );
}

