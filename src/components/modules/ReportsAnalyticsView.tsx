'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  BarChart3,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  Download,
  Calendar,
  Filter,
} from 'lucide-react';

export default function ReportsAnalyticsView() {
  const { locations, tasks, inspections, capaList, documents } = useApp();

  return (
    <div>
      {/* Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BarChart3 size={22} color="#0f766e" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Operational Reports & Compliance Analytics
            </h1>
          </div>
          <p className="card-subtitle">
            Actionable shift metrics: CAPA turnaround speed, inspection failure root causes, and license renewal velocity.
          </p>
        </div>

        <button
          className="btn btn-secondary"
          onClick={() => alert('Exporting monthly compliance CSV dataset.')}
          style={{ gap: 6 }}
        >
          <Download size={15} /> Export CSV Report
        </button>
      </div>

      {/* Operational KPI Grid */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 24 }}>
        <div className="stat-card" style={{ borderLeft: '4px solid #0f766e' }}>
          <span className="stat-card-label">Avg CAPA Resolution Time</span>
          <div className="stat-card-value" style={{ color: '#0f766e' }}>
            18.2 hrs
          </div>
          <span className="stat-card-desc">Target: Under 24 hrs for high-risk items</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #16a34a' }}>
          <span className="stat-card-label">Shift Inspection Pass Rate</span>
          <div className="stat-card-value" style={{ color: '#16a34a' }}>
            91.4%
          </div>
          <span className="stat-card-desc">Across 112 morning & evening shifts</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #0284c7' }}>
          <span className="stat-card-label">Evidence Freshness Index</span>
          <div className="stat-card-value" style={{ color: '#0284c7' }}>
            94%
          </div>
          <span className="stat-card-desc">Telemetry logs & lab tests within validity</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #d97706' }}>
          <span className="stat-card-label">First-Time Resolution Rate</span>
          <div className="stat-card-value" style={{ color: '#d97706' }}>
            88%
          </div>
          <span className="stat-card-desc">Corrective actions approved without rejection</span>
        </div>
      </div>

      {/* Analytics Breakdown Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Inspection Failure Categories Breakdown */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Top Inspection Failure Root Causes</div>
              <div className="card-subtitle">Where non-conformances happen most frequently</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { label: 'Refrigeration Chiller Temp Excursions (>5°C)', count: 6, pct: 42, color: '#dc2626' },
              { label: 'Deep Clean / Floor Degreaser Incompletion', count: 4, pct: 28, color: '#f59e0b' },
              { label: 'Staff Missing Hairnet / Beard Snood in Prep', count: 3, pct: 21, color: '#0284c7' },
              { label: 'Emergency Exit Door Signage Illumination Fault', count: 1, pct: 9, color: '#64748b' },
            ].map((item, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, color: '#0f172a' }}>{item.label}</span>
                  <span style={{ color: '#64748b' }}>{item.count} occurrences ({item.pct}%)</span>
                </div>
                <div style={{ width: '100%', height: 8, background: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ width: `${item.pct}%`, height: '100%', background: item.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Location Comparison Performance Matrix */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Site Operational Scorecards</div>
              <div className="card-subtitle">Cross-location risk and completion benchmarking</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {locations.map((loc) => {
              const score = loc.id === 'loc-indore' ? 88 : loc.id === 'loc-ujjain' ? 92 : 82;
              return (
                <div key={loc.id} style={{ padding: 12, borderRadius: 8, background: '#f8fafc', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.84rem', color: '#0f172a' }}>{loc.name}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Manager: {loc.managerName}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: '1rem', color: '#0f766e' }}>{score}%</div>
                      <div style={{ fontSize: '0.68rem', color: '#64748b' }}>Readiness Score</div>
                    </div>
                  </div>
                  <div style={{ width: '100%', height: 6, background: '#e2e8f0', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ width: `${score}%`, height: '100%', background: '#0f766e' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
