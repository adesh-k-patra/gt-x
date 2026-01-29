import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Rocket, Users, DollarSign, Target, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartTour: () => void;
  onStartSetup: () => void;
}

export function WelcomeModal({ isOpen, onClose, onStartTour, onStartSetup }: WelcomeModalProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: Rocket,
      title: "Welcome to GT Pay Now!",
      subtitle: "The Future of Gaming Finance",
      description: "Transform how your gaming organization manages payments, contracts, and team operations.",
      features: [
        "Automated payroll processing",
        "Real-time financial analytics",
        "Smart contract management",
        "Integrated goal tracking"
      ],
      gradient: "from-blue-600 to-purple-600"
    },
    {
      icon: Users,
      title: "Manage Your Entire Team",
      subtitle: "From Players to Staff",
      description: "Streamline operations for everyone in your organization with role-based dashboards.",
      features: [
        "Player performance tracking",
        "Staff attendance management",
        "Multi-currency payouts",
        "Automated compliance"
      ],
      gradient: "from-purple-600 to-pink-600"
    },
    {
      icon: DollarSign,
      title: "Powerful Financial Tools",
      subtitle: "Built for Gaming",
      description: "Handle sponsorships, tournament winnings, and complex payment structures with ease.",
      features: [
        "Instant global payouts",
        "Sponsorship management",
        "Revenue analytics",
        "Tax optimization"
      ],
      gradient: "from-pink-600 to-red-600"
    },
    {
      icon: Target,
      title: "AI-Powered Goals System",
      subtitle: "Drive Performance",
      description: "Set, track, and reward achievements with our intelligent goals platform.",
      features: [
        "Automated verification",
        "Performance bonuses",
        "Real-time progress",
        "Custom KPIs"
      ],
      gradient: "from-red-600 to-orange-600"
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const CurrentIcon = slides[currentSlide].icon;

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
            className="relative w-full max-w-4xl bg-gray-900 border border-gray-800 shadow-2xl overflow-hidden"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content */}
            <div className="relative p-8 md:p-12">
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${slides[currentSlide].gradient} opacity-10`} />
              
              <div className="relative z-10">
                {/* Icon and title */}
                <div className="text-center mb-8">
                  <motion.div
                    key={currentSlide}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", damping: 15 }}
                    className={`w-24 h-24 mx-auto mb-6 bg-gradient-to-br ${slides[currentSlide].gradient} p-0.5`}
                  >
                    <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                      <CurrentIcon className="w-12 h-12 text-white" />
                    </div>
                  </motion.div>
                  
                  <motion.h1
                    key={`title-${currentSlide}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-bold text-white mb-2"
                  >
                    {slides[currentSlide].title}
                  </motion.h1>
                  
                  <motion.p
                    key={`subtitle-${currentSlide}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className={`text-xl bg-gradient-to-r ${slides[currentSlide].gradient} bg-clip-text text-transparent font-semibold`}
                  >
                    {slides[currentSlide].subtitle}
                  </motion.p>
                </div>

                {/* Description */}
                <motion.p
                  key={`desc-${currentSlide}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-gray-300 text-center mb-8 max-w-2xl mx-auto"
                >
                  {slides[currentSlide].description}
                </motion.p>

                {/* Features */}
                <motion.div
                  key={`features-${currentSlide}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="grid grid-cols-2 gap-4 mb-10 max-w-2xl mx-auto"
                >
                  {slides[currentSlide].features.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <Sparkles className="w-5 h-5 text-blue-400 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Slide indicators */}
                <div className="flex justify-center gap-2 mb-8">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-2 transition-all duration-300 ${
                        idx === currentSlide 
                          ? 'w-8 bg-gradient-to-r from-blue-400 to-purple-400' 
                          : 'w-2 bg-gray-600 hover:bg-gray-500'
                      }`}
                    />
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  {currentSlide === slides.length - 1 ? (
                    <>
                      <Button
                        onClick={onStartSetup}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 px-8 py-6 text-lg font-semibold"
                      >
                        <Rocket className="w-5 h-5 mr-2" />
                        Start Setup
                      </Button>
                      <Button
                        onClick={onStartTour}
                        variant="outline"
                        className="border-gray-700 text-white hover:bg-gray-800 px-8 py-6 text-lg"
                      >
                        Take a Tour
                      </Button>
                    </>
                  ) : (
                    <>
                      {currentSlide > 0 && (
                        <Button
                          onClick={prevSlide}
                          variant="outline"
                          className="border-gray-700 text-white hover:bg-gray-800"
                        >
                          Previous
                        </Button>
                      )}
                      <Button
                        onClick={nextSlide}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
                      >
                        Next
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </>
                  )}
                </div>

                {/* Skip link */}
                <div className="text-center mt-6">
                  <button
                    onClick={onClose}
                    className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
                  >
                    Skip for now
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}