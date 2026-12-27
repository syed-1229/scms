import CrudPage from "../../components/ui/CrudPage";
import Badge from "../../components/ui/Badge";
import { studentsApi, departmentsApi, coursesApi } from "../../api/entities";
import useOptions from "../../hooks/useOptions";
import { STATUS_BADGE, STATUS_OPTIONS, GENDER_OPTIONS } from "../../constants";
import { fullName } from "../../utils/format";

function StudentsPage() {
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
    { name: "studentId", label: "Student ID", required: true },
    { name: "gender", label: "Gender", type: "select", required: true, options: GENDER_OPTIONS },
    { name: "firstName", label: "First Name", required: true },
    { name: "lastName", label: "Last Name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "phone", label: "Phone", type: "tel", required: true },
    { name: "semester", label: "Semester", type: "number", min: 1, required: true },
    { name: "dateOfBirth", label: "Date of Birth", type: "date", required: true },
    { name: "admissionDate", label: "Admission Date", type: "date", required: true },
    { name: "guardianName", label: "Guardian Name", required: true },
    { name: "guardianPhone", label: "Guardian Phone", type: "tel", required: true },
    { name: "status", label: "Status", type: "select", options: STATUS_OPTIONS },
    { name: "address", label: "Address", type: "textarea", span: 2 },
  ];

  const columns = [
    { key: "studentId", header: "ID", render: (r) => <span className="cell-strong">{r.studentId}</span> },
    { key: "name", header: "Name", render: (r) => fullName(r) },
    { key: "course", header: "Course", render: (r) => r.course?.courseCode || "—" },
    { key: "semester", header: "Sem" },
    { key: "email", header: "Email" },
    {
      key: "status",
      header: "Status",
      render: (r) => <Badge tone={STATUS_BADGE[r.status] || "neutral"}>{r.status}</Badge>,
    },
  ];

  return (
    <CrudPage
      title="Students"
      description="Enrolled students across all courses."
      api={studentsApi}
      fields={fields}
      columns={columns}
      searchPlaceholder="Search students…"
      emptyTitle="No students yet"
      emptyDescription="Add a student to get started."
    />
  );
}

export default StudentsPage;
