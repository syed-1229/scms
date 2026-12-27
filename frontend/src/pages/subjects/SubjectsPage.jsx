import CrudPage from "../../components/ui/CrudPage";
import Badge from "../../components/ui/Badge";
import { subjectsApi, departmentsApi, coursesApi } from "../../api/entities";
import useOptions from "../../hooks/useOptions";
import { STATUS_BADGE, STATUS_OPTIONS } from "../../constants";

function SubjectsPage() {
  const { options: departmentOptions, loading: deptLoading } = useOptions(
    departmentsApi,
    (d) => `${d.departmentCode} — ${d.departmentName}`
  );
  const { options: courseOptions, loading: courseLoading } = useOptions(
    coursesApi,
    (c) => `${c.courseCode} — ${c.courseName}`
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
    { name: "subjectCode", label: "Subject Code", required: true },
    { name: "subjectName", label: "Subject Name", required: true, span: 2 },
    { name: "semester", label: "Semester", type: "number", min: 1, required: true },
    { name: "credits", label: "Credits", type: "number", min: 1, required: true },
    { name: "status", label: "Status", type: "select", options: STATUS_OPTIONS },
    { name: "description", label: "Description", type: "textarea", span: 2 },
  ];

  const columns = [
    { key: "subjectCode", header: "Code", render: (r) => <span className="cell-strong">{r.subjectCode}</span> },
    { key: "subjectName", header: "Name" },
    { key: "course", header: "Course", render: (r) => r.course?.courseCode || "—" },
    { key: "semester", header: "Sem" },
    { key: "credits", header: "Credits" },
    {
      key: "status",
      header: "Status",
      render: (r) => <Badge tone={STATUS_BADGE[r.status] || "neutral"}>{r.status}</Badge>,
    },
  ];

  return (
    <CrudPage
      title="Subjects"
      description="Curriculum subjects mapped to courses and semesters."
      api={subjectsApi}
      fields={fields}
      columns={columns}
      searchPlaceholder="Search subjects…"
      emptyTitle="No subjects yet"
      emptyDescription="Add a subject to a course to get started."
    />
  );
}

export default SubjectsPage;
