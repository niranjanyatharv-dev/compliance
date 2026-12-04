'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { FileCode, CheckCircle, Plus, Eye, Clock, ShieldCheck, Check, Layers } from 'lucide-react';

export default function IndustryTemplatesView() {
  const [selectedIndustry, setSelectedIndustry] = useState<'RESTAURANT' | 'HOTEL' | 'CLOUD_KITCHEN'>('RESTAURANT');

  const templates = [
    {
      id: 'tmpl-rest-01',
      title: 'FSSAI Full Dining Restaurant Master Protocol',
      industry: 'RESTAURANT',
      version: 'v3.2',
      checksCount: 24,
      frequency: 'Daily (Morning & Evening Shifts)',
      modules: ['Cold Chain (2°C–5°C)', 'Oil TPM (<25%)', 'Personal Hygiene', 'Pest Exclusion', 'Sanitization'],
      status: 'PUBLISHED',
    },
    {
      id: 'tmpl-hotel-01',
      title: 'Boutique Hotel & Guest House Safety & Egress Standards',
      industry: 'HOTEL',
      version: 'v2.4',
      checksCount: 32,
      frequency: 'Weekly & Monthly',
      modules: ['Fire Egress NBC Part 4', 'Housekeeping Deep Clean', 'Cooling Tower Legionella', 'Chlorine Residual'],
      status: 'PUBLISHED',
    },
    {
      id: 'tmpl-cloud-01',
      title: 'Cloud Kitchen & Delivery-Only Hygiene Pack',
      industry: 'CLOUD_KITCHEN',
      version: 'v1.8',
      checksCount: 16,
      frequency: 'Daily In-Shift',
      modules: ['Food Dispatch Tamper Seals', 'Courier Handwash Protocol', 'Hot Holding (>65°C)', 'Pest Gel Baiting'],
      status: 'PUBLISHED',
    },
  ];

  const filteredTemplates = templates.filter((t) => t.industry === selectedIndustry);

  return (
    <div>
      {/* Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FileCode size={22} color="#0f766e" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Standard Compliance & Safety Templates
            </h1>
          </div>
          <p className="card-subtitle">
            Pre-configured regulatory templates for FSSAI restaurants, cloud kitchens, and boutique hotels.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => alert('New Template Builder: Create custom compliance checklist templates.')}
          style={{ gap: 6 }}
        >
          <Plus size={15} /> Create Custom Template
        </button>
      </div>

      {/* Industry Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {[
          { id: 'RESTAURANT', label: 'Restaurants & Dining' },
          { id: 'HOTEL', label: 'Boutique Hotels & Lodging' },
          { id: 'CLOUD_KITCHEN', label: 'Cafés & Cloud Kitchens' },
        ].map((ind) => (
          <button
            key={ind.id}
            onClick={() => setSelectedIndustry(ind.id as any)}
            className={`btn ${selectedIndustry === ind.id ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          >
            {ind.label}
          </button>
        ))}
      </div>

      {/* Templates List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
        {filteredTemplates.map((t) => (
          <div key={t.id} className="card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <span className="badge badge-neutral" style={{ fontWeight: 700 }}>
                {t.version}
              </span>
              <span className="badge badge-success">Official Standard</span>
            </div>

            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>
              {t.title}
            </h3>
            <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: 14 }}>
              Frequency: {t.frequency} • Total Checks: {t.checksCount}
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 8 }}>
                Included Checklist Modules:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {t.modules.map((m, i) => (
                  <span key={i} className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>
                    <Check size={11} color="#0f766e" style={{ marginRight: 2 }} /> {m}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => alert(`Previewing all questions in ${t.title}`)}
                style={{ flex: 1, gap: 4 }}
              >
                <Eye size={13} /> Preview Questions
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => alert(`Template ${t.title} applied to active location.`)}
                style={{ flex: 1 }}
              >
                Apply to Location
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
