'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  FileText,
  Upload,
  AlertTriangle,
  Clock,
  CheckCircle,
  Download,
  RefreshCw,
  Search,
  Filter,
  Plus,
  Calendar,
  History,
  FileCheck,
  Building,
} from 'lucide-react';
import { DocumentRecord } from '@/types';

export default function DocumentVaultView() {
  const { documents, uploadDocument, replaceDocument, locations, currentUser, setIsQuickCreateOpen } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedDoc, setSelectedDoc] = useState<DocumentRecord | null>(documents[0] || null);
  const [isReplaceModalOpen, setIsReplaceModalOpen] = useState(false);
  const [replaceNotes, setReplaceNotes] = useState('');

  // Counts
  const validCount = documents.filter((d) => d.status === 'VALID').length;
  const expiringCount = documents.filter((d) => d.status === 'EXPIRING_SOON').length;
  const expiredCount = documents.filter((d) => d.status === 'EXPIRED').length;

  // Filtered documents
  const filteredDocs = documents.filter((doc) => {
    if (selectedCategory !== 'ALL' && doc.category !== selectedCategory) return false;
    if (
      searchQuery &&
      !doc.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !doc.documentNumber.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const handleExecuteReplace = () => {
    if (!selectedDoc) return;
    const nextVer = (parseFloat(selectedDoc.version) + 0.1).toFixed(1);
    replaceDocument(
      selectedDoc.id,
      '/docs/renewed-certificate.pdf',
      nextVer,
      replaceNotes || 'Uploaded updated certificate from municipal issuing authority'
    );
    setIsReplaceModalOpen(false);
    setReplaceNotes('');
  };

  return (
    <div>
      {/* Header */}
      <div className="card-header" style={{ marginBottom: 20 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <FileText size={22} color="#0284c7" />
            <h1 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
              Compliance Document Vault & Expiry Tracker
            </h1>
          </div>
          <p className="card-subtitle">
            Central repository for statutory FSSAI licenses, Fire NOCs, Water Lab Tests, and Pest AMCs.
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => setIsQuickCreateOpen(true)}
          style={{ gap: 6 }}
        >
          <Upload size={15} /> Upload Document
        </button>
      </div>

      {/* Expiry Stat Cards */}
      <div className="stat-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 24 }}>
        <div className="stat-card" style={{ borderLeft: '4px solid #16a34a' }}>
          <span className="stat-card-label">Valid & Active</span>
          <div className="stat-card-value" style={{ color: '#16a34a' }}>
            {validCount}
          </div>
          <span className="stat-card-desc">No expiration risk</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #d97706' }}>
          <span className="stat-card-label">Expiring Soon</span>
          <div className="stat-card-value" style={{ color: '#d97706' }}>
            {expiringCount}
          </div>
          <span className="stat-card-desc">Due for renewal within 30 days</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #dc2626' }}>
          <span className="stat-card-label">Expired Documents</span>
          <div className="stat-card-value" style={{ color: '#dc2626' }}>
            {expiredCount}
          </div>
          <span className="stat-card-desc">Immediate statutory violation</span>
        </div>

        <div className="stat-card" style={{ borderLeft: '4px solid #0284c7' }}>
          <span className="stat-card-label">Total Vault Records</span>
          <div className="stat-card-value" style={{ color: '#0284c7' }}>
            {documents.length}
          </div>
          <span className="stat-card-desc">Across all 3 hospitality locations</span>
        </div>
      </div>

      {/* Search and Category Filter Bar */}
      <div
        className="card"
        style={{
          padding: '12px 18px',
          marginBottom: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
          <Search size={16} color="#64748b" />
          <input
            type="text"
            className="form-input"
            placeholder="Search by license number, authority, or title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ maxWidth: 360 }}
          />
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ fontSize: '0.8rem', padding: '6px 10px', width: 'auto' }}
          >
            <option value="ALL">All Categories</option>
            <option value="LICENSES_REGISTRATIONS">Licenses & Registrations</option>
            <option value="PEST_CONTROL">Pest Control AMCs</option>
            <option value="WATER_POTABILITY">Water Quality Lab Reports</option>
            <option value="EQUIPMENT_MAINTENANCE">Equipment Fitness</option>
            <option value="STAFF_MEDICAL">Staff Medical Fitness</option>
          </select>
        </div>
      </div>

      {/* Main Table & Selected Detail Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: selectedDoc ? '1.5fr 1fr' : '1fr', gap: 20 }}>
        {/* Document Table */}
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Document Name & Authority</th>
                <th>Category</th>
                <th>Location</th>
                <th>Doc Number</th>
                <th>Expiry Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocs.map((doc) => {
                const isSelected = selectedDoc?.id === doc.id;
                return (
                  <tr
                    key={doc.id}
                    onClick={() => setSelectedDoc(doc)}
                    style={{
                      background: isSelected ? '#f0fdfa' : 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    <td>
                      <div style={{ fontWeight: 600, color: '#0f172a' }}>{doc.title}</div>
                      <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                        {doc.issuingAuthority} • v{doc.version}
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-neutral" style={{ fontSize: '0.65rem' }}>
                        {doc.category.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.75rem' }}>{doc.locationName}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: '0.72rem' }}>
                      {doc.documentNumber}
                    </td>
                    <td>
                      <div style={{ fontSize: '0.75rem', fontWeight: 500 }}>
                        {doc.expiryDate || 'No Expiry'}
                      </div>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          doc.status === 'VALID'
                            ? 'badge-success'
                            : doc.status === 'EXPIRING_SOON'
                            ? 'badge-warning'
                            : 'badge-danger'
                        }`}
                      >
                        {doc.status === 'VALID'
                          ? 'Valid'
                          : doc.status === 'EXPIRING_SOON'
                          ? `Expires in ${doc.daysUntilExpiry}d`
                          : 'Expired 14d ago'}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDoc(doc);
                        }}
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Right Detail Card */}
        {selectedDoc && (
          <div className="card" style={{ padding: 22 }}>
            <div style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: 14, marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <span className="badge badge-neutral" style={{ fontWeight: 700 }}>
                  {selectedDoc.code}
                </span>
                <span
                  className={`badge ${
                    selectedDoc.status === 'VALID'
                      ? 'badge-success'
                      : selectedDoc.status === 'EXPIRING_SOON'
                      ? 'badge-warning'
                      : 'badge-danger'
                  }`}
                >
                  {selectedDoc.status.replace(/_/g, ' ')}
                </span>
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a' }}>
                {selectedDoc.title}
              </h3>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 2 }}>
                Issuing Body: {selectedDoc.issuingAuthority}
              </div>
            </div>

            {/* Document Metadata Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16, fontSize: '0.78rem' }}>
              <div>
                <span style={{ color: '#64748b' }}>License / Ref No:</span>
                <div style={{ fontWeight: 600, color: '#0f172a', fontFamily: 'monospace' }}>
                  {selectedDoc.documentNumber}
                </div>
              </div>
              <div>
                <span style={{ color: '#64748b' }}>Assigned Site:</span>
                <div style={{ fontWeight: 600, color: '#0f172a' }}>{selectedDoc.locationName}</div>
              </div>
              <div>
                <span style={{ color: '#64748b' }}>Issue Date:</span>
                <div style={{ fontWeight: 600, color: '#0f172a' }}>{selectedDoc.issueDate}</div>
              </div>
              <div>
                <span style={{ color: '#64748b' }}>Expiry Date:</span>
                <div style={{ fontWeight: 600, color: selectedDoc.status === 'EXPIRED' ? '#dc2626' : '#0f172a' }}>
                  {selectedDoc.expiryDate || 'Indefinite'}
                </div>
              </div>
            </div>

            {/* Simulated Document Preview Box */}
            <div
              style={{
                height: 120,
                background: '#f8fafc',
                border: '1px dashed #cbd5e1',
                borderRadius: 8,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                marginBottom: 16,
              }}
            >
              <FileCheck size={28} color="#0f766e" />
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#475569' }}>
                PDF Document Authenticated (Size: {selectedDoc.fileSize})
              </div>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => alert(`Downloading verified document: ${selectedDoc.title}`)}
                style={{ fontSize: '0.7rem' }}
              >
                <Download size={12} /> Download PDF File
              </button>
            </div>

            {/* Actions: Replace Document with Versioning */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
              <button
                className="btn btn-primary"
                onClick={() => setIsReplaceModalOpen(true)}
                style={{ flex: 1, gap: 6, fontSize: '0.8rem' }}
              >
                <RefreshCw size={14} /> Upload Renewed Version
              </button>
            </div>

            {/* Version History (Tamper-evident trail) */}
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <History size={14} /> Revision & Version History
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {selectedDoc.versions.map((ver, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '8px 10px',
                      borderRadius: 6,
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      fontSize: '0.72rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, color: '#0f172a' }}>
                      <span>Version {ver.version}</span>
                      <span style={{ color: '#94a3b8' }}>
                        {new Date(ver.uploadedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div style={{ color: '#64748b', marginTop: 2 }}>
                      By: {ver.uploadedBy} • {ver.notes}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Replace Document Modal */}
      {isReplaceModalOpen && selectedDoc && (
        <div className="modal-overlay" onClick={() => setIsReplaceModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 500 }}>
            <div className="modal-header">
              <div style={{ fontSize: '1rem', fontWeight: 700 }}>
                Replace Document: {selectedDoc.title}
              </div>
            </div>
            <div className="modal-body">
              <div style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: 14 }}>
                Earlier versions (v{selectedDoc.version}) will be archived in the tamper-evident audit history.
              </div>

              <div className="form-group">
                <label className="form-label">Upload New PDF Certificate File *</label>
                <div
                  style={{
                    border: '2px dashed #0f766e',
                    borderRadius: 8,
                    padding: 20,
                    textAlign: 'center',
                    background: '#f0fdfa',
                    cursor: 'pointer',
                  }}
                  onClick={() => alert('File picked: renewed_cert_2026.pdf (1.9 MB)')}
                >
                  <Upload size={24} color="#0f766e" style={{ margin: '0 auto 6px' }} />
                  <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#0f766e' }}>
                    Click to select updated certificate PDF
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b' }}>
                    Supports PDF, PNG up to 25 MB
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Renewal Notes / Reference Number</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. 3-year extension issued by Municipal Food Safety Commissioner"
                  value={replaceNotes}
                  onChange={(e) => setReplaceNotes(e.target.value)}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setIsReplaceModalOpen(false)}
              >
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleExecuteReplace}>
                Confirm & Archive Previous Version
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
