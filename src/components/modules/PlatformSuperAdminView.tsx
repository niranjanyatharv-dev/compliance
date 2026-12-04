'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Server,
  Layers,
  ShieldCheck,
  Activity,
  AlertTriangle,
  Building,
  Users,
  CheckCircle,
  Clock,
  Plus,
  Lock,
} from 'lucide-react';

export default function PlatformSuperAdminView() {
  const [tenants, setTenants] = useState([
    {
      id: 'org-green-leaf',
      name: 'Green Leaf Hospitality',
      industry: 'Restaurant & Boutique Hotel',
      city: 'Indore, MP',
      locations: 3,
      plan: 'Growth (Annual)',
      mrr: '₹14,500/mo',
      status: 'ACTIVE',
      lastActive: 'Just now',
    },
    {
      id: 'org-malwa-bites',
      name: 'Malwa Cloud Kitchens Ltd',
      industry: 'Cloud Kitchen (6 Outlets)',
      city: 'Bhopal, MP',
      locations: 6,
      plan: 'Growth (Annual)',
      mrr: '₹28,000/mo',
      status: 'ACTIVE',
      lastActive: '14 mins ago',
    },
    {
      id: 'org-narmada-resort',
      name: 'Narmada Heritage Retreat',
      industry: 'Boutique Resort (60 Rooms)',
      city: 'Maheshwar, MP',
      locations: 1,
      plan: 'Starter (Trial)',
      mrr: '₹0 (Trial - 9 days left)',
      status: 'TRIAL',
      lastActive: '2 hours ago',
    },
  ]);

  const toggleTenantStatus = (id: string) => {
    setTenants((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE' }
          : t
      )
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Server size={22} color="#7c3aed" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Platform Super Admin Control Center
            </h1>
            <span className="badge badge-neutral" style={{ background: '#ede9fe', color: '#6d28d9', borderColor: '#ddd6fe' }}>
              Multi-Tenant Cloud Control
            </span>
          </div>
          <p className="card-subtitle">
            Global SaaS tenant telemetry, subscription billing, background worker queues, and template versioning.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => alert('New Tenant Provisioning: Creates isolated organization database schema with default FSSAI templates.')}
          style={{ background: '#6d28d9', gap: 6 }}
        >
          <Plus size={15} /> Provision New Organisation
        </button>
      </div>

      {/* SaaS Top Metrics */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)', marginBottom: 24 }}>
        <div className="stat-card" style={{ borderLeft: '4px solid #6d28d9' }}>
          <span className="stat-card-label">Total Organisations</span>
          <div className="stat-card-value" style={{ color: '#6d28d9' }}>
            18
          </div>
          <span className="stat-card-desc">15 Active • 3 In Trial</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #0f766e' }}>
          <span className="stat-card-label">Active Locations (Sites)</span>
          <div className="stat-card-value" style={{ color: '#0f766e' }}>
            47
          </div>
          <span className="stat-card-desc">Restaurants, hotels & cloud kitchens</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #0284c7' }}>
          <span className="stat-card-label">Platform Active MRR</span>
          <div className="stat-card-value" style={{ color: '#0284c7' }}>
            ₹2.45L
          </div>
          <span className="stat-card-desc">+18% growth this month</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #16a34a' }}>
          <span className="stat-card-label">Worker Queues / Sync</span>
          <div className="stat-card-value" style={{ color: '#16a34a' }}>
            100%
          </div>
          <span className="stat-card-desc">0 failed background sync jobs</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #dc2626' }}>
          <span className="stat-card-label">Pending Support</span>
          <div className="stat-card-value" style={{ color: '#0f172a' }}>
            2
          </div>
          <span className="stat-card-desc">Avg response time: 8 mins</span>
        </div>
      </div>

      {/* Customer Data Privacy Guardrail Notice */}
      <div
        style={{
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: 8,
          padding: 12,
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          fontSize: '0.75rem',
          color: '#475569',
        }}
      >
        <Lock size={16} color="#6d28d9" style={{ flexShrink: 0 }} />
        <div>
          <strong>Customer Data Privacy Guardrail:</strong> Super admins have zero unrestricted access to customer documents or inspection evidence by default. Any temporary emergency support access generates an immutable audit record visible to the tenant owner.
        </div>
      </div>

      {/* Tenant Directory Table */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Tenant Organisations Directory</div>
            <div className="card-subtitle">Manage SaaS subscriptions, isolation boundaries, and status</div>
          </div>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Organisation Name</th>
                <th>Industry Type</th>
                <th>Base City</th>
                <th>Active Sites</th>
                <th>Subscription Plan</th>
                <th>MRR</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tenants.map((ten) => (
                <tr key={ten.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: '#0f172a' }}>{ten.name}</div>
                    <div style={{ fontSize: '0.7rem', color: '#64748b' }}>ID: {ten.id}</div>
                  </td>
                  <td style={{ fontSize: '0.75rem' }}>{ten.industry}</td>
                  <td style={{ fontSize: '0.75rem' }}>{ten.city}</td>
                  <td style={{ fontSize: '0.75rem', fontWeight: 600 }}>{ten.locations} sites</td>
                  <td>
                    <span className="badge badge-neutral">{ten.plan}</span>
                  </td>
                  <td style={{ fontSize: '0.75rem', fontWeight: 600, color: '#0f766e' }}>{ten.mrr}</td>
                  <td>
                    <span
                      className={`badge ${
                        ten.status === 'ACTIVE'
                          ? 'badge-success'
                          : ten.status === 'TRIAL'
                          ? 'badge-warning'
                          : 'badge-danger'
                      }`}
                    >
                      {ten.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => toggleTenantStatus(ten.id)}
                      >
                        {ten.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => alert(`Reviewing background telemetry for tenant ${ten.name}`)}
                      >
                        Logs
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
