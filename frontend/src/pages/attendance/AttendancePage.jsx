import { useEffect, useMemo, useState } from "react";

import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Pagination from "../../components/ui/Pagination";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import Spinner from "../../components/ui/Spinner";
import { IconEdit, IconPlus, IconTrash } from "../../components/ui/Icons";
import {
  attendanceApi,
  departmentsApi,
  coursesApi,
  subjectsApi,
  facultyApi,
  studentsApi,
} from "../../api/entities";
import useOptions from "../../hooks/useOptions";
import usePaginatedResource from "../../hooks/usePaginatedResource";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";
import { useMyFacultyRecord } from "../../hooks/useMyRecord";
import getId from "../../utils/getId";
import { ATTENDANCE_STATUS_OPTIONS, ROLES } from "../../constants";
import { formatDate, fullName } from "../../utils/format";

const emptyForm = {
  department: "",
  course: "",
  subject: "",
  faculty: "",
  semester: "",
  attendanceDate: "",
  remarks: "",
};

function AttendancePage() {
  const toast = useToast();
  const { user } = useAuth();
  const isFaculty = user.role === ROLES.FACULTY;
  const { record: myFaculty } = useMyFacultyRecord();
  const myFacultyId = isFaculty && myFaculty ? getId(myFaculty) : "";
  const sessions = usePaginatedResource(attendanceApi, { searchable: false });

  const { options: departmentOptions, loading: deptLoading } = useOptions(
    departmentsApi,
    (d) => `${d.departmentCode} — ${d.departmentName}`
  );
  const { options: courseOptions, loading: courseLoading, raw: courses } = useOptions(
    coursesApi,
    (c) => `${c.courseCode} — ${c.courseName}`
  );
  const { options: subjectOptions, loading: subjectLoading, raw: subjects } = useOptions(
    subjectsApi,
    (s) => `${s.subjectCode} — ${s.subjectName}`
  );
  const { options: facultyOptions, loading: facultyLoading, raw: faculties } = useOptions(
    facultyApi,
    (f) => `${fullName(f)} (${f.employeeId})`
  );
  const { raw: allStudents, loading: studentsLoading } = useOptions(
    studentsApi,
    (s) => `${fullName(s)} (${s.studentId})`,
    { limit: 1000 }
  );

  const [modalMode, setModalMode] = useState(null); // 'create' | 'edit'
  const [editingId, setEditingId] = useState(null);
  const [loadingSession, setLoadingSession] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [statuses, setStatuses] = useState({});
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const filteredCourses = useMemo(
    () => (form.department ? courses.filter((c) => getId(c.department) === form.department) : courses),
    [courses, form.department]
  );
  const filteredSubjects = useMemo(
    () => (form.course ? subjects.filter((s) => getId(s.course) === form.course) : subjects),
    [subjects, form.course]
  );
  const filteredFaculty = useMemo(
    () => (form.department ? faculties.filter((f) => getId(f.department) === form.department) : faculties),
    [faculties, form.department]
  );

  const eligibleStudents = useMemo(() => {
    if (!form.department || !form.course || !form.semester) return [];
    return allStudents.filter(
      (s) =>
        getId(s.department) === form.department &&
        getId(s.course) === form.course &&
        String(s.semester) === String(form.semester)
    );
  }, [allStudents, form.department, form.course, form.semester]);

  useEffect(() => {
    setStatuses((prev) => {
      const next = {};
      eligibleStudents.forEach((s) => {
        const id = getId(s);
        next[id] = prev[id] || "PRESENT";
      });
      return next;
    });
  }, [eligibleStudents]);

  const openCreate = () => {
    setForm({ ...emptyForm, faculty: myFacultyId });
    setStatuses({});
    setModalMode("create");
    setEditingId(null);
  };

  const openEdit = async (row) => {
    setModalMode("edit");
    setEditingId(row.id);
    setLoadingSession(true);

    try {
      const session = await attendanceApi.get(row.id);

      setForm({
        department: getId(session.department),
        course: getId(session.course),
        subject: getId(session.subject),
        faculty: getId(session.faculty),
        semester: session.semester,
        attendanceDate: session.attendanceDate ? session.attendanceDate.slice(0, 10) : "",
        remarks: session.remarks || "",
      });

      const initialStatuses = {};
      (session.records || []).forEach((rec) => {
        initialStatuses[getId(rec.student)] = rec.status;
      });
      setStatuses(initialStatuses);
    } catch (err) {
      toast.error(err.message);
      setModalMode(null);
    } finally {
      setLoadingSession(false);
    }
  };

  const closeModal = () => {
    setModalMode(null);
    setEditingId(null);
  };

  const updateForm = (key, value) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "department") {
        next.course = "";
        next.subject = "";
        next.faculty = isFaculty ? myFacultyId : "";
      }
      if (key === "course") {
        next.subject = "";
      }
      return next;
    });
  };

  const setStatus = (studentId, status) => {
    setStatuses((prev) => ({ ...prev, [studentId]: status }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (eligibleStudents.length === 0) {
      toast.error("No eligible students found for this department, course and semester.");
      return;
    }

    setSaving(true);

    const payload = {
      department: form.department,
      course: form.course,
      subject: form.subject,
      faculty: form.faculty,
      semester: Number(form.semester),
      attendanceDate: form.attendanceDate,
      remarks: form.remarks,
      records: eligibleStudents.map((s) => ({
        student: getId(s),
        status: statuses[getId(s)] || "PRESENT",
      })),
    };

    try {
      if (modalMode === "create") {
        await attendanceApi.create(payload);
        toast.success("Attendance session recorded.");
      } else {
        await attendanceApi.update(editingId, payload);
        toast.success("Attendance session updated.");
      }
      sessions.refetch();
      closeModal();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await attendanceApi.remove(deleteTarget.id);
      toast.success("Attendance session deleted.");
      sessions.refetch();
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  const rows = sessions.items.map((item) => ({ ...item, id: getId(item) }));

  const columns = [
    { key: "attendanceDate", header: "Date", render: (r) => formatDate(r.attendanceDate) },
    { key: "department", header: "Department", render: (r) => r.department?.departmentCode || "—" },
    { key: "course", header: "Course", render: (r) => r.course?.courseCode || "—" },
    { key: "subject", header: "Subject", render: (r) => r.subject?.subjectCode || "—" },
    { key: "faculty", header: "Faculty", render: (r) => (r.faculty ? fullName(r.faculty) : "—") },
    { key: "studentCount", header: "Students", render: (r) => r.studentCount ?? "—" },
    {
      key: "__actions",
      header: "",
      align: "right",
      render: (r) => (
        <div className="row-actions">
          <button type="button" className="btn btn-ghost btn-sm btn-icon" onClick={() => openEdit(r)}>
            <IconEdit width={14} height={14} />
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm btn-icon"
            onClick={() => setDeleteTarget(r)}
          >
            <IconTrash width={14} height={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Attendance"
        description="Take and manage subject-wise attendance sessions."
        actions={
          <button type="button" className="btn btn-primary" onClick={openCreate}>
            <IconPlus width={15} height={15} />
            Take Attendance
          </button>
        }
      />

      <DataTable
        columns={columns}
        rows={rows}
        loading={sessions.loading}
        emptyTitle="No attendance sessions yet"
        emptyDescription="Take attendance for a subject to get started."
      />

      <Pagination
        page={sessions.pagination.page}
        totalPages={sessions.pagination.totalPages}
        total={sessions.pagination.total}
        limit={sessions.pagination.limit}
        onPageChange={sessions.setPage}
      />

      {modalMode && (
        <Modal
          title={modalMode === "create" ? "Take Attendance" : "Edit Attendance Session"}
          onClose={closeModal}
          width="640px"
          footer={
            <>
              <button type="button" className="btn btn-ghost" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" form="attendance-form" className="btn btn-primary" disabled={saving}>
                {saving ? "Saving…" : "Save Session"}
              </button>
            </>
          }
        >
          {loadingSession ? (
            <div className="loading-block">
              <Spinner />
            </div>
          ) : (
            <form id="attendance-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="field">
                  <label>Department *</label>
                  <select
                    className="input"
                    required
                    value={form.department}
                    onChange={(e) => updateForm("department", e.target.value)}
                    disabled={deptLoading}
                  >
                    <option value="">Select…</option>
                    {departmentOptions.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Course *</label>
                  <select
                    className="input"
                    required
                    value={form.course}
                    onChange={(e) => updateForm("course", e.target.value)}
                    disabled={courseLoading || !form.department}
                  >
                    <option value="">Select…</option>
                    {filteredCourses.map((c) => (
                      <option key={getId(c)} value={getId(c)}>
                        {c.courseCode} — {c.courseName}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Subject *</label>
                  <select
                    className="input"
                    required
                    value={form.subject}
                    onChange={(e) => updateForm("subject", e.target.value)}
                    disabled={subjectLoading || !form.course}
                  >
                    <option value="">Select…</option>
                    {filteredSubjects.map((s) => (
                      <option key={getId(s)} value={getId(s)}>
                        {s.subjectCode} — {s.subjectName}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Faculty *</label>
                  <select
                    className="input"
                    required
                    value={form.faculty}
                    onChange={(e) => updateForm("faculty", e.target.value)}
                    disabled={isFaculty || facultyLoading || !form.department}
                  >
                    <option value="">Select…</option>
                    {(isFaculty ? (myFaculty ? [myFaculty] : []) : filteredFaculty).map((f) => (
                      <option key={getId(f)} value={getId(f)}>
                        {fullName(f)} ({f.employeeId})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Semester *</label>
                  <input
                    type="number"
                    min={1}
                    required
                    className="input"
                    value={form.semester}
                    onChange={(e) => updateForm("semester", e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Date *</label>
                  <input
                    type="date"
                    required
                    className="input"
                    value={form.attendanceDate}
                    onChange={(e) => updateForm("attendanceDate", e.target.value)}
                  />
                </div>
                <div className="field span-2">
                  <label>Remarks</label>
                  <input
                    className="input"
                    value={form.remarks}
                    onChange={(e) => updateForm("remarks", e.target.value)}
                  />
                </div>
              </div>

              <hr className="divider" />

              <h3 className="mb-16">Students {studentsLoading && "(loading…)"}</h3>

              {form.department && form.course && form.semester ? (
                eligibleStudents.length === 0 ? (
                  <p className="text-sm text-muted">
                    No students found for this department, course and semester.
                  </p>
                ) : (
                  <div className="table-wrap glass" style={{ maxHeight: 280, overflowY: "auto" }}>
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Student</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {eligibleStudents.map((s) => {
                          const id = getId(s);
                          return (
                            <tr key={id}>
                              <td>
                                <span className="cell-strong">{fullName(s)}</span>{" "}
                                <span className="cell-muted">({s.studentId})</span>
                              </td>
                              <td>
                                <select
                                  className="input"
                                  style={{ maxWidth: 140 }}
                                  value={statuses[id] || "PRESENT"}
                                  onChange={(e) => setStatus(id, e.target.value)}
                                >
                                  {ATTENDANCE_STATUS_OPTIONS.map((o) => (
                                    <option key={o.value} value={o.value}>
                                      {o.label}
                                    </option>
                                  ))}
                                </select>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )
              ) : (
                <p className="text-sm text-muted">
                  Select a department, course and semester to load eligible students.
                </p>
              )}
            </form>
          )}
        </Modal>
      )}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete attendance session"
          message="This will permanently remove this attendance session and all its records."
          loading={deleting}
          onConfirm={handleDelete}
          onClose={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}

export default AttendancePage;
