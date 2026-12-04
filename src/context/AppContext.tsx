'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  UserRole,
  Location,
  Task,
  Inspection,
  IssueCapa,
  DocumentRecord,
  TrainingRecord,
  IncidentReport,
  AuditPack,
  User,
  Priority,
} from '@/types';
import {
  INITIAL_ORGANIZATION,
  INITIAL_LOCATIONS,
  INITIAL_USERS,
  INITIAL_COMPLIANCE_REQUIREMENTS,
  INITIAL_TASKS,
  INITIAL_INSPECTIONS,
  INITIAL_CAPA,
  INITIAL_DOCUMENTS,
  INITIAL_TRAINING,
  INITIAL_INCIDENTS,
  INITIAL_AUDIT_PACKS,
} from '@/data/seedData';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'CRITICAL' | 'WARNING' | 'INFO' | 'SUCCESS';
  read: boolean;
  linkTab?: string;
}

interface AppContextType {
  // Navigation & Role Context
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  currentLocationId: string; // 'all' or locationId
  setCurrentLocationId: (locId: string) => void;
  activeLocation: Location | undefined;
  locations: Location[];
  isMobileSimulator: boolean;
  setIsMobileSimulator: (val: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // Active User Profile
  currentUser: User;

  // Modals & Drawers
  isQuickCreateOpen: boolean;
  setIsQuickCreateOpen: (val: boolean) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (val: boolean) => void;
  isNotificationOpen: boolean;
  setIsNotificationOpen: (val: boolean) => void;
  isOnboardingOpen: boolean;
  setIsOnboardingOpen: (val: boolean) => void;
  isInspectionRunnerOpen: boolean;
  setIsInspectionRunnerOpen: (val: boolean) => void;
  activeInspectionId: string | null;
  setActiveInspectionId: (id: string | null) => void;
  isAddEmployeeOpen: boolean;
  setIsAddEmployeeOpen: (val: boolean) => void;
  isAuditPackGeneratorOpen: boolean;
  setIsAuditPackGeneratorOpen: (val: boolean) => void;

  // State Collections
  tasks: Task[];
  inspections: Inspection[];
  capaList: IssueCapa[];
  documents: DocumentRecord[];
  trainingList: TrainingRecord[];
  incidents: IncidentReport[];
  auditPacks: AuditPack[];
  users: User[];
  notifications: NotificationItem[];

  // Mutators & Operations
  toggleCheckItem: (taskId: string, checkItemId: string) => void;
  completeTask: (taskId: string) => void;
  addTask: (newTask: Partial<Task>) => void;
  recordInspectionAnswer: (
    inspectionId: string,
    checkItemId: string,
    answer: 'PASS' | 'FAIL' | 'NA',
    readingValue?: number | string,
    failureReason?: string,
    failureSeverity?: Priority,
    photoUrl?: string,
    comment?: string
  ) => void;
  submitInspection: (inspectionId: string) => void;
  createCapa: (newCapa: Partial<IssueCapa>) => void;
  updateCapaContainment: (id: string, containment: string) => void;
  submitCapaClosureEvidence: (id: string, closurePhoto: string, notes: string) => void;
  verifyAndCloseCapa: (id: string, verifierName: string) => void;
  uploadDocument: (newDoc: Partial<DocumentRecord>) => void;
  replaceDocument: (id: string, newFileUrl: string, newVersion: string, notes: string) => void;
  reportIncident: (newIncident: Partial<IncidentReport>) => void;
  acknowledgeTraining: (trainingId: string) => void;
  generateAuditPack: (pack: AuditPack) => void;
  addEmployee: (newEmployee: Partial<User>) => void;
  toggleUserStatus: (userId: string) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Navigation & Role State
  const [currentRole, setCurrentRole] = useState<UserRole>('BUSINESS_OWNER');
  const [currentLocationId, setCurrentLocationId] = useState<string>('all');
  const [isMobileSimulator, setIsMobileSimulator] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Modals
  const [isQuickCreateOpen, setIsQuickCreateOpen] = useState<boolean>(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState<boolean>(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);
  const [isInspectionRunnerOpen, setIsInspectionRunnerOpen] = useState<boolean>(false);
  const [activeInspectionId, setActiveInspectionId] = useState<string | null>('ins-001');
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState<boolean>(false);
  const [isAuditPackGeneratorOpen, setIsAuditPackGeneratorOpen] = useState<boolean>(false);

  // Data Collections
  const [locations, setLocations] = useState<Location[]>(INITIAL_LOCATIONS);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [inspections, setInspections] = useState<Inspection[]>(INITIAL_INSPECTIONS);
  const [capaList, setCapaList] = useState<IssueCapa[]>(INITIAL_CAPA);
  const [documents, setDocuments] = useState<DocumentRecord[]>(INITIAL_DOCUMENTS);
  const [trainingList, setTrainingList] = useState<TrainingRecord[]>(INITIAL_TRAINING);
  const [incidents, setIncidents] = useState<IncidentReport[]>(INITIAL_INCIDENTS);
  const [auditPacks, setAuditPacks] = useState<AuditPack[]>(INITIAL_AUDIT_PACKS);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'n-1',
      title: 'High-Risk Temperature Excursion',
      message: 'Indore kitchen salad prep cold well logged at 9.4°C (Safe limit: 5°C). CAPA-2026-004 created.',
      time: '18 mins ago',
      type: 'CRITICAL',
      read: false,
      linkTab: 'capa',
    },
    {
      id: 'n-2',
      title: 'Document Expired',
      message: 'Indore Pest Control AMC certificate expired 14 days ago. Upload current signed service slip.',
      time: '1 hour ago',
      type: 'WARNING',
      read: false,
      linkTab: 'documents',
    },
    {
      id: 'n-3',
      title: 'Audit Pack Ready for Inspection',
      message: 'FSSAI Regulatory Dossier generated for Indore location with 3 identified gap alerts.',
      time: '3 hours ago',
      type: 'INFO',
      read: true,
      linkTab: 'audit-pack',
    },
  ]);

  // Sync role changes to sensible active tabs & simulated mobile mode
  useEffect(() => {
    if (currentRole === 'FRONTLINE_EMPLOYEE') {
      setIsMobileSimulator(true);
      setActiveTab('tasks');
    } else if (currentRole === 'PLATFORM_SUPER_ADMIN') {
      setActiveTab('super-admin');
      setIsMobileSimulator(false);
    } else {
      setActiveTab('dashboard');
    }
  }, [currentRole]);

  // Keyboard shortcut Cmd+K / Ctrl+K for Global Search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeLocation = locations.find((l) => l.id === currentLocationId);

  // Derive active user based on role
  const currentUser: User =
    users.find((u) => u.role === currentRole) || users[0];

  // Actions
  const toggleCheckItem = (taskId: string, checkItemId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== taskId) return t;
        const updatedChecks = t.checklistItems.map((ci) =>
          ci.id === checkItemId ? { ...ci, done: !ci.done } : ci
        );
        const allDone = updatedChecks.every((ci) => ci.done);
        return {
          ...t,
          checklistItems: updatedChecks,
          status: allDone ? 'COMPLETED' : 'IN_PROGRESS',
          completedAt: allDone ? new Date().toISOString() : undefined,
          completedByName: allDone ? currentUser.name : undefined,
        };
      })
    );
  };

  const completeTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              status: 'COMPLETED',
              checklistItems: t.checklistItems.map((c) => ({ ...c, done: true })),
              completedAt: new Date().toISOString(),
              completedByName: currentUser.name,
            }
          : t
      )
    );
  };

  const addTask = (newTask: Partial<Task>) => {
    const created: Task = {
      id: `tsk-${Date.now()}`,
      title: newTask.title || 'Untitled Task',
      requirementId: newTask.requirementId,
      locationId: newTask.locationId || currentLocationId !== 'all' ? currentLocationId : 'loc-indore',
      locationName: newTask.locationName || 'Green Leaf Restaurant — Indore',
      department: newTask.department || 'Kitchen Production',
      assignedToId: newTask.assignedToId || currentUser.id,
      assignedToName: newTask.assignedToName || currentUser.name,
      assignedToRole: newTask.assignedToRole || 'FRONTLINE_EMPLOYEE',
      dueDate: newTask.dueDate || new Date().toISOString().split('T')[0],
      dueTime: newTask.dueTime || '11:00 AM',
      priority: newTask.priority || 'MEDIUM',
      status: 'NOT_STARTED',
      frequency: newTask.frequency || 'DAILY',
      instructions: newTask.instructions || '',
      checklistItems: newTask.checklistItems || [
        { id: '1', text: 'Perform visual inspection', done: false },
        { id: '2', text: 'Record findings and photo if needed', done: false },
      ],
      evidenceAttachments: [],
      commentsCount: 0,
    };
    setTasks((prev) => [created, ...prev]);
  };

  const recordInspectionAnswer = (
    inspectionId: string,
    checkItemId: string,
    answer: 'PASS' | 'FAIL' | 'NA',
    readingValue?: number | string,
    failureReason?: string,
    failureSeverity?: Priority,
    photoUrl?: string,
    comment?: string
  ) => {
    setInspections((prev) =>
      prev.map((ins) => {
        if (ins.id !== inspectionId) return ins;

        let autoIssueId = undefined;
        if (answer === 'FAIL') {
          // Auto-trigger a CAPA record
          const capaCode = `CAPA-2026-${String(capaList.length + 1).padStart(3, '0')}`;
          autoIssueId = `capa-${Date.now()}`;
          const newCapaItem: IssueCapa = {
            id: autoIssueId,
            code: capaCode,
            title: `Failed Inspection Check: ${ins.templateTitle}`,
            findingDescription: failureReason || 'Check criteria failed during shift inspection.',
            sourceType: 'INSPECTION',
            sourceReference: `${ins.code}`,
            locationId: ins.locationId,
            locationName: ins.locationName,
            department: 'Kitchen Production',
            severity: failureSeverity || 'HIGH',
            status: 'OPEN',
            reportedByName: currentUser.name,
            assignedOwnerId: 'usr-priya',
            assignedOwnerName: 'Priya Verma',
            dueDate: new Date(Date.now() + 24 * 3600 * 1000).toISOString().split('T')[0],
            immediateContainment: 'Item quarantined / secondary protocol activated.',
            rootCauseAnalysis: 'Under investigation.',
            correctiveAction: 'Pending technician / supervisor repair.',
            preventiveAction: '',
            initialEvidencePhoto: photoUrl || '/evidence/failed-check-sample.jpg',
            createdAt: new Date().toISOString(),
            history: [
              {
                timestamp: new Date().toISOString(),
                action: 'CREATED_AUTO',
                actor: currentUser.name,
                notes: `Auto-generated from Inspection ${ins.code}`,
              },
            ],
          };
          setCapaList((prevCapa) => [newCapaItem, ...prevCapa]);
        }

        const updatedItems = ins.items.map((item) =>
          item.id === checkItemId
            ? {
                ...item,
                answer,
                readingValue,
                failureReason,
                failureSeverity,
                photoUrl,
                comment,
                autoCreatedIssueId: autoIssueId,
              }
            : item
        );

        const answered = updatedItems.filter((i) => i.answer !== undefined);
        const passed = updatedItems.filter((i) => i.answer === 'PASS').length;
        const failed = updatedItems.filter((i) => i.answer === 'FAIL').length;
        const na = updatedItems.filter((i) => i.answer === 'NA').length;
        const score =
          answered.length > 0
            ? Math.round((passed / (answered.length - na || 1)) * 100)
            : 0;

        return {
          ...ins,
          items: updatedItems,
          passedChecks: passed,
          failedChecks: failed,
          naChecks: na,
          scorePercentage: Math.min(100, Math.max(0, score)),
        };
      })
    );
  };

  const submitInspection = (inspectionId: string) => {
    setInspections((prev) =>
      prev.map((ins) =>
        ins.id === inspectionId
          ? {
              ...ins,
              status: ins.failedChecks > 0 ? 'AWAITING_REVIEW' : 'COMPLETED',
              submittedAt: new Date().toISOString(),
              auditHash: `SHA256:${Math.random().toString(36).substring(2)}${Date.now()}`,
            }
          : ins
      )
    );
  };

  const createCapa = (newCapa: Partial<IssueCapa>) => {
    const code = `CAPA-2026-${String(capaList.length + 1).padStart(3, '0')}`;
    const created: IssueCapa = {
      id: `capa-${Date.now()}`,
      code,
      title: newCapa.title || 'Untitled Corrective Action',
      findingDescription: newCapa.findingDescription || '',
      sourceType: newCapa.sourceType || 'DIRECT_REPORT',
      sourceReference: newCapa.sourceReference || 'Manual Entry',
      locationId: newCapa.locationId || (currentLocationId !== 'all' ? currentLocationId : 'loc-indore'),
      locationName: newCapa.locationName || 'Green Leaf Restaurant — Indore',
      department: newCapa.department || 'Operations',
      severity: newCapa.severity || 'MEDIUM',
      status: 'OPEN',
      reportedByName: currentUser.name,
      assignedOwnerId: newCapa.assignedOwnerId || 'usr-priya',
      assignedOwnerName: newCapa.assignedOwnerName || 'Priya Verma',
      dueDate: newCapa.dueDate || new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
      immediateContainment: newCapa.immediateContainment || '',
      rootCauseAnalysis: newCapa.rootCauseAnalysis || '',
      correctiveAction: newCapa.correctiveAction || '',
      preventiveAction: newCapa.preventiveAction || '',
      createdAt: new Date().toISOString(),
      history: [
        {
          timestamp: new Date().toISOString(),
          action: 'CREATED',
          actor: currentUser.name,
        },
      ],
    };
    setCapaList((prev) => [created, ...prev]);
  };

  const updateCapaContainment = (id: string, containment: string) => {
    setCapaList((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              immediateContainment: containment,
              status: 'ACTION_IN_PROGRESS',
              history: [
                ...c.history,
                {
                  timestamp: new Date().toISOString(),
                  action: 'CONTAINMENT_UPDATED',
                  actor: currentUser.name,
                  notes: containment,
                },
              ],
            }
          : c
      )
    );
  };

  const submitCapaClosureEvidence = (id: string, closurePhoto: string, notes: string) => {
    setCapaList((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              closureEvidencePhoto: closurePhoto,
              closureNotes: notes,
              status: 'AWAITING_VERIFICATION',
              history: [
                ...c.history,
                {
                  timestamp: new Date().toISOString(),
                  action: 'EVIDENCE_SUBMITTED',
                  actor: currentUser.name,
                  notes,
                },
              ],
            }
          : c
      )
    );
  };

  const verifyAndCloseCapa = (id: string, verifierName: string) => {
    setCapaList((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status: 'VERIFIED_AND_CLOSED',
              verifiedById: currentUser.id,
              verifiedByName: verifierName || currentUser.name,
              verifiedAt: new Date().toISOString(),
              history: [
                ...c.history,
                {
                  timestamp: new Date().toISOString(),
                  action: 'VERIFIED_AND_CLOSED',
                  actor: verifierName || currentUser.name,
                  notes: 'Evidence reviewed and verified on-site. CAPA closed.',
                },
              ],
            }
          : c
      )
    );
  };

  const uploadDocument = (newDoc: Partial<DocumentRecord>) => {
    const code = `DOC-${Date.now().toString().slice(-4)}`;
    const created: DocumentRecord = {
      id: `doc-${Date.now()}`,
      code,
      title: newDoc.title || 'Untitled Document',
      category: newDoc.category || 'CERTIFICATES',
      locationId: newDoc.locationId || (currentLocationId !== 'all' ? currentLocationId : 'loc-indore'),
      locationName: newDoc.locationName || 'Green Leaf Restaurant — Indore',
      ownerName: currentUser.name,
      documentNumber: newDoc.documentNumber || `REG-${Math.floor(100000 + Math.random() * 900000)}`,
      issuingAuthority: newDoc.issuingAuthority || 'Regulatory Authority',
      issueDate: newDoc.issueDate || new Date().toISOString().split('T')[0],
      expiryDate: newDoc.expiryDate,
      daysUntilExpiry: newDoc.expiryDate ? 365 : undefined,
      status: 'VALID',
      version: '1.0',
      fileSize: '1.8 MB',
      fileType: 'application/pdf',
      fileUrl: newDoc.fileUrl || '/docs/sample-certificate.pdf',
      versions: [
        {
          version: '1.0',
          uploadedAt: new Date().toISOString(),
          uploadedBy: currentUser.name,
          notes: 'Initial upload',
        },
      ],
    };
    setDocuments((prev) => [created, ...prev]);
  };

  const replaceDocument = (id: string, newFileUrl: string, newVersion: string, notes: string) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              version: newVersion,
              fileUrl: newFileUrl,
              status: 'VALID',
              versions: [
                ...d.versions,
                {
                  version: newVersion,
                  uploadedAt: new Date().toISOString(),
                  uploadedBy: currentUser.name,
                  notes,
                },
              ],
            }
          : d
      )
    );
  };

  const reportIncident = (newIncident: Partial<IncidentReport>) => {
    const code = `INC-2026-${String(incidents.length + 1).padStart(3, '0')}`;
    const created: IncidentReport = {
      id: `inc-${Date.now()}`,
      code,
      title: newIncident.title || 'Untitled Incident',
      incidentType: newIncident.incidentType || 'SAFETY_HAZARD',
      locationId: newIncident.locationId || (currentLocationId !== 'all' ? currentLocationId : 'loc-indore'),
      locationName: newIncident.locationName || 'Green Leaf Restaurant — Indore',
      occurredAt: new Date().toISOString(),
      reportedByName: currentUser.name,
      severity: newIncident.severity || 'MODERATE',
      description: newIncident.description || '',
      immediateActionTaken: newIncident.immediateActionTaken || '',
      photoUrl: newIncident.photoUrl || '/evidence/incident-default.jpg',
      status: 'REPORTED',
    };
    setIncidents((prev) => [created, ...prev]);
  };

  const acknowledgeTraining = (trainingId: string) => {
    setTrainingList((prev) =>
      prev.map((t) =>
        t.id === trainingId
          ? {
              ...t,
              status: 'COMPLETED',
              completionDate: new Date().toISOString().split('T')[0],
              renewalDate: new Date(Date.now() + 365 * 86400000).toISOString().split('T')[0],
              scorePercentage: 100,
            }
          : t
      )
    );
  };

  const generateAuditPack = (pack: AuditPack) => {
    setAuditPacks((prev) => [pack, ...prev]);
  };

  const addEmployee = (newEmployee: Partial<User>) => {
    const created: User = {
      id: `usr-${Date.now()}`,
      name: newEmployee.name || 'New Employee',
      email: newEmployee.email || 'employee@greenleaf.in',
      phone: newEmployee.phone || '+91 98000 00000',
      role: newEmployee.role || 'FRONTLINE_EMPLOYEE',
      locationId: newEmployee.locationId || 'loc-indore',
      locationName: newEmployee.locationName || 'Green Leaf Restaurant — Indore',
      department: newEmployee.department || 'Operations',
      designation: newEmployee.designation || 'Shift Team Member',
      status: 'INVITATION_PENDING',
      lastActive: 'Never',
      avatar: (newEmployee.name || 'NE')
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
    };
    setUsers((prev) => [...prev, created]);
  };

  const toggleUserStatus = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        const newStatus = u.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
        return { ...u, status: newStatus };
      })
    );
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const resetAllData = () => {
    setLocations(INITIAL_LOCATIONS);
    setTasks(INITIAL_TASKS);
    setInspections(INITIAL_INSPECTIONS);
    setCapaList(INITIAL_CAPA);
    setDocuments(INITIAL_DOCUMENTS);
    setTrainingList(INITIAL_TRAINING);
    setIncidents(INITIAL_INCIDENTS);
    setAuditPacks(INITIAL_AUDIT_PACKS);
    setUsers(INITIAL_USERS);
  };

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        currentLocationId,
        setCurrentLocationId,
        activeLocation,
        locations,
        isMobileSimulator,
        setIsMobileSimulator,
        activeTab,
        setActiveTab,
        currentUser,
        isQuickCreateOpen,
        setIsQuickCreateOpen,
        isSearchModalOpen,
        setIsSearchModalOpen,
        isNotificationOpen,
        setIsNotificationOpen,
        isOnboardingOpen,
        setIsOnboardingOpen,
        isInspectionRunnerOpen,
        setIsInspectionRunnerOpen,
        activeInspectionId,
        setActiveInspectionId,
        isAddEmployeeOpen,
        setIsAddEmployeeOpen,
        isAuditPackGeneratorOpen,
        setIsAuditPackGeneratorOpen,
        tasks,
        inspections,
        capaList,
        documents,
        trainingList,
        incidents,
        auditPacks,
        users,
        notifications,
        toggleCheckItem,
        completeTask,
        addTask,
        recordInspectionAnswer,
        submitInspection,
        createCapa,
        updateCapaContainment,
        submitCapaClosureEvidence,
        verifyAndCloseCapa,
        uploadDocument,
        replaceDocument,
        reportIncident,
        acknowledgeTraining,
        generateAuditPack,
        addEmployee,
        toggleUserStatus,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        resetAllData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
