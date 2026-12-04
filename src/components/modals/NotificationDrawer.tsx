'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { X, Check, AlertTriangle, AlertCircle, Info, ArrowRight } from 'lucide-react';

export default function NotificationDrawer() {
  const {
    isNotificationOpen,
    setIsNotificationOpen,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setActiveTab,
  } = useApp();

  if (!isNotificationOpen) return null;

  const handleNotificationClick = (id: string, linkTab?: string) => {
    markNotificationAsRead(id);
    if (linkTab) {
      setActiveTab(linkTab);
      setIsNotificationOpen(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 60,
        right: 24,
        width: 380,
        background: '#ffffff',
        borderRadius: 12,
        border: '1px solid #e2e8f0',
        boxShadow: '0 20px 25px -5px rgba(15, 23, 42, 0.15)',
        zIndex: 55,
        display: 'flex',
        flexDirection: 'column',
        maxHeight: 520,
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '12px 16px',
          borderBottom: '1px solid #e2e8f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#0f172a' }}>
            Notifications & Escalations
          </span>
          <span className="badge badge-neutral" style={{ fontSize: '0.65rem' }}>
            {notifications.filter((n) => !n.read).length} new
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            onClick={markAllNotificationsAsRead}
            style={{ fontSize: '0.72rem', color: '#0f766e', fontWeight: 600 }}
          >
            Mark all read
          </button>
          <button onClick={() => setIsNotificationOpen(false)} style={{ color: '#94a3b8', padding: 2 }}>
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Notification Items */}
      <div style={{ overflowY: 'auto', padding: '8px 12px', flex: 1 }}>
        {notifications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '30px 10px', color: '#64748b', fontSize: '0.8rem' }}>
            No new notifications.
          </div>
        ) : (
          notifications.map((n) => {
            const isCrit = n.type === 'CRITICAL';
            const isWarn = n.type === 'WARNING';
            return (
              <div
                key={n.id}
                onClick={() => handleNotificationClick(n.id, n.linkTab)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 8,
                  marginBottom: 6,
                  background: !n.read ? (isCrit ? '#fef2f2' : isWarn ? '#fffbeb' : '#f0fdfa') : '#ffffff',
                  border: `1px solid ${!n.read ? (isCrit ? '#fecaca' : isWarn ? '#fde68a' : '#ccfbf1') : '#f1f5f9'}`,
                  cursor: 'pointer',
                  transition: 'background 150ms',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  {isCrit ? (
                    <AlertCircle size={16} color="#dc2626" style={{ marginTop: 2, flexShrink: 0 }} />
                  ) : isWarn ? (
                    <AlertTriangle size={16} color="#d97706" style={{ marginTop: 2, flexShrink: 0 }} />
                  ) : (
                    <Info size={16} color="#0f766e" style={{ marginTop: 2, flexShrink: 0 }} />
                  )}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#0f172a' }}>{n.title}</div>
                      <span style={{ fontSize: '0.65rem', color: '#64748b' }}>{n.time}</span>
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#475569', marginTop: 2, lineHeight: 1.35 }}>
                      {n.message}
                    </div>
                    {n.linkTab && (
                      <div
                        style={{
                          marginTop: 6,
                          fontSize: '0.7rem',
                          color: '#0f766e',
                          fontWeight: 600,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                        }}
                      >
                        View affected module <ArrowRight size={12} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '8px 16px',
          borderTop: '1px solid #e2e8f0',
          background: '#f8fafc',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.7rem',
          color: '#64748b',
        }}
      >
        <span>WhatsApp Alerts: Configured</span>
        <span>SMS Fallback: Active</span>
      </div>
    </div>
  );
}
