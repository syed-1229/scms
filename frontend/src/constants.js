export const ROLES = {
  ADMIN: "admin",
  FACULTY: "faculty",
  STUDENT: "student",
};

export const ROLE_OPTIONS = [
  { value: ROLES.STUDENT, label: "Student" },
  { value: ROLES.FACULTY, label: "Faculty" },
  { value: ROLES.ADMIN, label: "Admin" },
];

// active/inactive/suspended — used by Department, Subject, Faculty, Student, Exam, FeeStructure
export const STATUS_OPTIONS = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
  { value: "suspended", label: "Suspended" },
];

// ACTIVE/INACTIVE — used by Course, Timetable (different casing in those two models)
export const STATUS_OPTIONS_UPPER = [
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
];

export const GENDER_OPTIONS = [
  { value: "MALE", label: "Male" },
  { value: "FEMALE", label: "Female" },
  { value: "OTHER", label: "Other" },
];

export const ATTENDANCE_STATUS_OPTIONS = [
  { value: "PRESENT", label: "Present" },
  { value: "ABSENT", label: "Absent" },
  { value: "LATE", label: "Late" },
];

export const EXAM_TYPE_OPTIONS = [
  { value: "INTERNAL", label: "Internal" },
  { value: "EXTERNAL", label: "External" },
  { value: "PRACTICAL", label: "Practical" },
];

export const DAY_OPTIONS = [
  { value: "MONDAY", label: "Monday" },
  { value: "TUESDAY", label: "Tuesday" },
  { value: "WEDNESDAY", label: "Wednesday" },
  { value: "THURSDAY", label: "Thursday" },
  { value: "FRIDAY", label: "Friday" },
  { value: "SATURDAY", label: "Saturday" },
];

export const PAYMENT_MODE_OPTIONS = [
  { value: "CASH", label: "Cash" },
  { value: "ONLINE", label: "Online" },
  { value: "UPI", label: "UPI" },
  { value: "CARD", label: "Card" },
  { value: "BANK_TRANSFER", label: "Bank Transfer" },
];

export const FEE_STATUS_BADGE = {
  PENDING: "warning",
  PARTIAL: "info",
  PAID: "success",
};

export const STATUS_BADGE = {
  active: "success",
  ACTIVE: "success",
  inactive: "neutral",
  INACTIVE: "neutral",
  suspended: "danger",
};

export const ATTENDANCE_STATUS_BADGE = {
  PRESENT: "success",
  ABSENT: "danger",
  LATE: "warning",
};

export const TOKEN_KEY = "scms_token";

// Minimum attendance students are expected to maintain (drives the
// "On track / Needs attention / At risk" label on attendance analytics)
export const ATTENDANCE_TARGET = 75;

export const PAYMENT_STATUS_LABEL = {
  INITIATED: "Awaiting UTR",
  PENDING_VERIFICATION: "Pending verification",
  SUCCESS: "Paid",
  REJECTED: "Rejected",
  CANCELLED: "Cancelled",
};

export const PAYMENT_STATUS_BADGE = {
  INITIATED: "info",
  PENDING_VERIFICATION: "warning",
  SUCCESS: "success",
  REJECTED: "danger",
  CANCELLED: "neutral",
};
