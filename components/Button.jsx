import React from 'react'

const Button = ({ btnText, className = '' }) => {
  return (
    <div className="inline-block bg-primary p-1 rounded-sm cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:scale-95">
      <button
        className={`cursor-pointer font-jost text-sm sm:text-base font-medium text-white bg-primary py-2.5 px-6 border border-white/90 transition-colors duration-300 hover:bg-secondary ${className}`}
      >
        {btnText}
      </button>
    </div>
  )
}

export default Button
