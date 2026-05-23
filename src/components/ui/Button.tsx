import React from "react";
import clsx from "clsx";

type Variant =
  | "primary"
  | "secondary"
  | "success"
  | "error"
  | "link"
  | "outline"
  | "ghost";

type Size = "sm" | "md" | "lg";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

const base =
  "inline-flex items-center justify-center rounded-md md:rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-500",

  secondary:
    "bg-secondary-500 text-white hover:bg-secondary-600 focus:ring-secondary-500",

  success:
    "bg-success-500 text-white hover:bg-success-600 focus:ring-success-500",

  error:
    "bg-error-500 text-white hover:bg-error-600 focus:ring-error-500",

  link:
    "bg-link-500 text-white hover:bg-link-600 focus:ring-link-500",

  outline:
    "border border-gray-300 text-gray-800 hover:bg-gray-100",

  ghost:
    "text-gray-800 hover:bg-gray-100",
};

const sizes: Record<Size, string> = {
  sm: `
    px-2.5 py-1
    text-xs
    sm:px-3 sm:py-1.5
    sm:text-sm
  `,

  md: `
    px-3 py-1.5
    text-sm

    md:px-5 md:py-2
    md:text-base
  `,

  lg: `
    px-4 py-2
    text-base

    md:px-6 md:py-3
    md:text-lg
  `,
};

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  leftIcon,
  rightIcon,
  fullWidth,
  className,
  ...props
}) => {
  return (
    <button
      className={clsx(
        base,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        (disabled || loading) && "opacity-50 cursor-not-allowed",
        "active:scale-95", // 👈 حس کلیک حرفه‌ای
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
      )}

      {!loading && leftIcon && <span className="mr-2">{leftIcon}</span>}

      {children}

      {!loading && rightIcon && <span className="ml-2">{rightIcon}</span>}
    </button>
  );
};

export default Button;