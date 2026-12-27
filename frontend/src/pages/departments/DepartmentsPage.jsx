import CrudPage from "../../components/ui/CrudPage";
import Badge from "../../components/ui/Badge";
import { departmentsApi, facultyApi } from "../../api/entities";
import useOptions from "../../hooks/useOptions";
import { STATUS_BADGE, STATUS_OPTIONS } from "../../constants";
import { fullName } from "../../utils/format";

function DepartmentsPage() {
  const { options: facultyOptions, loading: facultyLoading } = useOptions(
    facultyApi,
    (f) => `${fullName(f)} (${f.employeeId})`
  );

  const fields = [
    { name: "departmentCode", label: "Department Code", required: true, span: 1, hint: "e.g. CSE" },
    { name: "departmentName", label: "Department Name", required: true, span: 1 },
    { name: "email", label: "Email", type: "email", span: 1 },
    { name: "phone", label: "Phone", type: "tel", span: 1 },
    {
      name: "hod",
      label: "Head of Department",
      type: "select",
      options: facultyOptions,
      loadingOptions: facultyLoading,
      span: 1,
    },
    { name: "status", label: "Status", type: "select", options: STATUS_OPTIONS, span: 1 },
    { name: "description", label: "Description", type: "textarea", span: 2 },
  ];

  const columns = [
    { key: "departmentCode", header: "Code", render: (r) => <span className="cell-strong">{r.departmentCode}</span> },
    { key: "departmentName", header: "Name" },
    { key: "email", header: "Email", render: (r) => r.email || "—" },
    { key: "phone", header: "Phone", render: (r) => r.phone || "—" },
    {
      key: "status",
      header: "Status",
      render: (r) => <Badge tone={STATUS_BADGE[r.status] || "neutral"}>{r.status}</Badge>,
    },
  ];

  return (
    <CrudPage
      title="Departments"
      description="Manage academic departments across campus."
      api={departmentsApi}
      fields={fields}
      columns={columns}
      searchPlaceholder="Search departments…"
      emptyTitle="No departments yet"
      emptyDescription="Add your first department to get started."
    />
  );
}

export default DepartmentsPage;
