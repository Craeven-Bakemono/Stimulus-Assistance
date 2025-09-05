import { useState } from "react";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  const [showAlert, setShowAlert] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Urgency Banner */}
      {showAlert && (
        <div className="bg-yellow-100 text-yellow-900 text-center py-2 text-sm relative">
          ⚠️ Funds are limited — check your eligibility before programs close.
          <button
            onClick={() => setShowAlert(false)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-yellow-900"
          >
            ✕
          </button>
        </div>
      )}

      <Hero />
      <HowItWorks />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}
