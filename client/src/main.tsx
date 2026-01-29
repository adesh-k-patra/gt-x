import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { initializePerformanceMonitoring } from "./lib/performance";

// Initialize performance monitoring and optimizations
initializePerformanceMonitoring();

// Initialize advanced optimizations
import { initializeOptimizations } from "./lib/optimization";
initializeOptimizations();

createRoot(document.getElementById("root")!).render(<App />);
