import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  ...props
}) => {
  const base = "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.99]";

  const sizes = {
    sm: "px-3 py-1.5 text-xs sm:text-sm",
    md: "px-4 py-2.5 text-sm sm:text-base",
    lg: "px-6 py-3.5 text-base sm:text-lg font-semibold",
  };

  const variants = {
    primary: "bg-[#0A2540] hover:bg-[#0F2942] text-white shadow-md hover:shadow-lg focus:ring-blue-600 border border-transparent",
    secondary: "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg focus:ring-blue-500 border border-transparent",
    outline: "bg-white hover:bg-slate-50 text-[#0A2540] border border-slate-300 shadow-sm focus:ring-blue-600",
    ghost: "bg-transparent hover:bg-slate-100 text-slate-700 focus:ring-slate-400",
  };

  const combinedClass = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClass}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClass}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClass} {...props}>
      {children}
    </button>
  );
};
