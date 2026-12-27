import { useEffect, useState } from "react";

import PageHeader from "../../components/ui/PageHeader";
import Spinner from "../../components/ui/Spinner";
import EmptyState from "../../components/ui/EmptyState";
import { IconTimetable } from "../../components/ui/Icons";
import { timetablesApi } from "../../api/entities";
import { useAuth } from "../../context/AuthContext";
import { useMyStudentRecord, useMyFacultyRecord } from "../../hooks/useMyRecord";
import { ROLES, DAY_OPTIONS } from "../../constants";
import { fullName } from "../../utils/format";

function MyTimetable() {
  const { user } = useAuth();
  const isStudent = user.role === ROLES.STUDENT;

  const { record: studentRecord, loading: studentLoading } = useMyStudentRecord();
  const { record: facultyRecord, loading: facultyLoading } = useMyFacultyRecord();

  const record = isStudent ? studentRecord : facultyRecord;
  const recordLoading = isStudent ? studentLoading : facultyLoading;

  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (recordLoading) return;

    if (!record) {
      setEntries([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const params = isStudent
      ? { course: record.course?.id || record.course?._id || record.course, semester: record.semester, limit: 100 }
      : { faculty: record.id, limit: 100 };

    timetablesApi
      .list(params)
      .then((res) => setEntries(res?.items || []))
      .finally(() => setLoading(false));
  }, [record, recordLoading, isStudent]);

  const grouped = DAY_OPTIONS.map((day) => ({
    day: day.value,
    label: day.label,
    classes: entries
      .filter((e) => e.day === day.value)
      .sort((a, b) => a.startTime.localeCompare(b.startTime)),
  }));

  if (recordLoading || loading) {
    return (
      <div className="loading-block">
        <Spinner />
      </div>
    );
  }

  if (!record) {
    return (
      <div>
        <PageHeader title="My Timetable" />
        <EmptyState
          icon={IconTimetable}
          title="No matching profile found"
          description="We couldn't find a student/faculty record linked to your account email. Contact the admin office."
        />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="My Timetable"
        description={
          isStudent
            ? `${record.course?.courseCode || ""} · Semester ${record.semester}`
            : `${fullName(record)} · ${record.employeeId}`
        }
      />

      <div className="section-grid">
        {grouped.map((g) => (
          <div key={g.day} className="card glass">
            <h3 className="mb-16">{g.label}</h3>
            {g.classes.length === 0 ? (
              <p className="text-sm text-muted">No classes</p>
            ) : (
              <div className="flex-col gap-12">
                {g.classes.map((c) => (
                  <div key={c._id || c.id} style={{ borderLeft: "3px solid var(--accent)", paddingLeft: 10 }}>
                    <div className="cell-strong">{c.subject?.subjectCode || "Subject"}</div>
                    <div className="text-sm text-muted">
                      {c.startTime} – {c.endTime} · Room {c.roomNumber}
                    </div>
                    {!isStudent && (
                      <div className="text-sm text-muted">{c.course?.courseCode}</div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyTimetable;
