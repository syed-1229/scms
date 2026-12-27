import {
  IconAttendance,
  IconChart,
  IconMegaphone,
  IconReport,
  IconCourse,
  IconDashboard,
  IconDepartment,
  IconExam,
  IconFaculty,
  IconFee,
  IconResult,
  IconStudent,
  IconSubject,
  IconTimetable,
} from "../ui/Icons";
import { ROLES } from "../../constants";

export const NAV_SECTIONS = [
  {
    label: "Overview",
    roles: [ROLES.ADMIN, ROLES.FACULTY, ROLES.STUDENT],
    links: [
      { to: "/dashboard", label: "Dashboard", icon: IconDashboard, end: true },
      { to: "/announcements", label: "Announcements", icon: IconMegaphone },
    ],
  },
  {
    label: "Academics",
    roles: [ROLES.ADMIN],
    links: [
      { to: "/departments", label: "Departments", icon: IconDepartment },
      { to: "/courses", label: "Courses", icon: IconCourse },
      { to: "/subjects", label: "Subjects", icon: IconSubject },
      { to: "/timetables", label: "Timetables", icon: IconTimetable },
    ],
  },
  {
    label: "People",
    roles: [ROLES.ADMIN],
    links: [
      { to: "/faculty", label: "Faculty", icon: IconFaculty },
      { to: "/students", label: "Students", icon: IconStudent },
    ],
  },
  {
    label: "Academics",
    roles: [ROLES.FACULTY],
    links: [{ to: "/my-timetable", label: "My Timetable", icon: IconTimetable }],
  },
  {
    label: "Records",
    roles: [ROLES.ADMIN, ROLES.FACULTY],
    links: [
      { to: "/attendance", label: "Attendance", icon: IconAttendance },
      { to: "/exams", label: "Exams", icon: IconExam },
      { to: "/exam-results", label: "Exam Results", icon: IconResult },
    ],
  },
  {
    label: "Finance",
    roles: [ROLES.ADMIN],
    links: [
      { to: "/fee-structures", label: "Fee Structures", icon: IconFee },
      { to: "/student-fees", label: "Student Fees", icon: IconFee },
    ],
  },
  {
    label: "My Records",
    roles: [ROLES.STUDENT],
    links: [
      { to: "/my-timetable", label: "My Timetable", icon: IconTimetable },
      { to: "/my-attendance", label: "My Attendance", icon: IconChart },
      { to: "/my-results", label: "My Results", icon: IconResult },
      { to: "/my-report", label: "My Report", icon: IconReport },
      { to: "/my-fees", label: "Fees & Payments", icon: IconFee },
    ],
  },
];

export function getNavForRole(role) {
  return NAV_SECTIONS.filter((section) => section.roles.includes(role))
    .map((section) => ({
      ...section,
      links: section.links.filter((link) => !link.adminOnly || role === ROLES.ADMIN),
    }))
    .filter((section) => section.links.length > 0);
}
