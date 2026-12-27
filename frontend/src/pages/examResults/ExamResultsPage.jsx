import CrudPage from "../../components/ui/CrudPage";
import { examResultsApi, examsApi, studentsApi } from "../../api/entities";
import useOptions from "../../hooks/useOptions";
import { useAuth } from "../../context/AuthContext";
import { ROLES } from "../../constants";
import getId from "../../utils/getId";
import { fullName } from "../../utils/format";

const examLabel = (e) =>
  `${e.examName}${e.subject?.subjectCode ? ` · ${e.subject.subjectCode}` : ""} (Sem ${e.semester})`;

function ExamResultsPage() {
  const { user } = useAuth();
  const isFaculty = user.role === ROLES.FACULTY;

  // For faculty the API only returns exams for their own subjects
  const { options: examOptions, loading: examLoading, raw: exams } = useOptions(
    examsApi,
    examLabel
  );
  const { loading: studentLoading, raw: students } = useOptions(
    studentsApi,
    (s) => `${fullName(s)} (${s.studentId})`,
    { limit: 1000 }
  );

  // Only students enrolled in the selected exam's course can be graded
  const fields = (values) => {
    const exam = exams.find((e) => getId(e) === getId(values.exam));
    const eligible = exam
      ? students.filter((s) => getId(s.course) === getId(exam.course))
      : [];

    return [
      {
        name: "exam",
        label: "Exam",
        type: "select",
        required: true,
        options: examOptions,
        loadingOptions: examLoading,
        span: 2,
      },
      {
        name: "student",
        label: "Student",
        type: "select",
        required: true,
        options: eligible.map((s) => ({ value: getId(s), label: `${fullName(s)} (${s.studentId})` })),
        loadingOptions: studentLoading,
        hint: exam ? undefined : "Select an exam first.",
        span: 2,
      },
      {
        name: "marksObtained",
        label: exam ? `Marks Obtained (out of ${exam.maxMarks})` : "Marks Obtained",
        type: "number",
        min: 0,
        max: exam?.maxMarks,
        required: true,
      },
      { name: "grade", label: "Grade", placeholder: "e.g. A+" },
      { name: "remarks", label: "Remarks", type: "textarea", span: 2 },
    ];
  };

  const columns = [
    {
      key: "student",
      header: "Student",
      render: (r) => (r.student ? `${fullName(r.student)} (${r.student.studentId})` : "—"),
    },
    { key: "exam", header: "Exam", render: (r) => r.exam?.examName || "—" },
    { key: "subject", header: "Subject", render: (r) => r.exam?.subject?.subjectCode || "—" },
    {
      key: "marks",
      header: "Marks",
      render: (r) => `${r.marksObtained} / ${r.exam?.maxMarks ?? "—"}`,
    },
    { key: "grade", header: "Grade", render: (r) => r.grade || "—" },
    { key: "remarks", header: "Remarks", render: (r) => r.remarks || "—" },
  ];

  const filterFields = [{ name: "exam", label: "All Exams", options: examOptions }];

  return (
    <CrudPage
      title="Exam Results"
      description={
        isFaculty
          ? "Add, edit and delete marks for your subjects' exams."
          : "Marks recorded against each exam."
      }
      api={examResultsApi}
      fields={fields}
      columns={columns}
      searchable={false}
      filterFields={filterFields}
      emptyTitle="No results recorded"
      emptyDescription="Record marks for a student's exam to get started."
    />
  );
}

export default ExamResultsPage;
