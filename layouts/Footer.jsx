import React from 'react'
import Container from '@/components/Container'
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa6'

const footerLinks = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-secondary text-white pt-14 pb-8 mt-auto">
      <Container>
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 mb-6">
            <span className="w-7 h-7 rounded-full bg-primary inline-flex items-center justify-center font-Vollkorn font-bold text-white text-sm">
              Z
            </span>
            <span className="font-Vollkorn text-2xl font-bold tracking-wide">
              Zarror
            </span>
          </a>

          {/* Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 mb-8">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-jost text-sm text-gray-200 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mb-10">
            <a
              href="#"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <FaFacebookF className="text-sm" />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <FaInstagram className="text-sm" />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <FaYoutube className="text-sm" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/15 pt-6 text-center">
          <p className="font-jost text-xs text-gray-300">
            Copyright © {new Date().getFullYear()} Design By Zarror. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}
