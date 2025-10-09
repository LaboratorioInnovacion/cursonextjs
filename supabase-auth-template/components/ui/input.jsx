import React from "react";

const Input = React.forwardRef(({ className = "", type = "text", ...props }, ref) => {
  const style = {
    width: '100%',
    padding: '0.5rem 0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '0.375rem',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  return (
    <input
      type={type}
      style={style}
      className={className}
      ref={ref}
      onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
      onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
      {...props}
    />
  );
});

Input.displayName = "Input";

export { Input };