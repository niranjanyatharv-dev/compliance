'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Wifi, Battery, Signal, ArrowLeft, RefreshCw, X } from 'lucide-react';

export default function MobileDeviceFrame({ children }: { children: React.ReactNode }) {
  const { setIsMobileSimulator, currentRole, setCurrentRole } = useApp();

  return (
    <div className="mobile-simulator-wrapper">
      {/* Simulator Control Tooling Header */}
      <div
        style={{
          position: 'fixed',
          top: 70,
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#0f172a',
          color: '#ffffff',
          borderRadius: 30,
          padding: '6px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          fontSize: '0.78rem',
          zIndex: 45,
          boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)',
        }}
      >
        <span style={{ color: '#2dd4bf', fontWeight: 600 }}>Frontline Smartphone Simulator</span>
        <span style={{ color: '#64748b' }}>•</span>
        <span>Simulating Android / iOS Kitchen Device</span>
        <button
          onClick={() => setIsMobileSimulator(false)}
          className="btn btn-secondary btn-sm"
          style={{ padding: '2px 8px', fontSize: '0.7rem', color: '#ffffff', borderColor: '#334155' }}
        >
          Exit Simulator
        </button>
      </div>

      {/* Realistic Mobile Device Frame */}
      <div className="phone-frame">
        {/* Notch & Camera Dot */}
        <div className="phone-notch" />

        {/* Mobile Status Bar */}
        <div className="phone-status-bar">
          <span>9:41</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Signal size={12} />
            <Wifi size={12} />
            <Battery size={13} />
          </div>
        </div>

        {/* Scrollable Viewport */}
        <div className="phone-viewport" style={{ padding: '12px 14px' }}>
          {children}
        </div>

        {/* Home Indicator Bar */}
        <div className="phone-bottom-bar">
          <div className="home-indicator" />
        </div>
      </div>
    </div>
  );
}
