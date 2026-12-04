'use client';

import React from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';
import MobileDeviceFrame from '@/components/layout/MobileDeviceFrame';
import GlobalSearchModal from '@/components/modals/GlobalSearchModal';
import QuickCreateModal from '@/components/modals/QuickCreateModal';
import NotificationDrawer from '@/components/modals/NotificationDrawer';
import InspectionRunnerModal from '@/components/modules/InspectionRunnerModal';
import OnboardingWizardModal from '@/components/modules/OnboardingWizardModal';

// Modules
import OwnerDashboard from '@/components/modules/OwnerDashboard';
import LocationManagerDashboard from '@/components/modules/LocationManagerDashboard';
import ComplianceOfficerDashboard from '@/components/modules/ComplianceOfficerDashboard';
import FrontlineEmployeeView from '@/components/modules/FrontlineEmployeeView';
import PlatformSuperAdminView from '@/components/modules/PlatformSuperAdminView';
import ComplianceRegisterView from '@/components/modules/ComplianceRegisterView';
import TaskManagementView from '@/components/modules/TaskManagementView';
import IssuesCapaView from '@/components/modules/IssuesCapaView';
import DocumentVaultView from '@/components/modules/DocumentVaultView';
import TrainingManagementView from '@/components/modules/TrainingManagementView';
import IncidentReportingView from '@/components/modules/IncidentReportingView';
import AuditPackGeneratorView from '@/components/modules/AuditPackGeneratorView';
import MultiLocationView from '@/components/modules/MultiLocationView';
import IndustryTemplatesView from '@/components/modules/IndustryTemplatesView';
import ReportsAnalyticsView from '@/components/modules/ReportsAnalyticsView';
import TeamPermissionsView from '@/components/modules/TeamPermissionsView';
import SettingsView from '@/components/modules/SettingsView';

function MainAppShell() {
  const { currentRole, activeTab, isMobileSimulator } = useApp();

  const renderModuleContent = () => {
    // If mobile simulator toggle is active, present the smartphone frontline view
    if (isMobileSimulator) {
      return (
        <MobileDeviceFrame>
          <FrontlineEmployeeView />
        </MobileDeviceFrame>
      );
    }

    // Role-tailored dashboards
    if (activeTab === 'dashboard') {
      if (currentRole === 'LOCATION_MANAGER') {
        return <LocationManagerDashboard />;
      }
      if (currentRole === 'COMPLIANCE_OFFICER') {
        return <ComplianceOfficerDashboard />;
      }
      if (currentRole === 'PLATFORM_SUPER_ADMIN') {
        return <PlatformSuperAdminView />;
      }
      if (currentRole === 'FRONTLINE_EMPLOYEE') {
        return <FrontlineEmployeeView />;
      }
      return <OwnerDashboard />;
    }

    // Common navigation routes
    switch (activeTab) {
      case 'tasks':
        return currentRole === 'FRONTLINE_EMPLOYEE' ? <FrontlineEmployeeView /> : <TaskManagementView />;
      case 'compliance':
        return <ComplianceRegisterView />;
      case 'inspections':
        return <TaskManagementView />;
      case 'capa':
        return <IssuesCapaView />;
      case 'documents':
        return <DocumentVaultView />;
      case 'training':
        return <TrainingManagementView />;
      case 'incidents':
        return <IncidentReportingView />;
      case 'audits':
      case 'audit-pack':
        return <AuditPackGeneratorView />;
      case 'locations':
        return <MultiLocationView />;
      case 'templates':
      case 'super-admin-templates':
        return <IndustryTemplatesView />;
      case 'reports':
        return <ReportsAnalyticsView />;
      case 'team':
        return <TeamPermissionsView />;
      case 'super-admin':
      case 'super-admin-tenants':
      case 'super-admin-plans':
      case 'super-admin-logs':
        return <PlatformSuperAdminView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <OwnerDashboard />;
    }
  };

  return (
    <div className="app-container">
      {/* Collapsible Role Sidebar */}
      {!isMobileSimulator && <Sidebar />}

      {/* Main Column */}
      <div className="main-layout">
        <Header />

        <main className="content-viewport">
          {renderModuleContent()}
        </main>
      </div>

      {/* Global Interactive Modals & Drawers */}
      <GlobalSearchModal />
      <QuickCreateModal />
      <NotificationDrawer />
      <InspectionRunnerModal />
      <OnboardingWizardModal />
    </div>
  );
}

import { LanguageProvider } from '@/context/LanguageContext';

export default function Home() {
  return (
    <LanguageProvider>
      <AppProvider>
        <MainAppShell />
      </AppProvider>
    </LanguageProvider>
  );
}
