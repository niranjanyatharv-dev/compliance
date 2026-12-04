'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  X,
  Building,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Check,
  Users,
} from 'lucide-react';

export default function OnboardingWizardModal() {
  const { isOnboardingOpen, setIsOnboardingOpen, setActiveTab } = useApp();

  const [step, setStep] = useState(1);
  const [businessName, setBusinessName] = useState('Spice Route Dine & Suites');
  const [industry, setIndustry] = useState('RESTAURANT_AND_HOTEL');
  const [state, setState] = useState('Madhya Pradesh');
  const [city, setCity] = useState('Indore');
  const [outlets, setOutlets] = useState('2');
  const [employees, setEmployees] = useState('28');

  // Selected areas
  const [complianceAreas, setComplianceAreas] = useState({
    foodSafety: true,
    fireSafety: true,
    hygiene: true,
    pestControl: true,
    waterQuality: true,
    staffTraining: true,
    licenses: true,
    hotelHousekeeping: true,
  });

  if (!isOnboardingOpen) return null;

  const handleFinish = () => {
    setIsOnboardingOpen(false);
    setActiveTab('dashboard');
  };

  return (
    <div className="modal-overlay" onClick={() => setIsOnboardingOpen(false)}>
      <div className="modal-content modal-lg" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 720 }}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a' }}>
              Welcome to Always Audit Ready — Setup Wizard
            </div>
            <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
              Step {step} of 7: Guided Hospitality Onboarding
            </div>
          </div>
          <button onClick={() => setIsOnboardingOpen(false)} style={{ color: '#94a3b8' }}>
            <X size={18} />
          </button>
        </div>

        {/* Progress Bar */}
        <div style={{ height: 4, background: '#e2e8f0', width: '100%' }}>
          <div
            style={{
              height: '100%',
              width: `${(step / 7) * 100}%`,
              background: '#0f766e',
              transition: 'width 200ms ease',
            }}
          />
        </div>

        {/* Body */}
        <div className="modal-body" style={{ padding: 24, minHeight: 340 }}>
          {step === 1 && (
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 4 }}>
                Step 1: Create Your Hospitality Organisation
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: 16 }}>
                Set your legal business entity and primary headquarters location.
              </div>

              <div className="form-group">
                <label className="form-label">Business / Entity Name *</label>
                <input
                  type="text"
                  className="form-input"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Spice Route Dine & Suites"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">State *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 4 }}>
                Step 2: Choose Your Industry Sector
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: 16 }}>
                This tunes the pre-configured compliance standards and inspection templates.
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { id: 'RESTAURANT', title: 'Restaurant & Fine Dining', desc: 'FSSAI Schedule 4, Cold Chain, Fryer Oil' },
                  { id: 'CAFE_CLOUD_KITCHEN', title: 'Café & Cloud Kitchen', desc: 'High delivery volume, quick checklists' },
                  { id: 'HOTEL_GUEST_HOUSE', title: 'Boutique Hotel & Lodging', desc: 'Room deep sanitization, NBC fire exit egress' },
                  { id: 'RESTAURANT_AND_HOTEL', title: 'Restaurant + Hotel Mixed', desc: 'Full enterprise hospitality suite' },
                ].map((ind) => (
                  <div
                    key={ind.id}
                    onClick={() => setIndustry(ind.id)}
                    style={{
                      padding: 14,
                      borderRadius: 8,
                      border: industry === ind.id ? '2px solid #0f766e' : '1px solid #e2e8f0',
                      background: industry === ind.id ? '#f0fdfa' : '#ffffff',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.84rem', color: '#0f172a' }}>{ind.title}</div>
                    <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 4 }}>{ind.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 4 }}>
                Step 3: Business Capacity & Outlets
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: 16 }}>
                Configure the operational scale of your properties.
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div className="form-group">
                  <label className="form-label">Number of Outlets / Branches</label>
                  <input
                    type="number"
                    className="form-input"
                    value={outlets}
                    onChange={(e) => setOutlets(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Total Staff / Employees</label>
                  <input
                    type="number"
                    className="form-input"
                    value={employees}
                    onChange={(e) => setEmployees(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 4 }}>
                Step 4: Select Applicable Compliance Areas
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: 16 }}>
                Choose which regulatory modules to activate for your properties.
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {[
                  { key: 'foodSafety', label: 'Food Safety & Cold Storage Monitoring' },
                  { key: 'fireSafety', label: 'Fire Safety & NBC Egress Inspections' },
                  { key: 'hygiene', label: 'Hygiene & Deep Cleaning Verification' },
                  { key: 'pestControl', label: 'Pest Control AMC & Rodent Trapping' },
                  { key: 'waterQuality', label: 'Drinking Water Potability (IS 10500)' },
                  { key: 'staffTraining', label: 'FoSTaC Food Safety Staff Training' },
                  { key: 'licenses', label: 'Statutory Licenses & Expiry Tracker' },
                  { key: 'hotelHousekeeping', label: 'Hotel Housekeeping & Legionella Flush' },
                ].map((item) => (
                  <label
                    key={item.key}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: 10,
                      borderRadius: 6,
                      background: (complianceAreas as any)[item.key] ? '#f0fdfa' : '#f8fafc',
                      border: `1px solid ${(complianceAreas as any)[item.key] ? '#99f6e4' : '#e2e8f0'}`,
                      fontSize: '0.78rem',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={(complianceAreas as any)[item.key]}
                      onChange={(e) =>
                        setComplianceAreas({ ...complianceAreas, [item.key]: e.target.checked })
                      }
                    />
                    <span style={{ fontWeight: 500 }}>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 4 }}>
                Step 5: Initial Team Invites
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: 16 }}>
                Add your primary branch managers and shift team leads.
              </div>

              <div style={{ padding: 14, background: '#f8fafc', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: '0.78rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontWeight: 600 }}>
                  <span>Priya Verma (General Manager — Indore)</span>
                  <span className="badge badge-success">Pre-Configured</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontWeight: 600 }}>
                  <span>Amit Singh (Senior Line Cook — Kitchen)</span>
                  <span className="badge badge-success">Pre-Configured</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                  <span>Neha Joshi (Corporate Safety Lead)</span>
                  <span className="badge badge-success">Pre-Configured</span>
                </div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 4 }}>
                Step 6: Review Recommended Template Pack
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: 14 }}>
                Recommended shift routines based on Indian FSSAI and municipal fire safety codes.
              </div>

              <div
                style={{
                  background: '#fffbeb',
                  border: '1px solid #fde68a',
                  borderRadius: 8,
                  padding: 12,
                  marginBottom: 14,
                  fontSize: '0.75rem',
                  color: '#92400e',
                }}
              >
                <strong>Legal Notice:</strong> Recommended templates provide standard operational frameworks. Your management must review them against your specific municipal and state regulatory mandates.
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.78rem' }}>
                <div style={{ padding: '6px 0', borderBottom: '1px dashed #e2e8f0' }}>
                  ✓ Daily Morning Shift Walk-in Chiller & Freezer Log (2°C–5°C)
                </div>
                <div style={{ padding: '6px 0', borderBottom: '1px dashed #e2e8f0' }}>
                  ✓ Daily Fryer Oil Quality Total Polar Compound (TPM &lt; 25%) Check
                </div>
                <div style={{ padding: '6px 0', borderBottom: '1px dashed #e2e8f0' }}>
                  ✓ Weekly Fire Escape Corridors & Pressure Gauge Inspection
                </div>
                <div style={{ padding: '6px 0', borderBottom: '1px dashed #e2e8f0' }}>
                  ✓ Monthly Pest Control AMC Service Certificate Tracker
                </div>
              </div>
            </div>
          )}

          {step === 7 && (
            <div style={{ textAlign: 'center', padding: '30px 10px' }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  background: '#f0fdf4',
                  border: '2px solid #86efac',
                  color: '#16a34a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                }}
              >
                <CheckCircle size={32} />
              </div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0f172a' }}>
                Your Workspace Is Ready
              </h2>
              <p style={{ fontSize: '0.84rem', color: '#475569', marginTop: 6, maxWidth: 460, margin: '6px auto 18px' }}>
                {businessName} has been configured with multi-tenant data isolation, role-specific shift dashboards, and automated audit pack compiling.
              </p>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          {step > 1 && step < 7 ? (
            <button className="btn btn-secondary" onClick={() => setStep(step - 1)}>
              <ArrowLeft size={14} style={{ marginRight: 4 }} /> Back
            </button>
          ) : (
            <div />
          )}

          {step < 7 ? (
            <button className="btn btn-primary" onClick={() => setStep(step + 1)}>
              Continue <ArrowRight size={14} style={{ marginLeft: 4 }} />
            </button>
          ) : (
            <button className="btn btn-primary" onClick={handleFinish} style={{ padding: '10px 24px' }}>
              Open Executive Dashboard
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
