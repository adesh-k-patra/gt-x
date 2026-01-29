import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Link, useLocation } from "wouter";
import { Eye, EyeOff, Gamepad2, Shield, ArrowRight, Lock, Zap, Fingerprint, Sparkles, CheckCircle2, AlertCircle, Loader2, Wifi, Gauge } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { validators } from "@/lib/security";
import { RateLimiter } from "@/lib/security";
import { MetaTags } from "@/components/seo/MetaTags";
import { PerformanceMonitor } from "@/components/analytics/PerformanceMonitor";
import { useResponsive } from "@/hooks/use-responsive";

// Initialize rate limiter
const rateLimiter = new RateLimiter(5, 300000); // 5 attempts per 5 minutes

// Enhanced validation schema with proper security requirements
const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .max(100, "Email must be less than 100 characters"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password must be less than 128 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),
  rememberMe: z.boolean().default(false)
});

type LoginFormData = z.infer<typeof loginSchema>;

// Password strength calculation
const calculatePasswordStrength = (password: string): { score: number; feedback: string[] } => {
  const feedback: string[] = [];
  let score = 0;
  
  if (password.length >= 8) score += 1;
  else feedback.push("Use at least 8 characters");
  
  if (/[A-Z]/.test(password)) score += 1;
  else feedback.push("Add uppercase letters");
  
  if (/[a-z]/.test(password)) score += 1;
  else feedback.push("Add lowercase letters");
  
  if (/[0-9]/.test(password)) score += 1;
  else feedback.push("Add numbers");
  
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  else feedback.push("Add special characters");
  
  if (password.length >= 12) score += 1;
  if (/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/.test(password)) score += 1;
  
  return { score: Math.min(score, 5), feedback };
};

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const responsive = useResponsive();
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isConnected, setIsConnected] = useState(true);
  const [loginStep, setLoginStep] = useState<'form' | 'authenticating' | 'success'>('form');
  const [generalError, setGeneralError] = useState<string>("");
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockTimeRemaining, setLockTimeRemaining] = useState(0);
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, feedback: [] as string[] });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // Enhanced form with react-hook-form and zod validation
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false
    },
    mode: "onChange"
  });
  
  const watchedPassword = form.watch("password");

  // Update password strength on change
  useEffect(() => {
    if (watchedPassword) {
      setPasswordStrength(calculatePasswordStrength(watchedPassword));
    } else {
      setPasswordStrength({ score: 0, feedback: [] });
    }
  }, [watchedPassword]);
  
  // Detect reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const simulateAuth = async (): Promise<boolean> => {
    // Simulate network delay and processing
    const steps = [
      { text: "Establishing secure connection...", duration: 800 },
      { text: "Validating credentials...", duration: 1200 },
      { text: "Verifying permissions...", duration: 600 },
      { text: "Loading dashboard...", duration: 400 }
    ];
    
    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, steps[i].duration));
      setLoadingProgress((i + 1) * 25);
    }
    
    return true;
  };

  const handleSubmit = async (data: LoginFormData) => {
    // Check rate limiting
    if (isLocked) {
      setGeneralError(`Too many failed attempts. Please wait ${Math.ceil(lockTimeRemaining / 1000)} seconds.`);
      return;
    }
    
    if (!rateLimiter.canMakeRequest(data.email)) {
      setIsLocked(true);
      setLockTimeRemaining(300000); // 5 minutes
      setGeneralError("Too many login attempts. Account temporarily locked for security.");
      return;
    }
    
    setIsLoading(true);
    setLoginStep('authenticating');
    setLoadingProgress(0);
    setGeneralError("");
    
    try {
      await simulateAuth();
      setLoginStep('success');
      
      // Simulate successful redirect after brief success state
      setTimeout(() => {
        if (data.email.includes("admin") || data.email.includes("manager")) {
          setLocation("/admin/dashboard");
        } else {
          setLocation("/member/dashboard");
        }
      }, 1500);
      
    } catch (error) {
      setAttempts(prev => prev + 1);
      setGeneralError("Invalid credentials. Please try again.");
      setLoginStep('form');
    } finally {
      setIsLoading(false);
    }
  };

  // Clear general error when form changes
  useEffect(() => {
    setGeneralError("");
  }, [form.formState.isDirty]);

  // Mouse tracking for card tilt effect (only if motion is allowed)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || prefersReducedMotion) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) - 0.5;
    const y = ((e.clientY - rect.top) / rect.height) - 0.5;
    
    setMousePosition({ x: x * 20, y: y * 20 });
  };

  const handleMouseLeave = () => {
    if (!prefersReducedMotion) {
      setMousePosition({ x: 0, y: 0 });
    }
  };

  // Lock countdown timer
  useEffect(() => {
    if (isLocked && lockTimeRemaining > 0) {
      const timer = setInterval(() => {
        setLockTimeRemaining(prev => {
          if (prev <= 1000) {
            setIsLocked(false);
            return 0;
          }
          return prev - 1000;
        });
      }, 1000);
      
      return () => clearInterval(timer);
    }
  }, [isLocked, lockTimeRemaining]);

  // Connection status simulation
  useEffect(() => {
    const checkConnection = () => {
      setIsConnected(navigator.onLine);
    };
    
    window.addEventListener('online', checkConnection);
    window.addEventListener('offline', checkConnection);
    
    return () => {
      window.removeEventListener('online', checkConnection);
      window.removeEventListener('offline', checkConnection);
    };
  }, []);

  // Demo account quick fill
  const fillDemoAccount = (type: 'admin' | 'member') => {
    const demoData = {
      email: type === 'admin' ? 'admin@demo.com' : 'player@demo.com',
      password: 'Demo123!@#',
      rememberMe: false
    };
    
    form.reset(demoData);
    setGeneralError("");
  };
  
  // Password strength indicator component
  const PasswordStrengthIndicator = ({ strength }: { strength: { score: number; feedback: string[] } }) => {
    const strengthColors = [
      'bg-red-500',
      'bg-red-400', 
      'bg-yellow-500',
      'bg-yellow-400',
      'bg-green-400',
      'bg-green-500'
    ];
    
    const strengthLabels = [
      'Very Weak',
      'Weak',
      'Fair', 
      'Good',
      'Strong',
      'Very Strong'
    ];
    
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Gauge className="w-3 h-3 text-gray-400" />
          <span className="text-xs text-gray-400">
            Strength: {strengthLabels[strength.score] || 'Very Weak'}
          </span>
        </div>
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full flex-1 transition-colors duration-200 ${
                i < strength.score ? strengthColors[strength.score] : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
        {strength.feedback.length > 0 && watchedPassword && (
          <ul className="text-xs text-gray-400 space-y-1">
            {strength.feedback.slice(0, 2).map((tip, i) => (
              <li key={i} className="flex items-center gap-1">
                <div className="w-1 h-1 bg-gray-400 rounded-full" />
                {tip}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  };

  return (
    <>
      <MetaTags 
        title="Sign In - GT Pay Now"
        description="Sign in to your GT Pay Now account to access your gaming financial dashboard and manage your esports finances."
        keywords={['gaming', 'esports', 'login', 'signin', 'financial', 'dashboard']}
        ogTitle="GT Pay Now - Gaming Financial Platform Login"
        ogDescription="Secure login to GT Pay Now gaming financial platform"
      />
      <PerformanceMonitor 
        onMetricsCollected={(metrics) => {
          console.log('Login page performance:', metrics);
        }}
      />
      <div className="min-h-screen bg-primary flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-red-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-ping" style={{ animationDelay: '2s' }} />
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-red-400/50 rounded-full animate-ping" style={{ animationDelay: '3s' }} />
      </div>
      
      {/* Connection status indicator */}
      <div className="absolute top-6 right-6 z-10">
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs transition-all duration-300 ${
          isConnected ? 'text-green-400 border-green-400/30' : 'text-red-400 border-red-400/30'
        }`}>
          <Wifi className={`w-3 h-3 ${isConnected ? 'animate-pulse' : ''}`} />
          {isConnected ? 'Secure Connection' : 'Connection Lost'}
        </div>
      </div>
      
      <div className="w-full max-w-md relative z-10">
        {/* Enhanced Header with animations */}
        <div className="text-center mb-8 animate-slide-down">
          <Link href="/">
            <div className="flex items-center justify-center space-x-3 mb-6 group cursor-pointer">
              <div className="w-14 h-14 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-purple-600 rounded-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300" />
                <img 
                  src="/attached_assets/13455_1750771241314.png" 
                  alt="GT Pay Now Logo" 
                  className="w-10 h-10 object-contain filter brightness-0 invert relative z-10 group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/30 to-purple-600/30 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              </div>
              <span className="text-3xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-red-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">GT Pay Now</span>
            </div>
          </Link>
          <div className="relative">
            <h1 className="text-3xl font-bold text-white mb-2 relative">
              <span className="relative z-10">Welcome Back</span>
              <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-red-500 to-purple-500 opacity-60" />
            </h1>
            <p className="text-secondary text-lg">Sign in to your GT Pay Now account</p>
          </div>
        </div>

        {/* Enhanced Login Card with 3D effects */}
        <Card 
          ref={cardRef}
          className="glass-card border-red-500/30 hover:border-red-400/50 transition-all duration-500 relative overflow-hidden group animate-slide-up"
          style={{
            transform: `perspective(1000px) rotateX(${mousePosition.y * 0.1}deg) rotateY(${mousePosition.x * 0.1}deg)`
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          data-testid="login-card"
        >
          {/* Card shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
          
          {/* Security badges */}
          <div className="absolute top-4 right-4 flex gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" data-testid="security-indicator" />
            <Lock className="w-3 h-3 text-green-400/70" />
          </div>
          
          <CardContent className="p-8 relative z-10">
            {loginStep === 'form' && (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                {/* Security header */}
                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500/20 to-purple-500/20 rounded-full border border-red-500/30">
                    <Fingerprint className="w-4 h-4 text-red-400" />
                    <span className="text-sm text-white font-medium">Secure Authentication</span>
                    <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
                  </div>
                </div>
                
                {/* Error display */}
                {generalError && (
                  <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-3 animate-shake" data-testid="error-message">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                    <span className="text-red-200 text-sm">{generalError}</span>
                  </div>
                )}
                
                <div className="space-y-5">
                  {/* Enhanced Email Field */}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field, fieldState }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className="text-white font-medium flex items-center gap-2">
                          <span>Email Address</span>
                          {field.value && validators.email(field.value) && (
                            <CheckCircle2 className="w-4 h-4 text-green-400 animate-scale-in" />
                          )}
                        </FormLabel>
                        <div className="relative group">
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="Enter your email address"
                              className={`input-glass transition-all duration-300 ${
                                fieldState.error 
                                  ? 'border-red-500/50 focus:border-red-400' 
                                  : field.value && validators.email(field.value)
                                  ? 'border-green-500/50 focus:border-green-400'
                                  : 'focus:border-red-500/50'
                              }`}
                              disabled={isLoading}
                              autoComplete="email"
                              data-testid="input-email"
                              {...field}
                            />
                          </FormControl>
                          {/* Field decoration */}
                          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                            {field.value && validators.email(field.value) && (
                              <CheckCircle2 className="w-4 h-4 text-green-400 animate-scale-in" />
                            )}
                          </div>
                        </div>
                        <FormMessage className="text-red-400 text-xs flex items-center gap-1 animate-slide-in" data-testid="email-error" />
                      </FormItem>
                    )}
                  />

                  {/* Enhanced Password Field */}
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field, fieldState }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className="text-white font-medium flex items-center gap-2">
                          <span>Password</span>
                          {field.value && field.value.length >= 8 && (
                            <CheckCircle2 className="w-4 h-4 text-green-400 animate-scale-in" />
                          )}
                        </FormLabel>
                        <div className="relative group">
                          <FormControl>
                            <Input
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter your password"
                              className={`input-glass pr-12 transition-all duration-300 ${
                                fieldState.error 
                                  ? 'border-red-500/50 focus:border-red-400' 
                                  : field.value && field.value.length >= 8
                                  ? 'border-green-500/50 focus:border-green-400'
                                  : 'focus:border-red-500/50'
                              }`}
                              disabled={isLoading}
                              autoComplete="current-password"
                              data-testid="input-password"
                              {...field}
                            />
                          </FormControl>
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted hover:text-white transition-all duration-200 hover:scale-110"
                            disabled={isLoading}
                            data-testid="button-toggle-password"
                          >
                            {showPassword ? 
                              <EyeOff className="w-5 h-5 hover:text-red-400" /> : 
                              <Eye className="w-5 h-5 hover:text-green-400" />
                            }
                          </button>
                        </div>
                        <FormMessage className="text-red-400 text-xs flex items-center gap-1 animate-slide-in" data-testid="password-error" />
                        
                        {/* Password Strength Indicator */}
                        {field.value && (
                          <PasswordStrengthIndicator strength={passwordStrength} />
                        )}
                      </FormItem>
                    )}
                  />
                </div>

                {/* Enhanced Options Row */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center space-x-3 group">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(checked === true)}
                      className="border-red-500/30 data-[state=checked]:bg-red-500 data-[state=checked]:border-red-500 transition-all duration-200"
                      disabled={isLoading}
                      data-testid="checkbox-remember"
                    />
                    <Label htmlFor="remember" className="text-secondary text-sm cursor-pointer hover:text-white transition-colors duration-200">
                      Keep me signed in
                    </Label>
                  </div>
                  <Link 
                    href="/forgot-password" 
                    className="text-red-400 hover:text-red-300 text-sm transition-all duration-200 hover:underline hover:scale-105"
                    data-testid="link-forgot-password"
                  >
                    Forgot password?
                  </Link>
                </div>

                {/* Enhanced Submit Button */}
                <Button 
                  type="submit" 
                  className="btn-primary w-full group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-red-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isLoading || isLocked}
                  data-testid="button-submit"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Signing In...
                      </>
                    ) : isLocked ? (
                      <>
                        <Lock className="w-4 h-4 mr-2" />
                        Account Locked ({Math.ceil(lockTimeRemaining / 1000)}s)
                      </>
                    ) : (
                      <>
                        Sign In Securely
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                      </>
                    )}
                  </span>
                  {/* Button gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Button>
              </form>
              </Form>
            )}

            {/* Authentication States */}
            {loginStep === 'authenticating' && (
              <div className="py-8 text-center space-y-6 animate-fade-in">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-red-500/30 border-t-red-500 rounded-full animate-spin mx-auto" />
                  <Zap className="w-6 h-6 text-red-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-white font-semibold">Authenticating...</h3>
                  <Progress value={loadingProgress} className="w-full h-2" data-testid="progress-auth" />
                  <p className="text-secondary text-sm">Establishing secure connection</p>
                </div>
              </div>
            )}
            
            {loginStep === 'success' && (
              <div className="py-8 text-center space-y-6 animate-fade-in">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-green-400 animate-bounce" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-white font-semibold">Welcome Back!</h3>
                  <p className="text-secondary text-sm">Redirecting to your dashboard...</p>
                </div>
              </div>
            )}
            
            {/* Enhanced Demo Login Options */}
            {loginStep === 'form' && (
              <div className="mt-8 space-y-4">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-red-500/20" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-primary px-3 text-muted font-medium">Quick Demo Access</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    onClick={() => fillDemoAccount('admin')}
                    className="btn-secondary text-sm group hover:border-red-400/50 transition-all duration-300"
                    disabled={isLoading}
                    data-testid="button-admin-demo"
                  >
                    <Shield className="w-4 h-4 mr-2 group-hover:text-red-400 transition-colors" />
                    Admin Demo
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => fillDemoAccount('member')}
                    className="btn-secondary text-sm group hover:border-purple-400/50 transition-all duration-300"
                    disabled={isLoading}
                    data-testid="button-member-demo"
                  >
                    <Gamepad2 className="w-4 h-4 mr-2 group-hover:text-purple-400 transition-colors" />
                    Member Demo
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Enhanced Footer */}
        <div className="text-center mt-6 space-y-4">
          <p className="text-secondary">
            Don't have an account?{" "}
            <Link 
              href="/signup" 
              className="text-red-400 hover:text-red-300 transition-all duration-200 hover:underline font-medium"
              data-testid="link-signup"
            >
              Sign up for free
            </Link>
          </p>
        </div>

        {/* Enhanced Security Notice */}
        <div className="mt-8 glass-card p-4 border-green-500/20 hover:border-green-400/30 transition-all duration-300 group">
          <div className="flex items-center space-x-4">
            <div className="p-2 bg-green-500/10 rounded-lg group-hover:bg-green-500/20 transition-colors duration-300">
              <Shield className="w-5 h-5 text-green-400 animate-pulse" />
            </div>
            <div className="flex-1">
              <p className="text-white text-sm font-medium flex items-center gap-2">
                Bank-Grade Security
                <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">256-bit SSL</span>
              </p>
              <p className="text-muted text-xs mt-1">Your data is protected with military-grade encryption</p>
            </div>
            <div className="text-right text-xs text-green-400 opacity-70">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>Live</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}