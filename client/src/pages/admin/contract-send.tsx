import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import AdminLayout from "@/components/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Send, 
  ArrowLeft, 
  FileText, 
  DollarSign, 
  Calendar, 
  Building, 
  User, 
  Mail, 
  Phone,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Clock,
  Plus,
  X,
  Download,
  Eye
} from "lucide-react";

export default function ContractSendPage() {
  const [match, params] = useRoute("/admin/contracts/send/:id");
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const contractId = params?.id;

  const [recipients, setRecipients] = useState([
    { id: 1, email: "", name: "", role: "player", type: "primary" }
  ]);
  const [subject, setSubject] = useState("Contract Proposal - GT Pay Gaming Team");
  const [message, setMessage] = useState("");
  const [selectedDocuments, setSelectedDocuments] = useState<string[]>([]);
  const [sendCopy, setSendCopy] = useState(true);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);

  // Sample contract data
  const contract = {
    id: contractId,
    title: "Professional Player Contract - 2025 Season",
    type: "Player Agreement",
    value: 150000,
    duration: "12 months",
    startDate: "2025-02-01",
    endDate: "2026-01-31",
    documents: [
      { id: "1", name: "Main Contract Document.pdf", size: "2.5 MB", required: true },
      { id: "2", name: "Terms and Conditions.pdf", size: "1.2 MB", required: true },
      { id: "3", name: "Compensation Schedule.pdf", size: "856 KB", required: false },
      { id: "4", name: "Code of Conduct.pdf", size: "645 KB", required: true },
      { id: "5", name: "Confidentiality Agreement.pdf", size: "432 KB", required: false }
    ]
  };

  const addRecipient = () => {
    setRecipients([
      ...recipients,
      { id: Date.now(), email: "", name: "", role: "player", type: "cc" }
    ]);
  };

  const removeRecipient = (id: number) => {
    setRecipients(recipients.filter(r => r.id !== id));
  };

  const updateRecipient = (id: number, field: string, value: string) => {
    setRecipients(recipients.map(r => 
      r.id === id ? { ...r, [field]: value } : r
    ));
  };

  const handleSend = () => {
    // Validate recipients
    const validRecipients = recipients.filter(r => r.email && r.name);
    if (validRecipients.length === 0) {
      toast({
        title: "Error",
        description: "Please add at least one recipient",
        variant: "destructive"
      });
      return;
    }

    if (selectedDocuments.length === 0) {
      toast({
        title: "Error",
        description: "Please select at least one document to send",
        variant: "destructive"
      });
      return;
    }

    setConfirmModalOpen(true);
  };

  const confirmSend = () => {
    const validRecipients = recipients.filter(r => r.email && r.name);
    
    apiRequest("POST", `/api/admin/contracts/${contractId}/send`, {
      recipients: validRecipients,
      subject,
      message,
      documents: selectedDocuments,
      sendCopy
    })
      .then(() => {
        toast({
          title: "Contract Sent",
          description: `Contract sent to ${validRecipients.length} recipient(s) successfully`,
        });
        setConfirmModalOpen(false);
        setLocation("/admin/contracts");
      })
      .catch(error => {
        toast({
          title: "Send Failed",
          description: error.message || "Failed to send contract. Please try again.",
          variant: "destructive"
        });
        setConfirmModalOpen(false);
      });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/admin/contracts")}
              className="text-gray-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Contracts
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-white">Send Contract</h1>
              <p className="text-gray-400 mt-1">Send contract for review and signature</p>
            </div>
          </div>
        </div>

        {/* Contract Overview */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Contract Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1">
                <p className="text-gray-400 text-sm">Contract Title</p>
                <p className="text-white font-medium">{contract.title}</p>
              </div>
              <div className="space-y-1">
                <p className="text-gray-400 text-sm">Contract Value</p>
                <p className="text-green-400 font-medium">${contract.value.toLocaleString()}</p>
              </div>
              <div className="space-y-1">
                <p className="text-gray-400 text-sm">Duration</p>
                <p className="text-white font-medium">{contract.duration}</p>
              </div>
              <div className="space-y-1">
                <p className="text-gray-400 text-sm">Start Date</p>
                <p className="text-white font-medium">{contract.startDate}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recipients */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-white">Recipients</CardTitle>
              <Button
                size="sm"
                onClick={addRecipient}
                className="bg-blue-500 hover:bg-blue-600 text-white"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Recipient
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {recipients.map((recipient, index) => (
                <div key={recipient.id} className="space-y-3 p-4 bg-gray-900 rounded-lg">
                  <div className="flex items-center justify-between">
                    <Badge className={
                      recipient.type === "primary" 
                        ? "bg-blue-500/20 text-blue-400 border-blue-500/30"
                        : "bg-gray-500/20 text-gray-400 border-gray-500/30"
                    }>
                      {recipient.type === "primary" ? "Primary Recipient" : "CC"}
                    </Badge>
                    {index > 0 && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => removeRecipient(recipient.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <Label className="text-gray-400">Name</Label>
                      <Input
                        value={recipient.name}
                        onChange={(e) => updateRecipient(recipient.id, "name", e.target.value)}
                        placeholder="John Doe"
                        className="bg-gray-800 border-gray-700 text-white"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-400">Email</Label>
                      <Input
                        type="email"
                        value={recipient.email}
                        onChange={(e) => updateRecipient(recipient.id, "email", e.target.value)}
                        placeholder="john@example.com"
                        className="bg-gray-800 border-gray-700 text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-gray-400">Role</Label>
                    <Select
                      value={recipient.role}
                      onValueChange={(value) => updateRecipient(recipient.id, "role", value)}
                    >
                      <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="player">Player</SelectItem>
                        <SelectItem value="manager">Manager</SelectItem>
                        <SelectItem value="agent">Agent</SelectItem>
                        <SelectItem value="legal">Legal Representative</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Documents to Send */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Documents to Send</CardTitle>
              <p className="text-gray-400 text-sm">Select which documents to include</p>
            </CardHeader>
            <CardContent className="space-y-3">
              {contract.documents.map((doc) => (
                <label
                  key={doc.id}
                  className="flex items-start space-x-3 p-3 bg-gray-900 rounded-lg cursor-pointer hover:bg-gray-800"
                >
                  <input
                    type="checkbox"
                    checked={selectedDocuments.includes(doc.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedDocuments([...selectedDocuments, doc.id]);
                      } else {
                        setSelectedDocuments(selectedDocuments.filter(id => id !== doc.id));
                      }
                    }}
                    className="mt-1 rounded border-gray-600"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <span className="text-white font-medium">{doc.name}</span>
                        {doc.required && (
                          <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                            Required
                          </Badge>
                        )}
                      </div>
                      <span className="text-gray-500 text-sm">{doc.size}</span>
                    </div>
                  </div>
                </label>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Message */}
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Message</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-gray-400">Subject</Label>
              <Input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
              />
            </div>
            <div>
              <Label className="text-gray-400">Message (Optional)</Label>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                placeholder="Add a personal message to the recipients..."
                className="bg-gray-700 border-gray-600 text-white"
              />
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="sendCopy"
                checked={sendCopy}
                onChange={(e) => setSendCopy(e.target.checked)}
                className="rounded border-gray-600"
              />
              <label htmlFor="sendCopy" className="text-gray-400 text-sm">
                Send me a copy of this contract
              </label>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-4">
          <Button
            variant="outline"
            onClick={() => setLocation("/admin/contracts")}
            className="border-gray-700 text-gray-400 hover:bg-gray-800"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSend}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            <Send className="w-4 h-4 mr-2" />
            Send Contract
          </Button>
        </div>

        {/* Confirmation Modal */}
        <Dialog open={confirmModalOpen} onOpenChange={setConfirmModalOpen}>
          <DialogContent className="bg-gray-900 border-gray-800 text-white">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Send className="w-5 h-5 text-blue-400" />
                Confirm Send Contract
              </DialogTitle>
              <DialogDescription className="text-gray-400">
                Please review the details before sending
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="bg-gray-800 rounded-lg p-4 space-y-3">
                <div>
                  <p className="text-gray-400 text-sm">Recipients</p>
                  <div className="mt-1 space-y-1">
                    {recipients.filter(r => r.email && r.name).map((r, i) => (
                      <p key={i} className="text-white">
                        {r.name} ({r.email}) - {r.role}
                      </p>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Documents</p>
                  <p className="text-white">{selectedDocuments.length} document(s) selected</p>
                </div>
              </div>
              <div className="flex justify-end gap-4">
                <Button
                  variant="outline"
                  onClick={() => setConfirmModalOpen(false)}
                  className="border-gray-700 text-gray-400 hover:bg-gray-800"
                >
                  Cancel
                </Button>
                <Button
                  onClick={confirmSend}
                  className="bg-blue-500 hover:bg-blue-600 text-white"
                >
                  Confirm & Send
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}