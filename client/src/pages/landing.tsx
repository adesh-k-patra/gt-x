import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Shield, Zap, Users, BarChart3, Wallet, Clock, Star, CheckCircle } from "lucide-react";

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    {
      icon: Wallet,
      title: "AI-Powered Payroll",
      description: "Automated payroll processing with intelligent predictions and insights for gaming teams.",
      color: "text-primary"
    },
    {
      icon: Shield,
      title: "Secure Transactions",
      description: "Bank-grade security with multi-currency support for global gaming organizations.",
      color: "text-success"
    },
    {
      icon: Users,
      title: "Team Management",
      description: "Comprehensive member management with GT ID integration from Gamers Tag App.",
      color: "text-accent"
    },
    {
      icon: BarChart3,
      title: "Financial Insights",
      description: "Real-time analytics and reporting to optimize your organization's financial health.",
      color: "text-secondary"
    },
    {
      icon: Zap,
      title: "Instant Payouts",
      description: "Lightning-fast payments to players, creators, and staff worldwide.",
      color: "text-warning"
    },
    {
      icon: Clock,
      title: "Time Tracking",
      description: "Built-in attendance and activity tracking for accurate payroll calculations.",
      color: "text-accent"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Team Manager, Valorant Esports",
      content: "GT Pay Now transformed how we handle payments. Our players get paid faster and we have complete visibility into our finances.",
      avatar: "SC",
      rating: 5
    },
    {
      name: "Marcus Rodriguez",
      role: "CEO, Gaming Collective",
      content: "The AI insights help us predict our cash flow and make better financial decisions. It's like having a financial advisor built-in.",
      avatar: "MR",
      rating: 5
    },
    {
      name: "Emily Foster",
      role: "Content Creator",
      content: "Finally, a platform that understands gaming industry payments. Invoice submission is seamless and payouts are instant.",
      avatar: "EF",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-primary">
      {/* Navigation */}
      <nav className="glass-strong sticky top-0 z-50 border-b border-primary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 flex items-center justify-center">
                <img 
                  src="/attached_assets/13455_1750771241314.png" 
                  alt="GT Pay Now Logo" 
                  className="w-8 h-8 object-contain filter brightness-0 invert"
                />
              </div>
              <span className="text-2xl font-bold text-white">GT Pay Now</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-secondary hover:text-primary transition-colors font-medium">Features</a>
              <a href="#pricing" className="text-secondary hover:text-primary transition-colors font-medium">Pricing</a>
              <a href="#testimonials" className="text-secondary hover:text-primary transition-colors font-medium">Testimonials</a>
              <Link href="/login">
                <Button variant="ghost" className="text-white hover:text-white">
                  <span className="text-white">Log In</span>
                </Button>
              </Link>
              <Link href="/subscribe">
                <Button className="btn-primary">
                  Get Started
                </Button>
              </Link>
            </div>

            <button
              className="md:hidden text-secondary"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center space-y-1">
                <div className={`w-4 h-0.5 bg-current transition-transform ${isMenuOpen ? 'rotate-45 translate-y-1' : ''}`} />
                <div className={`w-4 h-0.5 bg-current transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`} />
                <div className={`w-4 h-0.5 bg-current transition-transform ${isMenuOpen ? '-rotate-45 -translate-y-1' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center animate-slide-up">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              The Ultimate
              <span className="text-primary block">
                Financial Platform
              </span>
              for Gaming
            </h1>
            <p className="text-xl text-secondary max-w-3xl mx-auto mb-8">
              Revolutionize your esports organization's payments with intelligent payroll, 
              instant payouts, and comprehensive financial insights. Built for the gaming industry.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/subscribe">
                <Button className="btn-primary text-lg px-8 py-4 hover-lift">
                  Start Your Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button className="btn-secondary text-lg px-8 py-4">
                Watch Demo
              </Button>
            </div>
            <p className="text-sm text-muted mt-4">Free 14-day trial • No credit card required</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Everything you need to manage
              <span className="text-primary"> gaming finances</span>
            </h2>
            <p className="text-xl text-secondary max-w-2xl mx-auto">
              From AI-powered payroll to real-time analytics, GT Pay Now provides all the tools 
              modern gaming organizations need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-glass hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 neumorphic rounded-lg flex items-center justify-center mr-4">
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                </div>
                <p className="text-secondary">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Gaming Organizations" },
              { value: "$50M+", label: "Processed Monthly" },
              { value: "99.9%", label: "Uptime Guarantee" },
              { value: "24/7", label: "Support Available" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-secondary">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Trusted by gaming
              <span className="text-success"> leaders worldwide</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card-glass hover-lift">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-primary fill-current" />
                  ))}
                </div>
                <p className="text-secondary mb-6">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 gradient-primary flex items-center justify-center mr-4">
                    <span className="text-white font-semibold">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-muted text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/20 to-accent/20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to revolutionize your gaming finances?
          </h2>
          <p className="text-xl text-secondary mb-8">
            Join hundreds of gaming organizations already using GT Pay Now
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/subscribe">
              <Button className="btn-primary text-lg px-8 py-4 hover-lift">
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center text-sm text-secondary">
              <CheckCircle className="w-4 h-4 mr-2 text-success" />
              Setup in under 5 minutes
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="glass-strong border-t border-primary/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 flex items-center justify-center">
                  <img 
                    src="/attached_assets/13455_1750771241314.png" 
                    alt="GT Pay Now Logo" 
                    className="w-6 h-6 object-contain filter brightness-0 invert"
                  />
                </div>
                <span className="text-xl font-bold text-white">GT Pay Now</span>
              </div>
              <p className="text-secondary">
                The financial platform built for the gaming industry.
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-secondary">
                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">API</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Integrations</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-secondary">
                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-secondary">
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-primary/20 mt-8 pt-8 text-center text-secondary">
            <p>&copy; 2025 GT Pay Now. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}