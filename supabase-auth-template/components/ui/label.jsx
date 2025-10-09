import React from "react";

const Label = React.forwardRef(({ className = "", children, ...props }, ref) => {
  const style = {
    fontSize: '0.875rem',
    fontWeight: '500',
    marginBottom: '0.25rem',
    display: 'block',
  };

  return (
    <label
      ref={ref}
      style={style}
      className={className}
      {...props}
    >
      {children}
    </label>
  );
});

Label.displayName = "Label";

export { Label };