/**
 * ClinicBook Shared System Constants
 * Bridges definitions between React frontend and Express backend to prevent mismatches
 */

const ROLES = {
  PATIENT: 'patient',
  CLINIC_OWNER: 'clinic_owner',
  DOCTOR: 'doctor',
  SUPER_ADMIN: 'super_admin',
};

const APPOINTMENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CHECKED_IN: 'checkedIn',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  NO_SHOW: 'noShow',
};

const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded',
};

const CONSULTATION_TYPES = {
  IN_PERSON: 'inPerson',
  VIDEO: 'video',
};

const CLINIC_VERIFICATION_LEVELS = {
  LEVEL_1_EMAIL: 1, // Email Verified
  LEVEL_2_DOCS: 2,  // Documents Uploaded & Approved
  LEVEL_3_AUDIT: 3, // Physical Audit Completed
};

const LOYALTY_TIERS = {
  BRONZE: 'bronze',
  SILVER: 'silver',
  GOLD: 'gold',
  PLATINUM: 'platinum',
};

module.exports = {
  ROLES,
  APPOINTMENT_STATUS,
  PAYMENT_STATUS,
  CONSULTATION_TYPES,
  CLINIC_VERIFICATION_LEVELS,
  LOYALTY_TIERS,
};
