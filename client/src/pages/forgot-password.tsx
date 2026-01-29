import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, Mail, Check, Gamepad2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<"email" | "sent">("email");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStep("sent");
    }
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <div className="w-full max-w-md">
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
          <h1 className="text-2xl font-bold text-white mb-2">
            {step === "email" ? "Reset Password" : "Check Your Email"}
          </h1>
          <p className="text-secondary">
            {step === "email" 
              ? "Enter your email to receive reset instructions" 
              : "We've sent password reset instructions to your email"
            }
          </p>
        </div>

        {/* Reset Card */}
        <Card className="card-glass border-primary-blue/20">
          <CardContent className="p-8">
            {step === "email" ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="email" className="text-white">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input-glass mt-2"
                    required
                  />
                </div>

                <Button type="submit" className="btn-primary w-full">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Reset Instructions
                </Button>
              </form>
            ) : (
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-secondary-green/20 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8 text-secondary-green" />
                </div>
                
                <div>
                  <h3 className="text-white font-semibold mb-2">Email Sent!</h3>
                  <p className="text-secondary text-sm">
                    We've sent password reset instructions to <strong>{email}</strong>
                  </p>
                </div>
                
                <div className="card-glass p-4">
                  <p className="text-secondary text-sm">
                    Didn't receive the email? Check your spam folder or{" "}
                    <button 
                      onClick={() => setStep("email")}
                      className="text-primary-blue hover:underline"
                    >
                      try again
                    </button>
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-6">
          <Link href="/login" className="text-secondary hover:text-primary-blue transition-colors inline-flex items-center">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}