'use client'

import React, { useEffect } from 'react'
import { FaXmark } from 'react-icons/fa6'

export default function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-white shadow-xl border border-gray-100 p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-4">
          {title && (
            <h3 className="font-Vollkorn text-2xl font-bold text-secondary">
              {title}
            </h3>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="ml-auto w-9 h-9 rounded-full bg-gray-100 text-secondary hover:bg-primary hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <FaXmark />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}