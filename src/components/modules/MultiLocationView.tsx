'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Building,
  Plus,
  MapPin,
  Users,
  ShieldCheck,
  CheckCircle,
  AlertTriangle,
  Clock,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';

export default function MultiLocationView() {
  const { locations, tasks, documents, capaList, setCurrentLocationId, setActiveTab } = useApp();

  return (
    <div>
      {/* Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Building size={22} color="#0f766e" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Multi-Location Group Management
            </h1>
          </div>
          <p className="card-subtitle">
            Centralized compliance monitoring across Green Leaf restaurants, cafés, and boutique hotels.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => alert('New Site Provisioning Wizard: Setup a new branch or cloud kitchen location.')}
          style={{ gap: 6 }}
        >
          <Plus size={15} /> Add New Location
        </button>
      </div>

      {/* Location Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 24 }}>
        {locations.map((loc) => {
          const locTasks = tasks.filter((t) => t.locationId === loc.id);
          const locOverdue = locTasks.filter((t) => t.status === 'OVERDUE').length;
          const locDocs = documents.filter((d) => d.locationId === loc.id && (d.status === 'EXPIRING_SOON' || d.status === 'EXPIRED')).length;
          const locCapa = capaList.filter((c) => c.locationId === loc.id && c.status !== 'VERIFIED_AND_CLOSED').length;
          const readiness = loc.id === 'loc-indore' ? 88 : loc.id === 'loc-ujjain' ? 92 : 82;

          return (
            <div key={loc.id} className="card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <span className="badge badge-neutral" style={{ fontSize: '0.65rem' }}>
                  {loc.type}
                </span>
                <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>
                  Readiness: {readiness}%
                </span>
              </div>

              <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>
                {loc.name}
              </h2>
              <div style={{ fontSize: '0.75rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: 4, marginBottom: 14 }}>
                <MapPin size={13} color="#0f766e" /> {loc.address}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: '10px 0', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0', marginBottom: 14, fontSize: '0.75rem' }}>
                <div>
                  <span style={{ color: '#64748b' }}>General Manager:</span>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>{loc.managerName}</div>
                </div>
                <div>
                  <span style={{ color: '#64748b' }}>Active Staff:</span>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>{loc.activeEmployees} employees</div>
                </div>
                <div>
                  <span style={{ color: '#64748b' }}>FSSAI License:</span>
                  <div style={{ fontWeight: 600, color: '#0f172a', fontFamily: 'monospace' }}>{loc.fssaiNumber}</div>
                </div>
                <div>
                  <span style={{ color: '#64748b' }}>Fire Safety NOC:</span>
                  <div style={{ fontWeight: 600, color: '#0f172a', fontFamily: 'monospace' }}>{loc.fireNocNumber}</div>
                </div>
              </div>

              {/* Status Badges */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                  <span style={{ color: '#64748b' }}>Overdue Shift Tasks:</span>
                  <span className={`badge ${locOverdue > 0 ? 'badge-danger' : 'badge-success'}`}>
                    {locOverdue} Overdue
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                  <span style={{ color: '#64748b' }}>Expiring Certs / Lab Tests:</span>
                  <span className={`badge ${locDocs > 0 ? 'badge-warning' : 'badge-success'}`}>
                    {locDocs} Pending
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                  <span style={{ color: '#64748b' }}>Open High-Risk CAPA:</span>
                  <span className={`badge ${locCapa > 0 ? 'badge-danger' : 'badge-success'}`}>
                    {locCapa} Active
                  </span>
                </div>
              </div>

              <button
                className="btn btn-primary"
                onClick={() => {
                  setCurrentLocationId(loc.id);
                  setActiveTab('dashboard');
                }}
                style={{ width: '100%', gap: 6, fontSize: '0.8rem' }}
              >
                Enter Site Operations <ArrowRight size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
