'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  FolderArchive,
  CheckCircle,
  AlertTriangle,
  FileText,
  Download,
  Share2,
  Printer,
  ChevronRight,
  ShieldCheck,
  Building,
  Calendar,
  AlertOctagon,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { AuditPack } from '@/types';

export default function AuditPackGeneratorView() {
  const {
    locations,
    auditPacks,
    generateAuditPack,
    currentLocationId,
    documents,
    capaList,
    tasks,
    trainingList,
  } = useApp();

  const [step, setStep] = useState<number>(1);
  const [auditType, setAuditType] = useState('FSSAI Annual Hygiene & Safety Audit');
  const [selectedLocationId, setSelectedLocationId] = useState(
    currentLocationId !== 'all' ? currentLocationId : 'loc-indore'
  );
  const [dateRange, setDateRange] = useState('Past 90 Days (Aug 1, 2026 – Oct 28, 2026)');

  // Selected sections
  const [sections, setSections] = useState({
    complianceRegister: true,
    licensesCerts: true,
    inspectionLogs: true,
    tempLogs: true,
    capaActions: true,
    trainingRecords: true,
    incidentReports: true,
    sops: true,
    auditHistory: true,
  });

  const [isCompiling, setIsCompiling] = useState(false);
  const [activePackView, setActivePackView] = useState<AuditPack | null>(auditPacks[0] || null);

  const selectedLoc = locations.find((l) => l.id === selectedLocationId) || locations[0];

  // Calculate realistic gaps for honest disclosure
  const expiredDocsCount = documents.filter(
    (d) => (selectedLocationId === 'all' || d.locationId === selectedLocationId) && d.status === 'EXPIRED'
  ).length;

  const openHighCapaCount = capaList.filter(
    (c) =>
      (selectedLocationId === 'all' || c.locationId === selectedLocationId) &&
      (c.status === 'OPEN' || c.status === 'ACTION_IN_PROGRESS') &&
      (c.severity === 'HIGH' || c.severity === 'CRITICAL')
  ).length;

  const handleGenerate = () => {
    setIsCompiling(true);
    setTimeout(() => {
      const newPack: AuditPack = {
        id: `pack-${Date.now()}`,
        title: `${auditType} — ${selectedLoc.name}`,
        auditType,
        organizationName: 'Green Leaf Hospitality',
        locationName: selectedLoc.name,
        dateRange,
        generatedAt: new Date().toISOString(),
        generatedBy: 'Compliance Lead (Neha Joshi)',
        requirementsIncluded: 42,
        inspectionsIncluded: 118,
        capaRecordsIncluded: 16,
        documentsIncluded: 12,
        trainingRecordsIncluded: 28,
        evidenceGapsCount: expiredDocsCount + openHighCapaCount + 1,
        status: 'READY_FOR_EXPORT',
        gapDetails: [
          {
            item: 'Pest Control Monthly AMC Certificate (Expired 14 days ago)',
            type: 'EXPIRED_CERT',
            severity: 'HIGH',
            recommendedFix: 'Upload current month signed service invoice from Pest Control India.',
          },
          {
            item: 'Kitchen Cold-Well Excursion (CAPA-2026-004 in progress)',
            type: 'OVERDUE_CAPA',
            severity: 'HIGH',
            recommendedFix: 'Record post-maintenance temperature test reading verification.',
          },
          {
            item: 'Staff Chemical Safety Training Missing for Kitchen Stewards',
            type: 'UNVERIFIED_INSPECTION',
            severity: 'MEDIUM',
            recommendedFix: 'Conduct 10-minute chemical safety acknowledgment in Always Audit Ready.',
          },
        ],
      };
      generateAuditPack(newPack);
      setActivePackView(newPack);
      setIsCompiling(false);
      setStep(4);
    }, 1500);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FolderArchive size={22} color="#0f766e" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Prepare Your Audit Pack
            </h1>
            <span className="badge badge-success">Flagship Dossier Engine</span>
          </div>
          <p className="card-subtitle">
            Bring your compliance records, temperature logs, photo evidence, and certifications together in minutes.
          </p>
        </div>

        {activePackView && step === 4 && (
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className="btn btn-secondary"
              onClick={() => window.print()}
              style={{ gap: 6 }}
            >
              <Printer size={15} /> Print Pack
            </button>
            <button
              className="btn btn-primary"
              onClick={() => alert('PDF Audit Dossier bundle (indexed with digital signatures) compiled and downloaded.')}
              style={{ gap: 6 }}
            >
              <Download size={15} /> Download PDF Dossier
            </button>
          </div>
        )}
      </div>

      {/* 4-Step Progress Indicator */}
      <div
        className="card"
        style={{
          padding: '12px 24px',
          marginBottom: 24,
          background: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {[
            { num: 1, label: 'Select Scope' },
            { num: 2, label: 'Choose Sections' },
            { num: 3, label: 'Evidence Gap Check' },
            { num: 4, label: 'Generate & Export' },
          ].map((s, idx, arr) => {
            const isCompleted = step > s.num;
            const isCurrent = step === s.num;
            return (
              <React.Fragment key={s.num}>
                <div
                  onClick={() => s.num < step && setStep(s.num)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    cursor: s.num < step ? 'pointer' : 'default',
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: isCompleted ? '#0f766e' : isCurrent ? '#0f766e' : '#e2e8f0',
                      color: isCompleted || isCurrent ? '#ffffff' : '#64748b',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {isCompleted ? <CheckCircle size={16} /> : s.num}
                  </div>
                  <span
                    style={{
                      fontSize: '0.84rem',
                      fontWeight: isCurrent ? 700 : 500,
                      color: isCurrent ? '#0f172a' : '#64748b',
                    }}
                  >
                    {s.label}
                  </span>
                </div>
                {idx < arr.length - 1 && (
                  <div
                    style={{
                      flex: 1,
                      height: 2,
                      background: step > s.num ? '#0f766e' : '#e2e8f0',
                      margin: '0 16px',
                    }}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Step 1: Select Scope */}
      {step === 1 && (
        <div className="card" style={{ maxWidth: 760, margin: '0 auto' }}>
          <div className="card-header">
            <div>
              <div className="card-title">Step 1 — Define Audit Scope</div>
              <div className="card-subtitle">
                Select the audit standard, target site, and date horizon for compilation.
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Audit Type / Standard *</label>
            <select
              className="form-select"
              value={auditType}
              onChange={(e) => setAuditType(e.target.value)}
            >
              <option value="FSSAI Annual Hygiene & Safety Audit">
                FSSAI Food Safety & Standards Statutory Inspection (Schedule 4)
              </option>
              <option value="Municipal Fire NOC & Egress Verification">
                Fire & Emergency Services Annual NOC Audit (NBC 2016 Part 4)
              </option>
              <option value="Quarterly Corporate Quality & Hygiene Audit">
                Internal Corporate Quality & Brand Standard Audit
              </option>
              <option value="Municipal Health & Trade License Inspection">
                Municipal Corporation Health Department Trade License Renewal
              </option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Target Hospitality Location *</label>
              <select
                className="form-select"
                value={selectedLocationId}
                onChange={(e) => setSelectedLocationId(e.target.value)}
              >
                {locations.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Date Horizon</label>
              <select
                className="form-select"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                <option value="Past 30 Days (Sep 28 – Oct 28, 2026)">Past 30 Days</option>
                <option value="Past 90 Days (Aug 1 – Oct 28, 2026)">Past 90 Days (Recommended for FSSAI)</option>
                <option value="Past 6 Months (May 1 – Oct 28, 2026)">Past 6 Months</option>
                <option value="Past 1 Year (Annual Full Dossier)">Past 1 Year</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
            <button
              className="btn btn-primary"
              onClick={() => setStep(2)}
              style={{ gap: 6, padding: '10px 18px' }}
            >
              Next: Select Dossier Sections <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Select Sections */}
      {step === 2 && (
        <div className="card" style={{ maxWidth: 760, margin: '0 auto' }}>
          <div className="card-header">
            <div>
              <div className="card-title">Step 2 — Select Dossier Sections</div>
              <div className="card-subtitle">
                Choose which compliance records to index into the audit submission dossier.
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
            {[
              { key: 'complianceRegister', title: 'Master Compliance Register', count: '14 items', desc: 'Regulatory mappings & responsibility matrix' },
              { key: 'licensesCerts', title: 'Licenses & Regulatory Certificates', count: '5 certs', desc: 'FSSAI License, Fire NOC, Water Lab Test' },
              { key: 'inspectionLogs', title: 'Daily & Weekly Inspection Logs', count: '112 records', desc: 'Frontline shift check answers and audit hashes' },
              { key: 'tempLogs', title: 'Cold-Chain & Fryer TPM Telemetry', count: '382 readings', desc: 'Time-stamped refrigerator & hot holding logs' },
              { key: 'capaActions', title: 'Issues & Corrective Actions (CAPA)', count: '16 records', desc: 'Root cause analysis, containment & sign-offs' },
              { key: 'trainingRecords', title: 'Staff FoSTaC & Fire Safety Training', count: '28 staff', desc: 'Course acknowledgments & medical certificates' },
              { key: 'incidentReports', title: 'Incident & Near-Miss Hazard Log', count: '4 entries', desc: 'Immediate actions taken & floor containment' },
              { key: 'sops', title: 'Standard Operating Procedures (SOPs)', count: '8 SOPs', desc: 'Cleaning schedules, personal hygiene rules' },
            ].map((sec) => (
              <label
                key={sec.key}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  padding: 14,
                  borderRadius: 8,
                  border: '1px solid #e2e8f0',
                  background: (sections as any)[sec.key] ? '#f0fdfa' : '#ffffff',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={(sections as any)[sec.key]}
                  onChange={(e) =>
                    setSections({ ...sections, [sec.key]: e.target.checked })
                  }
                  style={{ marginTop: 2 }}
                />
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#0f172a' }}>
                    {sec.title}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 2 }}>
                    {sec.desc}
                  </div>
                </div>
              </label>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
            <button className="btn btn-secondary" onClick={() => setStep(1)}>
              Back
            </button>
            <button
              className="btn btn-primary"
              onClick={() => setStep(3)}
              style={{ gap: 6, padding: '10px 18px' }}
            >
              Next: Review Evidence Gap Analysis <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Honest Evidence Gap Analysis */}
      {step === 3 && (
        <div className="card" style={{ maxWidth: 760, margin: '0 auto' }}>
          <div className="card-header">
            <div>
              <div className="card-title">Step 3 — Evidence Gap & Readiness Analysis</div>
              <div className="card-subtitle">
                Always Audit Ready discloses missing records honestly. No greenwash; resolve gaps before the auditor visits.
              </div>
            </div>
            <span className="badge badge-warning">
              <AlertTriangle size={13} /> 3 Actionable Gaps Flagged
            </span>
          </div>

          {/* Warning Banner */}
          <div
            style={{
              background: '#fffbeb',
              border: '1px solid #fde68a',
              borderRadius: 8,
              padding: 14,
              marginBottom: 20,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
            }}
          >
            <AlertOctagon size={20} color="#b45309" style={{ marginTop: 1, flexShrink: 0 }} />
            <div style={{ fontSize: '0.8rem', color: '#78350f', lineHeight: 1.4 }}>
              <strong>Important Compliance Principle:</strong> Generating this pack does not guarantee a clean statutory audit. The items below require your immediate attention before submitting to an external inspector.
            </div>
          </div>

          {/* Identified Gap Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
            <div
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: 8,
                padding: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#991b1b' }}>
                  Expired Document: Pest Control Monthly AMC Certificate (14 days overdue)
                </div>
                <div style={{ fontSize: '0.72rem', color: '#b91c1c', marginTop: 2 }}>
                  Indore municipal inspectors require valid pesticide formulation data sheet.
                </div>
              </div>
              <span className="badge badge-danger">High Exposure</span>
            </div>

            <div
              style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: 8,
                padding: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#991b1b' }}>
                  Unverified CAPA: Salad Cold-Well Temp Excursion 9.4°C (CAPA-2026-004)
                </div>
                <div style={{ fontSize: '0.72rem', color: '#b91c1c', marginTop: 2 }}>
                  Refrigeration tech repaired coils; location manager Neha Joshi sign-off pending.
                </div>
              </div>
              <span className="badge badge-danger">High Exposure</span>
            </div>

            <div
              style={{
                background: '#fffbeb',
                border: '1px solid #fde68a',
                borderRadius: 8,
                padding: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#92400e' }}>
                  Training Gap: Kitchen Stewarding Chemical Safety Acknowledgment
                </div>
                <div style={{ fontSize: '0.72rem', color: '#78350f', marginTop: 2 }}>
                  1 of 18 staff members has overdue chemical dilution training.
                </div>
              </div>
              <span className="badge badge-warning">Moderate</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
            <button className="btn btn-secondary" onClick={() => setStep(2)}>
              Back
            </button>
            <button
              className="btn btn-primary"
              onClick={handleGenerate}
              disabled={isCompiling}
              style={{ gap: 6, padding: '10px 20px' }}
            >
              {isCompiling ? (
                <>
                  <Sparkles size={16} /> Compiling Audit Pack...
                </>
              ) : (
                <>
                  <FolderArchive size={16} /> Compile & Prepare Audit Pack
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Dossier Viewer & Results */}
      {step === 4 && activePackView && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
          {/* Main Dossier Presentation */}
          <div className="card" style={{ padding: 28, background: '#ffffff' }}>
            <div
              style={{
                borderBottom: '2px solid #0f766e',
                paddingBottom: 16,
                marginBottom: 20,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
              }}
            >
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0f766e', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Official Compliance Dossier
                </div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#0f172a', margin: '4px 0' }}>
                  {activePackView.title}
                </h2>
                <div style={{ fontSize: '0.8125rem', color: '#475569' }}>
                  Organisation: {activePackView.organizationName} • Site: {activePackView.locationName}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="badge badge-success" style={{ fontSize: '0.75rem' }}>
                  Status: Ready for Inspection
                </span>
                <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 4 }}>
                  Date: {new Date(activePackView.generatedAt).toLocaleDateString()}
                </div>
              </div>
            </div>

            {/* Dossier Statistics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 24 }}>
              <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a' }}>
                  {activePackView.requirementsIncluded}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Requirements</div>
              </div>
              <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a' }}>
                  {activePackView.inspectionsIncluded}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Shift Checks</div>
              </div>
              <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a' }}>
                  {activePackView.capaRecordsIncluded}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>CAPA Tracked</div>
              </div>
              <div style={{ background: '#fef2f2', padding: 12, borderRadius: 8, border: '1px solid #fecaca' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#dc2626' }}>
                  {activePackView.evidenceGapsCount}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#b91c1c' }}>Identified Gaps</div>
              </div>
            </div>

            {/* Table of Contents */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a', marginBottom: 10 }}>
                Indexed Dossier Contents:
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.8125rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px dashed #e2e8f0' }}>
                  <span>1. Executive Summary & Regulatory Authority Scope</span>
                  <span style={{ color: '#0f766e', fontWeight: 600 }}>Page 1–3</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px dashed #e2e8f0' }}>
                  <span>2. Statutory Registrations (FSSAI Lic. #11422850000341, Fire NOC, Water Test)</span>
                  <span style={{ color: '#0f766e', fontWeight: 600 }}>Page 4–12</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px dashed #e2e8f0' }}>
                  <span>3. Kitchen Temperature Logs & Fryer TPM Verifications (90 Days)</span>
                  <span style={{ color: '#0f766e', fontWeight: 600 }}>Page 13–45</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px dashed #e2e8f0' }}>
                  <span>4. Corrective Action (CAPA) Log & 8D Root Cause Records</span>
                  <span style={{ color: '#0f766e', fontWeight: 600 }}>Page 46–58</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px dashed #e2e8f0' }}>
                  <span>5. Food Handler Health & FoSTaC Training Certificates</span>
                  <span style={{ color: '#0f766e', fontWeight: 600 }}>Page 59–72</span>
                </div>
              </div>
            </div>

            {/* Sign-Off Block */}
            <div
              style={{
                marginTop: 20,
                padding: 16,
                background: '#f8fafc',
                borderRadius: 8,
                border: '1px solid #e2e8f0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                  Prepared & Sealed By:
                </div>
                <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0f172a' }}>
                  Neha Joshi — Corporate Safety & Audit Lead
                </div>
              </div>
              <div
                style={{
                  border: '1px solid #0f766e',
                  padding: '4px 10px',
                  borderRadius: 4,
                  fontSize: '0.7rem',
                  color: '#0f766e',
                  fontWeight: 600,
                }}
              >
                Digitally Signed via Always Audit Ready
              </div>
            </div>
          </div>

          {/* Right Sidebar: Gaps & Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Gap Checklist */}
            <div className="card">
              <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#b45309' }}>
                <AlertTriangle size={16} /> Pre-Audit Action List
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', marginBottom: 12 }}>
                Fix these items before the auditor arrives:
              </div>
              {activePackView.gapDetails.map((gap, i) => (
                <div
                  key={i}
                  style={{
                    padding: '8px 10px',
                    borderRadius: 6,
                    background: '#fffbeb',
                    border: '1px solid #fde68a',
                    marginBottom: 8,
                  }}
                >
                  <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#92400e' }}>
                    {gap.item}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#78350f', marginTop: 2 }}>
                    <strong>Action:</strong> {gap.recommendedFix}
                  </div>
                </div>
              ))}
            </div>

            {/* Export Actions Card */}
            <div className="card">
              <div className="card-title" style={{ marginBottom: 12 }}>
                Dossier Export Options
              </div>
              <button
                className="btn btn-primary"
                onClick={() => alert('Downloading official compiled PDF with high-res evidence attachments.')}
                style={{ width: '100%', marginBottom: 8, gap: 6 }}
              >
                <Download size={15} /> Download PDF Dossier (18.4 MB)
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => alert('Secure temporary inspector link created (valid for 48 hours with read-only access).')}
                style={{ width: '100%', marginBottom: 8, gap: 6 }}
              >
                <Share2 size={15} /> Generate Inspector Web Link
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setStep(1)}
                style={{ width: '100%', gap: 6 }}
              >
                Prepare Another Pack
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
