import { useState } from 'react';
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Shield, CreditCard, Lock } from "lucide-react";
import { Link, useLocation } from "wouter";

const CheckoutForm = () => {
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

    // Simulate payment processing
    setTimeout(() => {
      toast({
        title: "Payment Successful",
        description: "Thank you for your purchase!",
      });
      setLocation("/payment-success");
    }, 2000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-primary p-4">
      <div className="max-w-2xl mx-auto pt-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/signup" className="text-secondary hover:text-primary-red transition-colors mr-4">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-3xl font-bold text-white">Complete Payment</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="card-glass p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 gradient-primary flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium">GT Pay Now Pro</h3>
                    <p className="text-secondary text-sm">Monthly subscription</p>
                  </div>
                </div>
                <span className="text-white font-semibold">$29.99</span>
              </div>
            </div>

            <div className="border-t border-accent-red/20 pt-4">
              <div className="flex items-center justify-between text-lg font-semibold">
                <span className="text-white">Total</span>
                <span className="text-primary-red">$29.99/month</span>
              </div>
              <p className="text-secondary text-sm mt-2">
                Billed monthly. Cancel anytime.
              </p>
            </div>

            {/* Features */}
            <div className="mt-6 pt-6 border-t border-accent-red/20">
              <h3 className="text-white font-medium mb-4">What's included:</h3>
              <ul className="space-y-2">
                {[
                  "Unlimited team members",
                  "Advanced analytics & reporting",
                  "Priority customer support",
                  "Custom integrations",
                  "Advanced security features"
                ].map((feature, index) => (
                  <li key={index} className="flex items-center text-secondary text-sm">
                    <Shield className="w-4 h-4 text-neon-green mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Payment Form */}
          <div className="card-glass p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Payment Details</h2>
            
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
              
              <Button 
                type="submit" 
                disabled={isLoading}
                className="btn-primary w-full"
              >
                {isLoading ? "Processing..." : "Complete Purchase"}
                <Lock className="ml-2 w-4 h-4" />
              </Button>
            </form>

            {/* Security Notice */}
            <div className="mt-6 card-neumorphic p-4">
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-neon-green" />
                <div>
                  <p className="text-white text-sm font-medium">Secure Payment</p>
                  <p className="text-secondary text-xs">
                    Your payment information is encrypted and secure. Powered by Stripe.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Checkout() {
  return <CheckoutForm />;
}