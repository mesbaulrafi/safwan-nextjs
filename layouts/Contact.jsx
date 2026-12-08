'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Container from '@/components/Container'
import Button from '@/components/Button'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Name is required.'
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (form.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(form.phone)) {
      nextErrors.phone = 'Enter a valid phone number.'
    }
    if (!form.message.trim()) nextErrors.message = 'Message is required.'
    return nextErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatusMessage('')
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) {
        setStatusMessage(data.error || 'Something went wrong.')
      } else {
        setStatusMessage('Thanks! Your message has been sent.')
        setForm(initialForm)
        setErrors({})
      }
    } catch {
      setStatusMessage('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left image */}
          <div className="lg:col-span-5">
            <div className="relative h-80 sm:h-96 lg:h-[430px] w-full overflow-hidden">
              <Image
                src="/images/contact.jpg"
                alt="Contact workspace"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right form */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-x-2.5 mb-2">
              <div className="flex items-center">
                <div className="w-8 h-px bg-primary" />
                <div className="w-1.5 h-1.5 bg-primary rounded-full -ml-1" />
              </div>
              <span className="font-jost text-sm font-medium uppercase tracking-wider text-primary">
                Get In Touch
              </span>
            </div>

            <h2 className="font-Vollkorn text-3xl sm:text-4xl font-bold text-secondary mb-8">
              Feel Free to Contact
            </h2>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter Name"
                    className="w-full border-b border-gray-200 py-3 font-jost text-sm text-secondary placeholder:text-[#7A8A89] focus:outline-none focus:border-primary"
                  />
                  {errors.name && (
                    <p className="font-jost text-xs text-primary mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter Email"
                    className="w-full border-b border-gray-200 py-3 font-jost text-sm text-secondary placeholder:text-[#7A8A89] focus:outline-none focus:border-primary"
                  />
                  {errors.email && (
                    <p className="font-jost text-xs text-primary mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone"
                    className="w-full border-b border-gray-200 py-3 font-jost text-sm text-secondary placeholder:text-[#7A8A89] focus:outline-none focus:border-primary"
                  />
                  {errors.phone && (
                    <p className="font-jost text-xs text-primary mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>
                <div>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Subject"
                    className="w-full border-b border-gray-200 py-3 font-jost text-sm text-secondary placeholder:text-[#7A8A89] focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <textarea
                  rows={3}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Message"
                  className="w-full border-b border-gray-200 py-3 font-jost text-sm text-secondary placeholder:text-[#7A8A89] focus:outline-none focus:border-primary resize-none"
                />
                {errors.message && (
                  <p className="font-jost text-xs text-primary mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <div className="inline-block">
                  <Button btnText={loading ? 'Sending...' : 'Contact Us'} />
                </div>
                {statusMessage && (
                  <span className="font-jost text-sm text-secondary">
                    {statusMessage}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  )
}
