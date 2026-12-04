'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  Settings,
  Building,
  Bell,
  CreditCard,
  Shield,
  Download,
  RotateCcw,
  CheckCircle,
  Save,
  Globe,
} from 'lucide-react';

export default function SettingsView() {
  const { resetAllData } = useApp();
  const { locale, setLocale, t, languages } = useLanguage();

  const [orgName, setOrgName] = useState('Green Leaf Hospitality');
  const [whatsappAlerts, setWhatsappAlerts] = useState(true);
  const [emailDigest, setEmailDigest] = useState(true);
  const [tempExcursionAlerts, setTempExcursionAlerts] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div style={{ maxWidth: 840, margin: '0 auto' }}>
      {/* Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Settings size={22} color="#0f766e" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              {t('settings_title')}
            </h1>
          </div>
          <p className="card-subtitle">
            Manage business profile, language preferences, notification rules, escalation workflows, and data retention.
          </p>
        </div>
      </div>

      {/* Language & Regional Localization Card */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <Globe size={18} color="#0f766e" /> {t('settings_languageSection')}
        </div>
        <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: 16 }}>
          {t('settings_languageDesc')}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {languages.map((lang) => {
            const isSelected = locale === lang.code;
            return (
              <div
                key={lang.code}
                onClick={() => setLocale(lang.code)}
                style={{
                  border: isSelected ? '2px solid #0f766e' : '1px solid #e2e8f0',
                  background: isSelected ? '#f0fdfa' : '#ffffff',
                  borderRadius: 12,
                  padding: 16,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  position: 'relative',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: 6,
                      background: isSelected ? '#ccfbf1' : '#f1f5f9',
                      color: isSelected ? '#0f766e' : '#475569',
                    }}
                  >
                    {lang.badge}
                  </span>
                  {isSelected && <CheckCircle size={18} color="#0f766e" />}
                </div>

                <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0f172a' }}>
                  {lang.nativeName}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 2 }}>
                  {lang.name}
                </div>
                <div style={{ fontSize: '0.72rem', color: '#475569', marginTop: 8, lineHeight: 1.35 }}>
                  {lang.code === 'en'
                    ? t('settings_langEnDesc')
                    : lang.code === 'hi'
                    ? t('settings_langHiDesc')
                    : t('settings_langMrDesc')}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSave}>
        {/* Organisation Profile Card */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Building size={18} color="#0f766e" /> Organisation Details
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Business / Legal Entity Name *</label>
              <input
                type="text"
                className="form-input"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Industry Sector</label>
              <input
                type="text"
                className="form-input"
                value="Restaurant, Café & Boutique Hotel Group"
                disabled
              />
            </div>

            <div className="form-group">
              <label className="form-label">Headquarters State & City</label>
              <input
                type="text"
                className="form-input"
                value="Madhya Pradesh, Indore"
                disabled
              />
            </div>

            <div className="form-group">
              <label className="form-label">Active Locations Under Tenant</label>
              <input
                type="text"
                className="form-input"
                value="3 Sites (Indore, Bhopal, Ujjain)"
                disabled
              />
            </div>
          </div>
        </div>

        {/* Real-Time Notification & Escalation Rules */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Bell size={18} color="#0f766e" /> Alert & Escalation Rules (WhatsApp / SMS)
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#0f172a' }}>
                  Critical Temperature Excursion Escalations
                </div>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                  Send immediate WhatsApp alert to General Manager if walk-in chiller or salad counter exceeds 5.0°C.
                </div>
              </div>
              <input
                type="checkbox"
                checked={tempExcursionAlerts}
                onChange={(e) => setTempExcursionAlerts(e.target.checked)}
              />
            </label>

            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#0f172a' }}>
                  Daily Morning Shift Task Reminders
                </div>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                  Send shift opening checklist notification to frontline line cooks at 09:30 AM.
                </div>
              </div>
              <input
                type="checkbox"
                checked={whatsappAlerts}
                onChange={(e) => setWhatsappAlerts(e.target.checked)}
              />
            </label>

            <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#0f172a' }}>
                  Document Expiry Advance Alerts (30 Days & 7 Days)
                </div>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>
                  Alert business owner prior to FSSAI license, pest AMC, or fire safety certificate expiration.
                </div>
              </div>
              <input
                type="checkbox"
                checked={emailDigest}
                onChange={(e) => setEmailDigest(e.target.checked)}
              />
            </label>
          </div>
        </div>

        {/* Subscription & Billing Card */}
        <div className="card" style={{ marginBottom: 20 }}>
          <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <CreditCard size={18} color="#0f766e" /> SaaS Subscription & Billing
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 14, background: '#f8fafc', borderRadius: 8, border: '1px solid #e2e8f0' }}>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>
                Growth Tier (Multi-Location Hospitality)
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 2 }}>
                Includes 3 Active Locations • Unlimited Staff Accounts • Flagship Audit Pack Compiler
              </div>
            </div>
            <span className="badge badge-success">Active Plan</span>
          </div>
        </div>

        {/* Prototype Reset / Data Sandbox Utility */}
        <div className="card" style={{ marginBottom: 20, border: '1px dashed #cbd5e1' }}>
          <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, color: '#475569' }}>
            <RotateCcw size={16} /> Prototype State Reset
          </div>
          <p style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: 12 }}>
            Reset all tasks, temperature readings, CAPA tickets, and documents back to initial baseline seed data.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              resetAllData();
              alert('All sample records reset to original baseline state.');
            }}
            style={{ gap: 6 }}
          >
            <RotateCcw size={13} /> Reset Mock State to Seed
          </button>
        </div>

        {/* Submit */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
          {isSaved && (
            <span style={{ color: '#16a34a', fontSize: '0.84rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
              <CheckCircle size={16} /> Settings Saved Successfully!
            </span>
          )}
          <button type="submit" className="btn btn-primary" style={{ gap: 6, padding: '10px 24px' }}>
            <Save size={15} /> {t('action_save')} {t('nav_settings')}
          </button>
        </div>
      </form>
    </div>
  );
}
