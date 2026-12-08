'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Container from '@/components/Container'
import Button from '@/components/Button'
import Modal from '@/components/ui/Modal'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6'

const projects = [
  {
    id: 1,
    category: 'Analytics, UI-Ux',
    title: 'Branding & Digital Video Campaign For George’s Cafe',
    desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    image: '/images/project-1.jpg',
    tech: ['Figma', 'Next.js', 'Tailwind CSS'],
    details:
      'Redesigned the brand identity and digital campaign experience for George’s Cafe, improving online order conversion by 38%.',
  },
  {
    id: 2,
    category: 'Mobile App',
    title: 'FinTech Wallet & Expense Tracker Mobile Application',
    desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    image: '/images/project-2.jpg',
    tech: ['React Native', 'Figma', 'Firebase'],
    details:
      'Designed an intuitive mobile banking and expense-tracking flow with real-time analytics and biometric security.',
  },
  {
    id: 3,
    category: 'Web Development',
    title: 'SaaS Analytics Dashboard & Reporting Platform',
    desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    image: '/images/project-3.jpg',
    tech: ['React', 'TypeScript', 'Chart.js'],
    details:
      'Built a modular enterprise analytics dashboard supporting custom widgets, team permissions, and automated exports.',
  },
  {
    id: 4,
    category: 'Branding',
    title: 'Minimalist Visual Identity for Nordic Architecture',
    desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    image: '/images/project-4.jpg',
    tech: ['Illustrator', 'Figma', 'Webflow'],
    details:
      'Crafted a timeless typographic system, print collateral, and portfolio website for an architecture studio.',
  },
  {
    id: 5,
    category: 'E-Commerce',
    title: 'Headless Storefront for Artisanal Homeware',
    desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    image: '/images/project-5.jpg',
    tech: ['Next.js', 'Shopify', 'Stripe'],
    details:
      'Developed a high-speed headless e-commerce experience with instant search and streamlined checkout.',
  },
  {
    id: 6,
    category: 'Product Design',
    title: 'Healthcare Telemedicine & Appointment Portal',
    desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
    image: '/images/project-6.jpg',
    tech: ['Figma', 'React', 'Node.js'],
    details:
      'Created an accessible patient portal for video consultations, prescription tracking, and doctor scheduling.',
  },
]

export default function RecentProjects() {
  const [startIndex, setStartIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % projects.length)
  }

  const visibleProjects = [
    projects[startIndex % projects.length],
    projects[(startIndex + 1) % projects.length],
    projects[(startIndex + 2) % projects.length],
  ]

  const scrollToPortfolio = () => {
    const el = document.getElementById('portfolio')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="projects" className="relative py-20 bg-white overflow-hidden">
      {/* Decorative Figma-style accent */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute top-24 left-8 text-4xl font-light text-secondary/20"
      >
        +
      </span>
      <Container>
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-x-2.5 mb-2">
              <div className="flex items-center">
                <div className="w-8 h-px bg-primary" />
                <div className="w-1.5 h-1.5 bg-primary rounded-full -ml-1" />
              </div>
              <span className="font-jost text-sm font-medium uppercase tracking-wider text-primary">
                Recent Projects
              </span>
            </div>
            <h2 className="font-Vollkorn text-3xl sm:text-4xl font-bold text-secondary">
              My Recent Projects
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              aria-label="Previous project"
              className="w-10 h-10 border border-gray-200 flex items-center justify-center text-secondary hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer"
            >
              <FaArrowLeft className="text-sm" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next project"
              className="w-10 h-10 bg-primary text-white flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer"
            >
              <FaArrowRight className="text-sm" />
            </button>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {visibleProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white border border-gray-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="font-jost text-xs font-medium text-primary block mb-2">
                  {project.category}
                </span>
                <h3 className="font-Vollkorn text-xl font-bold text-secondary leading-snug mb-3">
                  {project.title}
                </h3>
                <p className="font-jost text-sm text-[#5C6B6A] leading-relaxed mb-5">
                  {project.desc}
                </p>
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 font-jost text-sm font-medium text-secondary hover:text-primary transition-colors cursor-pointer"
                >
                  View Case Studies <FaArrowRight className="text-xs" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Explore More */}
        <div className="mt-12 flex justify-center">
          <div onClick={scrollToPortfolio} className="inline-block">
            <Button btnText="Explore More" />
          </div>
        </div>
      </Container>

      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
      >
        {selectedProject && (
          <div className="space-y-4 font-jost text-sm text-[#5C6B6A]">
            <span className="inline-block text-xs font-medium text-primary uppercase tracking-wider">
              {selectedProject.category}
            </span>
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className="object-cover"
              />
            </div>
            <p className="leading-relaxed">{selectedProject.details}</p>
            <div>
              <h5 className="font-semibold text-secondary mb-2">Tech Stack</h5>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tech.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 bg-[#FAF4F2] text-secondary text-xs font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
