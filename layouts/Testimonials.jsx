'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Container from '@/components/Container'
import { FaQuoteLeft, FaStar } from 'react-icons/fa6'

const testimonials = [
  {
    id: 1,
    quote:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s.',
    name: 'Michale Doie',
    role: 'Product Designer',
    avatar: '/images/avatar-1.jpg',
  },
  {
    id: 2,
    quote:
      'Working with Zarror transformed our product experience. The attention to detail, clean typography, and user-first thinking exceeded every expectation.',
    name: 'Adam Smith',
    role: 'Designer',
    avatar: '/images/avatar-2.jpg',
  },
  {
    id: 3,
    quote:
      'Our conversion rate jumped significantly after the redesign. Communication was seamless and every milestone was delivered ahead of schedule.',
    name: 'Sophia Lee',
    role: 'Marketing Lead',
    avatar: '/images/avatar-3.jpg',
  },
  {
    id: 4,
    quote:
      'A rare combination of strong visual taste and practical engineering understanding. Our mobile app feels effortless to use.',
    name: 'Daniel Carter',
    role: 'Startup Founder',
    avatar: '/images/avatar-4.jpg',
  },
  {
    id: 5,
    quote:
      'From wireframes to final polish, the entire design system was thoughtfully structured and easy for our development team to adopt.',
    name: 'Elena Rostova',
    role: 'Engineering Manager',
    avatar: '/images/avatar-5.jpg',
  },
  {
    id: 6,
    quote:
      'Reliable, creative, and deeply invested in solving real user problems. We continue to partner on every new product launch.',
    name: 'Marcus Vance',
    role: 'Creative Director',
    avatar: '/images/avatar-6.jpg',
  },
]

const slides = [
  testimonials.slice(0, 2),
  testimonials.slice(2, 4),
  testimonials.slice(4, 6),
]

export default function Testimonials() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isPaused])

  return (
    <section
      id="testimonials"
      className="py-20 bg-[#FAF4F2]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <Container>
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-x-2.5 mb-2">
            <div className="flex items-center">
              <div className="w-8 h-px bg-primary" />
              <div className="w-1.5 h-1.5 bg-primary rounded-full -ml-1" />
            </div>
            <span className="font-jost text-sm font-medium uppercase tracking-wider text-primary">
              Client Testimonial
            </span>
          </div>
          <h2 className="font-Vollkorn text-3xl sm:text-4xl font-bold text-secondary">
            Feedback From Client
          </h2>
        </div>

        {/* Slider */}
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {slides.map((pair, slideIndex) => (
              <div
                key={slideIndex}
                className="w-full shrink-0 grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {pair.map((item) => (
                  <div key={item.id}>
                    <div className="bg-white border-t-4 border-primary p-7 shadow-sm relative">
                      <p className="font-jost text-sm sm:text-base text-[#5C6B6A] leading-relaxed">
                        {item.quote}
                      </p>
                      <div className="w-4 h-4 bg-white rotate-45 absolute -bottom-2 left-10 border-r border-b border-gray-100" />
                    </div>

                    <div className="flex items-center gap-4 mt-6 pl-4">
                      <div className="relative">
                        <div className="relative w-14 h-14 rounded-full overflow-hidden">
                          <Image
                            src={item.avatar}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-[10px]">
                          <FaQuoteLeft />
                        </span>
                      </div>
                      <div>
                        <h3 className="font-Vollkorn text-lg font-bold text-secondary">
                          {item.name}
                        </h3>
                        <p className="font-jost text-xs text-[#5C6B6A] mb-1">
                          {item.role}
                        </p>
                        <div className="flex items-center gap-1 text-primary text-xs">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-2 mt-10">
          {slides.map((_, dot) => (
            <button
              key={dot}
              onClick={() => setActiveSlide(dot)}
              aria-label={`Slide ${dot + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                activeSlide === dot ? 'w-6 bg-primary' : 'w-2.5 bg-[#D9C7C3]'
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
