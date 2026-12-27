import CrudPage from "../../components/ui/CrudPage";
import Badge from "../../components/ui/Badge";
import { examsApi, departmentsApi, coursesApi, subjectsApi, facultyApi } from "../../api/entities";
import useOptions from "../../hooks/useOptions";
import { useAuth } from "../../context/AuthContext";
import { ROLES, STATUS_BADGE, STATUS_OPTIONS, EXAM_TYPE_OPTIONS } from "../../constants";
import { formatDate, fullName } from "../../utils/format";

function ExamsPage() {
  const { user } = useAuth();
  const isFaculty = user.role === ROLES.FACULTY;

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
    { name: "examName", label: "Exam Name", required: true, span: 2 },
    { name: "examType", label: "Exam Type", type: "select", required: true, options: EXAM_TYPE_OPTIONS },
    { name: "semester", label: "Semester", type: "number", min: 1, required: true },
    { name: "examDate", label: "Exam Date", type: "date", required: true },
    { name: "maxMarks", label: "Max Marks", type: "number", min: 1, required: true },
    { name: "status", label: "Status", type: "select", options: STATUS_OPTIONS },
    { name: "description", label: "Description", type: "textarea", span: 2 },
  ];

  const columns = [
    { key: "examName", header: "Exam", render: (r) => <span className="cell-strong">{r.examName}</span> },
    { key: "examType", header: "Type" },
    {
      key: "subject",
      header: "Subject",
      render: (r) => (r.subject ? `${r.subject.subjectCode} — ${r.subject.subjectName}` : "—"),
    },
    { key: "semester", header: "Sem" },
    { key: "examDate", header: "Date", render: (r) => formatDate(r.examDate) },
    { key: "maxMarks", header: "Max Marks" },
    {
      key: "status",
      header: "Status",
      render: (r) => <Badge tone={STATUS_BADGE[r.status] || "neutral"}>{r.status}</Badge>,
    },
  ];

  const filterFields = isFaculty
    ? [{ name: "status", label: "All Statuses", options: STATUS_OPTIONS }]
    : [
        { name: "department", label: "All Departments", options: departmentOptions },
        { name: "status", label: "All Statuses", options: STATUS_OPTIONS },
      ];

  return (
    <CrudPage
      title="Exams"
      description={
        isFaculty
          ? "Exams for the subjects you teach. Record marks under Exam Results."
          : "Scheduled examinations by subject and semester."
      }
      api={examsApi}
      fields={fields}
      columns={columns}
      searchable={false}
      filterFields={filterFields}
      readOnly={isFaculty}
      emptyTitle="No exams scheduled"
      emptyDescription={
        isFaculty
          ? "Exams for your subjects will appear here once the admin office schedules them."
          : "Schedule an exam to get started."
      }
    />
  );
}

export default ExamsPage;
