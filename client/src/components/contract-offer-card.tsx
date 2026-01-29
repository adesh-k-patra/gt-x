import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, DollarSign, Calendar, Clock } from "lucide-react";

interface ContractOfferProps {
  title: string;
  from: string;
  description: string;
  salary: string;
  duration: string;
  expiresIn: string;
  status?: string;
  onViewContract?: () => void;
  onAccept?: () => void;
  onDecline?: () => void;
}

export default function ContractOfferCard({
  title,
  from,
  description,
  salary,
  duration,
  expiresIn,
  status = "Pending",
  onViewContract,
  onAccept,
  onDecline
}: ContractOfferProps) {
  return (
    <Card className="glass-card border-glass">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <div className="p-2 rounded-lg bg-blue-500/20 border border-blue-500/30">
              <FileText className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <CardTitle className="text-lg text-white">{title}</CardTitle>
              <p className="text-sm text-gray-400 mt-1">From: {from}</p>
            </div>
          </div>
          <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
            {status}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-gray-300">{description}</p>
        
        <div className="grid grid-cols-3 gap-4 py-3">
          <div className="flex items-center space-x-2">
            <DollarSign className="h-4 w-4 text-green-400" />
            <span className="text-white">{salary}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-blue-400" />
            <span className="text-white">{duration}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-yellow-400" />
            <span className="text-yellow-400">{expiresIn}</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-3 pt-2">
          <Button
            className="bg-white text-black hover:bg-gray-100"
            onClick={onViewContract}
          >
            View Full Contract
          </Button>
          <Button
            className="bg-red-600 hover:bg-red-700 text-white"
            onClick={onAccept}
          >
            Accept
          </Button>
          <Button
            className="btn-decline"
            onClick={onDecline}
          >
            Decline
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}