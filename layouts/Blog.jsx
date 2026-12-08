'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Container from '@/components/Container'
import Modal from '@/components/ui/Modal'
import { FaArrowRight } from 'react-icons/fa6'

const posts = [
  {
    id: 1,
    author: 'By David William',
    date: 'Mar 8, 2022',
    title: 'Quis autem vea eum iure reprehenderit.',
    image: '/images/blog-1.jpg',
    excerpt:
      'Dolor repellendus temporibus autem quibusdam officiis debitis rerum nece aibus minima veniam.',
    content: [
      'Great digital products start with clarity. Before jumping into visual polish, understanding user goals and removing friction from core flows makes the biggest difference.',
      'In this article, we explore practical ways to structure design systems, maintain consistent spacing and typography, and collaborate closely with engineering teams from day one.',
    ],
    highlight: false,
  },
  {
    id: 2,
    author: 'By Will Doie',
    date: 'Mar 8, 2022',
    title: 'Reprehenderit in vouta velit esse cillum.',
    image: '/images/blog-2.jpg',
    excerpt:
      'Dolor repellendus temporibus autem quibusdam officiis debitis rerum nece aibus minima veniam.',
    content: [
      'Responsive interfaces are no longer optional. Designing for mobile, tablet, and desktop simultaneously ensures every user gets a fast, intuitive experience.',
      'We break down layout grids, accessible color contrast, and micro-interactions that elevate usability without slowing down page performance.',
    ],
    highlight: true,
  },
  {
    id: 3,
    author: 'By Adam Smith',
    date: 'Mar 8, 2022',
    title: 'Soluta nobis ose aligen optio cumue.',
    image: '/images/blog-3.jpg',
    excerpt:
      'Dolor repellendus temporibus autem quibusdam officiis debitis rerum nece aibus minima veniam.',
    content: [
      'Brand identity and product UI work best when they reinforce each other. A cohesive visual language builds trust and makes every touchpoint memorable.',
      'Learn how to translate brand guidelines into reusable UI components that scale cleanly as your product grows.',
    ],
    highlight: false,
  },
]

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState(null)

  return (
    <section id="blog" className="relative py-20 bg-white overflow-hidden">
      {/* Decorative Figma-style accent */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute top-20 right-12 text-4xl font-light text-secondary/20"
      >
        +
      </span>
      <Container>
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-x-2.5 mb-2">
            <div className="flex items-center">
              <div className="w-8 h-px bg-primary" />
              <div className="w-1.5 h-1.5 bg-primary rounded-full -ml-1" />
            </div>
            <span className="font-jost text-sm font-medium uppercase tracking-wider text-primary">
              Letest Blogs
            </span>
          </div>
          <h2 className="font-Vollkorn text-3xl sm:text-4xl font-bold text-secondary">
            Blog & Articles
          </h2>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group bg-white border border-gray-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between font-jost text-xs text-primary mb-2">
                  <span>{post.author}</span>
                  <span className="text-[#7A8A89]">{post.date}</span>
                </div>
                <h3 className="font-Vollkorn text-xl font-bold text-secondary leading-snug mb-3">
                  {post.title}
                </h3>
                <p className="font-jost text-sm text-[#5C6B6A] leading-relaxed mb-5">
                  {post.excerpt}
                </p>
                <button
                  onClick={() => setSelectedPost(post)}
                  className={`inline-flex items-center gap-2 font-jost text-sm font-medium transition-colors cursor-pointer ${
                    post.highlight
                      ? 'text-primary'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  Read More <FaArrowRight className="text-xs" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </Container>

      <Modal
        isOpen={!!selectedPost}
        onClose={() => setSelectedPost(null)}
        title={selectedPost?.title}
      >
        {selectedPost && (
          <div className="space-y-4 font-jost text-sm text-[#5C6B6A]">
            <div className="flex items-center justify-between text-xs">
              <span className="text-primary font-medium">
                {selectedPost.author}
              </span>
              <span className="text-[#7A8A89]">{selectedPost.date}</span>
            </div>
            <div className="relative h-48 w-full overflow-hidden">
              <Image
                src={selectedPost.image}
                alt={selectedPost.title}
                fill
                className="object-cover"
              />
            </div>
            {selectedPost.content.map((para, idx) => (
              <p key={idx} className="leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        )}
      </Modal>
    </section>
  )
}
