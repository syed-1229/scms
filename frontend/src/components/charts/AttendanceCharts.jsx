import { useState } from "react";
import { createPortal } from "react-dom";

import Badge from "../ui/Badge";
import { ATTENDANCE_TARGET } from "../../constants";
import { attendanceStanding } from "../../utils/attendance";

/*
|--------------------------------------------------------------------------
| Attendance charts — plain HTML/CSS marks, data from /me/attendance
|--------------------------------------------------------------------------
*/

const STATUS_SERIES = [
  { key: "present", label: "Present", color: "var(--chart-present)" },
  { key: "late", label: "Late", color: "var(--chart-late)" },
  { key: "absent", label: "Absent", color: "var(--chart-absent)" },
];

const fmtPct = (value) => (value === null || value === undefined ? "—" : `${value}%`);

const monthLabel = (key, opts = { month: "short", year: "2-digit" }) => {
  const [year, month] = key.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString(undefined, {
    ...opts,
    timeZone: "UTC",
  });
};

/*
|--------------------------------------------------------------------------
| Tooltip (follows pointer; anchors to the element on keyboard focus)
|--------------------------------------------------------------------------
*/

function useTooltip() {
  const [tip, setTip] = useState(null);

  const bind = (content) => ({
    tabIndex: 0,
    onMouseMove: (e) => setTip({ x: e.clientX, y: e.clientY, content }),
    onMouseLeave: () => setTip(null),
    onFocus: (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      setTip({ x: rect.left + rect.width / 2, y: rect.top, content });
    },
    onBlur: () => setTip(null),
  });

  // Portalled: the glass cards' backdrop-filter would otherwise become the
  // containing block for position: fixed and offset the tooltip
  const node =
    tip &&
    createPortal(
      <div className="chart-tooltip glass-strong" style={{ left: tip.x, top: tip.y }} role="tooltip">
        {tip.content}
      </div>,
      document.body
    );

  return { bind, node };
}

function ViewToggle({ view, onChange }) {
  return (
    <div className="view-toggle" role="group" aria-label="Chart or table view">
      {["chart", "table"].map((v) => (
        <button
          key={v}
          type="button"
          className={view === v ? "active" : ""}
          aria-pressed={view === v}
          onClick={() => onChange(v)}
        >
          {v === "chart" ? "Chart" : "Table"}
        </button>
      ))}
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| Overall — hero figure, meter, present/late/absent split
|--------------------------------------------------------------------------
*/

export function AttendanceOverview({ summary }) {
  const { bind, node } = useTooltip();
  const standing = attendanceStanding(summary.percentage);

  return (
    <div className="chart-card glass card">
      <div className="chart-head">
        <div>
          <h3>Overall attendance</h3>
          <div className="sub">
            {summary.attended} of {summary.total} classes attended · late counts as attended
          </div>
        </div>
        {standing && <Badge tone={standing.tone}>{standing.label}</Badge>}
      </div>

      <div className="hero-figure">{fmtPct(summary.percentage)}</div>

      {standing && (
        <div
          className={`meter ${standing.meter}`}
          role="meter"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={summary.percentage}
          aria-label="Overall attendance"
        >
          <div className="meter-fill" style={{ width: `${summary.percentage}%` }} />
        </div>
      )}
      <div className="text-sm text-muted mb-16">Target: {ATTENDANCE_TARGET}% or above</div>

      <h3 className="mb-16" style={{ fontSize: 14 }}>
        Present vs absent
      </h3>
      <div className="stack-bar" aria-hidden="true">
        {STATUS_SERIES.filter((s) => summary[s.key] > 0).map((s) => (
          <div
            key={s.key}
            className="stack-seg"
            style={{ flexGrow: summary[s.key], background: s.color }}
            {...bind(
              <>
                <div className="t">{s.label}</div>
                <div>
                  {summary[s.key]} classes · {Math.round((summary[s.key] / summary.total) * 100)}%
                </div>
              </>
            )}
          />
        ))}
      </div>
      <div className="legend">
        {STATUS_SERIES.map((s) => (
          <span key={s.key} className="legend-item">
            <span className="swatch" style={{ background: s.color }} />
            {s.label} <strong>{summary[s.key]}</strong>
          </span>
        ))}
      </div>
      {node}
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| Subject-wise — horizontal bars, one hue
|--------------------------------------------------------------------------
*/

export function SubjectAttendanceChart({ subjects }) {
  const [view, setView] = useState("chart");
  const { bind, node } = useTooltip();

  return (
    <div className="chart-card glass card">
      <div className="chart-head">
        <div>
          <h3>Subject-wise attendance</h3>
          <div className="sub">% of classes attended per subject</div>
        </div>
        <ViewToggle view={view} onChange={setView} />
      </div>

      {view === "chart" ? (
        <div className="hbar-list">
          {subjects.map((s) => (
            <div
              key={s.subjectCode}
              className="hbar-row"
              aria-label={`${s.subjectName}: ${fmtPct(s.percentage)}`}
              {...bind(
                <>
                  <div className="t">
                    {s.subjectCode} — {s.subjectName}
                  </div>
                  <div>
                    {s.attended} of {s.total} attended · {s.absent} absent
                  </div>
                </>
              )}
            >
              <span className="hbar-label" title={s.subjectName}>
                {s.subjectCode}
              </span>
              <div className="hbar-track">
                <div className="hbar-fill" style={{ width: `${Math.max(s.percentage, 1)}%` }} />
              </div>
              <span className="hbar-value">{fmtPct(s.percentage)}</span>
            </div>
          ))}
        </div>
      ) : (
        <SubjectTable subjects={subjects} />
      )}
      {node}
    </div>
  );
}

function SubjectTable({ subjects }) {
  return (
    <div className="table-scroll">
      <table className="mini-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th className="num">Classes</th>
            <th className="num">Attended</th>
            <th className="num">Absent</th>
            <th className="num">%</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((s) => (
            <tr key={s.subjectCode}>
              <td>
                {s.subjectCode} — {s.subjectName}
              </td>
              <td className="num">{s.total}</td>
              <td className="num">{s.attended}</td>
              <td className="num">{s.absent}</td>
              <td className="num">{fmtPct(s.percentage)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/*
|--------------------------------------------------------------------------
| Monthly — columns, one hue, last 12 months shown
|--------------------------------------------------------------------------
*/

export function MonthlyAttendanceChart({ months }) {
  const [view, setView] = useState("chart");
  const { bind, node } = useTooltip();

  const recent = months.slice(-12);

  return (
    <div className="chart-card glass card">
      <div className="chart-head">
        <div>
          <h3>Monthly attendance</h3>
          <div className="sub">% of classes attended each month</div>
        </div>
        <ViewToggle view={view} onChange={setView} />
      </div>

      {view === "chart" ? (
        <>
          <div className="col-chart">
            {recent.map((m) => (
              <div
                key={m.month}
                className="col-slot"
                aria-label={`${monthLabel(m.month, { month: "long", year: "numeric" })}: ${fmtPct(m.percentage)}`}
                {...bind(
                  <>
                    <div className="t">{monthLabel(m.month, { month: "long", year: "numeric" })}</div>
                    <div>
                      {m.attended} of {m.total} attended · {fmtPct(m.percentage)}
                    </div>
                  </>
                )}
              >
                <span className="col-value">{fmtPct(m.percentage)}</span>
                <div className="col-fill" style={{ height: `${Math.max(m.percentage, 1)}%` }} />
              </div>
            ))}
          </div>
          <div className="col-axis" aria-hidden="true">
            {recent.map((m) => (
              <span key={m.month}>{monthLabel(m.month)}</span>
            ))}
          </div>
        </>
      ) : (
        <div className="table-scroll">
          <table className="mini-table">
            <thead>
              <tr>
                <th>Month</th>
                <th className="num">Classes</th>
                <th className="num">Attended</th>
                <th className="num">%</th>
              </tr>
            </thead>
            <tbody>
              {months.map((m) => (
                <tr key={m.month}>
                  <td>{monthLabel(m.month, { month: "long", year: "numeric" })}</td>
                  <td className="num">{m.total}</td>
                  <td className="num">{m.attended}</td>
                  <td className="num">{fmtPct(m.percentage)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {node}
    </div>
  );
}
