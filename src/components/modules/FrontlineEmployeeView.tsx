'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  CheckSquare,
  ClipboardList,
  AlertOctagon,
  GraduationCap,
  Clock,
  CheckCircle,
  AlertTriangle,
  Play,
  Camera,
  ChevronRight,
  ShieldCheck,
  Thermometer,
  Globe,
} from 'lucide-react';

export default function FrontlineEmployeeView() {
  const {
    tasks,
    inspections,
    trainingList,
    currentUser,
    toggleCheckItem,
    completeTask,
    setIsInspectionRunnerOpen,
    setActiveInspectionId,
    setIsQuickCreateOpen,
    setActiveTab,
  } = useApp();

  const { locale, setLocale, t, languages } = useLanguage();

  const [activeShiftFilter, setActiveShiftFilter] = useState<'today' | 'overdue' | 'completed'>('today');

  // Filter tasks assigned to frontline staff
  const myTasks = tasks.filter((t) => t.assignedToRole === 'FRONTLINE_EMPLOYEE');
  const todayTasks = myTasks.filter((t) => t.status === 'IN_PROGRESS' || t.status === 'NOT_STARTED');
  const overdueTasks = myTasks.filter((t) => t.status === 'OVERDUE');
  const completedTasks = myTasks.filter((t) => t.status === 'COMPLETED');

  // Active in-progress inspection
  const activeInspection = inspections[0];

  // Training due
  const pendingTraining = trainingList.filter((tr) => tr.status === 'DUE_SOON' || tr.status === 'NOT_STARTED')[0];

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', paddingBottom: 40 }}>
      {/* Quick Mobile Language Pill Switcher */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#ffffff',
          borderRadius: 12,
          padding: '6px 10px',
          marginBottom: 12,
          border: '1px solid #e2e8f0',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>
          <Globe size={14} color="#0f766e" />
          <span>{t('language')}:</span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLocale(lang.code)}
              style={{
                padding: '4px 10px',
                borderRadius: 8,
                fontSize: '0.74rem',
                fontWeight: 600,
                background: locale === lang.code ? '#0f766e' : '#f1f5f9',
                color: locale === lang.code ? '#ffffff' : '#475569',
                transition: 'all 0.15s ease',
              }}
            >
              {lang.nativeName}
            </button>
          ))}
        </div>
      </div>

      {/* Frontline Shift Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#ffffff',
          borderRadius: 20,
          padding: '20px 20px',
          marginBottom: 16,
          boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <span className="badge" style={{ background: 'rgba(45, 212, 191, 0.2)', color: '#2dd4bf', border: 'none' }}>
            {t('frontline_morningShift')}
          </span>
          <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
            {new Date().toLocaleDateString(locale === 'mr' ? 'mr-IN' : locale === 'hi' ? 'hi-IN' : 'en-IN', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
            })}
          </span>
        </div>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>
          {t('frontline_hello')}, {currentUser.name}
        </h2>
        <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: 2 }}>
          {currentUser.locationName} • {t('frontline_station')}
        </div>

        {/* Quick Shift Summary Pills */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 16 }}>
          <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 8px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff' }}>{todayTasks.length}</div>
            <div style={{ fontSize: '0.65rem', color: '#94a3b8', textTransform: 'uppercase' }}>{t('frontline_tasksDue')}</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 8px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: overdueTasks.length > 0 ? '#f87171' : '#4ade80' }}>
              {overdueTasks.length}
            </div>
            <div style={{ fontSize: '0.65rem', color: '#94a3b8', textTransform: 'uppercase' }}>{t('frontline_overdue')}</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 10, padding: '10px 8px', textAlign: 'center' }}>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: '#4ade80' }}>{completedTasks.length}</div>
            <div style={{ fontSize: '0.65rem', color: '#94a3b8', textTransform: 'uppercase' }}>{t('frontline_completed')}</div>
          </div>
        </div>
      </div>

      {/* Primary Shift Inspection Hero CTA */}
      {activeInspection && (
        <div
          style={{
            background: '#ffffff',
            borderRadius: 16,
            border: '2px solid #0f766e',
            padding: 16,
            marginBottom: 16,
            boxShadow: '0 4px 6px -1px rgba(15, 118, 110, 0.1)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <span className="badge badge-warning">
              <Clock size={12} /> {t('frontline_activeShiftInspection')}
            </span>
            <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>
              {activeInspection.passedChecks + activeInspection.failedChecks} / {activeInspection.totalChecks} {t('frontline_itemsCount')}
            </span>
          </div>

          <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', marginBottom: 4 }}>
            {activeInspection.templateTitle}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#475569', marginBottom: 12 }}>
            {t('frontline_inspectionDesc')}
          </div>

          <button
            className="btn btn-primary"
            onClick={() => {
              setActiveInspectionId(activeInspection.id);
              setIsInspectionRunnerOpen(true);
            }}
            style={{ width: '100%', padding: '12px', fontSize: '0.9rem', gap: 8, borderRadius: 10 }}
          >
            <Play size={16} /> {t('frontline_resumeInspection')}
          </button>
        </div>
      )}

      {/* Quick Hazard Reporting Trigger */}
      <div
        onClick={() => setIsQuickCreateOpen(true)}
        style={{
          background: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: 12,
          padding: '12px 16px',
          marginBottom: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: '#dc2626',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AlertOctagon size={18} />
          </div>
          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#991b1b' }}>
              {t('frontline_reportHazardTitle')}
            </div>
            <div style={{ fontSize: '0.7rem', color: '#b91c1c' }}>
              {t('frontline_reportHazardDesc')}
            </div>
          </div>
        </div>
        <ChevronRight size={18} color="#dc2626" />
      </div>

      {/* Task Filters Tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
        <button
          className={`btn ${activeShiftFilter === 'today' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveShiftFilter('today')}
          style={{ flex: 1, borderRadius: 8 }}
        >
          {t('frontline_tabToday')} ({todayTasks.length})
        </button>
        <button
          className={`btn ${activeShiftFilter === 'overdue' ? 'btn-danger' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveShiftFilter('overdue')}
          style={{ flex: 1, borderRadius: 8 }}
        >
          {t('frontline_tabOverdue')} ({overdueTasks.length})
        </button>
        <button
          className={`btn ${activeShiftFilter === 'completed' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveShiftFilter('completed')}
          style={{ flex: 1, borderRadius: 8 }}
        >
          {t('frontline_tabCompleted')} ({completedTasks.length})
        </button>
      </div>

      {/* Tasks List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
        {(activeShiftFilter === 'today' ? todayTasks : activeShiftFilter === 'overdue' ? overdueTasks : completedTasks).map((task) => (
          <div
            key={task.id}
            style={{
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: 12,
              padding: 16,
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
              <div>
                <span
                  className={`badge ${
                    task.priority === 'CRITICAL'
                      ? 'badge-danger'
                      : task.priority === 'HIGH'
                      ? 'badge-warning'
                      : 'badge-neutral'
                  }`}
                  style={{ fontSize: '0.65rem' }}
                >
                  {t(`priority_${task.priority}` as any)}
                </span>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a', marginTop: 4 }}>
                  {task.title}
                </div>
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>
                {task.dueTime}
              </div>
            </div>

            <div style={{ fontSize: '0.75rem', color: '#475569', marginBottom: 12 }}>
              {task.instructions}
            </div>

            {/* In-Line Checklist Items (Large Tap Targets) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
              {task.checklistItems.map((ci) => (
                <div
                  key={ci.id}
                  onClick={() => toggleCheckItem(task.id, ci.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '8px 10px',
                    borderRadius: 8,
                    background: ci.done ? '#f0fdf4' : '#f8fafc',
                    border: `1px solid ${ci.done ? '#bbf7d0' : '#e2e8f0'}`,
                    cursor: 'pointer',
                    userSelect: 'none',
                  }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 4,
                      border: `2px solid ${ci.done ? '#16a34a' : '#94a3b8'}`,
                      background: ci.done ? '#16a34a' : '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                    }}
                  >
                    {ci.done && <CheckCircle size={14} />}
                  </div>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 500,
                      color: ci.done ? '#15803d' : '#0f172a',
                      textDecoration: ci.done ? 'line-through' : 'none',
                    }}
                  >
                    {ci.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Task Action Button */}
            {task.status !== 'COMPLETED' ? (
              <button
                className="btn btn-primary"
                onClick={() => completeTask(task.id)}
                style={{ width: '100%', padding: '10px', fontSize: '0.84rem', gap: 6, borderRadius: 8 }}
              >
                <CheckCircle size={15} /> {t('frontline_completeChecklistBtn')}
              </button>
            ) : (
              <div
                style={{
                  textAlign: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#16a34a',
                  padding: 6,
                  background: '#f0fdf4',
                  borderRadius: 6,
                }}
              >
                {t('frontline_checklistDone')} ✓
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mandatory Training Card */}
      {pendingTraining && (
        <div
          style={{
            background: '#ffffff',
            borderRadius: 14,
            border: '1px solid #e2e8f0',
            padding: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <GraduationCap size={18} color="#0f766e" />
            <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a' }}>
              {t('frontline_sopTrainingCard')}
            </div>
          </div>
          <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#334155' }}>
            {pendingTraining.courseTitle}
          </div>
          <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 2, marginBottom: 12 }}>
            Due by {pendingTraining.dueDate} • 10 min reading + quiz
          </div>
          <button
            className="btn btn-secondary"
            onClick={() => setActiveTab('training')}
            style={{ width: '100%', padding: '8px', fontSize: '0.8rem', borderRadius: 8 }}
          >
            {t('frontline_startTrainingBtn')}
          </button>
        </div>
      )}
    </div>
  );
}
