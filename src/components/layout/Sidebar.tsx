'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  LayoutDashboard,
  CheckSquare,
  ClipboardList,
  ShieldAlert,
  FileText,
  GraduationCap,
  AlertOctagon,
  CalendarCheck,
  FolderArchive,
  BarChart3,
  Users,
  MapPin,
  FileCode,
  Settings,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Server,
  Layers,
  Activity,
} from 'lucide-react';

export default function Sidebar() {
  const { currentRole, activeTab, setActiveTab, tasks, capaList, documents } = useApp();
  const { t } = useLanguage();
  const [collapsed, setCollapsed] = useState(false);

  // Compute live badge indicators
  const overdueTasksCount = tasks.filter((t) => t.status === 'OVERDUE').length;
  const openCapaCount = capaList.filter(
    (c) => c.status === 'OPEN' || c.status === 'ACTION_IN_PROGRESS' || c.status === 'AWAITING_VERIFICATION'
  ).length;
  const expiringDocsCount = documents.filter(
    (d) => d.status === 'EXPIRING_SOON' || d.status === 'EXPIRED'
  ).length;

  interface NavItemDef {
    id: string;
    label: string;
    icon: React.ComponentType<{ size: number; className?: string }>;
    badge?: number;
    badgeType?: 'danger' | 'warning';
    section?: string;
  }

  // Filter navigation by role
  let navItems: NavItemDef[] = [];

  if (currentRole === 'PLATFORM_SUPER_ADMIN') {
    navItems = [
      { id: 'super-admin', label: t('nav_platformOverview'), icon: Server, section: t('navSec_saasPlatform') },
      { id: 'super-admin-tenants', label: t('nav_organisations'), icon: Layers },
      { id: 'super-admin-plans', label: t('nav_subscriptionPlans'), icon: ShieldCheck },
      { id: 'templates', label: t('nav_industryTemplates'), icon: FileCode },
      { id: 'super-admin-logs', label: t('nav_systemLogs'), icon: Activity },
      { id: 'settings', label: t('nav_platformSettings'), icon: Settings },
    ];
  } else if (currentRole === 'FRONTLINE_EMPLOYEE') {
    navItems = [
      { id: 'tasks', label: t('nav_myTasksShifts'), icon: CheckSquare, badge: overdueTasksCount, badgeType: 'danger', section: t('navSec_dailyShift') },
      { id: 'inspections', label: t('nav_shiftInspections'), icon: ClipboardList },
      { id: 'training', label: t('nav_sopTraining'), icon: GraduationCap },
      { id: 'incidents', label: t('nav_reportHazard'), icon: AlertOctagon },
    ];
  } else if (currentRole === 'LOCATION_MANAGER') {
    navItems = [
      { id: 'dashboard', label: t('nav_managerDashboard'), icon: LayoutDashboard, section: t('navSec_shiftControl') },
      { id: 'tasks', label: t('nav_dailyTasks'), icon: CheckSquare, badge: overdueTasksCount, badgeType: 'danger' },
      { id: 'inspections', label: t('nav_inspections'), icon: ClipboardList },
      { id: 'capa', label: t('nav_issuesCapa'), icon: ShieldAlert, badge: openCapaCount, badgeType: 'warning' },
      { id: 'documents', label: t('nav_documentVault'), icon: FileText, badge: expiringDocsCount, badgeType: 'warning', section: t('navSec_records') },
      { id: 'training', label: t('nav_staffTraining'), icon: GraduationCap },
      { id: 'incidents', label: t('nav_incidentLog'), icon: AlertOctagon },
      { id: 'audit-pack', label: t('nav_auditPreparation'), icon: FolderArchive, section: t('navSec_compliance') },
      { id: 'team', label: t('nav_locationStaff'), icon: Users },
    ];
  } else if (currentRole === 'COMPLIANCE_OFFICER') {
    navItems = [
      { id: 'compliance', label: t('nav_complianceRegister'), icon: ShieldCheck, section: t('navSec_regulatory') },
      { id: 'documents', label: t('nav_evidenceLocker'), icon: FileText, badge: expiringDocsCount, badgeType: 'warning' },
      { id: 'inspections', label: t('nav_inspections'), icon: ClipboardList },
      { id: 'capa', label: t('nav_issuesCapa'), icon: ShieldAlert, badge: openCapaCount, badgeType: 'warning' },
      { id: 'incidents', label: t('nav_incidentRecords'), icon: AlertOctagon },
      { id: 'audits', label: t('nav_scheduledAudits'), icon: CalendarCheck, section: t('navSec_auditEngine') },
      { id: 'audit-pack', label: t('nav_auditPackGenerator'), icon: FolderArchive },
      { id: 'reports', label: t('nav_complianceReports'), icon: BarChart3 },
    ];
  } else {
    // BUSINESS_OWNER (Full Enterprise View)
    navItems = [
      { id: 'dashboard', label: t('nav_dashboard'), icon: LayoutDashboard, section: t('navSec_operations') },
      { id: 'tasks', label: t('nav_myTasks'), icon: CheckSquare, badge: overdueTasksCount, badgeType: 'danger' },
      { id: 'compliance', label: t('nav_complianceRegister'), icon: ShieldCheck },
      { id: 'inspections', label: t('nav_inspections'), icon: ClipboardList },
      { id: 'capa', label: t('nav_issuesCapa'), icon: ShieldAlert, badge: openCapaCount, badgeType: 'warning' },
      { id: 'documents', label: t('nav_documentVault'), icon: FileText, badge: expiringDocsCount, badgeType: 'warning', section: t('navSec_vaultRecords') },
      { id: 'training', label: t('nav_trainingManagement'), icon: GraduationCap },
      { id: 'incidents', label: t('nav_incidentsHazards'), icon: AlertOctagon },
      { id: 'audits', label: t('nav_audits'), icon: CalendarCheck, section: t('navSec_auditReadiness') },
      { id: 'audit-pack', label: t('nav_auditPackGenerator'), icon: FolderArchive },
      { id: 'reports', label: t('nav_reportsAnalytics'), icon: BarChart3 },
      { id: 'locations', label: t('nav_locations'), icon: MapPin, section: t('navSec_organization') },
      { id: 'team', label: t('nav_teamPermissions'), icon: Users },
      { id: 'templates', label: t('nav_industryTemplates'), icon: FileCode },
      { id: 'settings', label: t('nav_settings'), icon: Settings },
    ];
  }

  return (
    <aside className={`app-sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* Brand Header */}
      <div className="sidebar-brand">
        <div className="brand-icon-box">AR</div>
        {!collapsed && (
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
              {t('brandName')}
            </div>
            <div style={{ fontSize: '0.675rem', color: '#94a3b8', whiteSpace: 'nowrap' }}>
              {t('brandTagline')}
            </div>
          </div>
        )}
      </div>

      {/* Nav List */}
      <nav className="sidebar-nav">
        {navItems.map((item, idx) => {
          const IconComp = item.icon;
          const isActive = activeTab === item.id;
          return (
            <React.Fragment key={item.id}>
              {!collapsed && item.section && (idx === 0 || navItems[idx - 1].section !== item.section) && (
                <div className="nav-section-title">{item.section}</div>
              )}
              <button
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
                title={collapsed ? item.label : undefined}
              >
                <IconComp size={18} />
                {!collapsed && <span>{item.label}</span>}
                {!collapsed && item.badge && item.badge > 0 && (
                  <span className={`nav-badge ${item.badgeType || 'warning'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            </React.Fragment>
          );
        })}
      </nav>

      {/* Collapse Toggle Footer */}
      <div
        style={{
          padding: '12px 16px',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
        }}
      >
        {!collapsed && (
          <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
            {t('shiftMode')}
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            color: '#94a3b8',
            padding: 4,
            borderRadius: 4,
            display: 'flex',
            alignItems: 'center',
          }}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>
    </aside>
  );
}
