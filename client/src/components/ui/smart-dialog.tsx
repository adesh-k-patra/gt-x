import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const SmartDialog = DialogPrimitive.Root;

const SmartDialogTrigger = DialogPrimitive.Trigger;

const SmartDialogPortal = DialogPrimitive.Portal;

const SmartDialogClose = DialogPrimitive.Close;

const SmartDialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
  />
));
SmartDialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

interface SmartDialogContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  maxWidth?: string;
  maxHeight?: string;
}

const SmartDialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  SmartDialogContentProps
>(({ className, children, maxWidth = "max-w-lg", maxHeight = "max-h-[85vh]", ...props }, ref) => {
  const contentRef = React.useRef<HTMLDivElement>(null);
  
  React.useEffect(() => {
    if (!contentRef.current) return;
    
    const adjustPosition = () => {
      const element = contentRef.current;
      if (!element) return;
      
      const rect = element.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      
      // Reset any existing transforms
      element.style.transform = 'translate(-50%, -50%)';
      
      let translateX = -50;
      let translateY = -50;
      
      // Check horizontal bounds
      if (rect.left < 10) {
        translateX = translateX + ((10 - rect.left) / rect.width) * 100;
      } else if (rect.right > viewportWidth - 10) {
        translateX = translateX - ((rect.right - (viewportWidth - 10)) / rect.width) * 100;
      }
      
      // Check vertical bounds
      if (rect.top < 10) {
        translateY = translateY + ((10 - rect.top) / rect.height) * 100;
      } else if (rect.bottom > viewportHeight - 10) {
        translateY = translateY - ((rect.bottom - (viewportHeight - 10)) / rect.height) * 100;
      }
      
      element.style.transform = `translate(${translateX}%, ${translateY}%)`;
    };
    
    // Adjust position initially and on window resize
    adjustPosition();
    window.addEventListener('resize', adjustPosition);
    
    return () => {
      window.removeEventListener('resize', adjustPosition);
    };
  }, []);
  
  return (
    <SmartDialogPortal>
      <SmartDialogOverlay />
      <DialogPrimitive.Content
        ref={(node) => {
          // Handle forwarded ref
          if (ref) {
            if (typeof ref === 'function') {
              ref(node);
            } else if (ref && 'current' in ref) {
              (ref as React.MutableRefObject<any>).current = node;
            }
          }
          // Handle internal ref for positioning
          if (node && contentRef.current !== node) {
            (contentRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
          }
        }}
        className={cn(
          "fixed left-[50%] top-[50%] z-[9999] grid w-full gap-0",
          maxWidth,
          "bg-gray-900/98 backdrop-blur-xl",
          "shadow-2xl duration-200",
          "border border-blue-600/30",
          "data-[state=open]:animate-in data-[state=closed]:animate-out",
          "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
          "data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          "data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]",
          "data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]",
          "rounded-lg overflow-hidden",
          maxHeight,
          "overflow-y-auto",
          className
        )}
        {...props}
      >
        {children}
        <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
          <X className="h-4 w-4 text-white" />
          <span className="sr-only">Close</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </SmartDialogPortal>
  );
});
SmartDialogContent.displayName = DialogPrimitive.Content.displayName;

const SmartDialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "bg-gradient-to-r from-purple-600/20 to-blue-600/20 border-b border-white/10 px-6 py-4",
      className
    )}
    {...props}
  />
);
SmartDialogHeader.displayName = "SmartDialogHeader";

const SmartDialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 border-t border-white/10 px-6 py-4 bg-gray-900/50",
      className
    )}
    {...props}
  />
);
SmartDialogFooter.displayName = "SmartDialogFooter";

const SmartDialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight text-white",
      className
    )}
    {...props}
  />
));
SmartDialogTitle.displayName = DialogPrimitive.Title.displayName;

const SmartDialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-white/60 mt-1", className)}
    {...props}
  />
));
SmartDialogDescription.displayName = DialogPrimitive.Description.displayName;

const SmartDialogBody = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "px-6 py-6",
      className
    )}
    {...props}
  />
);
SmartDialogBody.displayName = "SmartDialogBody";

export {
  SmartDialog,
  SmartDialogPortal,
  SmartDialogOverlay,
  SmartDialogClose,
  SmartDialogTrigger,
  SmartDialogContent,
  SmartDialogHeader,
  SmartDialogFooter,
  SmartDialogTitle,
  SmartDialogDescription,
  SmartDialogBody,
};