import React from 'react'

const Input = ({ label, id, className = '', ...props }) => {
    return (
        <div className="input-group">
            {label && <label htmlFor={id} className="label">{label}</label>}
            <input
                id={id}
                className={`
          w-full 
          px-3 py-2 
          border 
          border-[var(--input)] 
          rounded-[var(--radius)] 
          focus:outline-none 
          focus:ring-2 
          focus:ring-[var(--ring)]
          bg-[var(--background)]
          text-[var(--foreground)]
          ${className}
        `}
                style={{
                    border: '1px solid var(--border)',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius)'
                }}
                {...props}
            />
        </div>
    )
}

export default Input
