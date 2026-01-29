import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, User, Users, CreditCard, Target, Check, 
  ArrowRight, Upload, Building, Globe, Phone,
  Mail, MapPin, ChevronLeft
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';

interface SetupWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
  onStepComplete: (step: string) => void;
}

export function SetupWizard({ isOpen, onClose, onComplete, onStepComplete }: SetupWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const { toast } = useToast();

  const steps = [
    {
      id: 'profile',
      title: 'Complete Your Profile',
      subtitle: 'Let\'s start with the basics',
      icon: User,
    },
    {
      id: 'organization',
      title: 'Organization Details',
      subtitle: 'Tell us about your gaming organization',
      icon: Building,
    },
    {
      id: 'team',
      title: 'Add Team Members',
      subtitle: 'Invite your first team members',
      icon: Users,
    },
    {
      id: 'payment',
      title: 'Payment Setup',
      subtitle: 'Configure your payment methods',
      icon: CreditCard,
    },
    {
      id: 'goals',
      title: 'Create Your First Goal',
      subtitle: 'Set performance targets for your team',
      icon: Target,
    }
  ];

  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleNext = () => {
    onStepComplete(steps[currentStep].id);
    
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
      toast({
        title: "Setup Complete! 🎉",
        description: "Your GT Pay Now account is ready to use.",
      });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const CurrentIcon = steps[currentStep].icon;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 20 }}
            className="relative w-full max-w-2xl bg-gray-900 border border-gray-800 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="relative p-6 border-b border-gray-800">
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 p-0.5">
                  <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                    <CurrentIcon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{steps[currentStep].title}</h2>
                  <p className="text-gray-400">{steps[currentStep].subtitle}</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-6">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span>Step {currentStep + 1} of {steps.length}</span>
                  <span>{Math.round(progress)}% Complete</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <AnimatePresence mode="wait">
                {currentStep === 0 && (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-gray-300">First Name</Label>
                        <Input 
                          id="firstName"
                          placeholder="John" 
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-gray-300">Last Name</Label>
                        <Input 
                          id="lastName"
                          placeholder="Doe" 
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-300">Email Address</Label>
                      <Input 
                        id="email"
                        type="email"
                        placeholder="john@example.com" 
                        className="bg-gray-800 border-gray-700 text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-gray-300">Phone Number</Label>
                      <Input 
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 123-4567" 
                        className="bg-gray-800 border-gray-700 text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-gray-300">Profile Picture</Label>
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 bg-gray-800 border-2 border-dashed border-gray-600 flex items-center justify-center">
                          <User className="w-8 h-8 text-gray-500" />
                        </div>
                        <Button variant="outline" className="border-gray-700 text-white hover:bg-gray-800">
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Photo
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 1 && (
                  <motion.div
                    key="organization"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="space-y-2">
                      <Label htmlFor="orgName" className="text-gray-300">Organization Name</Label>
                      <Input 
                        id="orgName"
                        placeholder="Team Liquid" 
                        className="bg-gray-800 border-gray-700 text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="orgType" className="text-gray-300">Organization Type</Label>
                      <select 
                        id="orgType"
                        className="w-full bg-gray-800 border-gray-700 text-white p-2"
                      >
                        <option value="">Select type</option>
                        <option value="esports">Esports Team</option>
                        <option value="content">Content Creator Network</option>
                        <option value="agency">Gaming Agency</option>
                        <option value="tournament">Tournament Organizer</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="country" className="text-gray-300">Country</Label>
                        <Input 
                          id="country"
                          placeholder="United States" 
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="timezone" className="text-gray-300">Timezone</Label>
                        <select 
                          id="timezone"
                          className="w-full bg-gray-800 border-gray-700 text-white p-2"
                        >
                          <option value="">Select timezone</option>
                          <option value="PST">PST (UTC-8)</option>
                          <option value="EST">EST (UTC-5)</option>
                          <option value="CET">CET (UTC+1)</option>
                          <option value="JST">JST (UTC+9)</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="website" className="text-gray-300">Website (Optional)</Label>
                      <Input 
                        id="website"
                        placeholder="https://teamliquid.com" 
                        className="bg-gray-800 border-gray-700 text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-gray-300">Organization Logo</Label>
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 bg-gray-800 border-2 border-dashed border-gray-600 flex items-center justify-center">
                          <Building className="w-8 h-8 text-gray-500" />
                        </div>
                        <Button variant="outline" className="border-gray-700 text-white hover:bg-gray-800">
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Logo
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    key="team"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="bg-gray-800 p-4 mb-6">
                      <p className="text-gray-300 text-sm">
                        Invite your team members to join GT Pay Now. They'll receive an email invitation to create their account.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="memberName1" className="text-gray-300">Name</Label>
                          <Input 
                            id="memberName1"
                            placeholder="Player name" 
                            className="bg-gray-800 border-gray-700 text-white"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="memberEmail1" className="text-gray-300">Email</Label>
                          <Input 
                            id="memberEmail1"
                            type="email"
                            placeholder="player@team.com" 
                            className="bg-gray-800 border-gray-700 text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="memberRole1" className="text-gray-300">Role</Label>
                          <select 
                            id="memberRole1"
                            className="w-full bg-gray-800 border-gray-700 text-white p-2"
                          >
                            <option value="">Select role</option>
                            <option value="player">Player</option>
                            <option value="coach">Coach</option>
                            <option value="manager">Manager</option>
                            <option value="analyst">Analyst</option>
                            <option value="content">Content Creator</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="memberType1" className="text-gray-300">Payment Type</Label>
                          <select 
                            id="memberType1"
                            className="w-full bg-gray-800 border-gray-700 text-white p-2"
                          >
                            <option value="">Select type</option>
                            <option value="salary">Salary</option>
                            <option value="hourly">Hourly</option>
                            <option value="contract">Contract</option>
                          </select>
                        </div>
                      </div>

                      <Button 
                        variant="outline" 
                        className="w-full border-gray-700 text-white hover:bg-gray-800 border-dashed"
                      >
                        <Users className="w-4 h-4 mr-2" />
                        Add Another Member
                      </Button>
                    </div>

                    <div className="text-center text-sm text-gray-400">
                      You can always add more team members later from the Team Management page
                    </div>
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="bg-gray-800 p-4 mb-6">
                      <p className="text-gray-300 text-sm">
                        Connect your preferred payment methods to start processing payouts to your team members.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <button className="w-full p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 transition-colors text-left group">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-600 flex items-center justify-center">
                              <span className="text-white font-bold">$</span>
                            </div>
                            <div>
                              <h3 className="text-white font-semibold">Bank Transfer</h3>
                              <p className="text-gray-400 text-sm">Connect your bank account for direct deposits</p>
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                        </div>
                      </button>

                      <button className="w-full p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 transition-colors text-left group">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-purple-600 flex items-center justify-center">
                              <CreditCard className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h3 className="text-white font-semibold">Stripe</h3>
                              <p className="text-gray-400 text-sm">Process payments globally with Stripe</p>
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                        </div>
                      </button>

                      <button className="w-full p-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 transition-colors text-left group">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-600 flex items-center justify-center">
                              <Globe className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h3 className="text-white font-semibold">Wise (TransferWise)</h3>
                              <p className="text-gray-400 text-sm">International transfers at low rates</p>
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                        </div>
                      </button>
                    </div>

                    <div className="text-center text-sm text-gray-400">
                      You can add more payment methods anytime from Settings
                    </div>
                  </motion.div>
                )}

                {currentStep === 4 && (
                  <motion.div
                    key="goals"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="bg-gray-800 p-4 mb-6">
                      <p className="text-gray-300 text-sm">
                        Create your first goal to start tracking team performance and automating reward distributions.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="goalTitle" className="text-gray-300">Goal Title</Label>
                      <Input 
                        id="goalTitle"
                        placeholder="Win 5 tournament matches" 
                        className="bg-gray-800 border-gray-700 text-white"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="goalType" className="text-gray-300">Goal Type</Label>
                        <select 
                          id="goalType"
                          className="w-full bg-gray-800 border-gray-700 text-white p-2"
                        >
                          <option value="">Select type</option>
                          <option value="performance">Performance</option>
                          <option value="attendance">Attendance</option>
                          <option value="content">Content Creation</option>
                          <option value="tournament">Tournament</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="goalReward" className="text-gray-300">Reward Amount</Label>
                        <Input 
                          id="goalReward"
                          type="number"
                          placeholder="500" 
                          className="bg-gray-800 border-gray-700 text-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="goalDesc" className="text-gray-300">Description</Label>
                      <textarea 
                        id="goalDesc"
                        rows={3}
                        placeholder="Describe what needs to be achieved..."
                        className="w-full bg-gray-800 border-gray-700 text-white p-2 resize-none"
                      />
                    </div>

                    <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-4 border border-blue-600/30">
                      <div className="flex items-start gap-3">
                        <Target className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-white font-semibold mb-1">Pro Tip</h4>
                          <p className="text-gray-300 text-sm">
                            Goals can be automatically verified using our AI system or through integrations with gaming platforms.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-800 flex justify-between">
              <Button
                onClick={handleBack}
                variant="outline"
                className="border-gray-700 text-white hover:bg-gray-800"
                disabled={currentStep === 0}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              
              <Button
                onClick={handleNext}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
              >
                {currentStep === steps.length - 1 ? (
                  <>
                    Complete Setup
                    <Check className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}