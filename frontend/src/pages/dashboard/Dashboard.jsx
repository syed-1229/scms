import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import PageHeader from "../../components/ui/PageHeader";
import StatCard from "../../components/ui/StatCard";
import Spinner from "../../components/ui/Spinner";
import DownloadReportButton from "../../components/report/DownloadReportButton";
import {
  IconAlert,
  IconAttendance,
  IconChart,
  IconMegaphone,
  IconReport,
  IconCourse,
  IconDepartment,
  IconExam,
  IconFaculty,
  IconFee,
  IconResult,
  IconStudent,
  IconSubject,
  IconTimetable,
} from "../../components/ui/Icons";
import { useAuth } from "../../context/AuthContext";
import {
  departmentsApi,
  coursesApi,
  subjectsApi,
  facultyApi,
  studentsApi,
  announcementsApi,
} from "../../api/entities";
import { meApi } from "../../api/me.api";
import { ROLES } from "../../constants";
import { authorLabel, formatCurrency, formatDate } from "../../utils/format";

const ADMIN_STATS = [
  { key: "departments", label: "Departments", icon: IconDepartment, api: departmentsApi },
  { key: "courses", label: "Courses", icon: IconCourse, api: coursesApi },
  { key: "subjects", label: "Subjects", icon: IconSubject, api: subjectsApi },
  { key: "faculty", label: "Faculty", icon: IconFaculty, api: facultyApi },
  { key: "students", label: "Students", icon: IconStudent, api: studentsApi },
];

function AdminDashboard() {
  const [counts, setCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all(ADMIN_STATS.map((s) => s.api.list({ limit: 1 })))
      .then((results) => {
        const next = {};
        results.forEach((res, i) => {
          next[ADMIN_STATS[i].key] = res?.pagination?.total ?? 0;
        });
        setCounts(next);
      })
      .finally(() => setLoading(false));
  }, []);

  const quickLinks = [
    { to: "/attendance", label: "Take Attendance", icon: IconAttendance },
    { to: "/exams", label: "Schedule Exam", icon: IconExam },
    { to: "/exam-results", label: "Record Results", icon: IconResult },
    { to: "/student-fees", label: "Manage Fees", icon: IconFee },
    { to: "/timetables", label: "Edit Timetable", icon: IconTimetable },
    { to: "/announcements", label: "Announcements", icon: IconMegaphone },
  ];

  return (
    <div>
      <PageHeader title="Dashboard" description="Campus-wide overview at a glance." />

      <div className="stat-grid">
        {ADMIN_STATS.map((s) => (
          <StatCard key={s.key} icon={s.icon} label={s.label} value={counts[s.key] ?? 0} loading={loading} />
        ))}
      </div>

      <h2 className="mb-16">Quick actions</h2>
      <div className="section-grid">
        {quickLinks.map((link) => (
          <button
            key={link.to}
            type="button"
            className="card glass flex items-center gap-16"
            style={{ cursor: "pointer", textAlign: "left", border: "none" }}
            onClick={() => navigate(link.to)}
          >
            <div className="icon-bubble stat-card">
              <link.icon />
            </div>
            <span className="cell-strong">{link.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function LatestAnnouncements() {
  const [items, setItems] = useState(null);

  useEffect(() => {
    announcementsApi
      .list({ limit: 3 })
      .then((res) => setItems(res?.items || []))
      .catch(() => setItems([]));
  }, []);

  return (
    <div className="card glass">
      <div className="flex justify-between items-center mb-16">
        <h3>Latest announcements</h3>
        <Link to="/announcements" className="text-sm">
          View all →
        </Link>
      </div>
      {items === null ? (
        <Spinner />
      ) : items.length === 0 ? (
        <p className="text-sm text-muted">No announcements yet.</p>
      ) : (
        items.map((a) => (
          <div key={a.id} className="announcement-compact">
            <div className="cell-strong">{a.title}</div>
            <div className="announcement-meta">
              {formatDate(a.announcementDate)} · {authorLabel(a)}
            </div>
            <p className="text-sm clamp-2 mt-8">{a.content}</p>
          </div>
        ))
      )}
    </div>
  );
}

function StudentStats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    Promise.allSettled([meApi.attendance(), meApi.results(), meApi.fees()]).then(
      ([attendance, results, fees]) => {
        if (attendance.status === "rejected" && attendance.reason?.status === 404) {
          setStats({ missingProfile: true });
          return;
        }

        const value = (res, pick) => (res.status === "fulfilled" ? pick(res.value) : null);
        const pct = (v) => (v === null || v === undefined ? "—" : `${v}%`);

        setStats({
          attendance: pct(value(attendance, (d) => d.summary.percentage)),
          results: pct(value(results, (d) => d.summary.percentage)),
          pending: value(fees, (d) => formatCurrency(d.summary.pendingAmount)) ?? "—",
        });
      }
    );
  }, []);

  if (stats?.missingProfile) {
    return (
      <div className="notice warn">
        <IconAlert />
        <span>
          We couldn't find a student record linked to your account email, so your personal data
          can't be shown. Please contact the admin office.
        </span>
      </div>
    );
  }

  return (
    <div className="stat-grid">
      <StatCard icon={IconAttendance} label="Attendance" value={stats?.attendance} loading={!stats} />
      <StatCard icon={IconResult} label="Overall result" value={stats?.results} loading={!stats} />
      <StatCard icon={IconFee} label="Fees pending" value={stats?.pending} loading={!stats} />
    </div>
  );
}

function SimpleDashboard({ title, description, links, actions, top, children }) {
  const navigate = useNavigate();

  return (
    <div>
      <PageHeader title={title} description={description} actions={actions} />
      {top}
      <div className="section-grid mb-24">
        {links.map((link) => (
          <button
            key={link.to}
            type="button"
            className="card glass flex items-center gap-16"
            style={{ cursor: "pointer", textAlign: "left", border: "none" }}
            onClick={() => navigate(link.to)}
          >
            <div className="icon-bubble stat-card">
              <link.icon />
            </div>
            <div>
              <div className="cell-strong">{link.label}</div>
              <div className="text-sm text-muted">{link.description}</div>
            </div>
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}

function Dashboard() {
  const { user } = useAuth();

  if (user.role === ROLES.ADMIN) return <AdminDashboard />;

  if (user.role === ROLES.FACULTY) {
    return (
      <SimpleDashboard
        title={`Welcome, ${user.firstName}`}
        description="Your teaching workspace."
        links={[
          {
            to: "/announcements",
            label: "Announcements",
            description: "Post and manage notices for students",
            icon: IconMegaphone,
          },
          {
            to: "/my-timetable",
            label: "My Timetable",
            description: "View your weekly class schedule",
            icon: IconTimetable,
          },
          {
            to: "/attendance",
            label: "Attendance",
            description: "Take or review attendance sessions",
            icon: IconAttendance,
          },
          {
            to: "/exams",
            label: "Exams",
            description: "Exams scheduled for your subjects",
            icon: IconExam,
          },
          {
            to: "/exam-results",
            label: "Exam Results",
            description: "Add and edit marks for your students",
            icon: IconResult,
          },
        ]}
      >
        <LatestAnnouncements />
      </SimpleDashboard>
    );
  }

  return (
    <SimpleDashboard
      title={`Welcome, ${user.firstName}`}
      description="Your student portal."
      actions={<DownloadReportButton className="btn btn-outline" label="Download Report" />}
      top={<StudentStats />}
      links={[
        {
          to: "/my-attendance",
          label: "My Attendance",
          description: "Records and attendance analytics",
          icon: IconChart,
        },
        {
          to: "/my-results",
          label: "My Results",
          description: "Check your exam marks and grades",
          icon: IconResult,
        },
        {
          to: "/my-report",
          label: "My Report",
          description: "Academic summary and PDF download",
          icon: IconReport,
        },
        {
          to: "/my-fees",
          label: "My Fees",
          description: "View dues and pay by cash or UPI",
          icon: IconFee,
        },
        {
          to: "/announcements",
          label: "Announcements",
          description: "Notices from faculty and the office",
          icon: IconMegaphone,
        },
        {
          to: "/my-timetable",
          label: "My Timetable",
          description: "View your weekly class schedule",
          icon: IconTimetable,
        },
      ]}
    >
      <LatestAnnouncements />
    </SimpleDashboard>
  );
}

export default Dashboard;
