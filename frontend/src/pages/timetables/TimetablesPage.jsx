import CrudPage from "../../components/ui/CrudPage";
import Badge from "../../components/ui/Badge";
import {
  timetablesApi,
  departmentsApi,
  coursesApi,
  subjectsApi,
  facultyApi,
} from "../../api/entities";
import useOptions from "../../hooks/useOptions";
import { STATUS_BADGE, STATUS_OPTIONS_UPPER, DAY_OPTIONS } from "../../constants";
import { fullName } from "../../utils/format";

function TimetablesPage() {
  const { options: departmentOptions, loading: deptLoading } = useOptions(
    departmentsApi,
    (d) => `${d.departmentCode} — ${d.departmentName}`
  );
  const { options: courseOptions, loading: courseLoading } = useOptions(
    coursesApi,
    (c) => `${c.courseCode} — ${c.courseName}`
  );
  const { options: subjectOptions, loading: subjectLoading } = useOptions(
    subjectsApi,
    (s) => `${s.subjectCode} — ${s.subjectName}`
  );
  const { options: facultyOptions, loading: facultyLoading } = useOptions(
    facultyApi,
    (f) => `${fullName(f)} (${f.employeeId})`
  );

  const fields = [
    {
      name: "department",
      label: "Department",
      type: "select",
      required: true,
      options: departmentOptions,
      loadingOptions: deptLoading,
    },
    {
      name: "course",
      label: "Course",
      type: "select",
      required: true,
      options: courseOptions,
      loadingOptions: courseLoading,
    },
    {
      name: "subject",
      label: "Subject",
      type: "select",
      required: true,
      options: subjectOptions,
      loadingOptions: subjectLoading,
    },
    {
      name: "faculty",
      label: "Faculty",
      type: "select",
      required: true,
      options: facultyOptions,
      loadingOptions: facultyLoading,
    },
    { name: "semester", label: "Semester", type: "number", min: 1, required: true },
    { name: "day", label: "Day", type: "select", required: true, options: DAY_OPTIONS },
    { name: "roomNumber", label: "Room Number", required: true },
    { name: "startTime", label: "Start Time", type: "time", required: true },
    { name: "endTime", label: "End Time", type: "time", required: true },
    { name: "status", label: "Status", type: "select", options: STATUS_OPTIONS_UPPER },
  ];

  const columns = [
    { key: "day", header: "Day", render: (r) => <span className="cell-strong">{r.day}</span> },
    { key: "time", header: "Time", render: (r) => `${r.startTime} – ${r.endTime}` },
    { key: "subject", header: "Subject", render: (r) => r.subject?.subjectCode || "—" },
    { key: "faculty", header: "Faculty", render: (r) => (r.faculty ? fullName(r.faculty) : "—") },
    { key: "course", header: "Course", render: (r) => r.course?.courseCode || "—" },
    { key: "roomNumber", header: "Room" },
    {
      key: "status",
      header: "Status",
      render: (r) => <Badge tone={STATUS_BADGE[r.status] || "neutral"}>{r.status}</Badge>,
    },
  ];

  const filterFields = [
    { name: "day", label: "All Days", options: DAY_OPTIONS },
    { name: "course", label: "All Courses", options: courseOptions },
  ];

  return (
    <CrudPage
      title="Timetables"
      description="Weekly class schedules by course and semester."
      api={timetablesApi}
      fields={fields}
      columns={columns}
      searchable={false}
      filterFields={filterFields}
      emptyTitle="No classes scheduled"
      emptyDescription="Add a timetable entry to get started."
    />
  );
}

export default TimetablesPage;
