import { Link } from "react-router-dom";

import PageHeader from "../../components/ui/PageHeader";
import Spinner from "../../components/ui/Spinner";
import { useAuth } from "../../context/AuthContext";
import usePublicInfo from "../../hooks/usePublicInfo";

const ROLES_INFO = [
  {
    title: "Students",
    text: "View announcements, attendance with analytics, timetable, exam results, a downloadable report and fee payments.",
  },
  {
    title: "Faculty",
    text: "Record subject-wise attendance, see your weekly timetable and publish announcements for students.",
  },
  {
    title: "Admin office",
    text: "Manage academics, people, exams, results and fees, and verify student payments.",
  },
];

function About() {
  const { isAuthenticated } = useAuth();
  const { info, loading } = usePublicInfo();

  if (loading) {
    return (
      <div className="loading-block">
        <Spinner />
      </div>
    );
  }

  const college = info?.college || {};
  const contacts = [
    ["Phone", college.phone],
    ["Email", college.email],
    ["Address", college.address],
    ["Office hours", college.officeHours],
  ].filter(([, value]) => value);

  return (
    <div>
      <PageHeader
        title={`About ${college.name || "us"}`}
        description={college.tagline || "The college's campus management portal."}
        actions={
          !isAuthenticated && (
            <Link to="/login" className="btn btn-primary">
              Login
            </Link>
          )
        }
      />

      <div className="section-grid mb-24">
        <div className="card glass">
          <h3 className="mb-16">Who we are</h3>
          <p>
            {college.about ||
              `${college.name || "This institution"} uses this portal to run day-to-day academic administration. Students, faculty and the admin office each sign in to a dashboard tailored to their role.`}
          </p>
        </div>

        <div className="card glass">
          <h3 className="mb-16">Contact</h3>
          {contacts.length ? (
            <div className="contact-list">
              {contacts.map(([k, v]) => (
                <div key={k} className="row">
                  <span className="k">{k}</span>
                  <span>{v}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted">
              Contact details haven't been published yet. Please visit the administration office.
            </p>
          )}
        </div>
      </div>

      <h2 className="section-title">Who the portal is for</h2>
      <div className="feature-grid">
        {ROLES_INFO.map((r) => (
          <div key={r.title} className="card glass">
            <h3 className="mb-16">{r.title}</h3>
            <p className="text-sm text-muted">{r.text}</p>
          </div>
        ))}
      </div>

      {info?.departments?.length > 0 && (
        <>
          <h2 className="section-title">Departments</h2>
          <div className="section-grid">
            {info.departments.map((d) => (
              <div key={d.id} className="card glass">
                <div className="eyebrow">{d.departmentCode}</div>
                <h3>{d.departmentName}</h3>
                {d.description && <p className="text-sm text-muted mt-8">{d.description}</p>}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default About;
