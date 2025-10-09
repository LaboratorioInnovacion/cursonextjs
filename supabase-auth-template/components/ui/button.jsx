import React from "react";

const Button = React.forwardRef(({ className = "", variant = "default", size = "default", children, ...props }, ref) => {
  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.5rem 1rem',
    borderRadius: '0.375rem',
    fontSize: '0.875rem',
    fontWeight: '500',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
  };

  const variants = {
    default: {
      backgroundColor: '#3b82f6',
      color: 'white',
    },
    outline: {
      backgroundColor: 'transparent',
      color: '#374151',
      border: '1px solid #d1d5db',
    },
  };

  const sizes = {
    default: { padding: '0.5rem 1rem' },
    sm: { padding: '0.25rem 0.75rem', fontSize: '0.75rem' },
    lg: { padding: '0.75rem 2rem' },
  };

  const style = {
    ...baseStyle,
    ...variants[variant],
    ...sizes[size],
  };

  return (
    <button
      ref={ref}
      style={style}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = "Button";

export { Button };