import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  FIELD_LIMITS,
  sanitizeStr,
  type AdminUser,
  type AspirantRegistration,
  type ContactInquiry,
  type GeopoliticalZone,
  type InquiryCategory,
  type InquiryStatus,
  type LegislativeOffice,
  type MembershipCategory,
  type RegistrationStatus,
} from '../types/ncfla';

const REG_COLLECTION = 'aspirant_registrations';
const INQ_COLLECTION = 'contact_inquiries';
const ADMINS_COLLECTION = 'admins';

export interface RegistrationInput {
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
}

export async function getOwnRegistration(uid: string): Promise<AspirantRegistration | null> {
  const path = `${REG_COLLECTION}/${uid}`;
  try {
    const snap = await getDoc(doc(db, REG_COLLECTION, uid));
    if (!snap.exists()) return null;
    return { id: snap.id, ...(snap.data() as Omit<AspirantRegistration, 'id'>) };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function submitOwnRegistration(
  uid: string,
  input: RegistrationInput,
  isExistingPending: boolean
): Promise<void> {
  const path = `${REG_COLLECTION}/${uid}`;
  const cleaned = {
    fullName: sanitizeStr(input.fullName, FIELD_LIMITS.fullNameMax),
    email: sanitizeStr(input.email, FIELD_LIMITS.emailMax),
    phone: sanitizeStr(input.phone, FIELD_LIMITS.phoneMax),
    state: sanitizeStr(input.state, FIELD_LIMITS.stateMax),
    geopoliticalZone: input.geopoliticalZone,
    lga: sanitizeStr(input.lga, FIELD_LIMITS.lgaMax),
    membershipCategory: input.membershipCategory,
    legislativeOffice: input.legislativeOffice,
    constituency: sanitizeStr(input.constituency, FIELD_LIMITS.constituencyMax),
    politicalParty: sanitizeStr(input.politicalParty, FIELD_LIMITS.politicalPartyMax),
    primaryYear: sanitizeStr(input.primaryYear, FIELD_LIMITS.primaryYearMax),
    verificationSummary: sanitizeStr(input.verificationSummary, FIELD_LIMITS.verificationSummaryMax),
  };

  try {
    if (isExistingPending) {
      await updateDoc(doc(db, REG_COLLECTION, uid), {
        fullName: cleaned.fullName,
        phone: cleaned.phone,
        state: cleaned.state,
        geopoliticalZone: cleaned.geopoliticalZone,
        lga: cleaned.lga,
        membershipCategory: cleaned.membershipCategory,
        legislativeOffice: cleaned.legislativeOffice,
        constituency: cleaned.constituency,
        politicalParty: cleaned.politicalParty,
        primaryYear: cleaned.primaryYear,
        verificationSummary: cleaned.verificationSummary,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, REG_COLLECTION, uid), {
        applicantUid: uid,
        ...cleaned,
        consentAccepted: true,
        manifestoSubscribed: true,
        status: 'pending',
        adminNotes: '',
        verifiedBy: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(
      error,
      isExistingPending ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function listAllRegistrations(): Promise<AspirantRegistration[]> {
  try {
    const q = query(
      collection(db, REG_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<AspirantRegistration, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, REG_COLLECTION);
  }
}

export async function adminCreateRegistration(
  adminUid: string,
  adminEmail: string,
  input: RegistrationInput & { status: RegistrationStatus; adminNotes: string }
): Promise<string> {
  const docId = `sec_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `${REG_COLLECTION}/${docId}`;
  try {
    await setDoc(doc(db, REG_COLLECTION, docId), {
      applicantUid: adminUid,
      fullName: sanitizeStr(input.fullName, FIELD_LIMITS.fullNameMax),
      email: sanitizeStr(input.email, FIELD_LIMITS.emailMax),
      phone: sanitizeStr(input.phone, FIELD_LIMITS.phoneMax),
      state: sanitizeStr(input.state, FIELD_LIMITS.stateMax),
      geopoliticalZone: input.geopoliticalZone,
      lga: sanitizeStr(input.lga, FIELD_LIMITS.lgaMax),
      membershipCategory: input.membershipCategory,
      legislativeOffice: input.legislativeOffice,
      constituency: sanitizeStr(input.constituency, FIELD_LIMITS.constituencyMax),
      politicalParty: sanitizeStr(input.politicalParty, FIELD_LIMITS.politicalPartyMax),
      primaryYear: sanitizeStr(input.primaryYear, FIELD_LIMITS.primaryYearMax),
      verificationSummary: sanitizeStr(input.verificationSummary, FIELD_LIMITS.verificationSummaryMax),
      consentAccepted: true,
      manifestoSubscribed: true,
      status: input.status,
      adminNotes: sanitizeStr(input.adminNotes, FIELD_LIMITS.adminNotesMax),
      verifiedBy: input.status === 'verified' ? sanitizeStr(adminEmail, FIELD_LIMITS.verifiedByMax) : '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function adminUpdateRegistration(
  registrationId: string,
  updates: {
    status: RegistrationStatus;
    adminNotes: string;
    verifiedBy: string;
    fullName?: string;
    phone?: string;
    state?: string;
    geopoliticalZone?: GeopoliticalZone;
    lga?: string;
    constituency?: string;
    politicalParty?: string;
  }
): Promise<void> {
  const path = `${REG_COLLECTION}/${registrationId}`;
  try {
    const payload: Record<string, unknown> = {
      status: updates.status,
      adminNotes: sanitizeStr(updates.adminNotes, FIELD_LIMITS.adminNotesMax),
      verifiedBy: sanitizeStr(updates.verifiedBy, FIELD_LIMITS.verifiedByMax),
      updatedAt: serverTimestamp(),
    };
    if (updates.fullName !== undefined) {
      payload.fullName = sanitizeStr(updates.fullName, FIELD_LIMITS.fullNameMax);
    }
    if (updates.phone !== undefined) {
      payload.phone = sanitizeStr(updates.phone, FIELD_LIMITS.phoneMax);
    }
    if (updates.state !== undefined) {
      payload.state = sanitizeStr(updates.state, FIELD_LIMITS.stateMax);
    }
    if (updates.geopoliticalZone !== undefined) {
      payload.geopoliticalZone = updates.geopoliticalZone;
    }
    if (updates.lga !== undefined) {
      payload.lga = sanitizeStr(updates.lga, FIELD_LIMITS.lgaMax);
    }
    if (updates.constituency !== undefined) {
      payload.constituency = sanitizeStr(updates.constituency, FIELD_LIMITS.constituencyMax);
    }
    if (updates.politicalParty !== undefined) {
      payload.politicalParty = sanitizeStr(updates.politicalParty, FIELD_LIMITS.politicalPartyMax);
    }
    await updateDoc(doc(db, REG_COLLECTION, registrationId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteRegistration(registrationId: string): Promise<void> {
  const path = `${REG_COLLECTION}/${registrationId}`;
  try {
    await deleteDoc(doc(db, REG_COLLECTION, registrationId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// --- Contact Inquiries ---

export async function submitContactInquiry(
  uid: string,
  input: {
    fullName: string;
    email: string;
    phone: string;
    category: InquiryCategory;
    subject: string;
    message: string;
  }
): Promise<string> {
  const docId = `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `${INQ_COLLECTION}/${docId}`;
  try {
    await setDoc(doc(db, INQ_COLLECTION, docId), {
      senderUid: uid,
      fullName: sanitizeStr(input.fullName, FIELD_LIMITS.fullNameMax),
      email: sanitizeStr(input.email, FIELD_LIMITS.emailMax),
      phone: sanitizeStr(input.phone, FIELD_LIMITS.phoneMax),
      category: input.category,
      subject: sanitizeStr(input.subject, FIELD_LIMITS.subjectMax),
      message: sanitizeStr(input.message, FIELD_LIMITS.messageMax),
      status: 'new',
      adminReplyNote: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function listOwnInquiries(uid: string): Promise<ContactInquiry[]> {
  try {
    const q = query(
      collection(db, INQ_COLLECTION),
      where('senderUid', '==', uid),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ContactInquiry, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, INQ_COLLECTION);
  }
}

export async function listAllInquiries(): Promise<ContactInquiry[]> {
  try {
    const q = query(
      collection(db, INQ_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ContactInquiry, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, INQ_COLLECTION);
  }
}

export async function adminUpdateInquiry(
  inquiryId: string,
  status: InquiryStatus,
  adminReplyNote: string
): Promise<void> {
  const path = `${INQ_COLLECTION}/${inquiryId}`;
  try {
    await updateDoc(doc(db, INQ_COLLECTION, inquiryId), {
      status,
      adminReplyNote: sanitizeStr(adminReplyNote, FIELD_LIMITS.adminNotesMax),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteInquiry(inquiryId: string): Promise<void> {
  const path = `${INQ_COLLECTION}/${inquiryId}`;
  try {
    await deleteDoc(doc(db, INQ_COLLECTION, inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// --- Admins Collection (Super Admin Managed) ---

export async function listAdmins(): Promise<AdminUser[]> {
  try {
    const q = query(collection(db, ADMINS_COLLECTION), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as AdminUser);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, ADMINS_COLLECTION);
  }
}

export async function grantAdminAccess(
  uid: string,
  email: string,
  roleTitle: string,
  addedByEmail: string
): Promise<void> {
  const cleanUid = sanitizeStr(uid, 128);
  const path = `${ADMINS_COLLECTION}/${cleanUid}`;
  try {
    await setDoc(doc(db, ADMINS_COLLECTION, cleanUid), {
      uid: cleanUid,
      email: sanitizeStr(email, FIELD_LIMITS.emailMax),
      roleTitle: sanitizeStr(roleTitle, FIELD_LIMITS.roleTitleMax),
      addedBy: sanitizeStr(addedByEmail, FIELD_LIMITS.emailMax),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function revokeAdminAccess(uid: string): Promise<void> {
  const path = `${ADMINS_COLLECTION}/${uid}`;
  try {
    await deleteDoc(doc(db, ADMINS_COLLECTION, uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
