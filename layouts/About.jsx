'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Container from '@/components/Container'
import Button from '@/components/Button'
import Modal from '@/components/ui/Modal'

const skills = [
  { id: 1, percent: 70, label: 'Graphic Design' },
  { id: 2, percent: 85, label: 'Web Designing' },
  { id: 3, percent: 100, label: 'Brand Design' },
  { id: 4, percent: 40, label: 'Web Development' },
]

const SkillRing = ({ percent, animate }) => {
  const [displayPercent, setDisplayPercent] = useState(0)
  const radius = 52
  const stroke = 7
  const normalizedRadius = radius - stroke / 2
  const circumference = normalizedRadius * 2 * Math.PI
  const strokeDashoffset =
    circumference - (displayPercent / 100) * circumference

  useEffect(() => {
    if (!animate) return
    let current = 0
    const stepTime = 15
    const totalSteps = 40
    const increment = percent / totalSteps
    const timer = setInterval(() => {
      current += increment
      if (current >= percent) {
        setDisplayPercent(percent)
        clearInterval(timer)
      } else {
        setDisplayPercent(Math.round(current))
      }
    }, stepTime)
    return () => clearInterval(timer)
  }, [animate, percent])

  return (
    <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
      <svg height={radius * 2} width={radius * 2} className="-rotate-90">
        <circle
          stroke="#F3E8E5"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="#E5745D"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.1s linear' }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
      <span className="absolute font-Vollkorn text-2xl font-bold text-primary">
        {displayPercent}%
      </span>
    </div>
  )
}

export default function About() {
  const [cvOpen, setCvOpen] = useState(false)
  const [skillsVisible, setSkillsVisible] = useState(false)
  const skillsRef = useRef(null)

  useEffect(() => {
    const el = skillsRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSkillsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleDownloadPdf = () => {
    const cvContent = [
      'ZARROR NIBORS - UI/UX & Product Designer',
      'Email: contact@zarror.design',
      '',
      'SKILLS:',
      '- Graphic Design (70%)',
      '- Web Designing (85%)',
      '- Brand Design (100%)',
      '- Web Development (40%)',
      '',
      'EXPERIENCE:',
      '- Senior Product Designer (2022 - Present)',
      '- UI/UX Designer (2019 - 2022)',
    ].join('\n')
    const blob = new Blob([cvContent], { type: 'application/pdf' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'Zarror-Nibors-CV.pdf'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <section id="about" className="relative py-20 bg-white overflow-hidden">
      {/* Decorative Figma-style accent */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute top-16 right-10 text-4xl font-light text-primary/25"
      >
        +
      </span>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left 3-image collage */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4">
            <div className="col-span-7 relative h-80 sm:h-96 overflow-hidden">
              <Image
                src="/images/about-1.jpg"
                alt="Creative team collaborating"
                fill
                className="object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="relative h-[152px] sm:h-[184px] overflow-hidden">
                <Image
                  src="/images/about-2.jpg"
                  alt="Designer workspace"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-[152px] sm:h-[184px] overflow-hidden">
                <Image
                  src="/images/about-3.jpg"
                  alt="Designer portrait"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-x-2.5 mb-3">
              <div className="flex items-center">
                <div className="w-8 h-px bg-primary" />
                <div className="w-1.5 h-1.5 bg-primary rounded-full -ml-1" />
              </div>
              <span className="font-jost text-sm font-medium uppercase tracking-wider text-primary">
                About Me
              </span>
            </div>

            <h2 className="font-Vollkorn text-3xl sm:text-4xl font-bold text-secondary leading-snug mb-5">
              I Enjoy Solving Problems With Scalable Solutions
            </h2>

            <p className="font-jost text-base text-[#5C6B6A] leading-relaxed mb-4">
              Quisruam est, qui dolorem ipsum quia dolor sit amet, consecteaur
              aeci velit, sed quia non numquam eius modi tempora incidunt lao
              magnam aliquam quaerat voluptatem reprehenderit.
            </p>
            <p className="font-jost text-base text-[#5C6B6A] leading-relaxed mb-8">
              Modi tempora incidunt ut lao magnam aliquam quaerat voluptatem
              reprehenderit non numquam eius.
            </p>

            <div onClick={() => setCvOpen(true)} className="inline-block">
              <Button btnText="Download CV" />
            </div>
          </div>
        </div>

        {/* Skills row */}
        <div
          ref={skillsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          {skills.map((skill) => (
            <div
              key={skill.id}
              className="bg-white border border-gray-100 shadow-sm py-8 px-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <SkillRing percent={skill.percent} animate={skillsVisible} />
              <h3 className="font-Vollkorn text-lg font-semibold text-secondary mt-5">
                {skill.label}
              </h3>
            </div>
          ))}
        </div>
      </Container>

      <Modal
        isOpen={cvOpen}
        onClose={() => setCvOpen(false)}
        title="Curriculum Vitae"
      >
        <div className="space-y-4 font-jost text-sm text-[#5C6B6A]">
          <div className="border-b border-gray-100 pb-3">
            <h4 className="font-Vollkorn text-xl font-bold text-secondary">
              Zarror Nibors
            </h4>
            <p className="text-primary font-medium">
              UI/UX &amp; Product Designer
            </p>
          </div>
          <div>
            <h5 className="font-semibold text-secondary mb-1">Summary</h5>
            <p>
              Creative designer specializing in scalable digital products, brand
              identity, and responsive web applications.
            </p>
          </div>
          <div>
            <h5 className="font-semibold text-secondary mb-1">Core Skills</h5>
            <p>
              Graphic Design (70%) • Web Designing (85%) • Brand Design (100%) •
              Web Development (40%)
            </p>
          </div>
          <div className="pt-2">
            <div onClick={handleDownloadPdf} className="inline-block">
              <Button btnText="Download PDF" />
            </div>
          </div>
        </div>
      </Modal>
    </section>
  )
}
