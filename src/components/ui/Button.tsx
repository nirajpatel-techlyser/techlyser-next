import Link from "next/link";
import {
  ReactNode,
  ButtonHTMLAttributes,
  MouseEventHandler,
} from "react";

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost" | "bg_firstBtn" | "bg_secondBtn";
  className?: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  href,
  onClick,
  ...props
}: ButtonProps) {
  const variantClasses = {
    primary:
      "btn-brand shadow-[0_12px_28px_-12px_rgba(255,0,0,0.55)]",

    outline:
      "rounded-[5px] border border-transparent bg-solid-white text-[#0a0a0a] hover:bg-slate-100",

    ghost: "rounded-[5px] text-slate-700 hover:bg-slate-100",
    bg_firstBtn: "rounded-[5px]",
    bg_secondBtn: "rounded-[5px] bg-solid-white text-[#0a0a0a] hover:bg-slate-100",
  };

  const baseClasses =
    "inline-flex items-center justify-center rounded-[5px] px-6 py-3 text-sm font-medium transition duration-300";

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        onClick={onClick as MouseEventHandler<HTMLAnchorElement> | undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
