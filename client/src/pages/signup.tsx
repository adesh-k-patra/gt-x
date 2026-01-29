import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Link, useLocation } from "wouter";
import { ArrowRight, ArrowLeft, Check, Building, User, CreditCard, Users, Rocket, Wallet, Plus } from "lucide-react";

interface OnboardingStep {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
}

const steps: OnboardingStep[] = [
  {
    id: 1,
    title: "Create Account",
    description: "Basic organization details",
    icon: Building
  },
  {
    id: 2,
    title: "Welcome",
    description: "Getting started",
    icon: Rocket
  },
  {
    id: 3,
    title: "Fund Account",
    description: "Connect funding source",
    icon: CreditCard
  },
  {
    id: 4,
    title: "Add Team Member",
    description: "Invite your first member",
    icon: Users
  },
  {
    id: 5,
    title: "Complete",
    description: "You're ready to go!",
    icon: Check
  }
];

export default function SignUpPage() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    organizationName: "",
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    fundingMethod: "bank",
    members: [{ name: "", email: "", role: "player" }]
  });

  const progress = (currentStep / steps.length) * 100;

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleMemberChange = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      members: prev.members.map((member, i) => 
        i === index ? { ...member, [field]: value } : member
      )
    }));
  };

  const addMember = () => {
    setFormData(prev => ({
      ...prev,
      members: [...prev.members, { name: "", email: "", role: "player" }]
    }));
  };

  const removeMember = (index: number) => {
    setFormData(prev => ({
      ...prev,
      members: prev.members.filter((_, i) => i !== index)
    }));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6 animate-slide-up">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Create Your Account</h2>
              <p className="text-secondary">Welcome to GT Pay Now! Let's get your organization set up.</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="orgName" className="text-white">Organization Name</Label>
                <Input
                  id="orgName"
                  placeholder="Enter your organization name"
                  value={formData.organizationName}
                  onChange={(e) => handleInputChange("organizationName", e.target.value)}
                  className="input-glass mt-2"
                />
              </div>
              
              <div>
                <Label htmlFor="fullName" className="text-white">Your Full Name</Label>
                <Input
                  id="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                  className="input-glass mt-2"
                />
              </div>
              
              <div>
                <Label htmlFor="email" className="text-white">Work Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your work email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="input-glass mt-2"
                />
              </div>
              
              <div>
                <Label htmlFor="password" className="text-white">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create a secure password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className="input-glass mt-2"
                />
              </div>
              
              <div>
                <Label htmlFor="confirmPassword" className="text-white">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                  className="input-glass mt-2"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6 animate-slide-up">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Welcome to GT Pay Now, {formData.fullName}!</h2>
              <p className="text-secondary">Let's get your organization set up.</p>
            </div>
            
            <div className="text-center py-8">
              <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <Rocket className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Ready to revolutionize your payments?</h3>
              <p className="text-secondary mb-8">
                GT Pay Now will help you manage your team's finances with ease. Let's set up the essentials.
              </p>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 animate-slide-up">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Connect a Funding Source</h2>
              <p className="text-secondary">Choose how you'd like to fund your GT Pay Now account.</p>
            </div>
            
            <div className="space-y-4">
              <div
                className={`card-glass cursor-pointer transition-all ${
                  formData.fundingMethod === "bank" ? "border-primary-red bg-primary-red/10" : ""
                }`}
                onClick={() => handleInputChange("fundingMethod", "bank")}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 neumorphic flex items-center justify-center">
                      <CreditCard className="w-6 h-6 text-primary-red" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Connect Bank Account</h3>
                      <p className="text-secondary text-sm">Recommended - Secure and instant</p>
                    </div>
                  </div>
                  {formData.fundingMethod === "bank" && (
                    <Check className="w-5 h-5 text-neon-green" />
                  )}
                </div>
              </div>
              
              <div
                className={`card-glass cursor-pointer transition-all ${
                  formData.fundingMethod === "wire" ? "border-primary-red bg-primary-red/10" : ""
                }`}
                onClick={() => handleInputChange("fundingMethod", "wire")}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 neumorphic flex items-center justify-center">
                      <Building className="w-6 h-6 text-electric-blue" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Wire Transfer</h3>
                      <p className="text-secondary text-sm">Manual transfer instructions</p>
                    </div>
                  </div>
                  {formData.fundingMethod === "wire" && (
                    <Check className="w-5 h-5 text-neon-green" />
                  )}
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <Button variant="ghost" className="text-secondary hover:text-primary-red">
                Skip for Now
              </Button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 animate-slide-up">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">Add Your First Team Member</h2>
              <p className="text-secondary">Let's add your first player, creator, or staff member.</p>
            </div>
            
            <div className="space-y-4">
              {formData.members.map((member, index) => (
                <div key={index} className="glass rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-white font-semibold">Member {index + 1}</h4>
                    {formData.members.length > 1 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeMember(index)}
                        className="text-red-400 hover:text-red-300"
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <Label className="text-white">Full Name</Label>
                      <Input
                        placeholder="Enter member's full name"
                        value={member.name}
                        onChange={(e) => handleMemberChange(index, "name", e.target.value)}
                        className="input-glass mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-white">Email Address</Label>
                      <Input
                        type="email"
                        placeholder="Enter member's email"
                        value={member.email}
                        onChange={(e) => handleMemberChange(index, "email", e.target.value)}
                        className="input-glass mt-1"
                      />
                    </div>
                    
                    <div>
                      <Label className="text-white">Role</Label>
                      <select
                        value={member.role}
                        onChange={(e) => handleMemberChange(index, "role", e.target.value)}
                        className="input-glass mt-1 w-full"
                      >
                        <option value="player">Player</option>
                        <option value="creator">Content Creator</option>
                        <option value="staff">Staff</option>
                        <option value="coach">Coach</option>
                        <option value="manager">Manager</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
              
              <Button
                variant="ghost"
                onClick={addMember}
                className="w-full glass rounded-lg p-4 text-primary-blue hover:text-blue-300 hover:bg-primary-blue/10"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Another Member
              </Button>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6 animate-slide-up text-center">
            <div className="w-20 h-20 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-white" />
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-2">You're All Set!</h2>
            <p className="text-secondary mb-8">
              Setup complete! You're ready to revolutionize your team's payments.
            </p>
            
            <div className="card-glass text-left">
              <h3 className="text-white font-semibold mb-4">What's Next:</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-secondary">
                  <Check className="w-4 h-4 text-secondary-green mr-3 flex-shrink-0" />
                  <span>Explore your admin dashboard</span>
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="w-4 h-4 text-secondary-green mr-3 flex-shrink-0" />
                  <span>Set up payroll schedules and pay rates</span>
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="w-4 h-4 text-secondary-green mr-3 flex-shrink-0" />
                  <span>Configure team roles and permissions</span>
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="w-4 h-4 text-secondary-green mr-3 flex-shrink-0" />
                  <span>Process your first payment</span>
                </li>
                <li className="flex items-center text-secondary">
                  <Check className="w-4 h-4 text-secondary-green mr-3 flex-shrink-0" />
                  <span>Invite additional team members</span>
                </li>
              </ul>
            </div>
            
            <Button 
              onClick={() => setLocation("/admin/dashboard")}
              className="btn-primary w-full"
            >
              Go to My Dashboard
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-12 h-12 flex items-center justify-center">
                <img 
                  src="/attached_assets/13455_1750771241314.png" 
                  alt="GT Pay Now Logo" 
                  className="w-10 h-10 object-contain filter brightness-0 invert"
                />
              </div>
              <span className="text-3xl font-bold text-white">GT Pay Now</span>
            </div>
          </Link>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`w-10 h-10 flex items-center justify-center transition-all ${
                    currentStep >= step.id
                      ? "bg-primary-red text-white"
                      : "bg-secondary text-muted"
                  }`}
                >
                  {currentStep > step.id ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-full h-0.5 mx-4 transition-all ${
                      currentStep > step.id ? "bg-primary-blue" : "bg-secondary"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          
          <Progress value={progress} className="h-2" />
          
          <div className="flex justify-between mt-2 text-sm">
            <span className="text-primary-blue font-medium">
              Step {currentStep} of {steps.length}
            </span>
            <span className="text-secondary">
              {steps[currentStep - 1]?.title}
            </span>
          </div>
        </div>

        {/* Main Card */}
        <Card className="card-glass border-primary-blue/20">
          <CardContent className="p-8">
            {renderStep()}
            
            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <Button
                variant="ghost"
                onClick={handlePrev}
                disabled={currentStep === 1}
                className="text-secondary hover:text-primary-blue disabled:opacity-50"
              >
                <ArrowLeft className="mr-2 w-4 h-4" />
                Previous
              </Button>
              
              {currentStep < steps.length ? (
                <Button
                  onClick={handleNext}
                  className="btn-primary"
                >
                  {currentStep === 1 ? "Create My Account" : 
                   currentStep === 2 ? "Let's Go" :
                   currentStep === 3 ? "Continue" :
                   currentStep === 4 ? "Send Invites" : "Complete Setup"}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              ) : null}
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-secondary">
            Already have an account?{" "}
            <Link href="/login" className="text-primary-blue hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}