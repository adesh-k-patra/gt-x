import { Gamepad2, Wallet } from "lucide-react";
import type { User } from "@shared/schema";

interface NavigationProps {
  user?: User;
}

export default function Navigation({ user }: NavigationProps) {
  return (
    <nav className="bg-game-card border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-neon-blue rounded-lg flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-game-dark" />
              </div>
              <span className="text-xl font-bold neon-blue">GamePay</span>
            </div>
            <div className="hidden md:flex space-x-6">
              <a href="#" className="neon-blue border-b-2 border-neon-blue px-1 pb-2">
                Dashboard
              </a>
              <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors px-1 pb-2">
                Wallet
              </a>
              <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors px-1 pb-2">
                Payouts
              </a>
              <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors px-1 pb-2">
                Analytics
              </a>
              <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors px-1 pb-2">
                API Docs
              </a>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-game-accent px-4 py-2 rounded-lg flex items-center space-x-2">
              <Wallet className="w-4 h-4 neon-green" />
              <span className="neon-green font-semibold">
                ${user?.balance || "0.00"}
              </span>
            </div>
            <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
              <span className="text-gray-300 text-sm font-medium">
                {user?.name?.charAt(0) || "U"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
