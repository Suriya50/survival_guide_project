// src/components/LoginAlert.jsx
import { useState } from "react";

const LoginPrompt = () => {
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  // Function to show alert
  const showLoginAlert = (message = "Please login or register to continue") => {
    setAlertMessage(message);
    setShowAlert(true);
    
    // Auto hide after 3 seconds
    setTimeout(() => {
      setShowAlert(false);
    }, 3000);
  };

  return (
    <div>
      {/* Your buttons that need login */}
      <div className="space-x-2">
        <button
          onClick={() => showLoginAlert()}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Book Room
        </button>
        
        <button
          onClick={() => showLoginAlert("Please login to apply for job")}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Apply Job
        </button>
        
        <button
          onClick={() => showLoginAlert("Please login to contact owner")}
          className="bg-purple-600 text-white px-4 py-2 rounded"
        >
          Contact Owner
        </button>
      </div>

      {/* Simple Alert - Mobile Responsive */}
      {showAlert && (
        <div className="fixed top-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-50">
          <div className="bg-red-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center justify-between animate-slide-down">
            <div className="flex items-center gap-2">
              <span className="text-xl">🔐</span>
              <p className="text-sm sm:text-base font-medium">{alertMessage}</p>
            </div>
            <button 
              onClick={() => setShowAlert(false)}
              className="text-white hover:text-gray-200 text-xl"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Add animation */}
      <style jsx>{`
        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-down {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default LoginPrompt;