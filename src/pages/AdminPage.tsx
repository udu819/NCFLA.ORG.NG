import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  LogIn,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import {
  ALL_STATES,
  COALITION_INFO,
  getZoneForState,
} from '../data/manifestoData';
import {
  formatAuthError,
  getAuthErrorCode,
  isEmbeddedIframe,
  resolveRedirectSignIn,
  signInWithGoogle,
  signInWithGoogleRedirect,
  signOutUser,
  type User,
} from '../lib/firebase';
import {
  adminCreateRegistration,
  adminDeleteInquiry,
  adminDeleteRegistration,
  adminUpdateInquiry,
  adminUpdateRegistration,
  grantAdminAccess,
  listAdmins,
  listAllInquiries,
  listAllRegistrations,
  revokeAdminAccess,
} from '../lib/ncflaService';
import {
  FIELD_LIMITS,
  type AdminUser,
  type AspirantRegistration,
  type ContactInquiry,
  type GeopoliticalZone,
  type InquiryStatus,
  type LegislativeOffice,
  type MembershipCategory,
  type RegistrationStatus,
} from '../types/ncfla';

interface AdminPageProps {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  isBootstrappedAdmin: boolean;
  adminCheckDone: boolean;
}

type AdminTab = 'registrations' | 'inquiries' | 'admins';

function StatusLabel({ status }: { status: RegistrationStatus }) {
  switch (status) {
    case 'verified':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
          <span>Verified</span>
        </span>
      );
    case 'rejected':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-800">
          <XCircle className="w-3.5 h-3.5 text-red-700" />
          <span>Rejected</span>
        </span>
      );
    case 'suspended':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
          <span>Suspended</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700">
          <Clock className="w-3.5 h-3.5 text-stone-500" />
          <span>Pending</span>
        </span>
      );
  }
}

export const AdminPage: React.FC<AdminPageProps> = ({
  user,
  authReady,
  isAdmin,
  isBootstrappedAdmin,
  adminCheckDone,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('registrations');
  const [registrations, setRegistrations] = useState<AspirantRegistration[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [popupFailed, setPopupFailed] = useState(false);
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const inIframe = useMemo(() => isEmbeddedIframe(), []);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | RegistrationStatus>('all');
  const [zoneFilter, setZoneFilter] = useState<'all' | GeopoliticalZone>('all');

  // Inspect / Edit Modal
  const [selectedReg, setSelectedReg] = useState<AspirantRegistration | null>(null);
  const [editStatus, setEditStatus] = useState<RegistrationStatus>('pending');
  const [editNotes, setEditNotes] = useState('');
  const [editFullName, setEditFullName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editState, setEditState] = useState('');
  const [editConstituency, setEditConstituency] = useState('');
  const [editParty, setEditParty] = useState('');
  const [savingReg, setSavingReg] = useState(false);
  const [confirmDeleteRegId, setConfirmDeleteRegId] = useState<string | null>(null);

  // Add Member Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMember, setNewMember] = useState({
    fullName: '',
    email: '',
    phone: '',
    state: 'Kano',
    geopoliticalZone: 'North-West' as GeopoliticalZone,
    lga: '',
    membershipCategory: 'primary_aspirant' as MembershipCategory,
    legislativeOffice: 'Federal House of Representatives' as LegislativeOffice,
    constituency: '',
    politicalParty: '',
    primaryYear: '2023',
    verificationSummary: '',
    status: 'verified' as RegistrationStatus,
    adminNotes: 'Added directly by NCFLA National Secretariat',
  });

  // Inquiry Modal
  const [selectedInq, setSelectedInq] = useState<ContactInquiry | null>(null);
  const [inqStatus, setInqStatus] = useState<InquiryStatus>('in_review');
  const [inqNote, setInqNote] = useState('');
  const [savingInq, setSavingInq] = useState(false);
  const [confirmDeleteInqId, setConfirmDeleteInqId] = useState<string | null>(null);

  // Admin Access Form
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminRole, setNewAdminRole] = useState('National Secretariat Officer');
  const [savingAdmin, setSavingAdmin] = useState(false);

  const loadData = useCallback(async () => {
    if (!authReady || !user || !isAdmin) return;
    setLoading(true);
    setNotice(null);
    try {
      const [regs, inqs] = await Promise.all([
        listAllRegistrations(),
        listAllInquiries(),
      ]);
      setRegistrations(regs);
      setInquiries(inqs);
      if (isBootstrappedAdmin) {
        const admins = await listAdmins();
        setAdminUsers(admins);
      }
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to load Secretariat records.',
      });
    } finally {
      setLoading(false);
    }
  }, [authReady, user, isAdmin, isBootstrappedAdmin]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useEffect(() => {
    resolveRedirectSignIn().catch((err) => {
      setAuthError(formatAuthError(err));
    });
  }, []);

  const handleGoogleLogin = async () => {
    if (authBusy) return;
    setAuthBusy(true);
    setAuthError(null);
    setPopupFailed(false);
    try {
      await signInWithGoogle();
    } catch (err) {
      const code = getAuthErrorCode(err);
      setAuthError(formatAuthError(err));
      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/operation-not-supported-in-this-environment' ||
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request'
      ) {
        setPopupFailed(true);
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleRedirectLogin = async () => {
    if (authBusy) return;
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithGoogleRedirect();
    } catch (err) {
      setAuthError(formatAuthError(err));
      setAuthBusy(false);
    }
  };

  const filteredRegistrations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return registrations.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (zoneFilter !== 'all' && r.geopoliticalZone !== zoneFilter) return false;
      if (!q) return true;
      return (
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        r.state.toLowerCase().includes(q) ||
        r.constituency.toLowerCase().includes(q) ||
        r.politicalParty.toLowerCase().includes(q)
      );
    });
  }, [registrations, searchQuery, statusFilter, zoneFilter]);

  const kpis = useMemo(() => {
    const total = registrations.length;
    const verified = registrations.filter((r) => r.status === 'verified').length;
    const pending = registrations.filter((r) => r.status === 'pending').length;
    const openInq = inquiries.filter((i) => i.status !== 'resolved').length;
    return { total, verified, pending, openInq };
  }, [registrations, inquiries]);

  const openManageRegistration = (reg: AspirantRegistration) => {
    setSelectedReg(reg);
    setEditStatus(reg.status);
    setEditNotes(reg.adminNotes);
    setEditFullName(reg.fullName);
    setEditPhone(reg.phone);
    setEditState(reg.state);
    setEditConstituency(reg.constituency);
    setEditParty(reg.politicalParty);
    setConfirmDeleteRegId(null);
  };

  const handleSaveRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReg || !user) return;
    setSavingReg(true);
    try {
      await adminUpdateRegistration(selectedReg.id, {
        status: editStatus,
        adminNotes: editNotes,
        verifiedBy: user.email || user.uid,
        fullName: editFullName,
        phone: editPhone,
        state: editState,
        geopoliticalZone: getZoneForState(editState),
        constituency: editConstituency,
        politicalParty: editParty,
      });
      setSelectedReg(null);
      setNotice({ type: 'success', text: `Updated record for ${editFullName}.` });
      await loadData();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update registration.',
      });
    } finally {
      setSavingReg(false);
    }
  };

  const handleDeleteRegistration = async (id: string) => {
    try {
      await adminDeleteRegistration(id);
      setSelectedReg(null);
      setConfirmDeleteRegId(null);
      setNotice({ type: 'success', text: 'Registration entry permanently removed.' });
      await loadData();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete record.',
      });
    }
  };

  const handleCreateManualMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSavingReg(true);
    try {
      await adminCreateRegistration(user.uid, user.email || 'Secretariat', {
        ...newMember,
        consentAccepted: true,
        manifestoSubscribed: true,
      });
      setShowAddModal(false);
      setNewMember({
        ...newMember,
        fullName: '',
        email: '',
        phone: '',
        lga: '',
        constituency: '',
        politicalParty: '',
        verificationSummary: '',
      });
      setNotice({ type: 'success', text: 'New member record added to the directory.' });
      await loadData();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to create member entry.',
      });
    } finally {
      setSavingReg(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Full Name',
      'Email',
      'Phone',
      'Category',
      'Legislative Office',
      'Constituency',
      'State',
      'Geopolitical Zone',
      'LGA',
      'Political Party',
      'Primary Year',
      'Status',
      'Verified By',
      'Admin Notes',
    ];
    const rows = filteredRegistrations.map((r) => [
      r.fullName,
      r.email,
      r.phone,
      r.membershipCategory,
      r.legislativeOffice,
      r.constituency,
      r.state,
      r.geopoliticalZone,
      r.lga,
      r.politicalParty,
      r.primaryYear,
      r.status,
      r.verifiedBy,
      r.adminNotes,
    ]);
    const csv = [headers, ...rows]
      .map((row) =>
        row.map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(',')
      )
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ncfla-aspirants-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInq) return;
    setSavingInq(true);
    try {
      await adminUpdateInquiry(selectedInq.id, inqStatus, inqNote);
      setSelectedInq(null);
      setNotice({ type: 'success', text: 'Inquiry status updated.' });
      await loadData();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to update inquiry.',
      });
    } finally {
      setSavingInq(false);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    try {
      await adminDeleteInquiry(id);
      setSelectedInq(null);
      setConfirmDeleteInqId(null);
      setNotice({ type: 'success', text: 'Inquiry removed.' });
      await loadData();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to delete inquiry.',
      });
    }
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.email) return;
    setSavingAdmin(true);
    try {
      await grantAdminAccess(newAdminUid, newAdminEmail, newAdminRole, user.email);
      setNewAdminUid('');
      setNewAdminEmail('');
      setNotice({ type: 'success', text: 'Secretariat admin access granted.' });
      await loadData();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to grant admin access.',
      });
    } finally {
      setSavingAdmin(false);
    }
  };

  const handleRevokeAdmin = async (uid: string) => {
    try {
      await revokeAdminAccess(uid);
      setNotice({ type: 'success', text: 'Admin access revoked.' });
      await loadData();
    } catch (err) {
      setNotice({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to revoke admin access.',
      });
    }
  };

  // Auth Gate UI
  if (!authReady || (user && !adminCheckDone)) {
    return (
      <div className="min-h-[70vh] bg-[#FAF9F6] flex items-center justify-center p-6">
        <p className="text-sm text-[#525B54]">Verifying Secretariat credentials...</p>
      </div>
    );
  }

  if (!user) {
    const standaloneAdminUrl =
      typeof window !== 'undefined' ? `${window.location.origin}/admin` : '/admin';

    return (
      <div className="min-h-[75vh] bg-[#FAF9F6] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-stone-200 p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-widest text-[#11552B]">
              Restricted Backend
            </p>
            <h1 className="font-display text-2xl font-semibold text-[#141A16]">
              NCFLA Secretariat Admin Portal
            </h1>
            <p className="text-sm text-[#525B54] leading-relaxed">
              Sign in with your authorized Secretariat Google account to manage registered former legislative aspirants, verify statuses, and review inquiries.
            </p>
          </div>

          {authError && (
            <div
              role="alert"
              className="p-3.5 bg-red-50 border border-red-200 text-red-950 text-xs leading-relaxed flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <div className="space-y-3">
            <button
              type="button"
              disabled={authBusy}
              onClick={() => void handleGoogleLogin()}
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#11552B] text-white text-sm font-semibold hover:bg-[#0B391C] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{authBusy ? 'Opening Google Sign-In...' : 'Sign in with Google'}</span>
            </button>

            {!inIframe && popupFailed && (
              <button
                type="button"
                disabled={authBusy}
                onClick={() => void handleRedirectLogin()}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-stone-300 text-xs font-semibold text-[#141A16] hover:border-[#11552B] hover:text-[#11552B] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <span>Continue via Full-Page Redirect</span>
              </button>
            )}

            {(inIframe || popupFailed) && (
              <div className="pt-2 border-t border-stone-200 space-y-2">
                <p className="text-xs text-[#525B54] leading-relaxed">
                  {inIframe
                    ? 'If the Google popup window is blocked inside this embedded preview, open the Admin Portal directly in a dedicated browser tab.'
                    : 'If popup windows are blocked by your browser settings, you can also open this page in a fresh tab or enable popups for this site.'}
                </p>
                <a
                  href={standaloneAdminUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-stone-300 text-xs font-semibold text-[#141A16] hover:border-[#11552B] hover:text-[#11552B] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Admin Portal in New Tab</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[75vh] bg-[#FAF9F6] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-white border border-stone-200 p-8 space-y-5">
          <div className="flex items-center gap-2.5 text-[#9A3412]">
            <ShieldAlert className="w-5 h-5" />
            <p className="text-xs font-mono uppercase tracking-widest font-semibold">
              Access Restricted
            </p>
          </div>
          <h1 className="font-display text-2xl font-semibold text-[#141A16]">
            Secretariat Authorization Required
          </h1>
          <p className="text-sm text-[#525B54] leading-relaxed">
            You are signed in as <strong className="text-[#141A16]">{user.email}</strong> (UID:{' '}
            <code className="font-mono text-xs bg-stone-100 px-1.5 py-0.5">{user.uid}</code>), which does not currently hold NCFLA Secretariat Admin privileges.
          </p>
          <p className="text-xs text-[#525B54]">
            Contact the National Secretariat ({COALITION_INFO.phone} · {COALITION_INFO.email}) if your UID needs to be authorized by the Super Admin.
          </p>
          <button
            type="button"
            onClick={() => signOutUser()}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-stone-300 text-xs font-semibold text-[#141A16] hover:border-[#11552B] cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out & Switch Account</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Secretariat Header */}
        <div className="bg-white border border-stone-200 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#11552B]">
              <ShieldCheck className="w-4 h-4" />
              <span>NCFLA Secretariat Admin Console</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#141A16]">
              Membership & Verification Registry
            </h1>
            <p className="text-xs text-[#525B54]">
              Signed in as {user.email} · {isBootstrappedAdmin ? 'Super Admin' : 'Secretariat Admin'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadData()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-stone-300 text-xs font-semibold text-[#141A16] hover:border-[#11552B] cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#11552B] text-white text-xs font-semibold hover:bg-[#0B391C] cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Member</span>
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-stone-300 text-xs font-semibold text-[#141A16] hover:border-[#11552B] cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={() => signOutUser()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-stone-300 text-xs font-semibold text-[#525B54] hover:text-[#141A16] cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {notice && (
          <div
            role="status"
            className={`p-4 border text-sm flex items-center justify-between ${
              notice.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-red-50 border-red-200 text-red-950'
            }`}
          >
            <span>{notice.text}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="text-xs font-semibold underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-stone-200 p-5">
            <p className="text-xs font-medium text-[#525B54]">Total Registered</p>
            <p className="font-mono text-3xl font-semibold text-[#141A16] tabular-nums mt-1">
              {kpis.total}
            </p>
          </div>
          <div className="bg-white border border-stone-200 p-5">
            <p className="text-xs font-medium text-[#525B54]">Verified Aspirants</p>
            <p className="font-mono text-3xl font-semibold text-[#11552B] tabular-nums mt-1">
              {kpis.verified}
            </p>
          </div>
          <div className="bg-white border border-stone-200 p-5">
            <p className="text-xs font-medium text-[#525B54]">Pending Review</p>
            <p className="font-mono text-3xl font-semibold text-[#9E7A1E] tabular-nums mt-1">
              {kpis.pending}
            </p>
          </div>
          <div className="bg-white border border-stone-200 p-5">
            <p className="text-xs font-medium text-[#525B54]">Open Inquiries</p>
            <p className="font-mono text-3xl font-semibold text-[#141A16] tabular-nums mt-1">
              {kpis.openInq}
            </p>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-1 p-1 bg-stone-200/70 w-fit">
          <button
            type="button"
            onClick={() => setActiveTab('registrations')}
            className={`px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'registrations'
                ? 'bg-white text-[#141A16]'
                : 'text-[#525B54] hover:text-[#141A16]'
            }`}
          >
            Registered Aspirants ({registrations.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('inquiries')}
            className={`px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'inquiries'
                ? 'bg-white text-[#141A16]'
                : 'text-[#525B54] hover:text-[#141A16]'
            }`}
          >
            Secretariat Inquiries ({inquiries.length})
          </button>
          {isBootstrappedAdmin && (
            <button
              type="button"
              onClick={() => setActiveTab('admins')}
              className={`px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'admins'
                  ? 'bg-white text-[#141A16]'
                  : 'text-[#525B54] hover:text-[#141A16]'
              }`}
            >
              Admin Access ({adminUsers.length})
            </button>
          )}
        </div>

        {/* Tab 1: Registrations */}
        {activeTab === 'registrations' && (
          <div className="bg-white border border-stone-200">
            <div className="p-4 border-b border-stone-200 flex flex-col md:flex-row gap-3 justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, state, constituency, party, or phone..."
                  className="w-full pl-9 pr-3.5 py-2 bg-[#FAF9F6] border border-stone-300 text-sm focus:outline-none focus:border-[#11552B]"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'all' | RegistrationStatus)}
                  className="px-3 py-2 bg-[#FAF9F6] border border-stone-300 text-xs font-medium focus:outline-none focus:border-[#11552B]"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="verified">Verified</option>
                  <option value="rejected">Rejected</option>
                  <option value="suspended">Suspended</option>
                </select>

                <select
                  aria-label="Filter by geopolitical zone"
                  value={zoneFilter}
                  onChange={(e) => setZoneFilter(e.target.value as 'all' | GeopoliticalZone)}
                  className="px-3 py-2 bg-[#FAF9F6] border border-stone-300 text-xs font-medium focus:outline-none focus:border-[#11552B]"
                >
                  <option value="all">All 6 Zones</option>
                  <option value="North-Central">North-Central</option>
                  <option value="North-East">North-East</option>
                  <option value="North-West">North-West</option>
                  <option value="South-East">South-East</option>
                  <option value="South-South">South-South</option>
                  <option value="South-West">South-West</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="p-8 text-sm text-[#525B54]">Loading registered members...</div>
            ) : filteredRegistrations.length === 0 ? (
              <div className="p-10 text-center space-y-2">
                <p className="text-sm font-medium text-[#141A16]">
                  No registration records match your current filter.
                </p>
                <p className="text-xs text-[#525B54]">
                  New submissions from the Aspirant Registration portal will appear here immediately.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 bg-[#FAF9F6] text-xs font-semibold uppercase tracking-wider text-[#525B54]">
                      <th className="py-3 px-4">Aspirant / Member</th>
                      <th className="py-3 px-4">Office & Constituency</th>
                      <th className="py-3 px-4">Party / Year</th>
                      <th className="py-3 px-4">State & Zone</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredRegistrations.map((reg) => (
                      <tr key={reg.id} className="hover:bg-stone-50/70 transition-colors">
                        <td className="py-3 px-4">
                          <p className="font-semibold text-[#141A16]">{reg.fullName}</p>
                          <p className="text-xs text-[#525B54] tabular-nums">
                            {reg.phone} · {reg.email}
                          </p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-[#141A16]">{reg.legislativeOffice}</p>
                          <p className="text-xs text-[#525B54]">{reg.constituency}</p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-[#141A16]">{reg.politicalParty}</p>
                          <p className="text-xs font-mono text-[#525B54] tabular-nums">
                            {reg.primaryYear}
                          </p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-[#141A16]">{reg.state}</p>
                          <p className="text-xs text-[#525B54]">{reg.geopoliticalZone}</p>
                        </td>
                        <td className="py-3 px-4">
                          <StatusLabel status={reg.status} />
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => openManageRegistration(reg)}
                            className="px-3 py-1.5 border border-stone-300 text-xs font-semibold text-[#141A16] hover:border-[#11552B] hover:text-[#11552B] transition-colors cursor-pointer"
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Inquiries */}
        {activeTab === 'inquiries' && (
          <div className="bg-white border border-stone-200 divide-y divide-stone-200">
            {inquiries.length === 0 ? (
              <div className="p-10 text-center text-sm text-[#525B54]">
                No secretariat inquiries have been submitted yet.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-stone-50/70"
                >
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B54]">
                      <span className="font-mono uppercase text-[#11552B] font-semibold">
                        {inq.status.replace('_', ' ')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="uppercase">{inq.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{inq.fullName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{inq.phone}</span>
                    </div>
                    <p className="font-display text-lg font-semibold text-[#141A16]">
                      {inq.subject}
                    </p>
                    <p className="text-sm text-[#525B54]">{inq.message}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedInq(inq);
                      setInqStatus(inq.status);
                      setInqNote(inq.adminReplyNote);
                      setConfirmDeleteInqId(null);
                    }}
                    className="px-4 py-2 border border-stone-300 text-xs font-semibold text-[#141A16] hover:border-[#11552B] cursor-pointer self-start shrink-0"
                  >
                    Review & Update
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Admin Access */}
        {activeTab === 'admins' && isBootstrappedAdmin && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddAdmin}
              className="lg:col-span-5 bg-white border border-stone-200 p-6 space-y-4"
            >
              <h2 className="font-display text-lg font-semibold text-[#141A16]">
                Authorize Secretariat Admin
              </h2>
              <p className="text-xs text-[#525B54] leading-relaxed">
                Grant admin privileges to another Secretariat officer using their Firebase Auth UID and verified Google email.
              </p>
              <div>
                <label className="block text-xs font-semibold text-[#141A16] mb-1">
                  Firebase User UID *
                </label>
                <input
                  type="text"
                  required
                  value={newAdminUid}
                  onChange={(e) => setNewAdminUid(e.target.value)}
                  placeholder="Exact UID shown on restricted screen"
                  className="w-full px-3 py-2 bg-[#FAF9F6] border border-stone-300 text-sm font-mono focus:outline-none focus:border-[#11552B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#141A16] mb-1">
                  Verified Google Email *
                </label>
                <input
                  type="email"
                  required
                  value={newAdminEmail}
                  onChange={(e) => setNewAdminEmail(e.target.value)}
                  placeholder="officer@ncfla.org.ng"
                  className="w-full px-3 py-2 bg-[#FAF9F6] border border-stone-300 text-sm focus:outline-none focus:border-[#11552B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#141A16] mb-1">
                  NEC / Secretariat Role Title *
                </label>
                <input
                  type="text"
                  required
                  value={newAdminRole}
                  onChange={(e) => setNewAdminRole(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF9F6] border border-stone-300 text-sm focus:outline-none focus:border-[#11552B]"
                />
              </div>
              <button
                type="submit"
                disabled={savingAdmin}
                className="w-full py-2.5 bg-[#11552B] text-white text-xs font-semibold hover:bg-[#0B391C] disabled:opacity-50 cursor-pointer"
              >
                {savingAdmin ? 'Saving...' : 'Grant Admin Access'}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-stone-200 divide-y divide-stone-200">
              <div className="p-4 bg-[#FAF9F6]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#525B54]">
                  Authorized Secretariat Officers
                </p>
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#141A16]">
                    6323.udu@gmail.com
                  </p>
                  <p className="text-xs text-[#11552B]">Bootstrapped Super Admin (Permanent)</p>
                </div>
              </div>
              {adminUsers.map((adm) => (
                <div key={adm.uid} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#141A16]">{adm.email}</p>
                    <p className="text-xs text-[#525B54]">
                      {adm.roleTitle} · UID: <span className="font-mono">{adm.uid}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRevokeAdmin(adm.uid)}
                    className="px-3 py-1.5 border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                  >
                    Revoke
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Manage Registration Modal */}
      {selectedReg && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-stone-300 max-w-2xl w-full p-6 sm:p-8 space-y-5 my-8">
            <div className="flex items-start justify-between border-b border-stone-200 pb-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#11552B]">
                  Record ID: {selectedReg.id}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#141A16]">
                  Verify & Manage Member
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedReg(null)}
                className="p-1.5 text-stone-500 hover:text-stone-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveRegistration} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#141A16] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={editFullName}
                    onChange={(e) => setEditFullName(e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-stone-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141A16] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-stone-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141A16] mb-1">
                    State
                  </label>
                  <select
                    value={editState}
                    onChange={(e) => setEditState(e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-stone-300 text-sm"
                  >
                    {ALL_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141A16] mb-1">
                    Political Party
                  </label>
                  <input
                    type="text"
                    required
                    value={editParty}
                    onChange={(e) => setEditParty(e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-stone-300 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#141A16] mb-1">
                    Constituency
                  </label>
                  <input
                    type="text"
                    required
                    value={editConstituency}
                    onChange={(e) => setEditConstituency(e.target.value)}
                    className="w-full px-3 py-2 bg-[#FAF9F6] border border-stone-300 text-sm"
                  />
                </div>
              </div>

              <div className="bg-[#FAF9F6] border border-stone-200 p-3.5 text-xs text-[#525B54] space-y-1">
                <p className="font-semibold text-[#141A16]">
                  Submitted Verification Summary ({selectedReg.legislativeOffice} · {selectedReg.primaryYear})
                </p>
                <p>{selectedReg.verificationSummary}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#141A16] mb-1">
                    Verification Status *
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as RegistrationStatus)}
                    className="w-full px-3 py-2 bg-white border border-stone-300 text-sm font-medium"
                  >
                    <option value="pending">Pending Review</option>
                    <option value="verified">Verified Member</option>
                    <option value="rejected">Rejected</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141A16] mb-1">
                    Secretariat Officer Notes
                  </label>
                  <input
                    type="text"
                    maxLength={FIELD_LIMITS.adminNotesMax}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Verification reference or note..."
                    className="w-full px-3 py-2 bg-white border border-stone-300 text-sm"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                {confirmDeleteRegId === selectedReg.id ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-red-700 font-semibold">Confirm deletion?</span>
                    <button
                      type="button"
                      onClick={() => void handleDeleteRegistration(selectedReg.id)}
                      className="px-3 py-1.5 bg-red-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      Yes, Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteRegId(null)}
                      className="px-3 py-1.5 border border-stone-300 text-xs cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteRegId(selectedReg.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Record</span>
                  </button>
                )}

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedReg(null)}
                    className="px-4 py-2 border border-stone-300 text-xs font-semibold text-[#141A16] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingReg}
                    className="px-5 py-2 bg-[#11552B] text-white text-xs font-semibold hover:bg-[#0B391C] disabled:opacity-50 cursor-pointer"
                  >
                    {savingReg ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Manual Member Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-stone-300 max-w-2xl w-full p-6 sm:p-8 space-y-5 my-8">
            <div className="flex items-start justify-between border-b border-stone-200 pb-4">
              <h2 className="font-display text-2xl font-semibold text-[#141A16]">
                Add Secretariat Member Record
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setShowAddModal(false)}
                className="p-1.5 text-stone-500 hover:text-stone-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateManualMember} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    minLength={3}
                    value={newMember.fullName}
                    onChange={(e) => setNewMember({ ...newMember, fullName: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={newMember.email}
                    onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Phone *</label>
                  <input
                    type="tel"
                    required
                    minLength={7}
                    value={newMember.phone}
                    onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">State *</label>
                  <select
                    value={newMember.state}
                    onChange={(e) =>
                      setNewMember({
                        ...newMember,
                        state: e.target.value,
                        geopoliticalZone: getZoneForState(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 border border-stone-300 text-sm"
                  >
                    {ALL_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">LGA *</label>
                  <input
                    type="text"
                    required
                    value={newMember.lga}
                    onChange={(e) => setNewMember({ ...newMember, lga: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Legislative Office *</label>
                  <select
                    value={newMember.legislativeOffice}
                    onChange={(e) =>
                      setNewMember({
                        ...newMember,
                        legislativeOffice: e.target.value as LegislativeOffice,
                      })
                    }
                    className="w-full px-3 py-2 border border-stone-300 text-sm"
                  >
                    <option value="Federal House of Representatives">Federal House of Representatives</option>
                    <option value="State House of Assembly">State House of Assembly</option>
                    <option value="Campaign Coordinator / Associate">Campaign Coordinator / Associate</option>
                    <option value="Community / Youth / Women Leader">Community / Youth / Women Leader</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Constituency *</label>
                  <input
                    type="text"
                    required
                    value={newMember.constituency}
                    onChange={(e) => setNewMember({ ...newMember, constituency: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Political Party *</label>
                  <input
                    type="text"
                    required
                    value={newMember.politicalParty}
                    onChange={(e) => setNewMember({ ...newMember, politicalParty: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Verification Summary *</label>
                <textarea
                  required
                  rows={2}
                  minLength={5}
                  value={newMember.verificationSummary}
                  onChange={(e) =>
                    setNewMember({ ...newMember, verificationSummary: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-stone-300 text-sm"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-stone-300 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingReg}
                  className="px-5 py-2 bg-[#11552B] text-white text-xs font-semibold hover:bg-[#0B391C] cursor-pointer"
                >
                  {savingReg ? 'Creating...' : 'Create Member Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Inquiry Modal */}
      {selectedInq && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-stone-300 max-w-lg w-full p-6 space-y-4">
            <div className="flex items-start justify-between border-b border-stone-200 pb-3">
              <div>
                <p className="text-xs font-mono uppercase text-[#11552B]">{selectedInq.category}</p>
                <h2 className="font-display text-xl font-semibold text-[#141A16]">
                  {selectedInq.subject}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedInq(null)}
                className="p-1 text-stone-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#292F2B] bg-[#FAF9F6] border border-stone-200 p-3">
              {selectedInq.message}
            </p>
            <form onSubmit={handleSaveInquiry} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Inquiry Status</label>
                <select
                  value={inqStatus}
                  onChange={(e) => setInqStatus(e.target.value as InquiryStatus)}
                  className="w-full px-3 py-2 border border-stone-300 text-sm"
                >
                  <option value="new">New</option>
                  <option value="in_review">In Review</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">
                  Secretariat Response Note (Visible to Sender)
                </label>
                <textarea
                  rows={3}
                  maxLength={FIELD_LIMITS.adminNotesMax}
                  value={inqNote}
                  onChange={(e) => setInqNote(e.target.value)}
                  className="w-full px-3 py-2 border border-stone-300 text-sm"
                />
              </div>
              <div className="flex items-center justify-between pt-2">
                {confirmDeleteInqId === selectedInq.id ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleDeleteInquiry(selectedInq.id)}
                      className="px-3 py-1.5 bg-red-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      Confirm Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteInqId(null)}
                      className="px-2 py-1 text-xs border border-stone-300 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteInqId(selectedInq.id)}
                    className="text-xs font-semibold text-red-700 hover:underline cursor-pointer"
                  >
                    Delete Inquiry
                  </button>
                )}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedInq(null)}
                    className="px-4 py-2 border border-stone-300 text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingInq}
                    className="px-4 py-2 bg-[#11552B] text-white text-xs font-semibold cursor-pointer"
                  >
                    {savingInq ? 'Saving...' : 'Save'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
