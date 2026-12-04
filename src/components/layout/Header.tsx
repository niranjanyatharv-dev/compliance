'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useLanguage } from '@/context/LanguageContext';
import { UserRole } from '@/types';
import {
  Search,
  Plus,
  Bell,
  Smartphone,
  Monitor,
  MapPin,
  ChevronDown,
  ShieldCheck,
  CheckCircle,
  AlertTriangle,
  UserCheck,
  Building,
  Globe,
} from 'lucide-react';

export default function Header() {
  const {
    currentRole,
    setCurrentRole,
    currentLocationId,
    setCurrentLocationId,
    locations,
    isMobileSimulator,
    setIsMobileSimulator,
    currentUser,
    notifications,
    setIsQuickCreateOpen,
    setIsSearchModalOpen,
    isNotificationOpen,
    setIsNotificationOpen,
  } = useApp();

  const { locale, setLocale, t, languages, currentLanguage } = useLanguage();

  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [locDropdownOpen, setLocDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const roleLabels: Record<UserRole, { label: string; class: string; desc: string }> = {
    BUSINESS_OWNER: {
      label: t('role_BUSINESS_OWNER'),
      class: 'owner',
      desc: t('role_BUSINESS_OWNER_desc'),
    },
    LOCATION_MANAGER: {
      label: t('role_LOCATION_MANAGER'),
      class: 'manager',
      desc: t('role_LOCATION_MANAGER_desc'),
    },
    FRONTLINE_EMPLOYEE: {
      label: t('role_FRONTLINE_EMPLOYEE'),
      class: 'employee',
      desc: t('role_FRONTLINE_EMPLOYEE_desc'),
    },
    COMPLIANCE_OFFICER: {
      label: t('role_COMPLIANCE_OFFICER'),
      class: 'auditor',
      desc: t('role_COMPLIANCE_OFFICER_desc'),
    },
    PLATFORM_SUPER_ADMIN: {
      label: t('role_PLATFORM_SUPER_ADMIN'),
      class: 'super-admin',
      desc: t('role_PLATFORM_SUPER_ADMIN_desc'),
    },
  };

  const activeLocName =
    currentLocationId === 'all'
      ? t('allLocationsGroup')
      : locations.find((l) => l.id === currentLocationId)?.name || 'Select Location';

  return (
    <header className="top-header">
      {/* Left: Location Selector & Quick Search */}
      <div className="header-left">
        {/* Location Dropdown (for Multi-Location tenants) */}
        {currentRole !== 'PLATFORM_SUPER_ADMIN' && (
          <div style={{ position: 'relative' }}>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setLocDropdownOpen(!locDropdownOpen);
                setRoleDropdownOpen(false);
              }}
              style={{ gap: 8, fontSize: '0.8rem', padding: '6px 12px' }}
            >
              <MapPin size={15} color="#0f766e" />
              <span style={{ fontWeight: 600 }}>{activeLocName}</span>
              <ChevronDown size={14} color="#64748b" />
            </button>

            {locDropdownOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  marginTop: 6,
                  width: 280,
                  background: '#ffffff',
                  borderRadius: 10,
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                  zIndex: 60,
                  padding: 6,
                }}
              >
                <div style={{ fontSize: '0.7rem', fontWeight: 700, padding: '6px 10px', color: '#64748b', textTransform: 'uppercase' }}>
                  {t('selectAllSites')}
                </div>
                {currentRole === 'BUSINESS_OWNER' || currentRole === 'COMPLIANCE_OFFICER' ? (
                  <button
                    onClick={() => {
                      setCurrentLocationId('all');
                      setLocDropdownOpen(false);
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '8px 10px',
                      borderRadius: 6,
                      background: currentLocationId === 'all' ? '#f0fdfa' : 'transparent',
                      color: currentLocationId === 'all' ? '#0f766e' : '#0f172a',
                      fontWeight: currentLocationId === 'all' ? 600 : 400,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: '0.8125rem',
                    }}
                  >
                    <Building size={15} /> {t('allLocationsGroup')}
                  </button>
                ) : null}
                {locations.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => {
                      setCurrentLocationId(loc.id);
                      setLocDropdownOpen(false);
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '8px 10px',
                      borderRadius: 6,
                      background: currentLocationId === loc.id ? '#f0fdfa' : 'transparent',
                      color: currentLocationId === loc.id ? '#0f766e' : '#0f172a',
                      fontWeight: currentLocationId === loc.id ? 600 : 400,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: '0.8125rem',
                    }}
                  >
                    <MapPin size={15} />
                    <div>
                      <div style={{ fontWeight: 500 }}>{loc.name}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>FSSAI: {loc.fssaiNumber}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Global Search Trigger (Cmd+K) */}
        <button
          className="btn btn-secondary"
          onClick={() => setIsSearchModalOpen(true)}
          style={{ gap: 8, color: '#64748b', minWidth: 220, justifyContent: 'flex-start' }}
        >
          <Search size={14} />
          <span style={{ fontSize: '0.8125rem' }}>{t('searchPlaceholder')}</span>
          <kbd
            style={{
              marginLeft: 'auto',
              padding: '2px 5px',
              fontSize: '0.65rem',
              background: '#f1f5f9',
              borderRadius: 4,
              border: '1px solid #cbd5e1',
            }}
          >
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right: Role Switcher, Mobile Toggle, Language Switcher, Notifications & Quick Create */}
      <div className="header-right">
        {/* Interactive Role Switcher */}
        <div style={{ position: 'relative' }}>
          <button
            className={`role-badge-pill ${roleLabels[currentRole].class}`}
            onClick={() => {
              setRoleDropdownOpen(!roleDropdownOpen);
              setLocDropdownOpen(false);
              setLangDropdownOpen(false);
            }}
            title={t('switchSimulatedRole')}
          >
            <UserCheck size={14} />
            <span>{t('roleLabelPrefix')} {roleLabels[currentRole].label}</span>
            <ChevronDown size={12} />
          </button>

          {roleDropdownOpen && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: 6,
                width: 330,
                background: '#ffffff',
                borderRadius: 10,
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                zIndex: 60,
                padding: 8,
              }}
            >
              <div style={{ fontSize: '0.7rem', fontWeight: 700, padding: '4px 8px 8px', color: '#64748b', textTransform: 'uppercase' }}>
                {t('simulateUser')}
              </div>
              {(Object.keys(roleLabels) as UserRole[]).map((rKey) => (
                <button
                  key={rKey}
                  onClick={() => {
                    setCurrentRole(rKey);
                    setRoleDropdownOpen(false);
                  }}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: 6,
                    background: currentRole === rKey ? '#f8fafc' : 'transparent',
                    border: currentRole === rKey ? '1px solid #e2e8f0' : '1px solid transparent',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    marginBottom: 4,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.8125rem', color: '#0f172a' }}>
                      {roleLabels[rKey].label}
                    </span>
                    {currentRole === rKey && <CheckCircle size={14} color="#0f766e" />}
                  </div>
                  <span style={{ fontSize: '0.7rem', color: '#64748b' }}>
                    {roleLabels[rKey].desc}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Device Viewport Toggle (Desktop vs Mobile Smartphone Simulator) */}
        <button
          className={`btn ${isMobileSimulator ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setIsMobileSimulator(!isMobileSimulator)}
          title={isMobileSimulator ? t('switchDesktop') : t('switchMobile')}
          style={{ gap: 6, padding: '6px 10px' }}
        >
          {isMobileSimulator ? (
            <>
              <Monitor size={15} />
              <span style={{ fontSize: '0.78rem' }}>{t('desktopView')}</span>
            </>
          ) : (
            <>
              <Smartphone size={15} />
              <span style={{ fontSize: '0.78rem' }}>{t('frontlineMobileSim')}</span>
            </>
          )}
        </button>

        {/* Multilingual Switcher Dropdown (English, Hindi, Marathi) */}
        <div style={{ position: 'relative' }}>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setLangDropdownOpen(!langDropdownOpen);
              setRoleDropdownOpen(false);
              setLocDropdownOpen(false);
            }}
            title={t('selectLanguage')}
            style={{
              gap: 6,
              padding: '6px 10px',
              fontSize: '0.8rem',
              fontWeight: 600,
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
            }}
          >
            <Globe size={15} color="#0f766e" />
            <span style={{ color: '#0f172a' }}>{currentLanguage.nativeName}</span>
            <span
              style={{
                fontSize: '0.65rem',
                padding: '1px 5px',
                borderRadius: 4,
                background: '#f0fdfa',
                color: '#0f766e',
                border: '1px solid #99f6e4',
                fontWeight: 700,
              }}
            >
              {currentLanguage.badge}
            </span>
            <ChevronDown size={12} color="#64748b" />
          </button>

          {langDropdownOpen && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                marginTop: 6,
                width: 220,
                background: '#ffffff',
                borderRadius: 10,
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.12)',
                zIndex: 65,
                padding: 6,
              }}
            >
              <div style={{ fontSize: '0.7rem', fontWeight: 700, padding: '6px 10px', color: '#64748b', textTransform: 'uppercase' }}>
                {t('selectLanguage')}
              </div>
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLocale(lang.code);
                    setLangDropdownOpen(false);
                  }}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: 6,
                    background: locale === lang.code ? '#f0fdfa' : 'transparent',
                    color: locale === lang.code ? '#0f766e' : '#0f172a',
                    fontWeight: locale === lang.code ? 600 : 400,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.8125rem',
                    marginBottom: 2,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '2px 6px',
                        borderRadius: 4,
                        background: locale === lang.code ? '#ccfbf1' : '#f1f5f9',
                        color: locale === lang.code ? '#0f766e' : '#475569',
                      }}
                    >
                      {lang.badge}
                    </span>
                    <span>{lang.nativeName}</span>
                    <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>({lang.name})</span>
                  </div>
                  {locale === lang.code && <CheckCircle size={15} color="#0f766e" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications Icon & Dropdown Trigger */}
        <button
          className="btn btn-secondary"
          onClick={() => setIsNotificationOpen(!isNotificationOpen)}
          style={{ position: 'relative', padding: '8px 10px' }}
          title={t('notifications')}
        >
          <Bell size={16} />
          {unreadCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: 4,
                right: 4,
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#ef4444',
                border: '2px solid #ffffff',
              }}
            />
          )}
        </button>

        {/* Primary "+ Create" Action Button */}
        {currentRole !== 'FRONTLINE_EMPLOYEE' && (
          <button
            className="btn btn-primary"
            onClick={() => setIsQuickCreateOpen(true)}
            style={{ padding: '7px 14px', gap: 6 }}
          >
            <Plus size={15} />
            <span>{t('createBtn')}</span>
          </button>
        )}

        {/* User Avatar */}
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: '#0f172a',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.75rem',
            fontWeight: 700,
            border: '2px solid #e2e8f0',
          }}
          title={`${currentUser.name} (${currentUser.designation})`}
        >
          {currentUser.avatar || 'US'}
        </div>
      </div>
    </header>
  );
}
