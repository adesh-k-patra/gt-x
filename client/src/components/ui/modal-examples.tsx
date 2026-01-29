// Modal Examples and Usage Guide
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalCard,
  ModalInfoRow,
  ModalDivider,
  ModalActionCard
} from "@/components/ui/modal";
import { 
  Trash2, 
  CheckCircle, 
  AlertTriangle, 
  Info, 
  Upload,
  FileText,
  User,
  Calendar,
  DollarSign
} from "lucide-react";

// Example 1: Simple Confirmation Modal
export function ConfirmationModalExample() {
  const [open, setOpen] = useState(false);
  
  return (
    <>
      <Button onClick={() => setOpen(true)}>Delete Item</Button>
      
      <Modal open={open} onOpenChange={setOpen}>
        <ModalContent size="sm">
          <ModalHeader>
            <ModalTitle className="flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-red-400" />
              Confirm Deletion
            </ModalTitle>
            <ModalDescription>
              This action cannot be undone. Are you sure?
            </ModalDescription>
          </ModalHeader>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => setOpen(false)}>
              Delete
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}

// Example 2: Form Modal with Cards
export function FormModalExample() {
  const [open, setOpen] = useState(false);
  
  return (
    <>
      <Button onClick={() => setOpen(true)}>Create Invoice</Button>
      
      <Modal open={open} onOpenChange={setOpen}>
        <ModalContent size="lg">
          <ModalHeader>
            <ModalTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-400" />
              Create New Invoice
            </ModalTitle>
            <ModalDescription>
              Fill in the details below to create a new invoice
            </ModalDescription>
          </ModalHeader>
          
          <ModalBody>
            <div className="space-y-4">
              {/* Basic Info Card */}
              <ModalCard variant="primary">
                <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  Basic Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <Label className="text-gray-400">Invoice Number</Label>
                    <Input className="bg-gray-800 border-gray-700" placeholder="INV-001" />
                  </div>
                  <div>
                    <Label className="text-gray-400">Client Name</Label>
                    <Input className="bg-gray-800 border-gray-700" placeholder="Enter client name" />
                  </div>
                </div>
              </ModalCard>
              
              <ModalDivider label="Payment Details" />
              
              {/* Payment Info */}
              <ModalCard variant="success">
                <ModalInfoRow 
                  icon={<DollarSign className="w-4 h-4" />}
                  label="Total Amount" 
                  value="$2,500.00" 
                />
                <ModalInfoRow 
                  icon={<Calendar className="w-4 h-4" />}
                  label="Due Date" 
                  value="Feb 15, 2025" 
                />
              </ModalCard>
            </div>
          </ModalBody>
          
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Create Invoice
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}

// Example 3: Action Selection Modal
export function ActionModalExample() {
  const [open, setOpen] = useState(false);
  
  return (
    <>
      <Button onClick={() => setOpen(true)}>Select Action</Button>
      
      <Modal open={open} onOpenChange={setOpen}>
        <ModalContent size="md">
          <ModalHeader>
            <ModalTitle>Choose an Action</ModalTitle>
            <ModalDescription>
              Select what you'd like to do next
            </ModalDescription>
          </ModalHeader>
          
          <ModalBody>
            <div className="space-y-3">
              <ModalActionCard
                icon={<Upload className="w-5 h-5" />}
                title="Upload Document"
                description="Add new files to your contract"
                variant="primary"
                onClick={() => {
                  console.log("Upload clicked");
                  setOpen(false);
                }}
              />
              
              <ModalActionCard
                icon={<User className="w-5 h-5" />}
                title="Invite Team Member"
                description="Add collaborators to this project"
                variant="success"
                onClick={() => {
                  console.log("Invite clicked");
                  setOpen(false);
                }}
              />
              
              <ModalActionCard
                icon={<AlertTriangle className="w-5 h-5" />}
                title="Report Issue"
                description="Flag problems with this contract"
                variant="warning"
                onClick={() => {
                  console.log("Report clicked");
                  setOpen(false);
                }}
              />
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
}

// Example 4: Success/Error Feedback Modal
export function FeedbackModalExample() {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<"success" | "error">("success");
  
  return (
    <>
      <Button onClick={() => { setType("success"); setOpen(true); }}>
        Show Success
      </Button>
      <Button onClick={() => { setType("error"); setOpen(true); }}>
        Show Error
      </Button>
      
      <Modal open={open} onOpenChange={setOpen}>
        <ModalContent size="sm">
          <ModalHeader>
            <ModalTitle className="flex items-center gap-2">
              {type === "success" ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  Success!
                </>
              ) : (
                <>
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  Error Occurred
                </>
              )}
            </ModalTitle>
            <ModalDescription>
              {type === "success" 
                ? "Your changes have been saved successfully."
                : "Something went wrong. Please try again."
              }
            </ModalDescription>
          </ModalHeader>
          
          <ModalBody>
            <ModalCard variant={type === "success" ? "success" : "danger"}>
              <p className="text-white">
                {type === "success"
                  ? "The operation completed without any issues."
                  : "Error details: Unable to connect to server."
                }
              </p>
            </ModalCard>
          </ModalBody>
          
          <ModalFooter>
            <Button 
              onClick={() => setOpen(false)}
              className={type === "success" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"}
            >
              {type === "success" ? "Continue" : "Try Again"}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}

/* CONVERSION GUIDE:

OLD Dialog System → NEW Modal System
=====================================

1. IMPORTS:
   OLD: import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
   NEW: import { Modal, ModalContent, ModalHeader, ModalTitle, ModalDescription, ModalBody, ModalFooter, ModalCard, ModalInfoRow, ModalDivider, ModalActionCard } from "@/components/ui/modal";

2. BASIC STRUCTURE:
   OLD:
   <Dialog open={open} onOpenChange={setOpen}>
     <DialogTrigger asChild>
       <Button>Open</Button>
     </DialogTrigger>
     <DialogContent>
       <DialogHeader>
         <DialogTitle>Title</DialogTitle>
         <DialogDescription>Description</DialogDescription>
       </DialogHeader>
       {content}
     </DialogContent>
   </Dialog>

   NEW:
   <Button onClick={() => setOpen(true)}>Open</Button>
   <Modal open={open} onOpenChange={setOpen}>
     <ModalContent size="md">
       <ModalHeader>
         <ModalTitle>Title</ModalTitle>
         <ModalDescription>Description</ModalDescription>
       </ModalHeader>
       <ModalBody>
         {content}
       </ModalBody>
       <ModalFooter>
         {buttons}
       </ModalFooter>
     </ModalContent>
   </Modal>

3. SIZES:
   - size="sm" - Small modal (max-w-md)
   - size="md" - Medium modal (max-w-lg) [default]
   - size="lg" - Large modal (max-w-2xl)
   - size="xl" - Extra large modal (max-w-4xl)
   - size="full" - Full width modal (max-w-[90vw])

4. NEW COMPONENTS:
   - ModalCard: Styled content cards with variants (default, primary, success, warning, danger)
   - ModalInfoRow: Display label-value pairs with optional icons
   - ModalDivider: Section separator with optional label
   - ModalActionCard: Interactive action cards with icons and descriptions

5. STYLING:
   - Dark theme by default with gray-900 backgrounds
   - Gradient border effects
   - Proper scrolling for long content
   - Responsive design
   - Smooth animations
*/