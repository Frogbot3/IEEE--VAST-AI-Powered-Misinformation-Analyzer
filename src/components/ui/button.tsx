import React from "react";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "emerald" | "outline" | "danger";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", children, variant = "primary", isLoading, disabled, ...props }, ref) => {
    const baseStyle =
      "relative inline-flex items-center justify-center font-display font-medium uppercase tracking-wider rounded-lg text-sm px-6 py-3 transition-all duration-300 active:scale-95 disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black";

    const variants = {
      primary:
        "bg-accent-cyan/15 hover:bg-accent-cyan/25 text-accent-cyan border border-accent-cyan/35 shadow-glow hover:shadow-[0_0_25px_rgba(6,182,212,0.35)] focus:ring-accent-cyan/50",
      emerald:
        "bg-accent-emerald/15 hover:bg-accent-emerald/25 text-accent-emerald border border-accent-emerald/35 shadow-glow-emerald hover:shadow-[0_0_25px_rgba(16,185,129,0.35)] focus:ring-accent-emerald/50",
      secondary:
        "bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 focus:ring-white/30",
      outline:
        "bg-transparent hover:bg-white/5 text-slate-300 border border-white/15 hover:border-white/30 focus:ring-white/30",
      danger:
        "bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.1)] hover:shadow-[0_0_25px_rgba(239,68,68,0.25)] focus:ring-red-500/50",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${baseStyle} ${variants[variant]} ${className}`}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 width-4 animate-spin text-current" />
            Processing...
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
