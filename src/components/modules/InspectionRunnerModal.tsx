'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  X,
  CheckCircle,
  XCircle,
  MinusCircle,
  Camera,
  AlertTriangle,
  Thermometer,
  ShieldAlert,
  ArrowRight,
  ArrowLeft,
  Check,
  FileCheck,
} from 'lucide-react';
import { Priority } from '@/types';

export default function InspectionRunnerModal() {
  const {
    isInspectionRunnerOpen,
    setIsInspectionRunnerOpen,
    activeInspectionId,
    inspections,
    recordInspectionAnswer,
    submitInspection,
  } = useApp();

  const { t } = useLanguage();

  const inspection = inspections.find((i) => i.id === activeInspectionId) || inspections[0];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [tempReading, setTempReading] = useState<string>('');
  const [commentText, setCommentText] = useState<string>('');
  const [failureReason, setFailureReason] = useState<string>('');
  const [failureSeverity, setFailureSeverity] = useState<Priority>('HIGH');
  const [photoSimulated, setPhotoSimulated] = useState<boolean>(false);
  const [isReviewStage, setIsReviewStage] = useState<boolean>(false);
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState<boolean>(false);

  if (!isInspectionRunnerOpen || !inspection) return null;

  const currentItem = inspection.items[currentIndex];
  const isLastQuestion = currentIndex === inspection.items.length - 1;

  const handleSelectAnswer = (ans: 'PASS' | 'FAIL' | 'NA') => {
    if (!currentItem) return;

    let readingVal: number | string | undefined = undefined;
    if (currentItem.type === 'TEMPERATURE_INPUT') {
      readingVal = tempReading ? parseFloat(tempReading) : currentItem.readingValue;
    }

    recordInspectionAnswer(
      inspection.id,
      currentItem.id,
      ans,
      readingVal,
      ans === 'FAIL' ? failureReason || 'Criteria failed during shift check' : undefined,
      ans === 'FAIL' ? failureSeverity : undefined,
      photoSimulated ? '/evidence/camera-capture-sim.jpg' : currentItem.photoUrl,
      commentText || currentItem.comment
    );

    // Auto-advance if pass or NA, or allow user to inspect failure modal
    if (ans === 'PASS' || ans === 'NA') {
      if (!isLastQuestion) {
        setCurrentIndex((prev) => prev + 1);
        resetCurrentInputs();
      } else {
        setIsReviewStage(true);
      }
    }
  };

  const resetCurrentInputs = () => {
    setTempReading('');
    setCommentText('');
    setFailureReason('');
    setPhotoSimulated(false);
  };

  const handleSubmitFinal = () => {
    submitInspection(inspection.id);
    setIsSubmittedSuccess(true);
    setTimeout(() => {
      setIsSubmittedSuccess(false);
      setIsReviewStage(false);
      setIsInspectionRunnerOpen(false);
    }, 2200);
  };

  // Safe temp range validation
  const isOutOfSafeRange =
    currentItem?.type === 'TEMPERATURE_INPUT' &&
    tempReading !== '' &&
    currentItem.expectedMax !== undefined &&
    parseFloat(tempReading) > currentItem.expectedMax;

  return (
    <div className="modal-overlay" onClick={() => setIsInspectionRunnerOpen(false)}>
      <div
        className="modal-content modal-lg"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: 680, minHeight: 520 }}
      >
        {/* Header */}
        <div className="modal-header" style={{ background: '#0f172a', color: '#ffffff' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  background: '#0d9488',
                  color: '#ffffff',
                  padding: '2px 8px',
                  borderRadius: 4,
                }}
              >
                {inspection.code}
              </span>
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{inspection.templateTitle}</span>
            </div>
            <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: 2 }}>
              Location: {inspection.locationName} • Shift: {inspection.shift}
            </div>
          </div>
          <button
            onClick={() => setIsInspectionRunnerOpen(false)}
            style={{ color: '#94a3b8', padding: 4 }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Progress Bar */}
        {!isSubmittedSuccess && (
          <div style={{ background: '#f1f5f9', padding: '10px 24px', borderBottom: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#64748b', marginBottom: 4 }}>
              <span>
                Question {currentIndex + 1} of {inspection.items.length}
              </span>
              <span>
                Passed: {inspection.passedChecks} | Failed: {inspection.failedChecks}
              </span>
            </div>
            <div style={{ height: 6, width: '100%', background: '#e2e8f0', borderRadius: 3, overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${((currentIndex + 1) / inspection.items.length) * 100}%`,
                  background: inspection.failedChecks > 0 ? '#d97706' : '#0f766e',
                  transition: 'width 200ms ease',
                }}
              />
            </div>
          </div>
        )}

        {/* Body Content */}
        <div className="modal-body" style={{ padding: '24px' }}>
          {isSubmittedSuccess ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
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
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a' }}>
                Inspection Submitted & Signed
              </div>
              <div style={{ fontSize: '0.84rem', color: '#475569', marginTop: 6, maxWidth: 440, margin: '6px auto 16px' }}>
                Record successfully sealed with immutable cryptographic audit hash.
              </div>
              <div
                style={{
                  background: '#f8fafc',
                  border: '1px dashed #cbd5e1',
                  borderRadius: 8,
                  padding: '10px 14px',
                  fontSize: '0.75rem',
                  fontFamily: 'monospace',
                  color: '#0f766e',
                  display: 'inline-block',
                }}
              >
                Hash: SHA256:8f2a99e1c2084b...signed-by-{inspection.assignedToName}
              </div>
            </div>
          ) : isReviewStage ? (
            <div>
              <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 4 }}>
                Review Shift Inspection Summary
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: 16 }}>
                Confirm all items before submitting to compliance audit trail.
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 20 }}>
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: 12, borderRadius: 8, textAlign: 'center' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#16a34a' }}>{inspection.passedChecks}</div>
                  <div style={{ fontSize: '0.72rem', color: '#15803d', fontWeight: 600 }}>Checks Passed</div>
                </div>
                <div style={{ background: '#fef2f2', border: '1px solid #fecaca', padding: 12, borderRadius: 8, textAlign: 'center' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#dc2626' }}>{inspection.failedChecks}</div>
                  <div style={{ fontSize: '0.72rem', color: '#b91c1c', fontWeight: 600 }}>Failed (CAPA Triggered)</div>
                </div>
                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: 12, borderRadius: 8, textAlign: 'center' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>{inspection.scorePercentage}%</div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>Shift Score</div>
                </div>
              </div>

              {inspection.failedChecks > 0 && (
                <div
                  style={{
                    background: '#fffbeb',
                    border: '1px solid #fde68a',
                    borderRadius: 8,
                    padding: 12,
                    marginBottom: 16,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                  }}
                >
                  <AlertTriangle size={18} color="#d97706" style={{ marginTop: 2, flexShrink: 0 }} />
                  <div style={{ fontSize: '0.78rem', color: '#92400e' }}>
                    <strong>Notice:</strong> 1 or more failed checks will generate high-priority Corrective Action items automatically routed to the location general manager.
                  </div>
                </div>
              )}

              <div className="table-container" style={{ maxHeight: 200, overflowY: 'auto' }}>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Check</th>
                      <th>Category</th>
                      <th>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inspection.items.map((it) => (
                      <tr key={it.id}>
                        <td style={{ fontWeight: 500 }}>{it.question}</td>
                        <td style={{ fontSize: '0.72rem', color: '#64748b' }}>{it.category}</td>
                        <td>
                          {it.answer === 'PASS' && <span className="badge badge-success">Pass</span>}
                          {it.answer === 'FAIL' && <span className="badge badge-danger">Fail</span>}
                          {it.answer === 'NA' && <span className="badge badge-neutral">N/A</span>}
                          {!it.answer && <span className="badge badge-neutral">Unanswered</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : currentItem ? (
            <div>
              {/* Category Pill */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                <span className="badge badge-blue">{currentItem.category}</span>
                {currentItem.type === 'TEMPERATURE_INPUT' && (
                  <span className="badge badge-warning">
                    <Thermometer size={12} /> Target: {currentItem.expectedMin}°C to {currentItem.expectedMax}°C
                  </span>
                )}
              </div>

              {/* Question Text */}
              <div style={{ fontSize: '1.15rem', fontWeight: 600, color: '#0f172a', lineHeight: 1.4, marginBottom: 18 }}>
                {currentItem.question}
              </div>

              {/* Temperature Gauge Reading Input */}
              {currentItem.type === 'TEMPERATURE_INPUT' && (
                <div
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: 10,
                    padding: 16,
                    marginBottom: 16,
                  }}
                >
                  <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Thermometer size={16} color="#0f766e" />
                    Enter Digital Sensor / Probe Temperature ({currentItem.unit || '°C'})
                  </label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <input
                      type="number"
                      step="0.1"
                      className="form-input"
                      placeholder="e.g. 3.4"
                      value={tempReading || currentItem.readingValue || ''}
                      onChange={(e) => setTempReading(e.target.value)}
                      style={{ fontSize: '1.2rem', fontWeight: 700, width: 140 }}
                    />
                    <span style={{ fontSize: '1rem', fontWeight: 600, color: '#64748b' }}>°C</span>
                    {isOutOfSafeRange && (
                      <span className="badge badge-danger" style={{ fontSize: '0.75rem', padding: '6px 10px' }}>
                        <AlertTriangle size={14} /> Exceeds safe limit ({currentItem.expectedMax}°C)!
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Large Touch Answer Buttons */}
              <div className="touch-btn-group">
                <button
                  type="button"
                  className={`touch-btn pass ${currentItem.answer === 'PASS' ? 'active' : ''}`}
                  onClick={() => handleSelectAnswer('PASS')}
                >
                  <CheckCircle size={18} style={{ marginRight: 6 }} /> {t('action_pass')}
                </button>
                <button
                  type="button"
                  className={`touch-btn fail ${currentItem.answer === 'FAIL' ? 'active' : ''}`}
                  onClick={() => handleSelectAnswer('FAIL')}
                >
                  <XCircle size={18} style={{ marginRight: 6 }} /> {t('action_fail')}
                </button>
                <button
                  type="button"
                  className={`touch-btn na ${currentItem.answer === 'NA' ? 'active' : ''}`}
                  onClick={() => handleSelectAnswer('NA')}
                >
                  <MinusCircle size={18} style={{ marginRight: 6 }} /> {t('action_na')}
                </button>
              </div>

              {/* If Failed: Reveal Severity, Photo & Reason Form */}
              {currentItem.answer === 'FAIL' && (
                <div
                  style={{
                    marginTop: 18,
                    background: '#fef2f2',
                    border: '1px solid #fecaca',
                    borderRadius: 10,
                    padding: 16,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#991b1b', fontWeight: 700, fontSize: '0.875rem', marginBottom: 10 }}>
                    <ShieldAlert size={18} /> Failure Interceptor — CAPA Required
                  </div>

                  <div className="form-group">
                    <label className="form-label" style={{ color: '#991b1b' }}>
                      What went wrong / Failure Reason *
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g., Compressor condenser fan choked with flour dust"
                      value={failureReason || currentItem.failureReason || ''}
                      onChange={(e) => setFailureReason(e.target.value)}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div className="form-group">
                      <label className="form-label">Severity Level</label>
                      <select
                        className="form-select"
                        value={failureSeverity}
                        onChange={(e) => setFailureSeverity(e.target.value as Priority)}
                      >
                        <option value="LOW">Low (Minor Deviation)</option>
                        <option value="MEDIUM">Medium (Moderate Hazard)</option>
                        <option value="HIGH">High (Immediate Contamination Risk)</option>
                        <option value="CRITICAL">Critical (Statutory Breach)</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Camera Photo Proof</label>
                      <button
                        type="button"
                        className={`btn ${photoSimulated || currentItem.photoUrl ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setPhotoSimulated(true)}
                        style={{ width: '100%', gap: 6 }}
                      >
                        <Camera size={15} />
                        {photoSimulated || currentItem.photoUrl ? 'Photo Captured ✓' : 'Take Photo (Camera)'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Optional Comment */}
              <div className="form-group" style={{ marginTop: 14 }}>
                <label className="form-label">Optional Shift Note / Observation</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Add notes for the shift supervisor..."
                  value={commentText || currentItem.comment || ''}
                  onChange={(e) => setCommentText(e.target.value)}
                />
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer Navigation */}
        {!isSubmittedSuccess && (
          <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={currentIndex === 0 && !isReviewStage}
              onClick={() => {
                if (isReviewStage) {
                  setIsReviewStage(false);
                } else if (currentIndex > 0) {
                  setCurrentIndex((prev) => prev - 1);
                }
              }}
              style={{ gap: 6 }}
            >
              <ArrowLeft size={15} /> {t('action_back')}
            </button>

            {isReviewStage ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSubmitFinal}
                style={{ gap: 6, padding: '10px 20px', fontSize: '0.9rem' }}
              >
                <FileCheck size={16} /> {t('runner_completeAndSubmit')}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  if (isLastQuestion) {
                    setIsReviewStage(true);
                  } else {
                    setCurrentIndex((prev) => prev + 1);
                    resetCurrentInputs();
                  }
                }}
                style={{ gap: 6 }}
              >
                {isLastQuestion ? t('action_verify') : t('action_next')} <ArrowRight size={15} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
