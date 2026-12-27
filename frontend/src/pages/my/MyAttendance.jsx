import { useEffect, useState } from "react";

import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Badge from "../../components/ui/Badge";
import Spinner from "../../components/ui/Spinner";
import EmptyState from "../../components/ui/EmptyState";
import { IconAttendance } from "../../components/ui/Icons";
import {
  AttendanceOverview,
  MonthlyAttendanceChart,
  SubjectAttendanceChart,
} from "../../components/charts/AttendanceCharts";
import { meApi } from "../../api/me.api";
import { ATTENDANCE_STATUS_BADGE } from "../../constants";
import { formatDate, fullName } from "../../utils/format";

const PAGE_SIZE = 15;

function MyAttendance() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    meApi
      .attendance()
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="loading-block">
        <Spinner />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div>
        <PageHeader title="My Attendance" />
        <EmptyState
          icon={IconAttendance}
          title={error?.status === 404 ? "No matching profile found" : "Couldn't load attendance"}
          description={
            error?.status === 404
              ? "We couldn't find a student record linked to your account email. Contact the admin office."
              : error?.message
          }
        />
      </div>
    );
  }

  const { summary, bySubject, byMonth, records } = data;

  const columns = [
    { key: "date", header: "Date", render: (r) => formatDate(r.date) },
    {
      key: "subject",
      header: "Subject",
      render: (r) => (r.subject ? `${r.subject.subjectCode} — ${r.subject.subjectName}` : "—"),
    },
    { key: "faculty", header: "Faculty", render: (r) => fullName(r.faculty) },
    {
      key: "status",
      header: "Status",
      render: (r) => <Badge tone={ATTENDANCE_STATUS_BADGE[r.status] || "neutral"}>{r.status}</Badge>,
    },
  ];

  return (
    <div>
      <PageHeader
        title="My Attendance"
        description="Your attendance records and analytics, updated whenever faculty record a class."
      />

      {summary.total === 0 ? (
        <EmptyState
          icon={IconAttendance}
          title="No attendance recorded yet"
          description="Charts will appear here once your faculty start recording attendance."
        />
      ) : (
        <>
          <div className="chart-grid">
            <AttendanceOverview summary={summary} />
            <SubjectAttendanceChart subjects={bySubject} />
          </div>
          <div className="chart-grid">
            <MonthlyAttendanceChart months={byMonth} />
          </div>

          <h2 className="mb-16">Class records</h2>
          <DataTable columns={columns} rows={records.slice(0, visible)} />
          {visible < records.length && (
            <div className="flex justify-between items-center mt-16">
              <span className="text-sm text-muted">
                Showing {visible} of {records.length}
              </span>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
              >
                Show more
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default MyAttendance;
