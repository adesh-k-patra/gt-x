import { useState, useEffect, useRef } from "react";
import { Sparkles, Loader2, Check, AlertCircle, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";

interface AICommandProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface ParsedEntity {
  type: 'goal' | 'contract' | 'invoice' | 'sponsorship' | 'team_member' | 'payout';
  confidence: number;
  data: any;
  suggestions?: string[];
}

export function AICommandInterface({ open, onOpenChange }: AICommandProps) {
  const [prompt, setPrompt] = useState("");
  const [processing, setProcessing] = useState(false);
  const [parsedEntities, setParsedEntities] = useState<ParsedEntity[]>([]);
  const [selectedEntity, setSelectedEntity] = useState<number | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  // Example prompts for user guidance
  const examplePrompts = [
    "Create a performance goal for Alex Chen to achieve 100 kills in tournaments by end of Q2 with $5000 bonus",
    "New sponsorship contract with Red Bull for $50k/month starting next month, 6 month duration",
    "Add new player John Doe, role: streamer, salary $3000/month, start date next Monday",
    "Generate invoice for Team Liquid sponsorship, amount $25,000, due in 30 days"
  ];

  useEffect(() => {
    if (open && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [open]);

  const processPrompt = async () => {
    if (!prompt.trim()) return;

    setProcessing(true);
    setParsedEntities([]);

    try {
      // Send prompt to AI processing endpoint
      const response = await apiRequest("POST", "/api/ai/process-command", {
        prompt: prompt.trim(),
        context: {
          currentPage: window.location.pathname,
          userRole: 'admin' // This would come from auth context
        }
      });

      // For demo purposes, let's simulate AI parsing
      const simulatedResponse = parsePromptLocally(prompt);
      setParsedEntities(simulatedResponse);
      
      if (simulatedResponse.length === 1) {
        setSelectedEntity(0);
      }
    } catch (error) {
      toast({
        title: "Processing Error",
        description: "Failed to process your command. Please try again.",
        variant: "destructive"
      });
    } finally {
      setProcessing(false);
    }
  };

  // Local parsing for demonstration (in production, this would be done by AI)
  const parsePromptLocally = (text: string): ParsedEntity[] => {
    const entities: ParsedEntity[] = [];
    const lowerText = text.toLowerCase();

    // Goal detection
    if (lowerText.includes('goal') || lowerText.includes('target') || lowerText.includes('objective')) {
      const goalData = extractGoalData(text);
      entities.push({
        type: 'goal',
        confidence: 0.92,
        data: goalData,
        suggestions: [
          "Add specific KPIs for better tracking",
          "Consider setting milestone checkpoints",
          "Include performance metrics"
        ]
      });
    }

    // Contract detection
    if (lowerText.includes('contract') || lowerText.includes('agreement') || lowerText.includes('deal')) {
      const contractData = extractContractData(text);
      entities.push({
        type: 'contract',
        confidence: 0.88,
        data: contractData,
        suggestions: [
          "Add termination clauses",
          "Include payment schedule",
          "Define deliverables clearly"
        ]
      });
    }

    // Sponsorship detection
    if (lowerText.includes('sponsor') || lowerText.includes('partnership')) {
      const sponsorshipData = extractSponsorshipData(text);
      entities.push({
        type: 'sponsorship',
        confidence: 0.90,
        data: sponsorshipData,
        suggestions: [
          "Add brand usage rights",
          "Include social media requirements",
          "Define exclusivity terms"
        ]
      });
    }

    // Team member detection
    if (lowerText.includes('player') || lowerText.includes('member') || lowerText.includes('hire') || lowerText.includes('add')) {
      const memberData = extractMemberData(text);
      entities.push({
        type: 'team_member',
        confidence: 0.85,
        data: memberData
      });
    }

    return entities;
  };

  const extractGoalData = (text: string) => {
    // Extract numbers for targets and bonuses
    const numbers = text.match(/\d+/g) || [];
    const amounts = text.match(/\$[\d,]+/g) || [];
    
    return {
      title: "Performance Goal", // AI would extract this better
      description: text,
      target: numbers[0] || "100",
      deadline: "2025-06-30", // AI would parse dates
      assignedTo: extractName(text) || "Team Member",
      bonus: amounts[0]?.replace('$', '').replace(',', '') || "5000",
      type: "performance"
    };
  };

  const extractContractData = (text: string) => {
    const amounts = text.match(/\$[\d,]+/g) || [];
    const duration = text.match(/(\d+)\s*(month|year)/i);
    
    return {
      title: "Service Contract",
      type: text.toLowerCase().includes('player') ? 'player' : 'sponsorship',
      value: amounts[0]?.replace('$', '').replace(',', '') || "10000",
      duration: duration ? duration[1] : "12",
      durationUnit: duration ? duration[2] : "months",
      startDate: "2025-02-01",
      party: extractName(text) || "Partner"
    };
  };

  const extractSponsorshipData = (text: string) => {
    const amounts = text.match(/\$[\d,]+k?/gi) || [];
    let value = "50000";
    
    if (amounts[0]) {
      value = amounts[0].replace('$', '').replace(',', '');
      if (value.toLowerCase().includes('k')) {
        value = value.replace(/k/i, '000');
      }
    }
    
    return {
      sponsor: extractName(text) || "Sponsor Company",
      value: value,
      duration: "6",
      type: "gold",
      startDate: "2025-02-01"
    };
  };

  const extractMemberData = (text: string) => {
    const amounts = text.match(/\$[\d,]+/g) || [];
    
    return {
      name: extractName(text) || "New Member",
      role: text.includes('stream') ? 'streamer' : 'player',
      salary: amounts[0]?.replace('$', '').replace(',', '') || "3000",
      startDate: "2025-02-01",
      email: "member@team.com"
    };
  };

  const extractName = (text: string) => {
    // Simple name extraction - in production, use NER
    const words = text.split(' ');
    const capitalizedWords = words.filter(word => 
      word[0] === word[0].toUpperCase() && word.length > 1
    );
    return capitalizedWords.slice(0, 2).join(' ');
  };

  const createEntity = async (entity: ParsedEntity) => {
    try {
      let endpoint = '';
      let redirectPath = '';
      
      switch (entity.type) {
        case 'goal':
          endpoint = '/api/admin/goals/create';
          redirectPath = '/admin/goals';
          break;
        case 'contract':
          endpoint = '/api/admin/contracts/create';
          redirectPath = '/admin/contracts';
          break;
        case 'sponsorship':
          endpoint = '/api/admin/sponsorships/create';
          redirectPath = '/admin/sponsorships';
          break;
        case 'team_member':
          endpoint = '/api/admin/team/add';
          redirectPath = '/admin/team';
          break;
        default:
          throw new Error('Unknown entity type');
      }

      await apiRequest("POST", endpoint, entity.data);
      
      toast({
        title: "Created Successfully",
        description: `Your ${entity.type.replace('_', ' ')} has been created.`,
      });
      
      onOpenChange(false);
      setLocation(redirectPath);
      resetState();
    } catch (error) {
      toast({
        title: "Creation Failed",
        description: "Failed to create entity. Please try again.",
        variant: "destructive"
      });
    }
  };

  const resetState = () => {
    setPrompt("");
    setParsedEntities([]);
    setSelectedEntity(null);
  };

  return (
    <Dialog open={open} onOpenChange={(newOpen) => {
      onOpenChange(newOpen);
      if (!newOpen) resetState();
    }}>
      <DialogContent className="max-w-4xl bg-gray-900 border-gray-800">
        <DialogHeader>
          <DialogTitle className="text-2xl text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-400" />
            AI Command Center
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Input Section */}
          <div className="space-y-2">
            <Textarea
              ref={textareaRef}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want to create... (e.g., 'Create a performance goal for Alex to achieve 100 tournament wins by Q2 with $5000 bonus')"
              className="min-h-[100px] bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.metaKey) {
                  processPrompt();
                }
              }}
            />
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-500">Press ⌘+Enter to process</p>
              <Button
                onClick={processPrompt}
                disabled={!prompt.trim() || processing}
                className="bg-blue-500 hover:bg-blue-600 text-white"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Process Command
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Example Prompts */}
          {!parsedEntities.length && !processing && (
            <div className="space-y-2">
              <p className="text-sm text-gray-400">Try these examples:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {examplePrompts.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => setPrompt(example)}
                    className="text-left p-3 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    <p className="text-sm text-gray-300">{example}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Parsed Results */}
          {parsedEntities.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">AI Understanding</h3>
                <Badge variant="outline" className="text-blue-400 border-blue-400">
                  {parsedEntities.length} {parsedEntities.length === 1 ? 'entity' : 'entities'} detected
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {parsedEntities.map((entity, index) => (
                  <Card 
                    key={index}
                    className={`bg-gray-800 border-gray-700 cursor-pointer transition-all ${
                      selectedEntity === index ? 'border-blue-500 ring-2 ring-blue-500/20' : 'hover:border-gray-600'
                    }`}
                    onClick={() => setSelectedEntity(index)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                            {entity.type.replace('_', ' ')}
                          </Badge>
                          <span className="text-xs text-gray-500">
                            {Math.round(entity.confidence * 100)}% confidence
                          </span>
                        </div>
                        {selectedEntity === index && (
                          <Check className="w-5 h-5 text-blue-400" />
                        )}
                      </div>

                      <div className="space-y-2">
                        {Object.entries(entity.data).slice(0, 3).map(([key, value]) => (
                          <div key={key} className="flex justify-between text-sm">
                            <span className="text-gray-400 capitalize">{key.replace('_', ' ')}:</span>
                            <span className="text-white">{value as string}</span>
                          </div>
                        ))}
                      </div>

                      {entity.suggestions && (
                        <div className="mt-3 pt-3 border-t border-gray-700">
                          <p className="text-xs text-gray-400 mb-1">AI Suggestions:</p>
                          <ul className="space-y-1">
                            {entity.suggestions.slice(0, 2).map((suggestion, i) => (
                              <li key={i} className="text-xs text-gray-500 flex items-start gap-1">
                                <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                                {suggestion}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              {selectedEntity !== null && (
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-800">
                  <Button
                    variant="outline"
                    onClick={() => {
                      // In production, this would open the full form with pre-filled data
                      const entity = parsedEntities[selectedEntity];
                      console.log('Edit entity:', entity);
                    }}
                    className="border-gray-700 text-gray-400 hover:bg-gray-800"
                  >
                    Refine Details
                  </Button>
                  <Button
                    onClick={() => createEntity(parsedEntities[selectedEntity])}
                    className="bg-blue-500 hover:bg-blue-600 text-white"
                  >
                    Create {parsedEntities[selectedEntity].type.replace('_', ' ')}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}