'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  CheckSquare,
  Clock,
  Plus,
  Search,
  Filter,
  CheckCircle,
  AlertCircle,
  User,
  Calendar,
  Building,
  ArrowRight,
} from 'lucide-react';
import { Task, TaskStatus } from '@/types';

export default function TaskManagementView() {
  const { tasks, toggleCheckItem, completeTask, setIsQuickCreateOpen, locations } = useApp();

  const [activeTabSub, setActiveTabSub] = useState<'my' | 'all' | 'scheduled' | 'overdue' | 'completed'>('all');
  const [search, setSearch] = useState('');
  const [selectedTask, setSelectedTask] = useState<Task | null>(tasks[0] || null);

  const filteredTasks = tasks.filter((t) => {
    if (activeTabSub === 'my' && t.assignedToRole !== 'FRONTLINE_EMPLOYEE') return false;
    if (activeTabSub === 'overdue' && t.status !== 'OVERDUE') return false;
    if (activeTabSub === 'completed' && t.status !== 'COMPLETED') return false;
    if (activeTabSub === 'scheduled' && (t.status === 'COMPLETED' || t.status === 'OVERDUE')) return false;

    if (
      search &&
      !t.title.toLowerCase().includes(search.toLowerCase()) &&
      !t.locationName.toLowerCase().includes(search.toLowerCase())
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
            <CheckSquare size={22} color="#0f766e" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Shift Task Management
            </h1>
          </div>
          <p className="card-subtitle">
            Daily morning and evening shift checklists, recurring SOPs, and frontline assignments.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setIsQuickCreateOpen(true)}
          style={{ gap: 6 }}
        >
          <Plus size={15} /> Create Shift Task
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {[
          { id: 'all', label: `All Tasks (${tasks.length})` },
          { id: 'my', label: 'Frontline Shift Tasks' },
          { id: 'scheduled', label: 'Scheduled / In Progress' },
          { id: 'overdue', label: `Overdue (${tasks.filter((t) => t.status === 'OVERDUE').length})`, isDanger: true },
          { id: 'completed', label: 'Completed' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTabSub(tab.id as any)}
            className={`btn ${
              activeTabSub === tab.id
                ? tab.isDanger
                  ? 'btn-danger'
                  : 'btn-primary'
                : 'btn-secondary'
            } btn-sm`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Table & Detail Split */}
      <div style={{ display: 'grid', gridTemplateColumns: selectedTask ? '1.5fr 1fr' : '1fr', gap: 20 }}>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Task Title</th>
                <th>Location</th>
                <th>Assigned To</th>
                <th>Due Time</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map((t) => {
                const isSelected = selectedTask?.id === t.id;
                return (
                  <tr
                    key={t.id}
                    onClick={() => setSelectedTask(t)}
                    style={{
                      background: isSelected ? '#f0fdfa' : 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    <td>
                      <div style={{ fontWeight: 600, color: '#0f172a' }}>{t.title}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                        Frequency: {t.frequency} • {t.department}
                      </div>
                    </td>
                    <td style={{ fontSize: '0.75rem' }}>{t.locationName}</td>
                    <td style={{ fontSize: '0.75rem' }}>{t.assignedToName}</td>
                    <td style={{ fontSize: '0.75rem' }}>
                      {t.dueDate} at {t.dueTime}
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          t.priority === 'CRITICAL'
                            ? 'badge-danger'
                            : t.priority === 'HIGH'
                            ? 'badge-warning'
                            : 'badge-neutral'
                        }`}
                      >
                        {t.priority}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          t.status === 'COMPLETED'
                            ? 'badge-success'
                            : t.status === 'OVERDUE'
                            ? 'badge-danger'
                            : t.status === 'IN_PROGRESS'
                            ? 'badge-warning'
                            : 'badge-neutral'
                        }`}
                      >
                        {t.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td>
                      {t.status !== 'COMPLETED' ? (
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            completeTask(t.id);
                          }}
                        >
                          Complete
                        </button>
                      ) : (
                        <span style={{ fontSize: '0.75rem', color: '#16a34a', fontWeight: 600 }}>Done ✓</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Selected Task Detail Drawer */}
        {selectedTask && (
          <div className="card" style={{ padding: 22 }}>
            <div style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: 12, marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                <span className="badge badge-warning">{selectedTask.priority} Priority</span>
                <span
                  className={`badge ${
                    selectedTask.status === 'COMPLETED'
                      ? 'badge-success'
                      : selectedTask.status === 'OVERDUE'
                      ? 'badge-danger'
                      : 'badge-neutral'
                  }`}
                >
                  {selectedTask.status}
                </span>
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>
                {selectedTask.title}
              </h3>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 2 }}>
                Site: {selectedTask.locationName} • Dept: {selectedTask.department}
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                Shift Instructions:
              </span>
              <p style={{ fontSize: '0.8rem', color: '#334155', marginTop: 4, lineHeight: 1.45 }}>
                {selectedTask.instructions}
              </p>
            </div>

            {/* Checklist */}
            <div style={{ marginBottom: 16 }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 8, display: 'block' }}>
                Checklist Steps:
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {selectedTask.checklistItems.map((ci) => (
                  <div
                    key={ci.id}
                    onClick={() => toggleCheckItem(selectedTask.id, ci.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '8px 10px',
                      background: ci.done ? '#f0fdf4' : '#f8fafc',
                      borderRadius: 6,
                      border: `1px solid ${ci.done ? '#bbf7d0' : '#e2e8f0'}`,
                      cursor: 'pointer',
                      fontSize: '0.78rem',
                    }}
                  >
                    <CheckCircle size={15} color={ci.done ? '#16a34a' : '#94a3b8'} />
                    <span style={{ textDecoration: ci.done ? 'line-through' : 'none', color: ci.done ? '#15803d' : '#0f172a' }}>
                      {ci.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {selectedTask.status !== 'COMPLETED' ? (
              <button
                className="btn btn-primary"
                onClick={() => completeTask(selectedTask.id)}
                style={{ width: '100%', padding: '10px', gap: 6 }}
              >
                <CheckCircle size={15} /> Mark Task Fully Completed
              </button>
            ) : (
              <div style={{ background: '#f0fdf4', padding: 10, borderRadius: 6, textAlign: 'center', color: '#16a34a', fontSize: '0.78rem', fontWeight: 600 }}>
                Completed by {selectedTask.completedByName} on {new Date(selectedTask.completedAt || Date.now()).toLocaleTimeString()}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
