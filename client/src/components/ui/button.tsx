import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1 whitespace-nowrap text-sm font-semibold ring-offset-background transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 transform-style-preserve-3d rounded-none overflow-hidden",
  {
    variants: {
      variant: {
        default: "btn-primary text-white",
        destructive: "btn-decline",
        outline: "btn-secondary text-black",
        secondary: "btn-white text-black",
        ghost: "hover:bg-glass-strong hover:text-white transition-all duration-500 text-white",
        link: "text-white underline-offset-4 hover:underline transition-all duration-500",
        success: "bg-gradient-to-r from-[#16a34a] to-green-700 text-white border border-white/30 backdrop-filter backdrop-blur-sm hover:shadow-lg hover:-translate-y-1 hover:scale-105 transition-all duration-500 rounded-none",
        approve: "bg-gradient-to-r from-[#16a34a] to-green-700 text-white border border-white/30 backdrop-filter backdrop-blur-sm hover:shadow-lg hover:-translate-y-1 hover:scale-105 transition-all duration-500 rounded-none",
        reject: "btn-decline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    
    // Force text color based on variant with stronger specificity
    const getTextColor = () => {
      if (variant === "secondary" || variant === "outline") {
        return "text-black";
      }
      return "text-white";
    };
    
    const textColorClass = getTextColor();
    const inlineStyle = variant === "secondary" || variant === "outline" 
      ? { color: '#000000 !important' } 
      : { color: '#ffffff !important' };
    
    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), textColorClass, "force-text-color", className)}
        style={inlineStyle}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
