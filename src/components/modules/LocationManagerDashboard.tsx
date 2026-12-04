'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  ClipboardList,
  CheckSquare,
  ShieldAlert,
  Clock,
  FileText,
  GraduationCap,
  AlertTriangle,
  Play,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

export default function LocationManagerDashboard() {
  const {
    tasks,
    inspections,
    capaList,
    documents,
    trainingList,
    currentLocationId,
    activeLocation,
    currentUser,
    setActiveTab,
    setIsInspectionRunnerOpen,
    setActiveInspectionId,
  } = useApp();

  // Filter to active site
  const locTasks = tasks.filter((t) => currentLocationId === 'all' || t.locationId === currentLocationId);
  const overdueTasks = locTasks.filter((t) => t.status === 'OVERDUE');
  const dueTodayTasks = locTasks.filter((t) => t.status === 'IN_PROGRESS' || t.status === 'NOT_STARTED');

  const locInspections = inspections.filter((i) => currentLocationId === 'all' || i.locationId === currentLocationId);
  const failedInspections = locInspections.filter((i) => i.failedChecks > 0);

  const locCapa = capaList.filter((c) => currentLocationId === 'all' || c.locationId === currentLocationId);
  const openCapa = locCapa.filter((c) => c.status !== 'VERIFIED_AND_CLOSED');

  const locDocs = documents.filter((d) => currentLocationId === 'all' || d.locationId === currentLocationId);
  const expiringDocs = locDocs.filter((d) => d.status === 'EXPIRING_SOON' || d.status === 'EXPIRED');

  const siteName = activeLocation ? activeLocation.name : 'Green Leaf Restaurant — Indore';

  return (
    <div>
      {/* Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ClipboardList size={22} color="#0f766e" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Shift Control Dashboard — {siteName}
            </h1>
          </div>
          <p className="card-subtitle">
            Welcome, {currentUser.name}. Managing daily kitchen safety checklists, staff shift dispatch, and CAPA resolutions.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            setActiveInspectionId(inspections[0]?.id || null);
            setIsInspectionRunnerOpen(true);
          }}
          style={{ gap: 6 }}
        >
          <Play size={15} /> Run In-Shift Inspection
        </button>
      </div>

      {/* KPI Cards */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 24 }}>
        <div className="stat-card" style={{ borderLeft: '4px solid #0f766e' }}>
          <span className="stat-card-label">Tasks Due Today</span>
          <div className="stat-card-value" style={{ color: '#0f766e' }}>
            {dueTodayTasks.length}
          </div>
          <span className="stat-card-desc">Assigned to frontline staff</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #dc2626' }}>
          <span className="stat-card-label">Overdue Tasks</span>
          <div className="stat-card-value" style={{ color: overdueTasks.length > 0 ? '#dc2626' : '#16a34a' }}>
            {overdueTasks.length}
          </div>
          <span className="stat-card-desc">Requires shift re-assignment</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #b45309' }}>
          <span className="stat-card-label">Open CAPA Actions</span>
          <div className="stat-card-value" style={{ color: '#b45309' }}>
            {openCapa.length}
          </div>
          <span className="stat-card-desc">Pending verification & closure</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #d97706' }}>
          <span className="stat-card-label">Expiring Site Docs</span>
          <div className="stat-card-value" style={{ color: expiringDocs.length > 0 ? '#d97706' : '#16a34a' }}>
            {expiringDocs.length}
          </div>
          <span className="stat-card-desc">Pest AMC & Water Lab Test</span>
        </div>
      </div>

      {/* Two Column Layout: Shift Tasks & Open CAPA */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Shift Tasks Control */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Today's In-Shift Task Dispatch</div>
              <div className="card-subtitle">Active shift assignments and completion status</div>
            </div>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setActiveTab('tasks')}
            >
              All Tasks
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {locTasks.map((t) => (
              <div
                key={t.id}
                style={{
                  padding: 12,
                  borderRadius: 8,
                  border: '1px solid #e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#0f172a' }}>
                    {t.title}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: 2 }}>
                    Assigned: <strong>{t.assignedToName}</strong> • Due: {t.dueTime}
                  </div>
                </div>

                <span
                  className={`badge ${
                    t.status === 'COMPLETED'
                      ? 'badge-success'
                      : t.status === 'OVERDUE'
                      ? 'badge-danger'
                      : 'badge-warning'
                  }`}
                >
                  {t.status.replace(/_/g, ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Failed Checks & Corrective Actions Awaiting Manager Verification */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title" style={{ color: '#991b1b', display: 'flex', alignItems: 'center', gap: 6 }}>
                <ShieldAlert size={18} /> CAPA Awaiting Your Verification
              </div>
              <div className="card-subtitle">Employee remediation submitted; inspect & sign off</div>
            </div>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setActiveTab('capa')}
            >
              Open CAPA Module
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {openCapa.map((c) => (
              <div
                key={c.id}
                onClick={() => setActiveTab('capa')}
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: c.status === 'AWAITING_VERIFICATION' ? '#eff6ff' : '#fef2f2',
                  border: `1px solid ${c.status === 'AWAITING_VERIFICATION' ? '#bfdbfe' : '#fecaca'}`,
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#0f172a' }}>
                    {c.code}: {c.title}
                  </span>
                  <span className={`badge ${c.status === 'AWAITING_VERIFICATION' ? 'badge-blue' : 'badge-danger'}`}>
                    {c.status.replace(/_/g, ' ')}
                  </span>
                </div>
                <div style={{ fontSize: '0.72rem', color: '#475569', marginTop: 4 }}>
                  Assigned: {c.assignedOwnerName} • Due: {c.dueDate}
                </div>
                {c.immediateContainment && (
                  <div style={{ fontSize: '0.7rem', color: '#0f766e', marginTop: 4, fontStyle: 'italic' }}>
                    Containment: {c.immediateContainment}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
