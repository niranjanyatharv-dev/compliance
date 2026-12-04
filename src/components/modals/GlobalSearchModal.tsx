'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Search, X, CheckSquare, ClipboardList, ShieldAlert, FileText, ArrowRight } from 'lucide-react';

export default function GlobalSearchModal() {
  const { isSearchModalOpen, setIsSearchModalOpen, tasks, inspections, capaList, documents, setActiveTab } = useApp();
  const [query, setQuery] = useState('');

  if (!isSearchModalOpen) return null;

  const q = query.toLowerCase().trim();

  // Search results
  const matchedTasks = tasks.filter((t) => t.title.toLowerCase().includes(q) || t.locationName.toLowerCase().includes(q)).slice(0, 3);
  const matchedInspections = inspections.filter((i) => i.templateTitle.toLowerCase().includes(q) || i.code.toLowerCase().includes(q)).slice(0, 3);
  const matchedCapa = capaList.filter((c) => c.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)).slice(0, 3);
  const matchedDocs = documents.filter((d) => d.title.toLowerCase().includes(q) || d.documentNumber.toLowerCase().includes(q)).slice(0, 3);

  const totalMatches = matchedTasks.length + matchedInspections.length + matchedCapa.length + matchedDocs.length;

  const navigateTo = (tab: string) => {
    setActiveTab(tab);
    setIsSearchModalOpen(false);
  };

  return (
    <div className="modal-overlay" onClick={() => setIsSearchModalOpen(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 560 }}>
        {/* Search Input Bar */}
        <div
          style={{
            padding: '14px 20px',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            background: '#ffffff',
          }}
        >
          <Search size={18} color="#0f766e" />
          <input
            type="text"
            placeholder="Type to search tasks, inspections, CAPA, documents, FSSAI..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontSize: '0.95rem',
              color: '#0f172a',
            }}
          />
          <button
            onClick={() => setIsSearchModalOpen(false)}
            style={{ color: '#94a3b8', padding: 4 }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Results List */}
        <div style={{ padding: '16px 20px', maxHeight: 420, overflowY: 'auto' }}>
          {query.length === 0 ? (
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 10 }}>
                Quick Jump Shortcuts
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => navigateTo('capa')}
                  style={{ justifyContent: 'flex-start', gap: 8, padding: '10px 12px' }}
                >
                  <ShieldAlert size={16} color="#dc2626" />
                  <span>High-Risk Issues ({capaList.filter((c) => c.severity === 'HIGH' || c.severity === 'CRITICAL').length})</span>
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => navigateTo('documents')}
                  style={{ justifyContent: 'flex-start', gap: 8, padding: '10px 12px' }}
                >
                  <FileText size={16} color="#d97706" />
                  <span>Expiring Documents ({documents.filter((d) => d.status === 'EXPIRING_SOON' || d.status === 'EXPIRED').length})</span>
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => navigateTo('tasks')}
                  style={{ justifyContent: 'flex-start', gap: 8, padding: '10px 12px' }}
                >
                  <CheckSquare size={16} color="#0f766e" />
                  <span>Overdue Tasks ({tasks.filter((t) => t.status === 'OVERDUE').length})</span>
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => navigateTo('audit-pack')}
                  style={{ justifyContent: 'flex-start', gap: 8, padding: '10px 12px' }}
                >
                  <ClipboardList size={16} color="#0284c7" />
                  <span>Audit Pack Generator</span>
                </button>
              </div>
            </div>
          ) : totalMatches === 0 ? (
            <div style={{ textAlign: 'center', padding: '30px 10px', color: '#64748b' }}>
              No matching records found for "{query}".
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {matchedTasks.length > 0 && (
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 6 }}>
                    Tasks
                  </div>
                  {matchedTasks.map((t) => (
                    <div
                      key={t.id}
                      onClick={() => navigateTo('tasks')}
                      style={{
                        padding: '8px 10px',
                        borderRadius: 6,
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        marginBottom: 4,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <CheckSquare size={15} color="#0f766e" />
                        <div>
                          <div style={{ fontSize: '0.8125rem', fontWeight: 600 }}>{t.title}</div>
                          <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{t.locationName} • Due: {t.dueTime}</div>
                        </div>
                      </div>
                      <ArrowRight size={14} color="#94a3b8" />
                    </div>
                  ))}
                </div>
              )}

              {matchedCapa.length > 0 && (
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 6 }}>
                    Issues & CAPA
                  </div>
                  {matchedCapa.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => navigateTo('capa')}
                      style={{
                        padding: '8px 10px',
                        borderRadius: 6,
                        background: '#fef2f2',
                        border: '1px solid #fecaca',
                        marginBottom: 4,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <ShieldAlert size={15} color="#dc2626" />
                        <div>
                          <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#991b1b' }}>{c.code}: {c.title}</div>
                          <div style={{ fontSize: '0.7rem', color: '#b91c1c' }}>Severity: {c.severity} • {c.locationName}</div>
                        </div>
                      </div>
                      <ArrowRight size={14} color="#dc2626" />
                    </div>
                  ))}
                </div>
              )}

              {matchedDocs.length > 0 && (
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 6 }}>
                    Documents & Licenses
                  </div>
                  {matchedDocs.map((d) => (
                    <div
                      key={d.id}
                      onClick={() => navigateTo('documents')}
                      style={{
                        padding: '8px 10px',
                        borderRadius: 6,
                        background: '#f8fafc',
                        border: '1px solid #e2e8f0',
                        marginBottom: 4,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <FileText size={15} color="#0284c7" />
                        <div>
                          <div style={{ fontSize: '0.8125rem', fontWeight: 600 }}>{d.title}</div>
                          <div style={{ fontSize: '0.7rem', color: '#64748b' }}>Number: {d.documentNumber} • {d.status}</div>
                        </div>
                      </div>
                      <ArrowRight size={14} color="#94a3b8" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
            Press <kbd style={{ padding: '2px 4px', background: '#e2e8f0', borderRadius: 3 }}>ESC</kbd> to exit
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => setIsSearchModalOpen(false)}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
