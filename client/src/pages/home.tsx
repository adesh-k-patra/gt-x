import { useEffect } from "react";
import { useLocation } from "wouter";

export default function HomePage() {
  const [, navigate] = useLocation();

  useEffect(() => {
    // Check if user is logged in and redirect based on role
    const userRole = localStorage.getItem("userRole") || "admin"; // Default to admin for now
    
    if (userRole === "admin") {
      navigate("/admin/dashboard");
    } else if (userRole === "member") {
      navigate("/member/dashboard");
    } else {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500 mx-auto"></div>
        <p className="text-white mt-4">Redirecting...</p>
      </div>
    </div>
  );
}