import CrudPage from "../../components/ui/CrudPage";
import { feeStructuresApi, coursesApi } from "../../api/entities";
import useOptions from "../../hooks/useOptions";
import { formatCurrency } from "../../utils/format";

function FeeStructuresPage() {
  const { options: courseOptions, loading: courseLoading } = useOptions(
    coursesApi,
    (c) => `${c.courseCode} — ${c.courseName}`
  );

  const fields = [
    {
      name: "course",
      label: "Course",
      type: "select",
      required: true,
      options: courseOptions,
      loadingOptions: courseLoading,
      span: 2,
    },
    { name: "semester", label: "Semester", type: "number", min: 1, required: true },
    { name: "academicYear", label: "Academic Year", required: true, placeholder: "2025-2026" },
    { name: "tuitionFee", label: "Tuition Fee", type: "number", min: 0, required: true },
    { name: "examFee", label: "Exam Fee", type: "number", min: 0 },
    { name: "libraryFee", label: "Library Fee", type: "number", min: 0 },
    { name: "otherFee", label: "Other Fee", type: "number", min: 0 },
  ];

  const columns = [
    { key: "course", header: "Course", render: (r) => r.course?.courseCode || "—" },
    { key: "semester", header: "Sem" },
    { key: "academicYear", header: "Academic Year" },
    { key: "tuitionFee", header: "Tuition", render: (r) => formatCurrency(r.tuitionFee) },
    {
      key: "totalAmount",
      header: "Total",
      render: (r) => <span className="cell-strong">{formatCurrency(r.totalAmount)}</span>,
    },
  ];

  const filterFields = [{ name: "course", label: "All Courses", options: courseOptions }];

  return (
    <CrudPage
      title="Fee Structures"
      description="Semester-wise fee templates per course. Total is calculated automatically."
      api={feeStructuresApi}
      fields={fields}
      columns={columns}
      searchable={false}
      filterFields={filterFields}
      emptyTitle="No fee structures yet"
      emptyDescription="Define a fee structure for a course and semester."
    />
  );
}

export default FeeStructuresPage;
