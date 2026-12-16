import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, LogIn, ShieldCheck, Edit3 } from 'lucide-react';
import {
  ALL_STATES,
  COALITION_INFO,
  getZoneForState,
} from '../data/manifestoData';
import { signInWithGoogle, type User } from '../lib/firebase';
import {
  getOwnRegistration,
  submitOwnRegistration,
  type RegistrationInput,
} from '../lib/ncflaService';
import {
  FIELD_LIMITS,
  type AspirantRegistration,
  type GeopoliticalZone,
  type LegislativeOffice,
  type MembershipCategory,
} from '../types/ncfla';

interface RegisterPageProps {
  user: User | null;
  authReady: boolean;
}

const LEGISLATIVE_OFFICES: LegislativeOffice[] = [
  'Federal House of Representatives',
  'State House of Assembly',
];

const INITIAL_FORM: RegistrationInput = {
  fullName: '',
  email: '',
  phone: '',
  state: 'Kano',
  geopoliticalZone: 'North-West',
  lga: '',
  membershipCategory: 'primary_aspirant',
  legislativeOffice: 'Federal House of Representatives',
  constituency: '',
  politicalParty: '',
  primaryYear: '2023',
  verificationSummary: '',
  consentAccepted: false,
  manifestoSubscribed: false,
};

export const RegisterPage: React.FC<RegisterPageProps> = ({ user, authReady }) => {
  const [form, setForm] = useState<RegistrationInput>(INITIAL_FORM);
  const [existingRecord, setExistingRecord] = useState<AspirantRegistration | null>(null);
  const [loadingRecord, setLoadingRecord] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isEditingExisting, setIsEditingExisting] = useState(false);

  useEffect(() => {
    if (!authReady || !user) {
      setExistingRecord(null);
      return;
    }

    let cancelled = false;
    setLoadingRecord(true);
    getOwnRegistration(user.uid)
      .then((rec) => {
        if (cancelled) return;
        setExistingRecord(rec);
        if (rec) {
          setForm({
            fullName: rec.fullName,
            email: rec.email,
            phone: rec.phone,
            state: rec.state,
            geopoliticalZone: rec.geopoliticalZone,
            lga: rec.lga,
            membershipCategory: rec.membershipCategory,
            legislativeOffice: rec.legislativeOffice,
            constituency: rec.constituency,
            politicalParty: rec.politicalParty,
            primaryYear: rec.primaryYear,
            verificationSummary: rec.verificationSummary,
            consentAccepted: rec.consentAccepted,
            manifestoSubscribed: rec.manifestoSubscribed,
          });
        } else {
          setForm((prev) => ({
            ...prev,
            fullName: prev.fullName || user.displayName || '',
            email: user.email || prev.email,
          }));
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setFeedback({
            type: 'error',
            text: err instanceof Error ? err.message : 'Unable to fetch registration status.',
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingRecord(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  const handleStateChange = (newState: string) => {
    const derivedZone = getZoneForState(newState);
    setForm((prev) => ({
      ...prev,
      state: newState,
      geopoliticalZone: derivedZone,
    }));
  };

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setFeedback(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Google verification failed. Please try again.',
      });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!form.consentAccepted || !form.manifestoSubscribed) {
      setFeedback({
        type: 'error',
        text: 'Informed consent and voluntary manifesto subscription are mandatory under Section 5.',
      });
      return;
    }

    if (form.fullName.trim().length < FIELD_LIMITS.fullNameMin) {
      setFeedback({ type: 'error', text: 'Please enter your full name (at least 3 characters).' });
      return;
    }
    if (form.phone.trim().length < FIELD_LIMITS.phoneMin) {
      setFeedback({ type: 'error', text: 'Please enter a valid contact phone number.' });
      return;
    }

    let activeUser = user;
    if (!activeUser) {
      setAuthBusy(true);
      try {
        activeUser = await signInWithGoogle();
      } catch (err) {
        setFeedback({
          type: 'error',
          text: err instanceof Error ? err.message : 'Sign-in is required to verify your registration.',
        });
        setAuthBusy(false);
        return;
      } finally {
        setAuthBusy(false);
      }
    }

    setSubmitting(true);
    try {
      const payload: RegistrationInput = {
        ...form,
        email: activeUser.email || form.email,
      };
      const updatingPending = Boolean(existingRecord && existingRecord.status === 'pending');
      await submitOwnRegistration(activeUser.uid, payload, updatingPending);
      const updated = await getOwnRegistration(activeUser.uid);
      setExistingRecord(updated);
      setIsEditingExisting(false);
      setFeedback({
        type: 'success',
        text: updatingPending
          ? 'Your pending aspirant registration has been updated.'
          : 'Registration submitted to the NCFLA National Secretariat for verification.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Submission failed. Please check your entries.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Rail: Eligibility & Verification Rules */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#11552B]">
                Section 5 · Membership Portal
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#141A16]">
                Former Legislative Aspirant Registration
              </h1>
              <p className="text-sm text-[#525B54] leading-relaxed">
                Enroll in the verified, consent-based NCFLA directory led by{' '}
                <strong className="font-semibold text-[#141A16]">
                  {COALITION_INFO.chairman.name}
                </strong>
                .
              </p>
            </div>

            <div className="bg-white border border-stone-200 p-6 space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#141A16]">
                Eligibility Categories
              </h2>
              <div className="space-y-3 text-sm text-[#525B54] leading-relaxed">
                <div className="pb-3 border-b border-stone-100">
                  <p className="font-semibold text-[#141A16]">1. Primary Membership</p>
                  <p className="mt-1">
                    Persons who contested, sought, or were duly cleared to pursue nomination for Federal House of Representatives, State House of Assembly, or National Assembly in any party’s primary process.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#141A16]">2. Supporting Membership</p>
                  <p className="mt-1">
                    Former aspirants’ campaign coordinators, political associates, community organizers, professionals, youth and women leaders, and citizens supporting NCFLA’s lawful objectives.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#F2F3EF] border border-stone-200 p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#11552B]">
                <ShieldCheck className="w-4 h-4" />
                <span>Data Protection & Party Independence</span>
              </div>
              <p className="text-xs text-[#525B54] leading-relaxed">
                No person is enrolled without informed consent. Sensitive records are access-limited to the Secretariat verification team. Members remain free to maintain their existing political party membership.
              </p>
              <p className="text-xs text-[#525B54] pt-2 border-t border-stone-300">
                Verification Desk: <strong className="text-[#141A16] tabular-nums">{COALITION_INFO.phone}</strong> ·{' '}
                <strong className="text-[#141A16]">{COALITION_INFO.email}</strong>
              </p>
            </div>
          </aside>

          {/* Right Column: Auth Gate / Status Card / Registration Form */}
          <div className="lg:col-span-8 space-y-6">
            {/* Account Verification Banner */}
            <div className="bg-white border border-stone-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {user ? (
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#11552B]">
                    Verified Identity Linked
                  </p>
                  <p className="text-sm font-medium text-[#141A16]">
                    {user.displayName || 'Registered Account'} · <span className="text-[#525B54]">{user.email}</span>
                  </p>
                </div>
              ) : (
                <div className="space-y-0.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9E7A1E]">
                    Identity Verification Required
                  </p>
                  <p className="text-sm text-[#525B54]">
                    Sign in with Google to prevent duplicate submissions and track your verification status.
                  </p>
                </div>
              )}

              {!user && (
                <button
                  type="button"
                  disabled={authBusy || !authReady}
                  onClick={handleGoogleSignIn}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#11552B] text-white text-xs font-semibold hover:bg-[#0B391C] disabled:opacity-50 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{authBusy ? 'Signing in...' : 'Verify with Google'}</span>
                </button>
              )}
            </div>

            {feedback && (
              <div
                role="status"
                className={`p-4 border flex items-start gap-3 text-sm ${
                  feedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-red-50 border-red-200 text-red-950'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            {loadingRecord && (
              <div className="bg-white border border-stone-200 p-8 text-sm text-[#525B54]">
                Checking your existing NCFLA registration record...
              </div>
            )}

            {/* Existing Registration Summary Card */}
            {!loadingRecord && existingRecord && !isEditingExisting && (
              <div className="bg-white border border-stone-200 p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-200">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-[#525B54]">
                      Enrollment Status: {existingRecord.status.toUpperCase()}
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-[#141A16] mt-1">
                      {existingRecord.fullName}
                    </h2>
                    <p className="text-sm text-[#525B54]">
                      {existingRecord.legislativeOffice} · {existingRecord.constituency} ({existingRecord.state})
                    </p>
                  </div>
                  {existingRecord.status === 'pending' && (
                    <button
                      type="button"
                      onClick={() => setIsEditingExisting(true)}
                      className="inline-flex items-center gap-2 px-4 py-2 border border-stone-300 text-xs font-semibold text-[#141A16] hover:border-[#11552B] transition-colors cursor-pointer self-start"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Pending Record</span>
                    </button>
                  )}
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#525B54]">Category</dt>
                    <dd className="font-medium text-[#141A16] mt-0.5">
                      {existingRecord.membershipCategory === 'primary_aspirant'
                        ? 'Primary (Former Legislative Aspirant)'
                        : 'Supporting Member'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#525B54]">Geopolitical Zone & LGA</dt>
                    <dd className="font-medium text-[#141A16] mt-0.5">
                      {existingRecord.geopoliticalZone} · {existingRecord.lga}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#525B54]">Political Party & Primary Year</dt>
                    <dd className="font-medium text-[#141A16] mt-0.5">
                      {existingRecord.politicalParty} ({existingRecord.primaryYear})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#525B54]">Phone Contact</dt>
                    <dd className="font-medium text-[#141A16] mt-0.5 tabular-nums">
                      {existingRecord.phone}
                    </dd>
                  </div>
                </dl>

                {existingRecord.adminNotes && (
                  <div className="bg-[#FAF9F6] border border-stone-200 p-4 text-sm">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#11552B]">
                      Secretariat Verification Note
                    </p>
                    <p className="text-[#141A16] mt-1">{existingRecord.adminNotes}</p>
                  </div>
                )}
              </div>
            )}

            {/* Registration Form */}
            {(!existingRecord || isEditingExisting) && !loadingRecord && (
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-stone-200 p-6 sm:p-8 space-y-6"
              >
                <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#141A16]">
                      {isEditingExisting ? 'Update Pending Registration' : 'Membership Application Form'}
                    </h2>
                    <p className="text-xs text-[#525B54] mt-0.5">
                      All fields are stored securely in the NCFLA Secretariat database.
                    </p>
                  </div>
                  {isEditingExisting && (
                    <button
                      type="button"
                      onClick={() => setIsEditingExisting(false)}
                      className="text-xs font-medium text-[#525B54] hover:text-[#141A16] cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                {/* Membership Category Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#141A16]">
                    Membership Category *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          membershipCategory: 'primary_aspirant',
                          legislativeOffice: 'Federal House of Representatives',
                        }))
                      }
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        form.membershipCategory === 'primary_aspirant'
                          ? 'border-[#11552B] bg-[#11552B]/5'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <p className="text-sm font-semibold text-[#141A16]">
                        Primary Member (Former Aspirant)
                      </p>
                      <p className="text-xs text-[#525B54] mt-1">
                        Contested House of Representatives or State Assembly primaries
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          membershipCategory: 'supporting_member',
                          legislativeOffice:
                            prev.legislativeOffice === 'State House of Assembly'
                              ? 'State House of Assembly'
                              : 'Federal House of Representatives',
                        }))
                      }
                      className={`p-4 text-left border transition-colors cursor-pointer ${
                        form.membershipCategory === 'supporting_member'
                          ? 'border-[#11552B] bg-[#11552B]/5'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <p className="text-sm font-semibold text-[#141A16]">
                        Supporting Member
                      </p>
                      <p className="text-xs text-[#525B54] mt-1">
                        Campaign coordinator, community, youth, or women leader
                      </p>
                    </button>
                  </div>
                </div>

                {/* Personal Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label htmlFor="reg-fullName" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                      Full Name (with Title if applicable) *
                    </label>
                    <input
                      id="reg-fullName"
                      type="text"
                      required
                      minLength={FIELD_LIMITS.fullNameMin}
                      maxLength={FIELD_LIMITS.fullNameMax}
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g., Hon. Amina Bello"
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm text-[#141A16] focus:outline-none focus:border-[#11552B]"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-email" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      required
                      maxLength={FIELD_LIMITS.emailMax}
                      value={user?.email || form.email}
                      readOnly={Boolean(user?.email)}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm text-[#141A16] read-only:bg-stone-100 focus:outline-none focus:border-[#11552B]"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-phone" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                      Phone Number (WhatsApp / Voice) *
                    </label>
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      minLength={FIELD_LIMITS.phoneMin}
                      maxLength={FIELD_LIMITS.phoneMax}
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g., 0803 000 0000"
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm text-[#141A16] focus:outline-none focus:border-[#11552B]"
                    />
                  </div>
                </div>

                {/* Geography */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="reg-state" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                      State / FCT *
                    </label>
                    <select
                      id="reg-state"
                      required
                      value={form.state}
                      onChange={(e) => handleStateChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm text-[#141A16] focus:outline-none focus:border-[#11552B]"
                    >
                      {ALL_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="reg-zone" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                      Geopolitical Zone *
                    </label>
                    <select
                      id="reg-zone"
                      required
                      value={form.geopoliticalZone}
                      onChange={(e) =>
                        setForm({ ...form, geopoliticalZone: e.target.value as GeopoliticalZone })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm text-[#141A16] focus:outline-none focus:border-[#11552B]"
                    >
                      {(
                        [
                          'North-Central',
                          'North-East',
                          'North-West',
                          'South-East',
                          'South-South',
                          'South-West',
                        ] as GeopoliticalZone[]
                      ).map((z) => (
                        <option key={z} value={z}>
                          {z}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="reg-lga" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                      LGA / Area Council *
                    </label>
                    <input
                      id="reg-lga"
                      type="text"
                      required
                      minLength={2}
                      maxLength={FIELD_LIMITS.lgaMax}
                      value={form.lga}
                      onChange={(e) => setForm({ ...form, lga: e.target.value })}
                      placeholder="e.g., Gwarzo"
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm text-[#141A16] focus:outline-none focus:border-[#11552B]"
                    />
                  </div>
                </div>

                {/* Legislative Background */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="reg-office" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                      Legislative Office / Role *
                    </label>
                    <select
                      id="reg-office"
                      required
                      value={form.legislativeOffice}
                      onChange={(e) =>
                        setForm({ ...form, legislativeOffice: e.target.value as LegislativeOffice })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm text-[#141A16] focus:outline-none focus:border-[#11552B]"
                    >
                      {LEGISLATIVE_OFFICES.map((office) => (
                        <option key={office} value={office}>
                          {office}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="reg-constituency" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                      Constituency / Chapter *
                    </label>
                    <input
                      id="reg-constituency"
                      type="text"
                      required
                      minLength={2}
                      maxLength={FIELD_LIMITS.constituencyMax}
                      value={form.constituency}
                      onChange={(e) => setForm({ ...form, constituency: e.target.value })}
                      placeholder="e.g., Kabo / Gwarzo Federal Constituency"
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm text-[#141A16] focus:outline-none focus:border-[#11552B]"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-party" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                      Political Party (Primary Contested / Affiliation) *
                    </label>
                    <input
                      id="reg-party"
                      type="text"
                      required
                      minLength={2}
                      maxLength={FIELD_LIMITS.politicalPartyMax}
                      value={form.politicalParty}
                      onChange={(e) => setForm({ ...form, politicalParty: e.target.value })}
                      placeholder="e.g., APC, PDP, NNPP, LP, NDC"
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm text-[#141A16] focus:outline-none focus:border-[#11552B]"
                    />
                  </div>

                  <div>
                    <label htmlFor="reg-year" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                      Primary Election Cycle / Year *
                    </label>
                    <input
                      id="reg-year"
                      type="text"
                      required
                      minLength={4}
                      maxLength={FIELD_LIMITS.primaryYearMax}
                      value={form.primaryYear}
                      onChange={(e) => setForm({ ...form, primaryYear: e.target.value })}
                      placeholder="e.g., 2023"
                      className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm text-[#141A16] focus:outline-none focus:border-[#11552B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-summary" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                    Aspirant Verification Summary / Background *
                  </label>
                  <textarea
                    id="reg-summary"
                    required
                    rows={3}
                    minLength={5}
                    maxLength={FIELD_LIMITS.verificationSummaryMax}
                    value={form.verificationSummary}
                    onChange={(e) => setForm({ ...form, verificationSummary: e.target.value })}
                    placeholder="Briefly state your primary screening/contest details, nomination receipt reference, or community leadership role for Secretariat verification."
                    className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm text-[#141A16] focus:outline-none focus:border-[#11552B]"
                  />
                </div>

                {/* Consent Checkboxes */}
                <div className="space-y-3 pt-2 border-t border-stone-200">
                  <label className="flex items-start gap-3 text-sm text-[#141A16] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consentAccepted}
                      onChange={(e) => setForm({ ...form, consentAccepted: e.target.checked })}
                      className="mt-1 h-4 w-4 accent-[#11552B]"
                    />
                    <span>
                      <strong>Informed Consent:</strong> I voluntarily apply to enroll in the NCFLA directory and consent to Secretariat verification and data-protection handling per Section 5 of the Founding Manifesto.
                    </span>
                  </label>
                  <label className="flex items-start gap-3 text-sm text-[#141A16] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.manifestoSubscribed}
                      onChange={(e) => setForm({ ...form, manifestoSubscribed: e.target.checked })}
                      className="mt-1 h-4 w-4 accent-[#11552B]"
                    />
                    <span>
                      <strong>Manifesto & Peaceful Conduct Subscription:</strong> I accept the NCFLA Founding Manifesto and commit to lawful, peaceful, non-violent civic engagement.
                    </span>
                  </label>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#525B54]">
                    {user
                      ? 'Submitting updates your verified account entry.'
                      : 'Clicking submit will prompt Google Sign-In to verify your email.'}
                  </p>
                  <button
                    type="submit"
                    disabled={submitting || authBusy}
                    className="px-6 py-3 bg-[#11552B] text-white text-sm font-semibold hover:bg-[#0B391C] disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {submitting
                      ? 'Submitting Registration...'
                      : isEditingExisting
                        ? 'Save Updated Application'
                        : user
                          ? 'Submit Aspirant Registration'
                          : 'Sign in with Google & Submit'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
