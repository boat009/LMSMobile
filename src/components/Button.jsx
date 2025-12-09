import React from 'react'

const Button = ({ children, className = '', ...props }) => {
    return (
        <button
            className={`
        w-full 
        px-4 py-3 
        bg-[var(--primary)] 
        text-white 
        font-semibold 
        rounded-[var(--radius)] 
        transition-colors 
        hover:bg-[var(--primary-hover)]
        focus:outline-none 
        focus:ring-2 
        focus:ring-[var(--ring)] 
        focus:ring-offset-2
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${className}
      `}
            style={{
                backgroundColor: 'var(--primary)', // Fallback if variable usage issues
                color: 'white'
            }}
            {...props}
        >
            {children}
        </button>
    )
}

export default Button
