import { useState } from "react";

import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Pagination from "../../components/ui/Pagination";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import Badge from "../../components/ui/Badge";
import FormField from "../../components/ui/FormField";
import { IconCheckCircle, IconMoney, IconPlus, IconTrash } from "../../components/ui/Icons";
import {
  studentFeesApi,
  studentsApi,
  feeStructuresApi,
  verifyStudentFeePayment,
} from "../../api/entities";
import useOptions from "../../hooks/useOptions";
import usePaginatedResource from "../../hooks/usePaginatedResource";
import { useToast } from "../../context/ToastContext";
import getId from "../../utils/getId";
import {
  FEE_STATUS_BADGE,
  PAYMENT_MODE_OPTIONS,
  PAYMENT_STATUS_BADGE,
  PAYMENT_STATUS_LABEL,
} from "../../constants";
import { formatCurrency, formatDate, fullName } from "../../utils/format";

const statusFilterOptions = [
  { value: "PENDING", label: "Pending" },
  { value: "PARTIAL", label: "Partial" },
  { value: "PAID", label: "Paid" },
];

const paymentInitial = { amount: "", paymentMode: "CASH", transactionId: "", remarks: "" };

// Student-submitted payments waiting for the accounts office
const openRequests = (row) =>
  (row.payments || []).filter(
    (p) => p.status === "INITIATED" || p.status === "PENDING_VERIFICATION"
  );

function StudentFeesPage() {
  const toast = useToast();
  const resource = usePaginatedResource(studentFeesApi, { searchable: false });

  const { options: studentOptions, loading: studentLoading } = useOptions(
    studentsApi,
    (s) => `${fullName(s)} (${s.studentId})`
  );
  const { options: feeStructureOptions, loading: feeLoading, raw: feeStructures } = useOptions(
    feeStructuresApi,
    (f) => `${f.course?.courseCode || ""} Sem ${f.semester} — ${f.academicYear} (${formatCurrency(f.totalAmount)})`
  );

  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [assignForm, setAssignForm] = useState({ student: "", feeStructure: "", remarks: "" });
  const [saving, setSaving] = useState(false);

  const [paymentTarget, setPaymentTarget] = useState(null);
  const [paymentForm, setPaymentForm] = useState(paymentInitial);
  const [payingLoading, setPayingLoading] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [verifyTarget, setVerifyTarget] = useState(null);
  const [verifyingId, setVerifyingId] = useState(null);

  const rows = resource.items.map((item) => ({ ...item, id: getId(item) }));

  const openAssign = () => {
    setAssignForm({ student: "", feeStructure: "", remarks: "" });
    setAssignModalOpen(true);
  };

  const handleAssignSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await studentFeesApi.create(assignForm);
      toast.success("Fee assigned to student.");
      resource.refetch();
      setAssignModalOpen(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const openPayment = (row) => {
    setPaymentTarget(row);
    setPaymentForm(paymentInitial);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setPayingLoading(true);

    try {
      await studentFeesApi.update(paymentTarget.id, {
        payments: [
          {
            amount: Number(paymentForm.amount),
            paymentMode: paymentForm.paymentMode,
            transactionId: paymentForm.transactionId,
            remarks: paymentForm.remarks,
          },
        ],
      });
      toast.success("Payment recorded.");
      resource.refetch();
      setPaymentTarget(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setPayingLoading(false);
    }
  };

  const handleVerify = async (payment, action) => {
    setVerifyingId(payment._id);

    try {
      const res = await verifyStudentFeePayment(verifyTarget.id, payment._id, action);
      toast.success(res.message);

      const updated = res.data;
      setVerifyTarget((prev) => {
        const payments = prev.payments.map((p) =>
          p._id === payment._id ? { ...p, ...updated.payment } : p
        );
        const next = { ...prev, ...updated.studentFee, id: prev.id, payments };
        return openRequests(next).length ? next : null;
      });
      resource.refetch();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setVerifyingId(null);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await studentFeesApi.remove(deleteTarget.id);
      toast.success("Fee record deleted.");
      resource.refetch();
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  const handleStatusFilter = (value) => {
    resource.setFilters((prev) => {
      const next = { ...prev };
      if (value) next.status = value;
      else delete next.status;
      return next;
    });
  };

  const columns = [
    { key: "student", header: "Student", render: (r) => fullName(r.student) },
    {
      key: "course",
      header: "Course / Sem",
      render: (r) =>
        r.feeStructure?.course
          ? `${r.feeStructure.course.courseCode} — Sem ${r.feeStructure.semester}`
          : "—",
    },
    { key: "totalAmount", header: "Total", render: (r) => formatCurrency(r.totalAmount) },
    { key: "paidAmount", header: "Paid", render: (r) => formatCurrency(r.paidAmount) },
    { key: "pendingAmount", header: "Pending", render: (r) => formatCurrency(r.pendingAmount) },
    {
      key: "status",
      header: "Status",
      render: (r) => {
        const pending = openRequests(r).length;
        return (
          <div className="flex items-center gap-8">
            <Badge tone={FEE_STATUS_BADGE[r.status] || "neutral"}>{r.status}</Badge>
            {pending > 0 && <Badge tone="info">{pending} to verify</Badge>}
          </div>
        );
      },
    },
    {
      key: "__actions",
      header: "",
      align: "right",
      render: (r) => (
        <div className="row-actions">
          {openRequests(r).length > 0 && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setVerifyTarget(r)}
            >
              <IconCheckCircle width={14} height={14} />
              Verify
            </button>
          )}
          {r.status !== "PAID" && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => openPayment(r)}
            >
              <IconMoney width={14} height={14} />
              Pay
            </button>
          )}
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
        title="Student Fees"
        description="Assign fee structures to students and record payments."
        actions={
          <button type="button" className="btn btn-primary" onClick={openAssign}>
            <IconPlus width={15} height={15} />
            Assign Fee
          </button>
        }
      />

      <div className="toolbar">
        <select
          className="input"
          style={{ maxWidth: 190 }}
          value={resource.filters.status || ""}
          onChange={(e) => handleStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          {statusFilterOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        loading={resource.loading}
        emptyTitle="No fee assignments yet"
        emptyDescription="Assign a fee structure to a student to get started."
      />

      <Pagination
        page={resource.pagination.page}
        totalPages={resource.pagination.totalPages}
        total={resource.pagination.total}
        limit={resource.pagination.limit}
        onPageChange={resource.setPage}
      />

      {assignModalOpen && (
        <Modal
          title="Assign Fee to Student"
          onClose={() => setAssignModalOpen(false)}
          footer={
            <>
              <button type="button" className="btn btn-ghost" onClick={() => setAssignModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" form="assign-fee-form" className="btn btn-primary" disabled={saving}>
                {saving ? "Saving…" : "Assign"}
              </button>
            </>
          }
        >
          <form id="assign-fee-form" onSubmit={handleAssignSubmit}>
            <FormField
              field={{
                name: "student",
                label: "Student",
                type: "select",
                required: true,
                options: studentOptions,
                loadingOptions: studentLoading,
                span: 2,
              }}
              value={assignForm.student}
              onChange={(name, value) => setAssignForm((p) => ({ ...p, [name]: value }))}
            />
            <FormField
              field={{
                name: "feeStructure",
                label: "Fee Structure",
                type: "select",
                required: true,
                options: feeStructureOptions,
                loadingOptions: feeLoading,
                span: 2,
              }}
              value={assignForm.feeStructure}
              onChange={(name, value) => setAssignForm((p) => ({ ...p, [name]: value }))}
            />
            <FormField
              field={{ name: "remarks", label: "Remarks", type: "textarea", span: 2 }}
              value={assignForm.remarks}
              onChange={(name, value) => setAssignForm((p) => ({ ...p, [name]: value }))}
            />
          </form>
        </Modal>
      )}

      {paymentTarget && (
        <Modal
          title={`Record Payment — ${fullName(paymentTarget.student)}`}
          subtitle={`Pending: ${formatCurrency(paymentTarget.pendingAmount)}`}
          onClose={() => setPaymentTarget(null)}
          footer={
            <>
              <button type="button" className="btn btn-ghost" onClick={() => setPaymentTarget(null)}>
                Cancel
              </button>
              <button
                type="submit"
                form="payment-form"
                className="btn btn-primary"
                disabled={payingLoading}
              >
                {payingLoading ? "Recording…" : "Record Payment"}
              </button>
            </>
          }
        >
          <form id="payment-form" onSubmit={handlePaymentSubmit}>
            <FormField
              field={{
                name: "amount",
                label: "Amount",
                type: "number",
                min: 1,
                required: true,
                span: 2,
              }}
              value={paymentForm.amount}
              onChange={(name, value) => setPaymentForm((p) => ({ ...p, [name]: value }))}
            />
            <FormField
              field={{
                name: "paymentMode",
                label: "Payment Mode",
                type: "select",
                required: true,
                options: PAYMENT_MODE_OPTIONS,
              }}
              value={paymentForm.paymentMode}
              onChange={(name, value) => setPaymentForm((p) => ({ ...p, [name]: value }))}
            />
            <FormField
              field={{ name: "transactionId", label: "Transaction ID" }}
              value={paymentForm.transactionId}
              onChange={(name, value) => setPaymentForm((p) => ({ ...p, [name]: value }))}
            />
            <FormField
              field={{ name: "remarks", label: "Remarks", type: "textarea", span: 2 }}
              value={paymentForm.remarks}
              onChange={(name, value) => setPaymentForm((p) => ({ ...p, [name]: value }))}
            />
          </form>
        </Modal>
      )}

      {verifyTarget && (
        <Modal
          title={`Verify payments — ${fullName(verifyTarget.student)}`}
          subtitle={`Pending: ${formatCurrency(verifyTarget.pendingAmount)}`}
          onClose={() => setVerifyTarget(null)}
          width="640px"
        >
          <p className="text-sm text-muted mb-16">
            Approve a cash payment once the money is received, or a UPI payment once the UTR matches
            your bank statement. Only approved payments count towards the fee.
          </p>
          <div className="table-scroll">
            <table className="mini-table">
              <thead>
                <tr>
                  <th>Requested</th>
                  <th>Mode</th>
                  <th className="num">Amount</th>
                  <th>Reference / UTR</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {openRequests(verifyTarget).map((p) => (
                  <tr key={p._id}>
                    <td>{formatDate(p.paymentDate)}</td>
                    <td>{p.paymentMode}</td>
                    <td className="num">{formatCurrency(p.amount)}</td>
                    <td className="text-sm">
                      {p.reference}
                      {p.transactionId && (
                        <div>
                          UTR: <strong>{p.transactionId}</strong>
                        </div>
                      )}
                    </td>
                    <td>
                      <Badge tone={PAYMENT_STATUS_BADGE[p.status] || "neutral"}>
                        {PAYMENT_STATUS_LABEL[p.status] || p.status}
                      </Badge>
                    </td>
                    <td>
                      <div className="row-actions">
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          disabled={verifyingId === p._id}
                          onClick={() => handleVerify(p, "approve")}
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          disabled={verifyingId === p._id}
                          onClick={() => handleVerify(p, "reject")}
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Modal>
      )}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete fee record"
          message="This will permanently remove this student's fee assignment."
          loading={deleting}
          onConfirm={handleDelete}
          onClose={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}

export default StudentFeesPage;
