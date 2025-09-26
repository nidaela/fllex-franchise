import { clsx } from "clsx";

const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center rounded-xl font-semibold focus:outline-none focus:ring-4 focus:ring-slate-200 transition-colors";

  const variantClasses = {
    primary: "bg-black text-white hover:opacity-95",
    secondary: "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50",
    outline: "border-2 border-slate-300 bg-white text-slate-800 hover:bg-slate-50",
    ghost: "text-slate-800 hover:bg-slate-50",
  };

  const sizeClasses = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 py-2 text-sm",
    lg: "h-12 px-6 text-lg",
  };

  return (
    <button
      className={clsx(baseClasses, variantClasses[variant], sizeClasses[size], className)}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
