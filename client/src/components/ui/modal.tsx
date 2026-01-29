import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const Modal = DialogPrimitive.Root;
const ModalTrigger = DialogPrimitive.Trigger;
const ModalPortal = DialogPrimitive.Portal;
const ModalClose = DialogPrimitive.Close;

const ModalOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
  />
));
ModalOverlay.displayName = DialogPrimitive.Overlay.displayName;

interface ModalContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  size?: "sm" | "md" | "lg" | "xl" | "full";
  showClose?: boolean;
}

const ModalContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  ModalContentProps
>(({ className, children, size = "md", showClose = true, ...props }, ref) => {
  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-[90vw]"
  };

  return (
    <ModalPortal>
      <ModalOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          "fixed left-[50%] top-[50%] z-50 w-full translate-x-[-50%] translate-y-[-50%]",
          "bg-gray-900 border border-gray-800",
          "shadow-2xl duration-200",
          "data-[state=open]:animate-in data-[state=closed]:animate-out",
          "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          "data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]",
          "data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]",
          "rounded-lg overflow-hidden",
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {/* Gradient Border Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-red-500/20 opacity-50 pointer-events-none" />
        
        {/* Content */}
        <div className="relative">
          {children}
        </div>

        {showClose && (
          <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
            <X className="h-5 w-5 text-gray-400" />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </ModalPortal>
  );
});
ModalContent.displayName = DialogPrimitive.Content.displayName;

const ModalHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "px-6 py-5 border-b border-gray-800",
      "bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900",
      className
    )}
    {...props}
  />
);
ModalHeader.displayName = "ModalHeader";

const ModalFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "px-6 py-4 border-t border-gray-800",
      "bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900",
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      className
    )}
    {...props}
  />
);
ModalFooter.displayName = "ModalFooter";

const ModalTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight text-white",
      className
    )}
    {...props}
  />
));
ModalTitle.displayName = DialogPrimitive.Title.displayName;

const ModalDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-gray-400 mt-2", className)}
    {...props}
  />
));
ModalDescription.displayName = DialogPrimitive.Description.displayName;

const ModalBody = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "px-6 py-6 max-h-[calc(80vh-10rem)] overflow-y-auto",
      "scrollbar-thin scrollbar-track-gray-900 scrollbar-thumb-gray-700",
      className
    )}
    {...props}
  />
);
ModalBody.displayName = "ModalBody";

// Modern Card Component for Modal Content
export const ModalCard = ({
  className,
  variant = "default",
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "primary" | "success" | "warning" | "danger";
}) => {
  const variants = {
    default: "bg-gray-800/50 border-gray-700",
    primary: "bg-blue-500/10 border-blue-500/30",
    success: "bg-green-500/10 border-green-500/30",
    warning: "bg-yellow-500/10 border-yellow-500/30",
    danger: "bg-red-500/10 border-red-500/30"
  };

  return (
    <div
      className={cn(
        "p-4 rounded-lg border backdrop-blur-sm transition-all duration-200",
        "hover:shadow-lg hover:shadow-black/20",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

// Section Divider
export const ModalDivider = ({
  className,
  label,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { label?: string }) => (
  <div className={cn("relative my-6", className)} {...props}>
    <div className="absolute inset-0 flex items-center">
      <span className="w-full border-t border-gray-800" />
    </div>
    {label && (
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-gray-900 px-3 text-gray-500">{label}</span>
      </div>
    )}
  </div>
);

// Info Row Component
export const ModalInfoRow = ({
  label,
  value,
  icon,
  className,
}: {
  label: string;
  value: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("flex items-center justify-between py-2", className)}>
    <div className="flex items-center gap-2 text-gray-400">
      {icon && <span className="text-gray-500">{icon}</span>}
      <span className="text-sm">{label}</span>
    </div>
    <div className="text-white font-medium">{value}</div>
  </div>
);

// Action Card Component
export const ModalActionCard = ({
  icon,
  title,
  description,
  onClick,
  variant = "default",
  className,
}: {
  icon: React.ReactNode;
  title: string;
  description?: string;
  onClick?: () => void;
  variant?: "default" | "primary" | "success" | "warning" | "danger";
  className?: string;
}) => {
  const variants = {
    default: "hover:bg-gray-800 hover:border-gray-600",
    primary: "hover:bg-blue-500/20 hover:border-blue-500/50",
    success: "hover:bg-green-500/20 hover:border-green-500/50",
    warning: "hover:bg-yellow-500/20 hover:border-yellow-500/50",
    danger: "hover:bg-red-500/20 hover:border-red-500/50"
  };

  const iconColors = {
    default: "text-gray-400",
    primary: "text-blue-400",
    success: "text-green-400",
    warning: "text-yellow-400",
    danger: "text-red-400"
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full p-4 rounded-lg border border-gray-800 bg-gray-900/50",
        "transition-all duration-200 text-left",
        "group cursor-pointer",
        variants[variant],
        className
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn("mt-0.5", iconColors[variant])}>{icon}</div>
        <div className="flex-1">
          <h4 className="text-white font-medium group-hover:text-white/90">{title}</h4>
          {description && (
            <p className="text-sm text-gray-400 mt-1">{description}</p>
          )}
        </div>
      </div>
    </button>
  );
};

export {
  Modal,
  ModalPortal,
  ModalOverlay,
  ModalTrigger,
  ModalClose,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalTitle,
  ModalDescription,
  ModalBody
};