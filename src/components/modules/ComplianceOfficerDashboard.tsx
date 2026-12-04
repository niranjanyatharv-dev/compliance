'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  ShieldCheck,
  FolderArchive,
  CalendarCheck,
  AlertTriangle,
  FileText,
  Clock,
  ArrowRight,
  CheckCircle,
  Sparkles,
} from 'lucide-react';

export default function ComplianceOfficerDashboard() {
  const {
    capaList,
    documents,
    trainingList,
    auditPacks,
    setActiveTab,
  } = useApp();

  const awaitingVerif = capaList.filter((c) => c.status === 'AWAITING_VERIFICATION');
  const expiredDocs = documents.filter((d) => d.status === 'EXPIRED');
  const expiringDocs = documents.filter((d) => d.status === 'EXPIRING_SOON');

  return (
    <div>
      {/* Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldCheck size={22} color="#0f766e" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Corporate Safety & Compliance Auditor Console
            </h1>
            <span className="badge badge-neutral" style={{ background: '#fefce8', color: '#a16207', borderColor: '#fef08a' }}>
              Internal & Regulatory Audit Readiness
            </span>
          </div>
          <p className="card-subtitle">
            Neha Joshi (Lead Auditor) • Monitoring statutory compliance, evidence lockers, and gap closures.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setActiveTab('audit-pack')}
          style={{ gap: 6 }}
        >
          <Sparkles size={15} /> Launch Audit Pack Generator
        </button>
      </div>

      {/* KPI Cards */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 24 }}>
        <div className="stat-card" style={{ borderLeft: '4px solid #0f766e' }}>
          <span className="stat-card-label">Statutory Compliance</span>
          <div className="stat-card-value" style={{ color: '#0f766e' }}>
            89%
          </div>
          <span className="stat-card-desc">FSSAI Schedule 4 & Fire Safety</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #0284c7' }}>
          <span className="stat-card-label">CAPA Awaiting Sign-Off</span>
          <div className="stat-card-value" style={{ color: '#0284c7' }}>
            {awaitingVerif.length}
          </div>
          <span className="stat-card-desc">Remediation evidence submitted</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #dc2626' }}>
          <span className="stat-card-label">Identified Evidence Gaps</span>
          <div className="stat-card-value" style={{ color: '#dc2626' }}>
            {expiredDocs.length + 2}
          </div>
          <span className="stat-card-desc">Must be rectified before audit</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #d97706' }}>
          <span className="stat-card-label">Upcoming Scheduled Audits</span>
          <div className="stat-card-value" style={{ color: '#0f172a' }}>
            2
          </div>
          <span className="stat-card-desc">FSSAI Annual & Fire NOC</span>
        </div>
      </div>

      {/* Auditor Tasks Split */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: 20 }}>
        {/* Scheduled Audits Calendar */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Audit Schedule & Mandates</div>
              <div className="card-subtitle">Upcoming statutory inspections across properties</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              style={{
                padding: 14,
                borderRadius: 8,
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#0f172a' }}>
                  FSSAI Annual Hygiene Rating Audit
                </span>
                <span className="badge badge-warning">Nov 12, 2026</span>
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: 8 }}>
                Location: Green Leaf Restaurant — Indore • Lead Auditor: Dr. R. K. Shrivastava (State FSSAI)
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.72rem', color: '#0f766e', fontWeight: 600 }}>
                  Audit Pack Prepared ✓ (3 Actionable Gaps)
                </span>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setActiveTab('audit-pack')}
                >
                  Review Pack
                </button>
              </div>
            </div>

            <div
              style={{
                padding: 14,
                borderRadius: 8,
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#0f172a' }}>
                  Fire NOC Periodic Life Safety Inspection
                </span>
                <span className="badge badge-neutral">Nov 19, 2026</span>
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: 8 }}>
                Location: Green Leaf Boutique Hotel — Ujjain • Chief Fire Officer Inspection Team
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.72rem', color: '#d97706', fontWeight: 600 }}>
                  Egress Clearances Verified ✓
                </span>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setActiveTab('compliance')}
                >
                  Inspect Egress
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Actionable Findings & Verification Queue */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Auditor Verification Queue</div>
              <div className="card-subtitle">Corrective actions submitted by branch managers awaiting final closure</div>
            </div>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setActiveTab('capa')}
            >
              View All CAPA
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {awaitingVerif.map((c) => (
              <div
                key={c.id}
                onClick={() => setActiveTab('capa')}
                style={{
                  padding: 14,
                  borderRadius: 8,
                  background: '#f0f9ff',
                  border: '1px solid #bae6fd',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#0369a1' }}>
                    {c.code}: {c.title}
                  </span>
                  <span className="badge badge-blue">Ready for Auditor Sign-Off</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#475569', marginTop: 4 }}>
                  Site: {c.locationName} • Owner: {c.assignedOwnerName}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#0c4a6e', marginTop: 6, fontStyle: 'italic' }}>
                  Closure Notes: {c.closureNotes || 'Evidence photo and certificate uploaded.'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
