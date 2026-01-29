import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { CheckCircle, ArrowRight, Crown, Gift } from "lucide-react";

export default function PaymentSuccess() {
  const [, setLocation] = useLocation();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setLocation("/admin/dashboard");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        {/* Success Animation */}
        <div className="mb-8">
          <div className="w-24 h-24 gradient-primary mx-auto flex items-center justify-center mb-6 animate-pulse">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <div className="animate-float">
            <Crown className="w-8 h-8 text-primary-red mx-auto" />
          </div>
        </div>

        {/* Success Message */}
        <div className="card-glass p-8 mb-6">
          <h1 className="text-3xl font-bold text-white mb-4">Payment Successful!</h1>
          <p className="text-secondary mb-6">
            Welcome to GT Pay Now Pro! Your account has been upgraded and you now have access to all premium features.
          </p>

          {/* What's Next */}
          <div className="text-left mb-6">
            <h2 className="text-white font-semibold mb-4 flex items-center">
              <Gift className="w-5 h-5 text-primary-red mr-2" />
              What's unlocked:
            </h2>
            <ul className="space-y-2">
              {[
                "Unlimited team members",
                "Advanced analytics dashboard",
                "Priority customer support",
                "Custom integrations",
                "Enhanced security features"
              ].map((feature, index) => (
                <li key={index} className="flex items-center text-secondary text-sm">
                  <CheckCircle className="w-4 h-4 text-neon-green mr-3 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Auto-redirect notice */}
          <div className="card-neumorphic p-4 mb-6">
            <p className="text-secondary text-sm">
              Redirecting to your dashboard in {countdown} seconds...
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button 
              onClick={() => setLocation("/admin/dashboard")}
              className="btn-primary w-full"
            >
              Go to Dashboard
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            
            <Link href="/admin/settings">
              <Button variant="outline" className="w-full">
                Manage Subscription
              </Button>
            </Link>
          </div>
        </div>

        {/* Support */}
        <div className="card-glass p-4">
          <p className="text-secondary text-sm">
            Need help getting started? 
            <a href="#" className="text-primary-red hover:underline ml-1">
              Contact our support team
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}