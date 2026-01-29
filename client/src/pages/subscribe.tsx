import { useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Shield, Star, Check, Crown } from "lucide-react";
import { Link, useLocation } from "wouter";

const SubscribeForm = () => {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    name: '',
    email: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate subscription setup
    setTimeout(() => {
      toast({
        title: "Subscription Successful",
        description: "Welcome to GT Pay Now Pro!",
      });
      setLocation("/subscription-success");
    }, 2000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-primary p-4">
      <div className="max-w-4xl mx-auto pt-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/signup" className="inline-flex items-center text-secondary hover:text-primary-red transition-colors mb-6">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Signup
          </Link>
          
          <div className="flex items-center justify-center mb-4">
            <Crown className="w-8 h-8 text-primary-red mr-3" />
            <h1 className="text-4xl font-bold text-white">Upgrade to GT Pay Now Pro</h1>
          </div>
          <p className="text-xl text-secondary">
            Unlock the full potential of your gaming organization
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Subscription Plans */}
          <div className="space-y-6">
            <div className="card-red p-6 border-2 border-primary-red">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-white">Pro Plan</h3>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-primary-red fill-current" />
                  ))}
                </div>
              </div>
              
              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold text-white">$29</span>
                  <span className="text-secondary ml-1">.99/month</span>
                </div>
                <p className="text-secondary text-sm">Billed monthly, cancel anytime</p>
              </div>

              <div className="space-y-3 mb-6">
                {[
                  "Unlimited team members",
                  "Advanced AI-powered analytics",
                  "Custom payment workflows",
                  "Priority 24/7 support",
                  "Advanced security & compliance",
                  "Custom integrations & API access",
                  "Detailed financial reporting",
                  "Multi-currency support",
                  "White-label options"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <Check className="w-5 h-5 text-neon-green mr-3 flex-shrink-0" />
                    <span className="text-secondary">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Button className="btn-primary w-full mb-4">
                  Choose Pro Plan
                </Button>
                <p className="text-xs text-secondary">
                  Start your 14-day free trial today
                </p>
              </div>
            </div>

            {/* Comparison */}
            <div className="card-glass p-4">
              <h4 className="text-white font-semibold mb-3">Why upgrade?</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <h5 className="text-secondary font-medium mb-2">Free Plan</h5>
                  <ul className="space-y-1 text-muted">
                    <li>• Up to 5 team members</li>
                    <li>• Basic reporting</li>
                    <li>• Email support</li>
                    <li>• Standard features</li>
                  </ul>
                </div>
                <div>
                  <h5 className="text-primary-red font-medium mb-2">Pro Plan</h5>
                  <ul className="space-y-1 text-secondary">
                    <li>• Unlimited team members</li>
                    <li>• Advanced AI analytics</li>
                    <li>• Priority support</li>
                    <li>• Enterprise features</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="card-glass p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Payment Information</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="email" className="text-secondary">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="glass mt-2"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="name" className="text-secondary">Cardholder Name</Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="glass mt-2"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="cardNumber" className="text-secondary">Card Number</Label>
                  <Input
                    id="cardNumber"
                    placeholder="4242 4242 4242 4242"
                    value={formData.cardNumber}
                    onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                    className="glass mt-2"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiryDate" className="text-secondary">Expiry Date</Label>
                    <Input
                      id="expiryDate"
                      placeholder="MM/YY"
                      value={formData.expiryDate}
                      onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                      className="glass mt-2"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv" className="text-secondary">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      value={formData.cvv}
                      onChange={(e) => handleInputChange('cvv', e.target.value)}
                      className="glass mt-2"
                      required
                    />
                  </div>
                </div>
              </div>
              
              <div className="glass-strong p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.8)', color: '#FFFFFF' }}>
                <div className="flex items-center space-x-3 mb-3">
                  <Shield className="w-5 h-5 text-success" />
                  <span className="font-medium" style={{ color: '#FFFFFF' }}>14-Day Free Trial</span>
                </div>
                <p className="text-sm" style={{ color: '#E5E7EB' }}>
                  You won't be charged until your trial ends. Cancel anytime during the trial period.
                </p>
              </div>
              
              <Button 
                type="submit" 
                disabled={isLoading}
                className="btn-primary w-full"
              >
                {isLoading ? "Setting up subscription..." : "Start Free Trial"}
                <Crown className="ml-2 w-4 h-4" />
              </Button>
            </form>

            {/* Trust Signals */}
            <div className="mt-6 space-y-4">
              <div className="card-neumorphic p-4">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-neon-green" />
                  <div>
                    <p className="text-white text-sm font-medium">Bank-Grade Security</p>
                    <p className="text-secondary text-xs">
                      SSL encrypted. Your data is safe with us.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs text-secondary">
                <div>✓ 99.9% Uptime</div>
                <div>✓ GDPR Compliant</div>
                <div>✓ SOC 2 Certified</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Subscribe() {
  return <SubscribeForm />;
}