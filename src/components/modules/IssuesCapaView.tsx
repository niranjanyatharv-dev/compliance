'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  ShieldAlert,
  AlertTriangle,
  Clock,
  CheckCircle,
  FileText,
  User,
  ArrowRight,
  Camera,
  History,
  Check,
  XCircle,
  Plus,
  Filter,
} from 'lucide-react';
import { IssueCapa, Priority } from '@/types';

export default function IssuesCapaView() {
  const {
    capaList,
    currentUser,
    updateCapaContainment,
    submitCapaClosureEvidence,
    verifyAndCloseCapa,
    setIsQuickCreateOpen,
  } = useApp();

  const [selectedCapaId, setSelectedCapaId] = useState<string | null>(capaList[0]?.id || null);
  const [filterSeverity, setFilterSeverity] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  // Active CAPA in drawer/detail
  const selectedCapa = capaList.find((c) => c.id === selectedCapaId) || capaList[0];

  // Forms in detail view
  const [containmentInput, setContainmentInput] = useState('');
  const [closureNotesInput, setClosureNotesInput] = useState('');
  const [simulatedClosurePhoto, setSimulatedClosurePhoto] = useState(false);

  // Status counts
  const openCount = capaList.filter((c) => c.status === 'OPEN').length;
  const inProgressCount = capaList.filter((c) => c.status === 'ACTION_IN_PROGRESS').length;
  const awaitingVerifCount = capaList.filter((c) => c.status === 'AWAITING_VERIFICATION').length;
  const closedCount = capaList.filter((c) => c.status === 'VERIFIED_AND_CLOSED').length;
  const highRiskCount = capaList.filter((c) => c.severity === 'HIGH' || c.severity === 'CRITICAL').length;

  // Filtered list
  const filteredList = capaList.filter((c) => {
    if (filterSeverity !== 'ALL' && c.severity !== filterSeverity) return false;
    if (filterStatus !== 'ALL' && c.status !== filterStatus) return false;
    return true;
  });

  return (
    <div>
      {/* Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldAlert size={22} color="#dc2626" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Issues & Corrective Actions (CAPA)
            </h1>
          </div>
          <p className="card-subtitle">
            8D Root cause analysis, containment tracking, and 2-stage verification workflow.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setIsQuickCreateOpen(true)}
          style={{ gap: 6 }}
        >
          <Plus size={15} /> Log New Issue
        </button>
      </div>

      {/* Metric Cards */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)', marginBottom: 24 }}>
        <div className="stat-card" style={{ borderLeft: '4px solid #dc2626' }}>
          <span className="stat-card-label">Open / Uncontained</span>
          <div className="stat-card-value" style={{ color: '#dc2626' }}>
            {openCount}
          </div>
          <span className="stat-card-desc">Requires immediate quarantine</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #b45309' }}>
          <span className="stat-card-label">Action In Progress</span>
          <div className="stat-card-value" style={{ color: '#b45309' }}>
            {inProgressCount}
          </div>
          <span className="stat-card-desc">Technician / vendor dispatched</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #0284c7' }}>
          <span className="stat-card-label">Awaiting Verification</span>
          <div className="stat-card-value" style={{ color: '#0284c7' }}>
            {awaitingVerifCount}
          </div>
          <span className="stat-card-desc">Evidence uploaded for review</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #16a34a' }}>
          <span className="stat-card-label">Verified & Closed</span>
          <div className="stat-card-value" style={{ color: '#16a34a' }}>
            {closedCount}
          </div>
          <span className="stat-card-desc">Auditor / Manager signed off</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #7c3aed' }}>
          <span className="stat-card-label">High / Critical Risk</span>
          <div className="stat-card-value" style={{ color: '#7c3aed' }}>
            {highRiskCount}
          </div>
          <span className="stat-card-desc">Regulatory exposure priority</span>
        </div>
      </div>

      {/* Split Master-Detail Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: 20 }}>
        {/* Left: CAPA Records List */}
        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#0f172a' }}>
              CAPA Registry ({filteredList.length})
            </span>
            <div style={{ display: 'flex', gap: 6 }}>
              <select
                className="form-select"
                style={{ fontSize: '0.72rem', padding: '3px 8px', width: 'auto' }}
                value={filterSeverity}
                onChange={(e) => setFilterSeverity(e.target.value)}
              >
                <option value="ALL">All Severities</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
              <select
                className="form-select"
                style={{ fontSize: '0.72rem', padding: '3px 8px', width: 'auto' }}
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="ALL">All Statuses</option>
                <option value="OPEN">Open</option>
                <option value="ACTION_IN_PROGRESS">In Progress</option>
                <option value="AWAITING_VERIFICATION">Awaiting Verif</option>
                <option value="VERIFIED_AND_CLOSED">Closed</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 600, overflowY: 'auto' }}>
            {filteredList.map((item) => {
              const isSelected = selectedCapa?.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedCapaId(item.id)}
                  style={{
                    padding: 12,
                    borderRadius: 8,
                    border: isSelected ? '2px solid #0f766e' : '1px solid #e2e8f0',
                    background: isSelected ? '#f0fdfa' : '#ffffff',
                    cursor: 'pointer',
                    transition: 'all 150ms',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0f766e' }}>
                      {item.code}
                    </span>
                    <span
                      className={`badge ${
                        item.severity === 'CRITICAL'
                          ? 'badge-danger'
                          : item.severity === 'HIGH'
                          ? 'badge-warning'
                          : 'badge-neutral'
                      }`}
                      style={{ fontSize: '0.65rem' }}
                    >
                      {item.severity}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#0f172a', marginBottom: 4 }}>
                    {item.title}
                  </div>

                  <div style={{ fontSize: '0.7rem', color: '#64748b', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{item.locationName}</span>
                    <span>Due: {item.dueDate}</span>
                  </div>

                  <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span
                      className={`badge ${
                        item.status === 'VERIFIED_AND_CLOSED'
                          ? 'badge-success'
                          : item.status === 'AWAITING_VERIFICATION'
                          ? 'badge-blue'
                          : item.status === 'ACTION_IN_PROGRESS'
                          ? 'badge-warning'
                          : 'badge-danger'
                      }`}
                      style={{ fontSize: '0.65rem' }}
                    >
                      {item.status.replace(/_/g, ' ')}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: '#475569' }}>
                      Owner: {item.assignedOwnerName}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed CAPA 8D Dossier */}
        {selectedCapa && (
          <div className="card" style={{ padding: 24, overflowY: 'auto', maxHeight: 720 }}>
            {/* Top Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                borderBottom: '1px solid #e2e8f0',
                paddingBottom: 14,
                marginBottom: 16,
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span className="badge badge-neutral" style={{ fontWeight: 700 }}>
                    {selectedCapa.code}
                  </span>
                  <span className="badge badge-warning">{selectedCapa.severity} Severity</span>
                  <span className="badge badge-blue">Source: {selectedCapa.sourceReference}</span>
                </div>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a' }}>
                  {selectedCapa.title}
                </h2>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 2 }}>
                  Location: {selectedCapa.locationName} • Reported by: {selectedCapa.reportedByName} on{' '}
                  {new Date(selectedCapa.createdAt).toLocaleDateString()}
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span
                  className={`badge ${
                    selectedCapa.status === 'VERIFIED_AND_CLOSED'
                      ? 'badge-success'
                      : selectedCapa.status === 'AWAITING_VERIFICATION'
                      ? 'badge-blue'
                      : 'badge-danger'
                  }`}
                  style={{ fontSize: '0.75rem', padding: '4px 10px' }}
                >
                  {selectedCapa.status.replace(/_/g, ' ')}
                </span>
                <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: 4 }}>
                  Assigned Owner: <strong>{selectedCapa.assignedOwnerName}</strong>
                </div>
              </div>
            </div>

            {/* 6-Stage Visual Workflow Stepper */}
            <div
              style={{
                background: '#f8fafc',
                borderRadius: 8,
                padding: '10px 14px',
                marginBottom: 20,
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.7rem',
              }}
            >
              {[
                { stage: 'OPEN', label: '1. Finding Created' },
                { stage: 'ACTION_IN_PROGRESS', label: '2. Containment' },
                { stage: 'EVIDENCE_SUBMITTED', label: '3. Evidence Upload' },
                { stage: 'AWAITING_VERIFICATION', label: '4. Manager Review' },
                { stage: 'VERIFIED_AND_CLOSED', label: '5. Signed & Closed' },
              ].map((step, idx) => {
                const isCurrentOrPassed =
                  (selectedCapa.status === 'OPEN' && idx === 0) ||
                  (selectedCapa.status === 'ACTION_IN_PROGRESS' && idx <= 1) ||
                  (selectedCapa.status === 'EVIDENCE_SUBMITTED' && idx <= 2) ||
                  (selectedCapa.status === 'AWAITING_VERIFICATION' && idx <= 3) ||
                  (selectedCapa.status === 'VERIFIED_AND_CLOSED');

                return (
                  <div
                    key={step.stage}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      fontWeight: isCurrentOrPassed ? 700 : 400,
                      color: isCurrentOrPassed ? '#0f766e' : '#94a3b8',
                    }}
                  >
                    {isCurrentOrPassed ? <CheckCircle size={13} color="#0f766e" /> : <span>○</span>}
                    <span>{step.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Finding Description & Initial Photo */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>
                1. Observation & Non-Conformance Description
              </div>
              <p style={{ fontSize: '0.8rem', color: '#334155', lineHeight: 1.45 }}>
                {selectedCapa.findingDescription}
              </p>
            </div>

            {/* Immediate Containment Action */}
            <div
              style={{
                background: '#fffbeb',
                border: '1px solid #fde68a',
                borderRadius: 8,
                padding: 14,
                marginBottom: 18,
              }}
            >
              <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#92400e', marginBottom: 4 }}>
                2. Immediate Containment Action (First 24 Hours)
              </div>
              <p style={{ fontSize: '0.8rem', color: '#78350f', lineHeight: 1.45 }}>
                {selectedCapa.immediateContainment || 'No containment recorded yet.'}
              </p>

              {selectedCapa.status === 'OPEN' && (
                <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter immediate floor containment (e.g. food relocated to walk-in chiller)..."
                    value={containmentInput}
                    onChange={(e) => setContainmentInput(e.target.value)}
                  />
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      if (containmentInput) {
                        updateCapaContainment(selectedCapa.id, containmentInput);
                        setContainmentInput('');
                      }
                    }}
                  >
                    Save Containment
                  </button>
                </div>
              )}
            </div>

            {/* Root Cause Analysis (5-Whys) & Preventive Plan */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 18 }}>
              <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>
                  3. Root Cause Analysis (5-Whys / 8D)
                </div>
                <p style={{ fontSize: '0.78rem', color: '#475569', lineHeight: 1.4 }}>
                  {selectedCapa.rootCauseAnalysis || 'Investigation in progress by facility engineering.'}
                </p>
              </div>

              <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>
                  4. Permanent Preventive Action
                </div>
                <p style={{ fontSize: '0.78rem', color: '#475569', lineHeight: 1.4 }}>
                  {selectedCapa.preventiveAction || 'SOP adjustment and recurring checklist update.'}
                </p>
              </div>
            </div>

            {/* Remediation Evidence Upload & 2-Tier Managerial Sign-off */}
            <div
              style={{
                background: selectedCapa.status === 'VERIFIED_AND_CLOSED' ? '#f0fdf4' : '#f8fafc',
                border: `1px solid ${selectedCapa.status === 'VERIFIED_AND_CLOSED' ? '#bbf7d0' : '#e2e8f0'}`,
                borderRadius: 8,
                padding: 16,
                marginBottom: 18,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#0f172a' }}>
                  5. Resolution Evidence & Two-Tier Verification
                </div>
                {selectedCapa.status === 'VERIFIED_AND_CLOSED' && (
                  <span className="badge badge-success">Closed & Audited</span>
                )}
              </div>

              {selectedCapa.status === 'ACTION_IN_PROGRESS' && (
                <div>
                  <div style={{ fontSize: '0.78rem', color: '#475569', marginBottom: 10 }}>
                    Staff / technician has repaired the non-conformance. Upload proof photo and resolution notes for manager review:
                  </div>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
                    <button
                      type="button"
                      className={`btn ${simulatedClosurePhoto ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                      onClick={() => setSimulatedClosurePhoto(true)}
                    >
                      <Camera size={14} /> {simulatedClosurePhoto ? 'Photo Attached ✓' : 'Upload Repair Photo'}
                    </button>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Drive belt replaced; unit tested at 3.2°C for 30 minutes..."
                      value={closureNotesInput}
                      onChange={(e) => setClosureNotesInput(e.target.value)}
                    />
                  </div>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      submitCapaClosureEvidence(
                        selectedCapa.id,
                        '/evidence/repaired-proof.jpg',
                        closureNotesInput || 'Repair verified; running at correct parameters.'
                      );
                      setClosureNotesInput('');
                    }}
                  >
                    Submit for Manager Verification
                  </button>
                </div>
              )}

              {selectedCapa.status === 'AWAITING_VERIFICATION' && (
                <div>
                  <div style={{ fontSize: '0.78rem', color: '#1e40af', marginBottom: 8 }}>
                    <strong>Evidence Submitted:</strong> {selectedCapa.closureNotes || 'Repair complete. Evidence photo attached.'}
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => verifyAndCloseCapa(selectedCapa.id, currentUser.name)}
                      style={{ gap: 6 }}
                    >
                      <Check size={14} /> Verify & Formally Close CAPA
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => alert('Evidence rejected: Returned to location manager for additional thermal testing logs.')}
                    >
                      Reject Evidence (Return)
                    </button>
                  </div>
                </div>
              )}

              {selectedCapa.status === 'VERIFIED_AND_CLOSED' && (
                <div style={{ fontSize: '0.78rem', color: '#166534' }}>
                  Verified on-site by <strong>{selectedCapa.verifiedByName}</strong> on{' '}
                  {new Date(selectedCapa.verifiedAt || Date.now()).toLocaleDateString()}. Sealed in immutable audit pack.
                </div>
              )}
            </div>

            {/* Audit History Log */}
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <History size={14} /> Audit Trail & Approval History
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {selectedCapa.history.map((hist, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '6px 10px',
                      background: '#f8fafc',
                      borderRadius: 6,
                      fontSize: '0.72rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      color: '#475569',
                    }}
                  >
                    <span>
                      <strong>{hist.actor}:</strong> {hist.action} {hist.notes ? `(${hist.notes})` : ''}
                    </span>
                    <span style={{ color: '#94a3b8' }}>
                      {new Date(hist.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
