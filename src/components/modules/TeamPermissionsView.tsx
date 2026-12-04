'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Users,
  UserPlus,
  ShieldCheck,
  Check,
  X,
  Lock,
  Mail,
  Phone,
  Building,
  KeyRound,
  AlertTriangle,
} from 'lucide-react';
import { INITIAL_PERMISSIONS } from '@/data/seedData';
import { UserRole, PermissionMatrixItem } from '@/types';

export default function TeamPermissionsView() {
  const { users, locations, addEmployee, toggleUserStatus, currentUser } = useApp();

  const [activeTabSub, setActiveTabSub] = useState<'team' | 'matrix'>('team');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [permissionMatrix, setPermissionMatrix] = useState<PermissionMatrixItem[]>(INITIAL_PERMISSIONS);

  // Invite form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>('FRONTLINE_EMPLOYEE');
  const [locationId, setLocationId] = useState(locations[0]?.id || 'loc-indore');
  const [department, setDepartment] = useState('Kitchen Production');
  const [designation, setDesignation] = useState('Line Cook');

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const loc = locations.find((l) => l.id === locationId);
    addEmployee({
      name,
      email,
      phone,
      role,
      locationId,
      locationName: loc?.name || 'Green Leaf Restaurant — Indore',
      department,
      designation,
    });
    setIsInviteModalOpen(false);
    setName('');
    setEmail('');
    setPhone('');
  };

  const toggleMatrixCell = (idx: number, roleKey: 'owner' | 'manager' | 'employee' | 'auditor') => {
    // Only Owners can edit permissions
    if (currentUser.role !== 'BUSINESS_OWNER' && currentUser.role !== 'PLATFORM_SUPER_ADMIN') {
      alert('Permission Denied: Only Business Owner can modify RBAC matrix settings.');
      return;
    }

    setPermissionMatrix((prev) =>
      prev.map((item, i) =>
        i === idx ? { ...item, [roleKey]: !item[roleKey] } : item
      )
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Users size={22} color="#0f766e" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Team Directory & Role Permissions (RBAC)
            </h1>
          </div>
          <p className="card-subtitle">
            Manage staff credentials, assigned locations, and granular module access control.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setIsInviteModalOpen(true)}
          style={{ gap: 6 }}
        >
          <UserPlus size={15} /> Invite Employee
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <button
          className={`btn ${activeTabSub === 'team' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveTabSub('team')}
        >
          Active Team Directory ({users.length})
        </button>
        <button
          className={`btn ${activeTabSub === 'matrix' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          onClick={() => setActiveTabSub('matrix')}
          style={{ gap: 6 }}
        >
          <KeyRound size={14} /> Granular Permission Matrix
        </button>
      </div>

      {/* Active Team Directory View */}
      {activeTabSub === 'team' && (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Employee Name & Email</th>
                <th>Role</th>
                <th>Assigned Location</th>
                <th>Department</th>
                <th>Status</th>
                <th>Last Active</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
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
                        }}
                      >
                        {u.avatar || u.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: '#0f172a' }}>{u.name}</div>
                        <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        u.role === 'BUSINESS_OWNER'
                          ? 'badge-neutral'
                          : u.role === 'LOCATION_MANAGER'
                          ? 'badge-blue'
                          : u.role === 'COMPLIANCE_OFFICER'
                          ? 'badge-warning'
                          : 'badge-neutral'
                      }`}
                    >
                      {u.role.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.75rem' }}>{u.locationName}</td>
                  <td style={{ fontSize: '0.75rem' }}>
                    <div>{u.department}</div>
                    <div style={{ fontSize: '0.68rem', color: '#64748b' }}>{u.designation}</div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        u.status === 'ACTIVE'
                          ? 'badge-success'
                          : u.status === 'INVITATION_PENDING'
                          ? 'badge-warning'
                          : 'badge-danger'
                      }`}
                    >
                      {u.status === 'ACTIVE'
                        ? 'Active'
                        : u.status === 'INVITATION_PENDING'
                        ? 'Invitation Pending'
                        : 'Access Suspended'}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.75rem', color: '#64748b' }}>{u.lastActive}</td>
                  <td>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => toggleUserStatus(u.id)}
                    >
                      {u.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Granular Permission Matrix View */}
      {activeTabSub === 'matrix' && (
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Role-Based Access Control (RBAC) Matrix</div>
              <div className="card-subtitle">
                Click any cell to toggle capabilities by role. Changes are audited immediately.
              </div>
            </div>
            <span className="badge badge-neutral">Enforced Server-Side</span>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Permission / Action</th>
                  <th>Category</th>
                  <th style={{ textAlign: 'center' }}>Owner</th>
                  <th style={{ textAlign: 'center' }}>Location Manager</th>
                  <th style={{ textAlign: 'center' }}>Frontline Staff</th>
                  <th style={{ textAlign: 'center' }}>Compliance Auditor</th>
                  <th>Scope Notes</th>
                </tr>
              </thead>
              <tbody>
                {permissionMatrix.map((item, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: 600, color: '#0f172a' }}>{item.permission}</td>
                    <td>
                      <span className="badge badge-neutral" style={{ fontSize: '0.65rem' }}>
                        {item.category}
                      </span>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        onClick={() => toggleMatrixCell(idx, 'owner')}
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 4,
                          background: item.owner ? '#f0fdf4' : '#f8fafc',
                          border: `1px solid ${item.owner ? '#16a34a' : '#cbd5e1'}`,
                          color: item.owner ? '#16a34a' : '#94a3b8',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {item.owner ? <Check size={14} /> : <X size={14} />}
                      </button>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        onClick={() => toggleMatrixCell(idx, 'manager')}
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 4,
                          background: item.manager ? '#f0fdf4' : '#f8fafc',
                          border: `1px solid ${item.manager ? '#16a34a' : '#cbd5e1'}`,
                          color: item.manager ? '#16a34a' : '#94a3b8',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {item.manager ? <Check size={14} /> : <X size={14} />}
                      </button>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        onClick={() => toggleMatrixCell(idx, 'employee')}
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 4,
                          background: item.employee ? '#f0fdf4' : '#f8fafc',
                          border: `1px solid ${item.employee ? '#16a34a' : '#cbd5e1'}`,
                          color: item.employee ? '#16a34a' : '#94a3b8',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {item.employee ? <Check size={14} /> : <X size={14} />}
                      </button>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button
                        onClick={() => toggleMatrixCell(idx, 'auditor')}
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 4,
                          background: item.auditor ? '#f0fdf4' : '#f8fafc',
                          border: `1px solid ${item.auditor ? '#16a34a' : '#cbd5e1'}`,
                          color: item.auditor ? '#16a34a' : '#94a3b8',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {item.auditor ? <Check size={14} /> : <X size={14} />}
                      </button>
                    </td>
                    <td style={{ fontSize: '0.72rem', color: '#64748b' }}>{item.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Invite Employee Modal */}
      {isInviteModalOpen && (
        <div className="modal-overlay" onClick={() => setIsInviteModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 540 }}>
            <div className="modal-header">
              <div style={{ fontSize: '1rem', fontWeight: 700 }}>Invite Hospitality Team Member</div>
              <button onClick={() => setIsInviteModalOpen(false)} style={{ color: '#94a3b8' }}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSendInvite}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Rahul Gupta"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="form-group">
                    <label className="form-label">Email Address *</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="e.g. rahul@greenleaf.in"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Mobile Phone (WhatsApp login)</label>
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="+91 98260 00000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="form-group">
                    <label className="form-label">Assigned Role *</label>
                    <select
                      className="form-select"
                      value={role}
                      onChange={(e) => setRole(e.target.value as UserRole)}
                    >
                      <option value="FRONTLINE_EMPLOYEE">Frontline Employee (Shift App)</option>
                      <option value="LOCATION_MANAGER">Location General Manager</option>
                      <option value="COMPLIANCE_OFFICER">Compliance Officer / Auditor</option>
                      <option value="BUSINESS_OWNER">Business Owner / Partner</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Assigned Site / Location *</label>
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
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="form-group">
                    <label className="form-label">Department</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Kitchen Production"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Designation</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Sous Chef / Shift Lead"
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsInviteModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Send Workspace Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
