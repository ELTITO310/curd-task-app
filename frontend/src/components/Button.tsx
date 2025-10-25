import type { ButtonHTMLAttributes } from "react";
import {cn} from "../lib/utils";


interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "outline" | "ghost" | "link" | "destructive";
    className?: string;
}

const Button = ({
    children,
    variant = "primary",
    className,
    ...props
}: ButtonProps) => {
    const variantClass = "py-1 px-3 rounded-lg hover:scale-105 transition-all cursor-pointer disabled:opacity-50"
    const variantColor = {
        primary: "bg-orange-400 text-white p-3",
        secondary: "bg-blue-300",
        outline: "bg-transparent border-2 border-black/50",
        ghost: "bg-transparent",
        link: "bg-transparent",
        destructive: "bg-red-400",
    }
  return (
    <button className={cn(variantClass, variantColor[variant], className)} {...props}>
        {children}
    </button>
  )
}

export default Button