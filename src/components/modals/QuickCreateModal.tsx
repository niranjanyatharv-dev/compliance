'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  X,
  CheckSquare,
  ClipboardList,
  ShieldAlert,
  AlertOctagon,
  FileText,
  GraduationCap,
  CalendarCheck,
} from 'lucide-react';
import { Priority } from '@/types';

export default function QuickCreateModal() {
  const {
    isQuickCreateOpen,
    setIsQuickCreateOpen,
    locations,
    addTask,
    createCapa,
    reportIncident,
    uploadDocument,
  } = useApp();

  const { t } = useLanguage();

  const [activeType, setActiveType] = useState<
    'task' | 'inspection' | 'issue' | 'incident' | 'document' | 'training' | 'audit'
  >('task');

  // Form states
  const [title, setTitle] = useState('');
  const [locationId, setLocationId] = useState(locations[0]?.id || 'loc-indore');
  const [priority, setPriority] = useState<Priority>('MEDIUM');
  const [notes, setNotes] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState(false);

  if (!isQuickCreateOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const loc = locations.find((l) => l.id === locationId);

    if (activeType === 'task') {
      addTask({
        title: title || 'New Scheduled Task',
        locationId,
        locationName: loc?.name || 'Green Leaf Restaurant — Indore',
        priority,
        instructions: notes,
      });
    } else if (activeType === 'issue') {
      createCapa({
        title: title || 'New Safety / Compliance Issue',
        locationId,
        locationName: loc?.name || 'Green Leaf Restaurant — Indore',
        findingDescription: notes,
        severity: priority,
      });
    } else if (activeType === 'incident') {
      reportIncident({
        title: title || 'New Incident Report',
        locationId,
        locationName: loc?.name || 'Green Leaf Restaurant — Indore',
        description: notes,
        severity: priority === 'CRITICAL' ? 'CRITICAL' : 'MODERATE',
      });
    } else if (activeType === 'document') {
      uploadDocument({
        title: title || 'New Compliance Certificate',
        locationId,
        locationName: loc?.name || 'Green Leaf Restaurant — Indore',
        documentNumber: `REG-${Math.floor(100000 + Math.random() * 900000)}`,
      });
    }

    setSubmittedMessage(true);
    setTimeout(() => {
      setSubmittedMessage(false);
      setIsQuickCreateOpen(false);
      setTitle('');
      setNotes('');
    }, 1000);
  };

  const createOptions = [
    { id: 'task', label: t('quickCreate_tabTask'), icon: CheckSquare },
    { id: 'inspection', label: t('nav_shiftInspections'), icon: ClipboardList },
    { id: 'issue', label: t('quickCreate_tabIssue'), icon: ShieldAlert },
    { id: 'incident', label: t('quickCreate_tabIncident'), icon: AlertOctagon },
    { id: 'document', label: t('quickCreate_tabDoc'), icon: FileText },
    { id: 'training', label: t('nav_sopTraining'), icon: GraduationCap },
    { id: 'audit', label: t('nav_audits'), icon: CalendarCheck },
  ];

  return (
    <div className="modal-overlay" onClick={() => setIsQuickCreateOpen(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 600 }}>
        {/* Header */}
        <div className="modal-header">
          <div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a' }}>{t('quickCreate_title')}</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{t('quickCreate_subtitle')}</div>
          </div>
          <button onClick={() => setIsQuickCreateOpen(false)} style={{ color: '#94a3b8' }}>
            <X size={18} />
          </button>
        </div>

        {/* Action Type Selector Grid */}
        <div style={{ padding: '12px 20px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
            {createOptions.map((opt) => {
              const IconComp = opt.icon;
              const isActive = activeType === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setActiveType(opt.id as any)}
                  style={{
                    padding: '8px 6px',
                    borderRadius: 6,
                    border: isActive ? '1px solid #0f766e' : '1px solid #e2e8f0',
                    background: isActive ? '#f0fdfa' : '#ffffff',
                    color: isActive ? '#0f766e' : '#475569',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  <IconComp size={15} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {submittedMessage ? (
              <div style={{ textAlign: 'center', padding: '30px 10px', color: '#16a34a' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>{t('quickCreate_success')}</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: 4 }}>
                  Dispatched to responsible location & logged in audit history.
                </div>
              </div>
            ) : (
              <>
                <div className="form-group">
                  <label className="form-label">{t('quickCreate_fieldTitle')} *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder={`e.g., ${
                      activeType === 'task'
                        ? 'Cold Room Evaporator Coil Clean'
                        : activeType === 'issue'
                        ? 'Fire extinguisher pressure pin missing'
                        : activeType === 'incident'
                        ? 'Oil splash near fryer vat 2'
                        : 'FSSAI License Renewal Copy'
                    }`}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="form-group">
                    <label className="form-label">{t('quickCreate_fieldLocation')} *</label>
                    <select
                      className="form-select"
                      value={locationId}
                      onChange={(e) => setLocationId(e.target.value)}
                    >
                      {locations.map((loc) => (
                        <option key={loc.id} value={loc.id}>
                          {loc.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">{t('quickCreate_fieldPriority')}</label>
                    <select
                      className="form-select"
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as Priority)}
                    >
                      <option value="LOW">{t('priority_LOW')} (Routine)</option>
                      <option value="MEDIUM">{t('priority_MEDIUM')} (Standard)</option>
                      <option value="HIGH">{t('priority_HIGH')} (Regulatory Exposure)</option>
                      <option value="CRITICAL">{t('priority_CRITICAL')} (Immediate Stop-Work)</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">{t('quickCreate_fieldNotes')}</label>
                  <textarea
                    className="form-textarea"
                    rows={3}
                    placeholder="Provide actionable guidance or observations for frontline staff..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </>
            )}
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsQuickCreateOpen(false)}
            >
              {t('action_cancel')}
            </button>
            <button type="submit" className="btn btn-primary" disabled={submittedMessage}>
              {t('quickCreate_submitBtn')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
