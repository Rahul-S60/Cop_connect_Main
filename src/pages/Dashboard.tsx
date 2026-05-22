import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import PersonalDetailsSection from "@/components/PersonalDetailsSection";
import DutySection from "@/components/DutySection";
import CasesSection from "@/components/CasesSection";
import SalarySection from "@/components/SalarySection";
import AdminPanel from "@/components/admin/AdminPanel";
import SettingsSection from "@/components/SettingsSection";
import { isAuthenticated, isAdmin } from "@/utils/auth";

type ActiveSection = 'personal' | 'duty' | 'cases' | 'salary' | 'admin' | 'settings';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState<ActiveSection>('personal');
  const location = useLocation();
  const adminAccess = isAdmin();

  useEffect(() => {
    const path = location.pathname;
    
    if (path.includes('/duty')) {
      setActiveSection('duty');
    } else if (path.includes('/cases')) {
      setActiveSection('cases');
    } else if (path.includes('/salary')) {
      setActiveSection('salary');
    } else if (path.includes('/admin')) {
      setActiveSection('admin');
    } else if (path.includes('/settings')) {
      setActiveSection('settings');
    } else {
      setActiveSection('personal');
    }
  }, [location.pathname]);

  if (!isAuthenticated()) {
    return <Navigate to="/" />;
  }

  if (activeSection === 'admin' && !adminAccess) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <DashboardLayout activeSection={activeSection}>
      {activeSection === 'personal' && <PersonalDetailsSection />}
      {activeSection === 'duty' && <DutySection />}
      {activeSection === 'cases' && <CasesSection />}
      {activeSection === 'salary' && <SalarySection />}
      {activeSection === 'admin' && adminAccess && <AdminPanel />}
      {activeSection === 'settings' && <SettingsSection />}
    </DashboardLayout>
  );
};

export default Dashboard;
