'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Container from '@/components/Container'
import Modal from '@/components/ui/Modal'
import { FaArrowRight } from 'react-icons/fa6'

const categories = ['All', 'Branding', 'Photography', 'Fashion', 'Product']

const portfolioItems = [
  {
    id: 1,
    title: 'Motion Graphics',
    category: 'Branding',
    subtitle: 'Website',
    featured: false,
    image: '/images/work-1.jpg',
    description:
      'Interactive motion graphics system and web experience crafted for a modern creative agency.',
  },
  {
    id: 2,
    title: 'E-Learning App',
    category: 'Product',
    subtitle: 'IOS App',
    featured: true,
    image: '/images/work-2.jpg',
    description:
      'Mobile-first iOS learning platform featuring interactive quizzes, progress tracking, and offline lessons.',
  },
  {
    id: 3,
    title: 'Web Application',
    category: 'Fashion',
    subtitle: 'Desktop',
    featured: false,
    image: '/images/work-3.jpg',
    description:
      'Editorial lookbook and desktop shopping experience designed for a contemporary fashion label.',
  },
  {
    id: 4,
    title: 'Visual Design',
    category: 'Photography',
    subtitle: 'Branding',
    featured: false,
    image: '/images/work-4.jpg',
    description:
      'Art-directed photography and cohesive visual identity system for an independent studio.',
  },
]

export default function WorkExample() {
  const [activeTab, setActiveTab] = useState('All')
  const [selectedItem, setSelectedItem] = useState(null)

  const filteredItems =
    activeTab === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeTab)

  return (
    <section id="portfolio" className="relative py-20 bg-white overflow-hidden">
      {/* Decorative Figma-style accent */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute bottom-16 right-10 text-4xl font-light text-primary/25"
      >
        +
      </span>
      <Container>
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-x-2.5 mb-2">
            <div className="flex items-center">
              <div className="w-8 h-px bg-primary" />
              <div className="w-1.5 h-1.5 bg-primary rounded-full -ml-1" />
            </div>
            <span className="font-jost text-sm font-medium uppercase tracking-wider text-primary">
              My Portfolio
            </span>
          </div>
          <h2 className="font-Vollkorn text-3xl sm:text-4xl font-bold text-secondary">
            My Work Example
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`font-jost text-base font-medium pb-1 transition-colors cursor-pointer ${
                activeTab === cat
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-[#5C6B6A] hover:text-secondary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative overflow-hidden bg-white shadow-sm cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="h-72 sm:h-80 w-full relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <button
                  type="button"
                  aria-label={`Preview ${item.title}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedItem(item)
                  }}
                  className={`absolute top-5 right-5 z-10 w-11 h-11 rounded-full bg-white text-primary flex items-center justify-center shadow transition-opacity cursor-pointer ${
                    item.featured
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-100'
                  }`}
                >
                  <FaArrowRight className="text-sm" />
                </button>
              </div>
              <div className="bg-secondary px-6 py-4">
                <h3 className="font-Vollkorn text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="font-jost text-sm text-gray-300">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>

      <Modal
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.title}
      >
        {selectedItem && (
          <div className="space-y-4 font-jost text-sm text-[#5C6B6A]">
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider">
              <span className="text-primary">{selectedItem.category}</span>
              <span className="text-gray-300">•</span>
              <span className="text-secondary">{selectedItem.subtitle}</span>
            </div>
            <div className="relative h-64 sm:h-72 w-full overflow-hidden">
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                className="object-cover"
              />
            </div>
            <p className="leading-relaxed">{selectedItem.description}</p>
          </div>
        )}
      </Modal>
    </section>
  )
}
