import type { Timestamp } from 'firebase/firestore';

export type GeopoliticalZone =
  | 'North-Central'
  | 'North-East'
  | 'North-West'
  | 'South-East'
  | 'South-South'
  | 'South-West';

export type MembershipCategory = 'primary_aspirant' | 'supporting_member';

export type LegislativeOffice =
  | 'Federal House of Representatives'
  | 'State House of Assembly'
  | 'Senate / National Assembly'
  | 'Campaign Coordinator / Associate'
  | 'Community / Youth / Women Leader';

export type RegistrationStatus = 'pending' | 'verified' | 'rejected' | 'suspended';

export type InquiryCategory = 'membership' | 'media' | 'chapter' | 'compliance' | 'general';

export type InquiryStatus = 'new' | 'in_review' | 'resolved';

export interface AspirantRegistration {
  id: string;
  applicantUid: string;
  fullName: string;
  email: string;
  phone: string;
  state: string;
  geopoliticalZone: GeopoliticalZone;
  lga: string;
  membershipCategory: MembershipCategory;
  legislativeOffice: LegislativeOffice;
  constituency: string;
  politicalParty: string;
  primaryYear: string;
  verificationSummary: string;
  consentAccepted: boolean;
  manifestoSubscribed: boolean;
  status: RegistrationStatus;
  adminNotes: string;
  verifiedBy: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface ContactInquiry {
  id: string;
  senderUid: string;
  fullName: string;
  email: string;
  phone: string;
  category: InquiryCategory;
  subject: string;
  message: string;
  status: InquiryStatus;
  adminReplyNote: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface AdminUser {
  uid: string;
  email: string;
  roleTitle: string;
  addedBy: string;
  createdAt: Timestamp | null;
}

export const FIELD_LIMITS = {
  fullNameMin: 3,
  fullNameMax: 120,
  emailMax: 160,
  phoneMin: 7,
  phoneMax: 30,
  stateMax: 60,
  lgaMax: 100,
  constituencyMax: 140,
  politicalPartyMax: 100,
  primaryYearMax: 20,
  verificationSummaryMax: 1000,
  adminNotesMax: 500,
  verifiedByMax: 160,
  subjectMax: 160,
  messageMax: 2000,
  roleTitleMax: 100,
} as const;

export function sanitizeStr(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}
