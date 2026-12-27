import { useEffect, useState } from "react";

import PageHeader from "../../components/ui/PageHeader";
import StatCard from "../../components/ui/StatCard";
import Badge from "../../components/ui/Badge";
import Spinner from "../../components/ui/Spinner";
import EmptyState from "../../components/ui/EmptyState";
import { IconAttendance, IconFee, IconReport, IconResult } from "../../components/ui/Icons";
import DownloadReportButton from "../../components/report/DownloadReportButton";
import { attendanceStanding } from "../../utils/attendance";
import { meApi } from "../../api/me.api";
import { FEE_STATUS_BADGE } from "../../constants";
import { formatCurrency, formatDate, fullName } from "../../utils/format";

const pct = (value) => (value === null || value === undefined ? "—" : `${value}%`);

function Section({ title, children }) {
  return (
    <section className="card glass mb-24">
      <h3 className="mb-16">{title}</h3>
      {children}
    </section>
  );
}

function MyReport() {
  const [report, setReport] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    meApi
      .report()
      .then(setReport)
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

  if (error || !report) {
    return (
      <div>
        <PageHeader title="My Report" />
        <EmptyState
          icon={IconReport}
          title={error?.status === 404 ? "No matching profile found" : "Couldn't load your report"}
          description={
            error?.status === 404
              ? "We couldn't find a student record linked to your account email. Contact the admin office."
              : error?.message
          }
        />
      </div>
    );
  }

  const { profile, attendance, results, fees } = report;
  const standing = attendanceStanding(attendance.summary.percentage);

  return (
    <div>
      <PageHeader
        title="My Report"
        description="Your academic summary, generated from your latest records."
        actions={<DownloadReportButton />}
      />

      <div className="stat-grid">
        <StatCard icon={IconResult} label="Overall result" value={pct(results.summary.percentage)} />
        <StatCard icon={IconAttendance} label="Attendance" value={pct(attendance.summary.percentage)} />
        <StatCard icon={IconFee} label="Fees pending" value={formatCurrency(fees.summary.pendingAmount)} />
      </div>

      <Section title="Student details">
        <div className="report-grid">
          {[
            ["Name", fullName(profile)],
            ["Student ID", profile.studentId],
            ["Department", profile.department?.departmentName],
            ["Course", profile.course ? `${profile.course.courseCode} — ${profile.course.courseName}` : null],
            ["Semester", profile.semester],
            ["Admission date", formatDate(profile.admissionDate)],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="k">{k}</div>
              <div className="v">{v || "—"}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Examination results">
        {results.items.length === 0 ? (
          <p className="text-muted">No results have been recorded yet.</p>
        ) : (
          <div className="table-scroll">
            <table className="mini-table">
              <thead>
                <tr>
                  <th>Exam</th>
                  <th>Subject</th>
                  <th>Date</th>
                  <th className="num">Marks</th>
                  <th className="num">%</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {results.items.map((r) => (
                  <tr key={r.id}>
                    <td>{r.exam.examName}</td>
                    <td>{r.exam.subject?.subjectCode || "—"}</td>
                    <td>{formatDate(r.exam.examDate)}</td>
                    <td className="num">
                      {r.marksObtained} / {r.maxMarks}
                    </td>
                    <td className="num">{pct(r.percentage)}</td>
                    <td>{r.grade || "—"}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th colSpan={3}>Total</th>
                  <th className="num">
                    {results.summary.marksObtained} / {results.summary.maxMarks}
                  </th>
                  <th className="num">{pct(results.summary.percentage)}</th>
                  <th />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </Section>

      <Section title="Attendance">
        <div className="flex items-center gap-12 mb-16">
          <span className="cell-strong">
            {pct(attendance.summary.percentage)} overall · {attendance.summary.attended} of{" "}
            {attendance.summary.total} classes
          </span>
          {standing && <Badge tone={standing.tone}>{standing.label}</Badge>}
        </div>
        {attendance.bySubject.length === 0 ? (
          <p className="text-muted">No attendance has been recorded yet.</p>
        ) : (
          <div className="table-scroll">
            <table className="mini-table">
              <thead>
                <tr>
                  <th>Subject</th>
                  <th className="num">Classes</th>
                  <th className="num">Attended</th>
                  <th className="num">%</th>
                </tr>
              </thead>
              <tbody>
                {attendance.bySubject.map((s) => (
                  <tr key={s.subjectCode}>
                    <td>
                      {s.subjectCode} — {s.subjectName}
                    </td>
                    <td className="num">{s.total}</td>
                    <td className="num">{s.attended}</td>
                    <td className="num">{pct(s.percentage)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>

      <Section title="Fees">
        {fees.items.length === 0 ? (
          <p className="text-muted">No fees have been assigned yet.</p>
        ) : (
          <div className="table-scroll">
            <table className="mini-table">
              <thead>
                <tr>
                  <th>Course / Sem</th>
                  <th>Year</th>
                  <th className="num">Total</th>
                  <th className="num">Paid</th>
                  <th className="num">Pending</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {fees.items.map((f) => (
                  <tr key={f.id}>
                    <td>
                      {f.feeStructure?.course
                        ? `${f.feeStructure.course.courseCode} — Sem ${f.feeStructure.semester}`
                        : "—"}
                    </td>
                    <td>{f.feeStructure?.academicYear || "—"}</td>
                    <td className="num">{formatCurrency(f.totalAmount)}</td>
                    <td className="num">{formatCurrency(f.paidAmount)}</td>
                    <td className="num">{formatCurrency(f.pendingAmount)}</td>
                    <td>
                      <Badge tone={FEE_STATUS_BADGE[f.status] || "neutral"}>{f.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Section>
    </div>
  );
}

export default MyReport;
