import { useEffect, useState } from "react";

import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Spinner from "../../components/ui/Spinner";
import StatCard from "../../components/ui/StatCard";
import EmptyState from "../../components/ui/EmptyState";
import { IconExam, IconResult } from "../../components/ui/Icons";
import DownloadReportButton from "../../components/report/DownloadReportButton";
import { meApi } from "../../api/me.api";
import { useMyStudentRecord } from "../../hooks/useMyRecord";
import { formatDate } from "../../utils/format";

function MyResults() {
  const { record, loading: recordLoading } = useMyStudentRecord();
  const [data, setData] = useState({ items: [], summary: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (recordLoading) return;

    if (!record) {
      setLoading(false);
      return;
    }

    setLoading(true);
    meApi
      .results()
      .then((res) => setData(res || { items: [], summary: null }))
      .finally(() => setLoading(false));
  }, [record, recordLoading]);

  if (recordLoading) {
    return (
      <div className="loading-block">
        <Spinner />
      </div>
    );
  }

  if (!record) {
    return (
      <div>
        <PageHeader title="My Results" />
        <EmptyState
          icon={IconResult}
          title="No matching profile found"
          description="We couldn't find a student record linked to your account email. Contact the admin office."
        />
      </div>
    );
  }

  const columns = [
    { key: "exam", header: "Exam", render: (r) => r.exam?.examName || "—" },
    {
      key: "subject",
      header: "Subject",
      render: (r) => (r.exam?.subject ? `${r.exam.subject.subjectCode} — ${r.exam.subject.subjectName}` : "—"),
    },
    { key: "type", header: "Type", render: (r) => r.exam?.examType || "—" },
    { key: "date", header: "Date", render: (r) => formatDate(r.exam?.examDate) },
    {
      key: "marks",
      header: "Marks",
      render: (r) => `${r.marksObtained} / ${r.maxMarks ?? "—"}`,
    },
    { key: "percentage", header: "%", render: (r) => (r.percentage === null ? "—" : `${r.percentage}%`) },
    { key: "grade", header: "Grade", render: (r) => r.grade || "—" },
    { key: "remarks", header: "Remarks", render: (r) => r.remarks || "—" },
  ];

  const summary = data.summary;

  return (
    <div>
      <PageHeader
        title="My Results"
        description={`${record.studentId} · Semester ${record.semester}`}
        actions={<DownloadReportButton label="Download Result" />}
      />

      {summary && summary.exams > 0 && (
        <div className="stat-grid">
          <StatCard icon={IconExam} label="Exams recorded" value={summary.exams} />
          <StatCard
            icon={IconResult}
            label="Overall"
            value={`${summary.marksObtained} / ${summary.maxMarks} · ${summary.percentage}%`}
          />
        </div>
      )}

      <DataTable
        columns={columns}
        rows={data.items}
        loading={loading}
        emptyTitle="No results published yet"
        emptyDescription="Your exam results will appear here once they're recorded."
      />
    </div>
  );
}

export default MyResults;
