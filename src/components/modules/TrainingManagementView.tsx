'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  GraduationCap,
  CheckCircle,
  Clock,
  AlertTriangle,
  BookOpen,
  Award,
  Play,
  X,
  FileText,
} from 'lucide-react';
import { TrainingRecord } from '@/types';

export default function TrainingManagementView() {
  const { trainingList, acknowledgeTraining, setIsQuickCreateOpen } = useApp();

  const [activeCourseModal, setActiveCourseModal] = useState<TrainingRecord | null>(null);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [acknowledged, setAcknowledged] = useState(false);

  const completedCount = trainingList.filter((t) => t.status === 'COMPLETED').length;
  const dueSoonCount = trainingList.filter((t) => t.status === 'DUE_SOON').length;
  const overdueCount = trainingList.filter((t) => t.status === 'OVERDUE').length;

  const handleCompleteTrainingCourse = () => {
    if (!activeCourseModal) return;
    acknowledgeTraining(activeCourseModal.id);
    setActiveCourseModal(null);
    setAcknowledged(false);
    setQuizAnswer(null);
  };

  return (
    <div>
      {/* Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <GraduationCap size={22} color="#0f766e" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Staff Compliance Training & SOP Tracking
            </h1>
          </div>
          <p className="card-subtitle">
            FoSTaC Food Safety Supervisor courses, fire drill acknowledgments, and chemical handling certifications.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setIsQuickCreateOpen(true)}
          style={{ gap: 6 }}
        >
          Assign Training
        </button>
      </div>

      {/* Metrics */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 24 }}>
        <div className="stat-card" style={{ borderLeft: '4px solid #16a34a' }}>
          <span className="stat-card-label">Completed Staff</span>
          <div className="stat-card-value" style={{ color: '#16a34a' }}>
            {completedCount}
          </div>
          <span className="stat-card-desc">Training verified with sign-offs</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #d97706' }}>
          <span className="stat-card-label">Due Soon</span>
          <div className="stat-card-value" style={{ color: '#d97706' }}>
            {dueSoonCount}
          </div>
          <span className="stat-card-desc">Expiring within 30 days</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #dc2626' }}>
          <span className="stat-card-label">Overdue Training</span>
          <div className="stat-card-value" style={{ color: '#dc2626' }}>
            {overdueCount}
          </div>
          <span className="stat-card-desc">Regulatory training non-compliance</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #0284c7' }}>
          <span className="stat-card-label">Total Assignments</span>
          <div className="stat-card-value" style={{ color: '#0284c7' }}>
            {trainingList.length}
          </div>
          <span className="stat-card-desc">Active course enrollments</span>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Course / SOP Subject</th>
              <th>Category</th>
              <th>Location</th>
              <th>Due Date</th>
              <th>Completion Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {trainingList.map((tr) => (
              <tr key={tr.id}>
                <td>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>{tr.employeeName}</div>
                </td>
                <td>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>{tr.courseTitle}</div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                    Assigned: {tr.assignedDate}
                  </div>
                </td>
                <td>
                  <span className="badge badge-neutral" style={{ fontSize: '0.65rem' }}>
                    {tr.category.replace(/_/g, ' ')}
                  </span>
                </td>
                <td style={{ fontSize: '0.75rem' }}>{tr.locationName}</td>
                <td style={{ fontSize: '0.75rem' }}>{tr.dueDate}</td>
                <td style={{ fontSize: '0.75rem' }}>
                  {tr.completionDate ? (
                    <span style={{ color: '#16a34a', fontWeight: 500 }}>
                      {tr.completionDate} (Score: {tr.scorePercentage}%)
                    </span>
                  ) : (
                    <span style={{ color: '#94a3b8' }}>Pending</span>
                  )}
                </td>
                <td>
                  <span
                    className={`badge ${
                      tr.status === 'COMPLETED'
                        ? 'badge-success'
                        : tr.status === 'OVERDUE'
                        ? 'badge-danger'
                        : 'badge-warning'
                    }`}
                  >
                    {tr.status.replace(/_/g, ' ')}
                  </span>
                </td>
                <td>
                  {tr.status !== 'COMPLETED' ? (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => setActiveCourseModal(tr)}
                      style={{ gap: 4 }}
                    >
                      <Play size={12} /> Launch
                    </button>
                  ) : (
                    <span style={{ fontSize: '0.75rem', color: '#16a34a', fontWeight: 600 }}>
                      Verified ✓
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Interactive Training Reader & Assessment Modal */}
      {activeCourseModal && (
        <div className="modal-overlay" onClick={() => setActiveCourseModal(null)}>
          <div className="modal-content modal-lg" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 640 }}>
            <div className="modal-header">
              <div>
                <span className="badge badge-neutral" style={{ marginBottom: 4 }}>
                  {activeCourseModal.category}
                </span>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>
                  {activeCourseModal.courseTitle}
                </div>
              </div>
              <button onClick={() => setActiveCourseModal(null)} style={{ color: '#94a3b8' }}>
                <X size={18} />
              </button>
            </div>

            <div className="modal-body" style={{ maxHeight: 420, overflowY: 'auto' }}>
              <div style={{ fontSize: '0.8125rem', color: '#334155', lineHeight: 1.5, marginBottom: 16 }}>
                <strong>Standard Operating Procedure (SOP) Summary:</strong>
                <p style={{ marginTop: 6 }}>
                  1. Always inspect pressure gauges before shift start. Ensure emergency exits remain unlocked from the inside at all times.
                </p>
                <p style={{ marginTop: 4 }}>
                  2. For cold-chain holding, food items must never enter the danger zone (5°C to 60°C) for longer than 2 hours.
                </p>
                <p style={{ marginTop: 4 }}>
                  3. Dilute food-grade sanitizing quaternary ammonium compounds strictly according to manufacturer PPM guidance.
                </p>
              </div>

              {/* Assessment Question */}
              <div
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: 8,
                  padding: 16,
                  marginBottom: 16,
                }}
              >
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#0f172a', marginBottom: 10 }}>
                  Comprehension Check: What is the maximum permitted temperature for commercial walk-in chillers under FSSAI Schedule 4?
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {[
                    { id: 1, text: 'A. 10.0°C' },
                    { id: 2, text: 'B. 5.0°C (Correct Answer)', isCorrect: true },
                    { id: 3, text: 'C. 15.0°C' },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      style={{
                        padding: '8px 12px',
                        borderRadius: 6,
                        border: quizAnswer === opt.id ? '1px solid #0f766e' : '1px solid #e2e8f0',
                        background: quizAnswer === opt.id ? '#f0fdfa' : '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        fontSize: '0.78rem',
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="radio"
                        name="quiz"
                        checked={quizAnswer === opt.id}
                        onChange={() => setQuizAnswer(opt.id)}
                      />
                      <span style={{ fontWeight: 500 }}>{opt.text}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Mandatory Employee Acknowledgment */}
              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 10,
                  fontSize: '0.78rem',
                  color: '#475569',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={acknowledged}
                  onChange={(e) => setAcknowledged(e.target.checked)}
                  style={{ marginTop: 2 }}
                />
                <span>
                  I confirm that I have read and understood the standard operating guidelines above, and agree to follow them in my assigned station.
                </span>
              </label>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setActiveCourseModal(null)}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                disabled={!acknowledged || quizAnswer !== 2}
                onClick={handleCompleteTrainingCourse}
              >
                Submit Acknowledgment & Complete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
