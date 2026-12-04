// Core TypeScript Types for Always Audit Ready

export type UserRole =
  | 'PLATFORM_SUPER_ADMIN'
  | 'BUSINESS_OWNER'
  | 'LOCATION_MANAGER'
  | 'FRONTLINE_EMPLOYEE'
  | 'COMPLIANCE_OFFICER';

export type IndustryType =
  | 'RESTAURANT'
  | 'CAFE_CLOUD_KITCHEN'
  | 'HOTEL_GUEST_HOUSE'
  | 'RESTAURANT_AND_HOTEL'
  | 'OTHER';

export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type TaskStatus =
  | 'NOT_STARTED'
  | 'IN_PROGRESS'
  | 'SUBMITTED'
  | 'AWAITING_REVIEW'
  | 'COMPLETED'
  | 'OVERDUE';

export type InspectionStatus =
  | 'SCHEDULED'
  | 'DUE_TODAY'
  | 'IN_PROGRESS'
  | 'FAILED'
  | 'AWAITING_REVIEW'
  | 'COMPLETED';

export type CapaStatus =
  | 'OPEN'
  | 'ACTION_IN_PROGRESS'
  | 'EVIDENCE_SUBMITTED'
  | 'AWAITING_VERIFICATION'
  | 'VERIFIED_AND_CLOSED'
  | 'REJECTED';

export type DocumentStatus =
  | 'VALID'
  | 'EXPIRING_SOON'
  | 'EXPIRED'
  | 'RENEWAL_IN_PROGRESS'
  | 'NO_EXPIRY';

export type IncidentSeverity = 'MINOR' | 'MODERATE' | 'SERIOUS' | 'CRITICAL';

export interface Organization {
  id: string;
  name: string;
  industry: IndustryType;
  logoUrl?: string;
  country: string;
  state: string;
  city: string;
  locationsCount: number;
  employeesCount: number;
  plan: 'STARTER' | 'GROWTH' | 'ENTERPRISE';
  status: 'ACTIVE' | 'SUSPENDED' | 'TRIAL';
  createdAt: string;
}

export interface Location {
  id: string;
  organizationId: string;
  name: string;
  city: string;
  state: string;
  address: string;
  type: 'RESTAURANT' | 'CAFE' | 'HOTEL' | 'CLOUD_KITCHEN';
  managerId: string;
  managerName: string;
  roomsCount?: number;
  seatingCapacity?: number;
  activeEmployees: number;
  fssaiNumber: string;
  fireNocNumber: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  locationId: string; // 'all' for owner / super admin
  locationName: string;
  department: string;
  designation: string;
  status: 'ACTIVE' | 'INVITATION_PENDING' | 'SUSPENDED';
  lastActive: string;
  avatar?: string;
}

export interface ComplianceRequirement {
  id: string;
  code: string;
  title: string;
  category:
    | 'FOOD_SAFETY'
    | 'FIRE_SAFETY'
    | 'HYGIENE_CLEANING'
    | 'PEST_CONTROL'
    | 'WATER_QUALITY'
    | 'EQUIPMENT'
    | 'STAFF_TRAINING'
    | 'LICENSES_PERMITS'
    | 'HOTEL_HOUSEKEEPING';
  standardReference: string; // e.g., 'FSSAI Schedule 4 (Sec 2.1)', 'NBC 2016 Part 4'
  applicableLocations: string[]; // ['all'] or specific location ids
  frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'ANNUAL';
  responsibleRole: UserRole;
  ownerName: string;
  nextDueDate: string;
  evidenceStatus: 'VERIFIED' | 'PENDING_UPLOAD' | 'EXPIRED' | 'MISSING';
  complianceStatus: 'COMPLIANT' | 'NEEDS_ATTENTION' | 'NON_COMPLIANT';
  riskLevel: Priority;
  description: string;
  mandatoryEvidenceType: string;
}

export interface Task {
  id: string;
  title: string;
  requirementId?: string;
  locationId: string;
  locationName: string;
  department: string;
  assignedToId: string;
  assignedToName: string;
  assignedToRole: UserRole;
  dueDate: string;
  dueTime: string;
  priority: Priority;
  status: TaskStatus;
  frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'AD_HOC';
  instructions: string;
  checklistItems: { id: string; text: string; done: boolean }[];
  evidenceAttachments: string[];
  commentsCount: number;
  completedAt?: string;
  completedByName?: string;
}

export interface InspectionCheckItem {
  id: string;
  question: string;
  category: string;
  type: 'PASS_FAIL_NA' | 'TEMPERATURE_INPUT' | 'NUMERIC_INPUT' | 'PHOTO_ONLY';
  expectedMin?: number;
  expectedMax?: number;
  unit?: string;
  answer?: 'PASS' | 'FAIL' | 'NA';
  readingValue?: number | string;
  failureReason?: string;
  failureSeverity?: Priority;
  photoUrl?: string;
  comment?: string;
  autoCreatedIssueId?: string;
}

export interface Inspection {
  id: string;
  code: string;
  templateTitle: string;
  locationId: string;
  locationName: string;
  assignedToId: string;
  assignedToName: string;
  scheduledDate: string;
  shift: 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';
  status: InspectionStatus;
  totalChecks: number;
  passedChecks: number;
  failedChecks: number;
  naChecks: number;
  scorePercentage: number;
  items: InspectionCheckItem[];
  submittedAt?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  evidencePhotos: string[];
  auditHash?: string;
}

export interface IssueCapa {
  id: string;
  code: string;
  title: string;
  findingDescription: string;
  sourceType: 'INSPECTION' | 'AUDIT' | 'INCIDENT' | 'DIRECT_REPORT';
  sourceReference: string; // e.g. "Insp #INS-2026-081"
  locationId: string;
  locationName: string;
  department: string;
  severity: Priority;
  status: CapaStatus;
  reportedByName: string;
  assignedOwnerId: string;
  assignedOwnerName: string;
  dueDate: string;
  immediateContainment: string;
  rootCauseAnalysis: string; // 5-Whys / 8D
  correctiveAction: string;
  preventiveAction: string;
  initialEvidencePhoto?: string;
  closureEvidencePhoto?: string;
  closureNotes?: string;
  verifiedById?: string;
  verifiedByName?: string;
  verifiedAt?: string;
  createdAt: string;
  history: {
    timestamp: string;
    action: string;
    actor: string;
    notes?: string;
  }[];
}

export interface DocumentRecord {
  id: string;
  code: string;
  title: string;
  category:
    | 'LICENSES_REGISTRATIONS'
    | 'CERTIFICATES'
    | 'POLICIES_SOPS'
    | 'PEST_CONTROL'
    | 'WATER_POTABILITY'
    | 'EQUIPMENT_MAINTENANCE'
    | 'INSURANCE'
    | 'STAFF_MEDICAL';
  locationId: string;
  locationName: string;
  ownerName: string;
  documentNumber: string;
  issuingAuthority: string;
  issueDate: string;
  expiryDate?: string;
  daysUntilExpiry?: number;
  status: DocumentStatus;
  version: string;
  fileSize: string;
  fileType: string;
  fileUrl: string;
  relatedRequirementId?: string;
  versions: {
    version: string;
    uploadedAt: string;
    uploadedBy: string;
    notes: string;
  }[];
}

export interface TrainingRecord {
  id: string;
  courseTitle: string;
  category: 'FOOD_HYGIENE' | 'FIRE_SAFETY' | 'HACCP' | 'CHEMICAL_SAFETY' | 'GUEST_SAFETY';
  employeeId: string;
  employeeName: string;
  locationName: string;
  assignedDate: string;
  dueDate: string;
  completionDate?: string;
  renewalDate?: string;
  status: 'COMPLETED' | 'DUE_SOON' | 'OVERDUE' | 'NOT_STARTED';
  scorePercentage?: number;
  hasAssessment: boolean;
  sopDocumentUrl?: string;
}

export interface IncidentReport {
  id: string;
  code: string;
  title: string;
  incidentType:
    | 'SAFETY_HAZARD'
    | 'FOOD_CONTAMINATION'
    | 'NEAR_MISS'
    | 'WORKPLACE_INJURY'
    | 'EQUIPMENT_FAILURE'
    | 'GUEST_AREA_HAZARD';
  locationId: string;
  locationName: string;
  occurredAt: string;
  reportedByName: string;
  severity: IncidentSeverity;
  description: string;
  immediateActionTaken: string;
  photoUrl?: string;
  status: 'REPORTED' | 'UNDER_INVESTIGATION' | 'CAPA_DISPATCHED' | 'CLOSED';
  linkedCapaId?: string;
}

export interface AuditRecord {
  id: string;
  code: string;
  title: string;
  auditType: 'INTERNAL_MONTHLY' | 'FSSAI_STATUTORY' | 'FIRE_SAFETY_NOC' | 'BRAND_STANDARD';
  locationId: string;
  locationName: string;
  scheduledDate: string;
  leadAuditor: string;
  status: 'PLANNED' | 'IN_PROGRESS' | 'FINDINGS_OPEN' | 'COMPLETED';
  requirementsCount: number;
  evidenceReviewedCount: number;
  findingsCount: number;
  complianceScore: number;
}

export interface AuditPack {
  id: string;
  title: string;
  auditType: string;
  organizationName: string;
  locationName: string;
  dateRange: string;
  generatedAt: string;
  generatedBy: string;
  requirementsIncluded: number;
  inspectionsIncluded: number;
  capaRecordsIncluded: number;
  documentsIncluded: number;
  trainingRecordsIncluded: number;
  evidenceGapsCount: number;
  status: 'PREPARED' | 'READY_FOR_EXPORT';
  gapDetails: {
    item: string;
    type: 'MISSING_PHOTO' | 'EXPIRED_CERT' | 'OVERDUE_CAPA' | 'UNVERIFIED_INSPECTION';
    severity: Priority;
    recommendedFix: string;
  }[];
}

export interface PermissionMatrixItem {
  permission: string;
  category: string;
  owner: boolean;
  manager: boolean;
  employee: boolean;
  auditor: boolean;
  notes: string;
}
