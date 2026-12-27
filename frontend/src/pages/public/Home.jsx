import { Link } from "react-router-dom";

import StatCard from "../../components/ui/StatCard";
import {
  IconAttendance,
  IconChart,
  IconCourse,
  IconDepartment,
  IconFaculty,
  IconFee,
  IconMegaphone,
  IconReport,
  IconStudent,
} from "../../components/ui/Icons";
import { useAuth } from "../../context/AuthContext";
import usePublicInfo from "../../hooks/usePublicInfo";

const FEATURES = [
  {
    icon: IconChart,
    title: "Attendance analytics",
    text: "Students see their overall, subject-wise and monthly attendance as clear charts.",
  },
  {
    icon: IconReport,
    title: "Results & reports",
    text: "Exam marks and grades in one place, with a downloadable PDF report.",
  },
  {
    icon: IconFee,
    title: "Fees & payments",
    text: "Track paid and pending fees and pay by cash or UPI, verified by the accounts office.",
  },
  {
    icon: IconMegaphone,
    title: "Announcements",
    text: "Faculty post notices that every student sees on their dashboard.",
  },
  {
    icon: IconAttendance,
    title: "Faculty workspace",
    text: "Take subject-wise attendance, view your timetable and publish announcements.",
  },
  {
    icon: IconDepartment,
    title: "Administration",
    text: "Manage departments, courses, subjects, faculty, students, exams and fees.",
  },
];

function Home() {
  const { isAuthenticated } = useAuth();
  const { info, loading } = usePublicInfo();

  const college = info?.college;
  const stats = info?.stats || {};

  return (
    <div>
      <section className="hero glass card">
        <div>
          <span className="eyebrow">Campus portal</span>
          <h1>{college?.name || "Smart College Management System"}</h1>
          <p className="lead">
            {college?.tagline ||
              "One place for students, faculty and the admin office — attendance, results, fees and announcements, available the moment you sign in."}
          </p>
          <div className="hero-actions">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn btn-primary">
                Go to dashboard
              </Link>
            ) : (
              <Link to="/login" className="btn btn-primary">
                Login
              </Link>
            )}
            <Link to="/about" className="btn btn-outline">
              About us
            </Link>
          </div>
        </div>

        <div className="hero-panel">
          <StatCard icon={IconDepartment} label="Departments" value={stats.departments ?? 0} loading={loading} />
          <StatCard icon={IconCourse} label="Courses" value={stats.courses ?? 0} loading={loading} />
          <StatCard icon={IconFaculty} label="Faculty" value={stats.faculty ?? 0} loading={loading} />
          <StatCard icon={IconStudent} label="Students" value={stats.students ?? 0} loading={loading} />
        </div>
      </section>

      <h2 className="section-title">What you can do here</h2>
      <div className="feature-grid">
        {FEATURES.map((f) => (
          <div key={f.title} className="feature-card glass card">
            <div className="icon-bubble">
              <f.icon />
            </div>
            <h3>{f.title}</h3>
            <p className="text-sm text-muted">{f.text}</p>
          </div>
        ))}
      </div>

      {info?.departments?.length > 0 && (
        <>
          <h2 className="section-title">Our departments</h2>
          <div className="dept-list mb-24">
            {info.departments.map((d) => (
              <span key={d.id} className="dept-chip">
                {d.departmentName}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Home;
