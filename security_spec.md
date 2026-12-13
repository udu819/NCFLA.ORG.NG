# NCFLA Security Specification & Payload-First TDD

## 1. Data Invariants

1. **PII Isolation**: `aspirant_registrations` and `contact_inquiries` contain sensitive PII (`phone`, `email`, `lga`, `verificationSummary`). Only the owning user (`applicantUid == request.auth.uid` / `senderUid == request.auth.uid`) or a verified NCFLA Secretariat Admin (`isAdmin()`) may `get` or `list` records. Blanket `isSignedIn()` reads or lists are strictly forbidden.
2. **Identity Integrity & Email Verification**: Every standard write requires `request.auth != null && request.auth.token.email_verified == true`. Non-admin registrants must bind `applicantUid == request.auth.uid` (or `senderUid == request.auth.uid`).
3. **Privilege & Status Escalation Prevention**: Non-admin registrants creating an `aspirant_registrations` record MUST set `status: 'pending'`, `adminNotes: ''`, `verifiedBy: ''`. They cannot self-verify or alter `status`, `adminNotes`, `verifiedBy`, `applicantUid`, or `createdAt` on update.
4. **Temporal & Schema Integrity**: `createdAt == request.time` on creation; `updatedAt == request.time` on creation and update. Strict `keys().hasAll(...) && keys().hasOnly(...)` guards prevent shadow fields, and every string enforces explicit `.size()` boundaries.
5. **Terminal State Locking**: Once a registration leaves `pending` (`verified`, `rejected`, or `suspended`), only `isAdmin()` may modify or correct the record.
6. **Bootstrapped Super Admin**: `6323.udu@gmail.com` (with `email_verified == true`) is bootstrapped as Super Admin and exclusively controls `/admins/{uid}` grants and revocations.

## 2. The "Dirty Dozen" Adversarial Payloads (Expected: PERMISSION_DENIED)

1. **Unauthenticated Registration Create**: `auth: null` writing to `/aspirant_registrations/user123`.
2. **Unverified Email Spoof**: `auth: { uid: 'u1', token: { email: '6323.udu@gmail.com', email_verified: false } }` reading `/aspirant_registrations`.
3. **Self-Verification Escalation**: Regular user creating `/aspirant_registrations/u1` with `status: 'verified'`.
4. **Shadow Field Injection**: Regular user creating `/aspirant_registrations/u1` with extra field `isAdmin: true` or `vipRole: 'nec'`.
5. **Identity Spoofing on Create**: User `u1` creating `/aspirant_registrations/u2` with `applicantUid: 'u2'`.
6. **Cross-User PII Read**: User `u1` attempting `get` on `/aspirant_registrations/u2`.
7. **Blanket List Query Scraping**: User `u1` querying `/aspirant_registrations` without `where('applicantUid', '==', 'u1')`.
8. **Post-Verification User Mutation**: User `u1` updating `fullName` after `status` is already `'verified'`.
9. **Client Timestamp Forgery**: Creating a registration with `createdAt` set to a past ISO string or forged Timestamp instead of `request.time`.
10. **Denial-of-Wallet String Overflow**: Creating a registration with a 5,000-character `fullName` or 200-character invalid `registrationId`.
11. **Admin Table Privilege Escalation**: Regular user attempting `create` on `/admins/u1`.
12. **Inquiry Status Tampering**: Regular user updating `status: 'resolved'` on `/contact_inquiries/inq1`.
