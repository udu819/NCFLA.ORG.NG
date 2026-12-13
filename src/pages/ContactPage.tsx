import React, { useEffect, useState } from 'react';
import { Phone, Mail, CheckCircle2, AlertCircle, LogIn } from 'lucide-react';
import { COALITION_INFO, NIGERIA_STATES_BY_ZONE } from '../data/manifestoData';
import { signInWithGoogle, type User } from '../lib/firebase';
import { listOwnInquiries, submitContactInquiry } from '../lib/ncflaService';
import { FIELD_LIMITS, type ContactInquiry, type InquiryCategory } from '../types/ncfla';

interface ContactPageProps {
  user: User | null;
  authReady: boolean;
}

export const ContactPage: React.FC<ContactPageProps> = ({ user, authReady }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<InquiryCategory>('membership');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [myInquiries, setMyInquiries] = useState<ContactInquiry[]>([]);

  useEffect(() => {
    if (user) {
      setFullName((prev) => prev || user.displayName || '');
      setEmail(user.email || '');
    }
  }, [user]);

  useEffect(() => {
    if (!authReady || !user) {
      setMyInquiries([]);
      return;
    }
    let cancelled = false;
    listOwnInquiries(user.uid)
      .then((items) => {
        if (!cancelled) setMyInquiries(items);
      })
      .catch(() => {
        // Silent if none or handled in action
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    let activeUser = user;
    if (!activeUser) {
      setAuthBusy(true);
      try {
        activeUser = await signInWithGoogle();
      } catch (err) {
        setFeedback({
          type: 'error',
          text: err instanceof Error ? err.message : 'Google Sign-In required to send a verified ticket.',
        });
        setAuthBusy(false);
        return;
      } finally {
        setAuthBusy(false);
      }
    }

    setSubmitting(true);
    try {
      await submitContactInquiry(activeUser.uid, {
        fullName,
        email: activeUser.email || email,
        phone,
        category,
        subject,
        message,
      });
      setSubject('');
      setMessage('');
      setFeedback({
        type: 'success',
        text: 'Your inquiry has been logged with the NCFLA National Secretariat.',
      });
      const updated = await listOwnInquiries(activeUser.uid);
      setMyInquiries(updated);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to submit inquiry.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="max-w-3xl space-y-3 border-b border-stone-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#11552B]">
            National Secretariat & Communications Desk
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#141A16]">
            Contact NCFLA
          </h1>
          <p className="text-base text-[#525B54] leading-relaxed">
            Reach the Secretariat for aspirant verification, state chapter coordination, media briefings, legal compliance, or stakeholder consultations under Chairman{' '}
            <strong className="font-semibold text-[#141A16]">{COALITION_INFO.chairman.name}</strong>.
          </p>
        </div>

        {/* Direct Contact Channels + Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-stone-200 p-6 space-y-5">
              <h2 className="font-display text-xl font-semibold text-[#141A16]">
                Official Secretariat Desk
              </h2>

              <div className="space-y-4">
                <a
                  href={COALITION_INFO.phoneHref}
                  className="flex items-start gap-3.5 p-4 bg-[#FAF9F6] border border-stone-200 hover:border-[#11552B] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#11552B] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#525B54]">
                      Telephone Contact
                    </p>
                    <p className="text-lg font-semibold text-[#141A16] tabular-nums mt-0.5">
                      {COALITION_INFO.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={COALITION_INFO.emailHref}
                  className="flex items-start gap-3.5 p-4 bg-[#FAF9F6] border border-stone-200 hover:border-[#11552B] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#11552B] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#525B54]">
                      Official Email
                    </p>
                    <p className="text-lg font-semibold text-[#141A16] mt-0.5">
                      {COALITION_INFO.email}
                    </p>
                  </div>
                </a>
              </div>

              <div className="pt-2 border-t border-stone-200 text-xs text-[#525B54] space-y-2 leading-relaxed">
                <p className="font-semibold text-[#141A16]">
                  Communications & Information Integrity Notice
                </p>
                <p>
                  Per Section 10 of the Founding Manifesto, all official press statements are issued solely by authorized spokespersons. To report misinformation or request a prompt factual correction, select “Press & Media” in the form.
                </p>
              </div>
            </div>

            {/* Geopolitical Zones Directory */}
            <div className="bg-white border border-stone-200 p-6 space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#141A16]">
                Six Zonal Coordinating Coverage
              </h2>
              <div className="divide-y divide-stone-100 text-sm">
                {Object.entries(NIGERIA_STATES_BY_ZONE).map(([zone, states]) => (
                  <div key={zone} className="py-2.5">
                    <p className="font-semibold text-[#141A16]">{zone} Zone</p>
                    <p className="text-xs text-[#525B54] mt-0.5">{states.join(' · ')}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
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

            <form
              onSubmit={handleSubmit}
              className="bg-white border border-stone-200 p-6 sm:p-8 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-4">
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#141A16]">
                    Send Secretariat Message
                  </h2>
                  <p className="text-xs text-[#525B54] mt-0.5">
                    Messages are logged directly to the NCFLA Admin Console.
                  </p>
                </div>
                {!user && (
                  <button
                    type="button"
                    disabled={authBusy}
                    onClick={() => signInWithGoogle()}
                    className="inline-flex items-center gap-2 px-3.5 py-2 border border-stone-300 text-xs font-semibold text-[#141A16] hover:border-[#11552B] cursor-pointer self-start"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Sign in with Google</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-name" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={FIELD_LIMITS.fullNameMax}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm focus:outline-none focus:border-[#11552B]"
                  />
                </div>
                <div>
                  <label htmlFor="inq-phone" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="inq-phone"
                    type="tel"
                    required
                    minLength={7}
                    maxLength={FIELD_LIMITS.phoneMax}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0803 000 0000"
                    className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm focus:outline-none focus:border-[#11552B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-email" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    maxLength={FIELD_LIMITS.emailMax}
                    value={user?.email || email}
                    readOnly={Boolean(user?.email)}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm read-only:bg-stone-100 focus:outline-none focus:border-[#11552B]"
                  />
                </div>
                <div>
                  <label htmlFor="inq-cat" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                    Department / Desk *
                  </label>
                  <select
                    id="inq-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as InquiryCategory)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm focus:outline-none focus:border-[#11552B]"
                  >
                    <option value="membership">Membership & Verification</option>
                    <option value="chapter">State / Zonal Chapter Coordination</option>
                    <option value="media">Press, Media & Fact Correction</option>
                    <option value="compliance">Legal & INEC Compliance</option>
                    <option value="general">General Secretariat Inquiry</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="inq-subject" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                  Subject *
                </label>
                <input
                  id="inq-subject"
                  type="text"
                  required
                  minLength={3}
                  maxLength={FIELD_LIMITS.subjectMax}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief subject line"
                  className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm focus:outline-none focus:border-[#11552B]"
                />
              </div>

              <div>
                <label htmlFor="inq-msg" className="block text-xs font-semibold text-[#141A16] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="inq-msg"
                  required
                  rows={4}
                  minLength={10}
                  maxLength={FIELD_LIMITS.messageMax}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message to the NCFLA National Secretariat..."
                  className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-stone-300 text-sm focus:outline-none focus:border-[#11552B]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || authBusy}
                className="px-6 py-3 bg-[#11552B] text-white text-sm font-semibold hover:bg-[#0B391C] disabled:opacity-50 transition-colors cursor-pointer"
              >
                {submitting
                  ? 'Sending Message...'
                  : user
                    ? 'Submit Secretariat Inquiry'
                    : 'Sign in with Google & Send'}
              </button>
            </form>

            {/* User's Submitted Tickets */}
            {myInquiries.length > 0 && (
              <div className="bg-white border border-stone-200 p-6 space-y-4">
                <h3 className="font-display text-lg font-semibold text-[#141A16]">
                  Your Submitted Inquiries
                </h3>
                <div className="divide-y divide-stone-200">
                  {myInquiries.map((inq) => (
                    <div key={inq.id} className="py-3 space-y-1">
                      <div className="flex items-center justify-between gap-4">
                        <p className="text-sm font-semibold text-[#141A16]">{inq.subject}</p>
                        <span className="text-xs font-mono uppercase text-[#11552B]">
                          {inq.status.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-[#525B54]">{inq.message}</p>
                      {inq.adminReplyNote && (
                        <p className="text-xs text-[#11552B] bg-[#FAF9F6] border border-stone-200 p-2 mt-2">
                          Secretariat Response: {inq.adminReplyNote}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
