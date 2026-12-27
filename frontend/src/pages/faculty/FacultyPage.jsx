import CrudPage from "../../components/ui/CrudPage";
import Badge from "../../components/ui/Badge";
import { facultyApi, departmentsApi } from "../../api/entities";
import useOptions from "../../hooks/useOptions";
import { STATUS_BADGE, STATUS_OPTIONS, GENDER_OPTIONS } from "../../constants";
import { fullName } from "../../utils/format";

function FacultyPage() {
  const { options: departmentOptions, loading: deptLoading } = useOptions(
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
      loadingOptions: deptLoading,
      span: 2,
    },
    { name: "employeeId", label: "Employee ID", required: true },
    { name: "gender", label: "Gender", type: "select", required: true, options: GENDER_OPTIONS },
    { name: "firstName", label: "First Name", required: true },
    { name: "lastName", label: "Last Name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "phone", label: "Phone", type: "tel", required: true },
    { name: "qualification", label: "Qualification", required: true },
    { name: "specialization", label: "Specialization" },
    { name: "experience", label: "Experience (years)", type: "number", min: 0 },
    { name: "salary", label: "Salary", type: "number", min: 0 },
    { name: "joiningDate", label: "Joining Date", type: "date", required: true },
    { name: "status", label: "Status", type: "select", options: STATUS_OPTIONS },
    { name: "address", label: "Address", type: "textarea", span: 2 },
  ];

  const columns = [
    { key: "employeeId", header: "ID", render: (r) => <span className="cell-strong">{r.employeeId}</span> },
    { key: "name", header: "Name", render: (r) => fullName(r) },
    { key: "department", header: "Department", render: (r) => r.department?.departmentCode || "—" },
    { key: "email", header: "Email" },
    { key: "phone", header: "Phone" },
    {
      key: "status",
      header: "Status",
      render: (r) => <Badge tone={STATUS_BADGE[r.status] || "neutral"}>{r.status}</Badge>,
    },
  ];

  return (
    <CrudPage
      title="Faculty"
      description="Teaching staff records across departments."
      api={facultyApi}
      fields={fields}
      columns={columns}
      searchPlaceholder="Search faculty…"
      emptyTitle="No faculty members yet"
      emptyDescription="Add a faculty member to get started."
    />
  );
}

export default FacultyPage;
