import CrudPage from "../../components/ui/CrudPage";
import Badge from "../../components/ui/Badge";
import { coursesApi, departmentsApi } from "../../api/entities";
import useOptions from "../../hooks/useOptions";
import { STATUS_BADGE, STATUS_OPTIONS_UPPER } from "../../constants";

function CoursesPage() {
  const { options: departmentOptions, loading: departmentsLoading } = useOptions(
    departmentsApi,
    (d) => `${d.departmentCode} — ${d.departmentName}`
  );

  const fields = [
    {
      name: "department",
      label: "Department",
      type: "select",
      required: true,
      options: departmentOptions,
      loadingOptions: departmentsLoading,
      span: 2,
    },
    { name: "courseCode", label: "Course Code", required: true, hint: "e.g. BCA" },
    { name: "courseName", label: "Course Name", required: true },
    { name: "duration", label: "Duration (years)", type: "number", min: 1, required: true },
    { name: "semesterCount", label: "Total Semesters", type: "number", min: 1, required: true },
    { name: "status", label: "Status", type: "select", options: STATUS_OPTIONS_UPPER },
    { name: "description", label: "Description", type: "textarea", span: 2 },
  ];

  const columns = [
    { key: "courseCode", header: "Code", render: (r) => <span className="cell-strong">{r.courseCode}</span> },
    { key: "courseName", header: "Name" },
    {
      key: "department",
      header: "Department",
      render: (r) => r.department?.departmentCode || "—",
    },
    { key: "duration", header: "Duration", render: (r) => `${r.duration} yr` },
    { key: "semesterCount", header: "Semesters" },
    {
      key: "status",
      header: "Status",
      render: (r) => <Badge tone={STATUS_BADGE[r.status] || "neutral"}>{r.status}</Badge>,
    },
  ];

  return (
    <CrudPage
      title="Courses"
      description="Programs offered by each department."
      api={coursesApi}
      fields={fields}
      columns={columns}
      searchPlaceholder="Search courses…"
      emptyTitle="No courses yet"
      emptyDescription="Add a course to a department to get started."
    />
  );
}

export default CoursesPage;
