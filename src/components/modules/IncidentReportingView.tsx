'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { AlertOctagon, Plus, Camera, AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react';
import { IncidentReport, IncidentSeverity } from '@/types';

export default function IncidentReportingView() {
  const { incidents, reportIncident, locations, setIsQuickCreateOpen } = useApp();

  const [activeTabSub, setActiveTabSub] = useState<'all' | 'hazard' | 'injury' | 'contamination'>('all');

  const filtered = incidents.filter((inc) => {
    if (activeTabSub === 'hazard' && inc.incidentType !== 'SAFETY_HAZARD') return false;
    if (activeTabSub === 'injury' && inc.incidentType !== 'WORKPLACE_INJURY') return false;
    if (activeTabSub === 'contamination' && inc.incidentType !== 'FOOD_CONTAMINATION') return false;
    return true;
  });

  return (
    <div>
      {/* Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <AlertOctagon size={22} color="#dc2626" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Incident & Hazard Reporting Log
            </h1>
          </div>
          <p className="card-subtitle">
            Rapid reporting for slips, trips, oil splatters, gas leaks, and food safety near-misses.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setIsQuickCreateOpen(true)}
          style={{ gap: 6 }}
        >
          <Plus size={15} /> Report New Incident
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button
          className={`btn ${activeTabSub === 'all' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveTabSub('all')}
        >
          All Incidents ({incidents.length})
        </button>
        <button
          className={`btn ${activeTabSub === 'hazard' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveTabSub('hazard')}
        >
          Safety Hazards
        </button>
        <button
          className={`btn ${activeTabSub === 'injury' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveTabSub('injury')}
        >
          Injuries & Near-Misses
        </button>
        <button
          className={`btn ${activeTabSub === 'contamination' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveTabSub('contamination')}
        >
          Food Contamination Risks
        </button>
      </div>

      {/* Incident Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {filtered.map((inc) => (
          <div key={inc.id} className="card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
              <div>
                <span className="badge badge-neutral" style={{ fontWeight: 700, marginBottom: 4 }}>
                  {inc.code}
                </span>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a' }}>
                  {inc.title}
                </div>
              </div>
              <span
                className={`badge ${
                  inc.severity === 'CRITICAL' || inc.severity === 'SERIOUS'
                    ? 'badge-danger'
                    : 'badge-warning'
                }`}
              >
                {inc.severity}
              </span>
            </div>

            <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: 10 }}>
              Location: {inc.locationName} • Reported by: {inc.reportedByName} • {new Date(inc.occurredAt).toLocaleDateString()}
            </div>

            <div style={{ fontSize: '0.8rem', color: '#334155', lineHeight: 1.45, marginBottom: 12 }}>
              <strong>Description:</strong> {inc.description}
            </div>

            <div style={{ background: '#f8fafc', padding: 10, borderRadius: 6, border: '1px solid #e2e8f0', fontSize: '0.75rem', color: '#475569', marginBottom: 12 }}>
              <strong>Immediate Containment:</strong> {inc.immediateActionTaken}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                className={`badge ${
                  inc.status === 'CLOSED'
                    ? 'badge-success'
                    : inc.status === 'CAPA_DISPATCHED'
                    ? 'badge-warning'
                    : 'badge-neutral'
                }`}
              >
                {inc.status.replace(/_/g, ' ')}
              </span>

              {inc.linkedCapaId ? (
                <span style={{ fontSize: '0.72rem', color: '#0f766e', fontWeight: 600 }}>
                  Linked to CAPA: {inc.linkedCapaId}
                </span>
              ) : (
                <span style={{ fontSize: '0.72rem', color: '#16a34a', fontWeight: 600 }}>
                  Contained on Floor ✓
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
