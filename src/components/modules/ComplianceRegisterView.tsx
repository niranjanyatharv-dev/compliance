'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  ShieldCheck,
  Search,
  Filter,
  CheckCircle,
  AlertTriangle,
  Clock,
  FileText,
  Building,
  User,
  Plus,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import { INITIAL_COMPLIANCE_REQUIREMENTS } from '@/data/seedData';
import { ComplianceRequirement } from '@/types';

export default function ComplianceRegisterView() {
  const { locations, tasks, documents, setActiveTab } = useApp();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedReq, setSelectedReq] = useState<ComplianceRequirement | null>(
    INITIAL_COMPLIANCE_REQUIREMENTS[0]
  );
  const [activeTabSub, setActiveTabSub] = useState<'overview' | 'tasks' | 'evidence' | 'docs' | 'history'>('overview');

  const requirements = INITIAL_COMPLIANCE_REQUIREMENTS;

  const filtered = requirements.filter((r) => {
    if (selectedCategory !== 'ALL' && r.category !== selectedCategory) return false;
    if (
      search &&
      !r.title.toLowerCase().includes(search.toLowerCase()) &&
      !r.code.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <div>
      {/* Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldCheck size={22} color="#0f766e" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Master Compliance Register
            </h1>
          </div>
          <p className="card-subtitle">
            Statutory legal standards, frequency mandates, and live evidence verification status.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setActiveTab('audit-pack')}
          style={{ gap: 6 }}
        >
          Audit Pack Readiness
        </button>
      </div>

      {/* Filters Bar */}
      <div
        className="card"
        style={{
          padding: '12px 18px',
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
          <Search size={16} color="#64748b" />
          <input
            type="text"
            className="form-input"
            placeholder="Search by statutory reference, regulation code or title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ maxWidth: 360 }}
          />
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ fontSize: '0.8rem', padding: '6px 10px', width: 'auto' }}
          >
            <option value="ALL">All Statutory Categories</option>
            <option value="FOOD_SAFETY">FSSAI Food Safety</option>
            <option value="FIRE_SAFETY">NBC Fire & Life Safety</option>
            <option value="WATER_QUALITY">Water Potability (IS 10500)</option>
            <option value="PEST_CONTROL">Municipal Pest Control</option>
            <option value="STAFF_TRAINING">Staff Health & FoSTaC</option>
            <option value="HOTEL_HOUSEKEEPING">Hotel Housekeeping & Legionella</option>
          </select>
        </div>
      </div>

      {/* Grid: Master Table + Detail Drawer */}
      <div style={{ display: 'grid', gridTemplateColumns: selectedReq ? '1.5fr 1fr' : '1fr', gap: 20 }}>
        {/* Table */}
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Requirement & Standard</th>
                <th>Category</th>
                <th>Frequency</th>
                <th>Responsible Role</th>
                <th>Next Due</th>
                <th>Evidence Status</th>
                <th>Compliance</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((req) => {
                const isSelected = selectedReq?.id === req.id;
                return (
                  <tr
                    key={req.id}
                    onClick={() => setSelectedReq(req)}
                    style={{
                      background: isSelected ? '#f0fdfa' : 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    <td>
                      <div style={{ fontWeight: 600, color: '#0f172a' }}>{req.title}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                        {req.code} • {req.standardReference}
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-neutral" style={{ fontSize: '0.65rem' }}>
                        {req.category.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-neutral">{req.frequency}</span>
                    </td>
                    <td style={{ fontSize: '0.75rem' }}>{req.ownerName}</td>
                    <td style={{ fontSize: '0.75rem' }}>{req.nextDueDate}</td>
                    <td>
                      <span
                        className={`badge ${
                          req.evidenceStatus === 'VERIFIED'
                            ? 'badge-success'
                            : req.evidenceStatus === 'PENDING_UPLOAD'
                            ? 'badge-warning'
                            : 'badge-danger'
                        }`}
                      >
                        {req.evidenceStatus.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          req.complianceStatus === 'COMPLIANT'
                            ? 'badge-success'
                            : req.complianceStatus === 'NEEDS_ATTENTION'
                            ? 'badge-warning'
                            : 'badge-danger'
                        }`}
                      >
                        {req.complianceStatus.replace(/_/g, ' ')}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Detail Panel */}
        {selectedReq && (
          <div className="card" style={{ padding: 22 }}>
            <div style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: 14, marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <span className="badge badge-neutral" style={{ fontWeight: 700 }}>
                  {selectedReq.code}
                </span>
                <span className="badge badge-warning">{selectedReq.riskLevel} Risk</span>
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>
                {selectedReq.title}
              </h3>
              <div style={{ fontSize: '0.75rem', color: '#0f766e', fontWeight: 600, marginTop: 4 }}>
                {selectedReq.standardReference}
              </div>
            </div>

            {/* Sub Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', marginBottom: 14, gap: 12 }}>
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'tasks', label: 'Linked Tasks' },
                { id: 'evidence', label: 'Evidence Policy' },
                { id: 'history', label: 'Audit History' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTabSub(tab.id as any)}
                  style={{
                    padding: '6px 0',
                    fontSize: '0.78rem',
                    fontWeight: activeTabSub === tab.id ? 700 : 500,
                    color: activeTabSub === tab.id ? '#0f766e' : '#64748b',
                    borderBottom: activeTabSub === tab.id ? '2px solid #0f766e' : 'none',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Sub Tab Content */}
            {activeTabSub === 'overview' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.8rem' }}>
                <div>
                  <span style={{ color: '#64748b', display: 'block', marginBottom: 2 }}>Regulatory Scope:</span>
                  <p style={{ color: '#334155', lineHeight: 1.4 }}>{selectedReq.description}</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <div>
                    <span style={{ color: '#64748b' }}>Frequency:</span>
                    <div style={{ fontWeight: 600 }}>{selectedReq.frequency}</div>
                  </div>
                  <div>
                    <span style={{ color: '#64748b' }}>Responsible Owner:</span>
                    <div style={{ fontWeight: 600 }}>{selectedReq.ownerName}</div>
                  </div>
                  <div>
                    <span style={{ color: '#64748b' }}>Applicability:</span>
                    <div style={{ fontWeight: 600 }}>All 3 Locations</div>
                  </div>
                  <div>
                    <span style={{ color: '#64748b' }}>Next Due Date:</span>
                    <div style={{ fontWeight: 600 }}>{selectedReq.nextDueDate}</div>
                  </div>
                </div>
              </div>
            )}

            {activeTabSub === 'tasks' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
                  Recurring shift tasks scheduled against this regulation:
                </div>
                {tasks
                  .filter((t) => t.requirementId === selectedReq.id)
                  .map((t) => (
                    <div
                      key={t.id}
                      style={{
                        padding: 10,
                        background: '#f8fafc',
                        borderRadius: 6,
                        border: '1px solid #e2e8f0',
                        fontSize: '0.78rem',
                      }}
                    >
                      <div style={{ fontWeight: 600, color: '#0f172a' }}>{t.title}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b', marginTop: 2 }}>
                        Assigned: {t.assignedToName} • Frequency: {t.frequency}
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {activeTabSub === 'evidence' && (
              <div style={{ fontSize: '0.8rem' }}>
                <div style={{ fontWeight: 600, marginBottom: 4 }}>Mandatory Evidence Format:</div>
                <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #e2e8f0', color: '#334155' }}>
                  {selectedReq.mandatoryEvidenceType}
                </div>
                <div style={{ marginTop: 12, fontSize: '0.75rem', color: '#64748b' }}>
                  Evidence uploaded for this requirement is automatically included in the Flagship Audit Pack generation engine.
                </div>
              </div>
            )}

            {activeTabSub === 'history' && (
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                <div style={{ padding: '8px 0', borderBottom: '1px solid #e2e8f0' }}>
                  <strong>Oct 28, 2026:</strong> Verification logged during morning kitchen shift check.
                </div>
                <div style={{ padding: '8px 0', borderBottom: '1px solid #e2e8f0' }}>
                  <strong>Sep 28, 2026:</strong> Monthly review completed with zero non-conformances.
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
