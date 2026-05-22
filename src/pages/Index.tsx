
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import LoginPage from "@/components/LoginPage";
import { isAuthenticated } from "@/utils/auth";

const Index = () => {
  const [authChecked, setAuthChecked] = useState(false);
  const [userAuthenticated, setUserAuthenticated] = useState(false);

  useEffect(() => {
    document.title = "Cop Connect - Login";
    
    // Check authentication after component mounts to ensure Router context is available
    const checkAuth = () => {
      const authenticated = isAuthenticated();
      setUserAuthenticated(authenticated);
      setAuthChecked(true);
    };
    
    checkAuth();
  }, []);

  // Show loading state while checking authentication
  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-police-primary to-police-dark">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  // If user is already authenticated, redirect to dashboard
  if (userAuthenticated) {
    return <Navigate to="/dashboard" />;
  }

  return <LoginPage />;
};

export default Index;
