import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "outline" | "warning";
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "primary",
  className = "",
}) => {
  const base = "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide transition-colors";
  
  const variants = {
    primary: "bg-blue-100 text-blue-900 border border-blue-200",
    secondary: "bg-slate-100 text-slate-800 border border-slate-200",
    accent: "bg-amber-100 text-amber-900 border border-amber-200",
    outline: "bg-transparent text-slate-700 border border-slate-300",
    warning: "bg-orange-100 text-orange-800 border border-orange-200",
  };

  return (
    <span className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};
