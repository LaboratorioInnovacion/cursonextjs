import React from "react";

const Card = React.forwardRef(({ className = "", children, ...props }, ref) => {
  const style = {
    border: '1px solid #e5e7eb',
    borderRadius: '0.75rem',
    backgroundColor: 'white',
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
  };

  return (
    <div ref={ref} style={style} className={className} {...props}>
      {children}
    </div>
  );
});

const CardHeader = React.forwardRef(({ className = "", children, ...props }, ref) => {
  const style = {
    padding: '1.5rem',
    paddingBottom: '0',
  };

  return (
    <div ref={ref} style={style} className={className} {...props}>
      {children}
    </div>
  );
});

const CardTitle = React.forwardRef(({ className = "", children, ...props }, ref) => {
  const style = {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
  };

  return (
    <h3 ref={ref} style={style} className={className} {...props}>
      {children}
    </h3>
  );
});

const CardDescription = React.forwardRef(({ className = "", children, ...props }, ref) => {
  const style = {
    fontSize: '0.875rem',
    color: '#6b7280',
  };

  return (
    <p ref={ref} style={style} className={className} {...props}>
      {children}
    </p>
  );
});

const CardContent = React.forwardRef(({ className = "", children, ...props }, ref) => {
  const style = {
    padding: '1.5rem',
  };

  return (
    <div ref={ref} style={style} className={className} {...props}>
      {children}
    </div>
  );
});

const CardFooter = React.forwardRef(({ className = "", children, ...props }, ref) => {
  const style = {
    padding: '1.5rem',
    paddingTop: '0',
    display: 'flex',
    alignItems: 'center',
  };

  return (
    <div ref={ref} style={style} className={className} {...props}>
      {children}
    </div>
  );
});

Card.displayName = "Card";
CardHeader.displayName = "CardHeader";
CardTitle.displayName = "CardTitle";
CardDescription.displayName = "CardDescription";
CardContent.displayName = "CardContent";
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };