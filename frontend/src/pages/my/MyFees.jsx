import { useCallback, useEffect, useState } from "react";

import PageHeader from "../../components/ui/PageHeader";
import StatCard from "../../components/ui/StatCard";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import Spinner from "../../components/ui/Spinner";
import EmptyState from "../../components/ui/EmptyState";
import {
  IconAlert,
  IconCheckCircle,
  IconExternal,
  IconFee,
  IconInfo,
  IconMoney,
} from "../../components/ui/Icons";
import { meApi } from "../../api/me.api";
import { useToast } from "../../context/ToastContext";
import {
  FEE_STATUS_BADGE,
  PAYMENT_STATUS_BADGE,
  PAYMENT_STATUS_LABEL,
} from "../../constants";
import { formatCurrency, formatDate } from "../../utils/format";

const feeTitle = (fee) =>
  fee.feeStructure?.course
    ? `${fee.feeStructure.course.courseCode} — Semester ${fee.feeStructure.semester}`
    : "Fee";

const isOpen = (p) => p.status === "INITIATED" || p.status === "PENDING_VERIFICATION";

// Rebuilds the UPI intent for a payment started earlier
const upiIntent = (upi, payment, studentRef) =>
  `upi://pay?${new URLSearchParams({
    pa: upi.vpa,
    pn: upi.payeeName,
    am: Number(payment.amount).toFixed(2),
    cu: "INR",
    tr: payment.reference,
    tn: `Fee ${studentRef}`,
  }).toString()}`;

/*
|--------------------------------------------------------------------------
| Pay modal: choose method → (UPI) pay in app → submit UTR
|--------------------------------------------------------------------------
*/

function PayModal({ fee, paymentOptions, resume, studentRef, onClose, onChanged }) {
  const toast = useToast();
  const upiEnabled = paymentOptions?.upi?.enabled;

  const [step, setStep] = useState(resume ? "upi" : "choose");
  const [mode, setMode] = useState(upiEnabled ? "UPI" : "CASH");
  const [amount, setAmount] = useState(String(fee.payableNow));
  const [submitting, setSubmitting] = useState(false);
  const [upi, setUpi] = useState(
    resume
      ? {
          intentUrl: upiIntent(paymentOptions.upi, resume, studentRef),
          vpa: paymentOptions.upi.vpa,
          payeeName: paymentOptions.upi.payeeName,
          amount: resume.amount,
          reference: resume.reference,
          paymentId: resume.id,
        }
      : null
  );
  const [cashRef, setCashRef] = useState(null);
  const [utr, setUtr] = useState("");

  const startPayment = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const data = await meApi.requestPayment(fee.id, { amount: Number(amount), paymentMode: mode });
      onChanged();

      if (mode === "UPI") {
        setUpi({ ...data.upi, paymentId: data.payment._id });
        setStep("upi");
      } else {
        setCashRef({ amount: data.payment.amount, reference: data.payment.reference });
        setStep("cash-done");
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const submitUtr = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await meApi.confirmPayment(fee.id, upi.paymentId, utr.trim());
      toast.success("Transaction ID submitted for verification.");
      onChanged();
      onClose();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const titles = {
    choose: "Make a payment",
    upi: "Pay with UPI",
    "cash-done": "Cash payment requested",
  };

  let footer;
  if (step === "choose") {
    footer = (
      <>
        <button type="button" className="btn btn-ghost" onClick={onClose}>
          Cancel
        </button>
        <button type="submit" form="pay-form" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Please wait…" : mode === "UPI" ? "Continue to UPI" : "Request cash payment"}
        </button>
      </>
    );
  } else if (step === "upi") {
    footer = (
      <>
        <button type="button" className="btn btn-ghost" onClick={onClose}>
          I'll do this later
        </button>
        <button type="submit" form="utr-form" className="btn btn-primary" disabled={submitting || !utr.trim()}>
          {submitting ? "Submitting…" : "Submit transaction ID"}
        </button>
      </>
    );
  } else {
    footer = (
      <button type="button" className="btn btn-primary" onClick={onClose}>
        Done
      </button>
    );
  }

  return (
    <Modal
      title={titles[step]}
      subtitle={`${feeTitle(fee)} · Pending ${formatCurrency(fee.pendingAmount)}`}
      onClose={onClose}
      footer={footer}
      width="520px"
    >
      {step === "choose" && (
        <form id="pay-form" onSubmit={startPayment}>
          <div className="pay-options" role="radiogroup" aria-label="Payment method">
            <button
              type="button"
              role="radio"
              aria-checked={mode === "UPI"}
              className={`pay-option${mode === "UPI" ? " selected" : ""}`}
              disabled={!upiEnabled}
              onClick={() => setMode("UPI")}
            >
              <div>
                <div className="t">UPI</div>
                <div className="text-sm text-muted">
                  {upiEnabled ? "GPay, PhonePe, Paytm or any UPI app" : "Not available yet"}
                </div>
              </div>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={mode === "CASH"}
              className={`pay-option${mode === "CASH" ? " selected" : ""}`}
              onClick={() => setMode("CASH")}
            >
              <div>
                <div className="t">Cash</div>
                <div className="text-sm text-muted">Pay at the accounts office</div>
              </div>
            </button>
          </div>

          <div className="field">
            <label htmlFor="pay-amount">Amount (₹) *</label>
            <input
              id="pay-amount"
              type="number"
              className="input"
              min={1}
              max={fee.payableNow}
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <span className="hint">You can pay up to {formatCurrency(fee.payableNow)} now.</span>
          </div>

          <div className="notice">
            <IconInfo />
            <span>
              {mode === "UPI"
                ? "After paying in your UPI app, you'll enter the transaction ID (UTR). The accounts office verifies it before the fee is marked paid."
                : "This creates a cash payment request. The fee is marked paid only after the accounts office receives the cash and confirms it."}
            </span>
          </div>
        </form>
      )}

      {step === "upi" && upi && (
        <form id="utr-form" onSubmit={submitUtr}>
          <div className="upi-box">
            <div className="row">
              <span>Pay to</span>
              <span>{upi.payeeName}</span>
            </div>
            <div className="row">
              <span>UPI ID</span>
              <span>{upi.vpa}</span>
            </div>
            <div className="row">
              <span>Amount</span>
              <span>{formatCurrency(upi.amount)}</span>
            </div>
            <div className="row">
              <span>Reference</span>
              <span>{upi.reference}</span>
            </div>
          </div>

          <a href={upi.intentUrl} className="btn btn-outline btn-block mb-16">
            <IconExternal width={15} height={15} />
            Open UPI app
          </a>
          <p className="text-sm text-muted mb-16">
            On a computer? Open any UPI app on your phone and pay the amount above to the UPI ID shown.
            Add the reference in the payment note.
          </p>

          <div className="field">
            <label htmlFor="utr">UPI transaction ID / UTR *</label>
            <input
              id="utr"
              className="input"
              placeholder="e.g. 412345678901"
              required
              value={utr}
              onChange={(e) => setUtr(e.target.value)}
            />
            <span className="hint">Find it under the payment details in your UPI app.</span>
          </div>
        </form>
      )}

      {step === "cash-done" && cashRef && (
        <div>
          <div className="notice">
            <IconCheckCircle />
            <span>
              Pay <strong>{formatCurrency(cashRef.amount)}</strong> at the accounts office and quote this
              reference: <strong>{cashRef.reference}</strong>. It will show as paid once the office confirms it.
            </span>
          </div>
        </div>
      )}
    </Modal>
  );
}

/*
|--------------------------------------------------------------------------
| Page
|--------------------------------------------------------------------------
*/

function MyFees() {
  const toast = useToast();

  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [payTarget, setPayTarget] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [studentRef, setStudentRef] = useState("");

  const load = useCallback(() => {
    return meApi
      .fees()
      .then((res) => {
        setData(res);
        setError(null);
      })
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
    meApi
      .profile()
      .then((p) => setStudentRef(p?.studentId || ""))
      .catch(() => {});
  }, [load]);

  const handleCancel = async () => {
    setCancelling(true);
    try {
      await meApi.cancelPayment(cancelTarget.fee.id, cancelTarget.payment.id);
      toast.success("Payment request cancelled.");
      await load();
      setCancelTarget(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-block">
        <Spinner />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div>
        <PageHeader title="My Fees" />
        <EmptyState
          icon={IconFee}
          title={error?.status === 404 ? "No matching profile found" : "Couldn't load your fees"}
          description={
            error?.status === 404
              ? "We couldn't find a student record linked to your account email. Contact the admin office."
              : error?.message
          }
        />
      </div>
    );
  }

  const { items, summary, paymentOptions } = data;

  return (
    <div>
      <PageHeader title="My Fees" description="Your fees, payments and their status." />

      <div className="stat-grid">
        <StatCard icon={IconFee} label="Total fees" value={formatCurrency(summary.totalAmount)} />
        <StatCard icon={IconCheckCircle} label="Paid" value={formatCurrency(summary.paidAmount)} />
        <StatCard icon={IconAlert} label="Pending" value={formatCurrency(summary.pendingAmount)} />
        <StatCard icon={IconMoney} label="Awaiting verification" value={formatCurrency(summary.awaitingVerification)} />
      </div>

      {!paymentOptions.upi.enabled && items.some((f) => f.pendingAmount > 0) && (
        <div className="notice warn">
          <IconAlert />
          <span>UPI payments aren't available yet. You can still pay in cash at the accounts office.</span>
        </div>
      )}

      {items.length === 0 ? (
        <EmptyState
          icon={IconFee}
          title="No fees assigned yet"
          description="Your fee details will appear here once the admin office assigns them."
        />
      ) : (
        items.map((fee) => {
          const paidPct = fee.totalAmount > 0 ? Math.min((fee.paidAmount / fee.totalAmount) * 100, 100) : 100;

          return (
            <section key={fee.id} className="fee-card glass card">
              <div className="head">
                <div>
                  <h3>{feeTitle(fee)}</h3>
                  <div className="text-sm text-muted">
                    Academic year {fee.feeStructure?.academicYear || "—"}
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <Badge tone={FEE_STATUS_BADGE[fee.status] || "neutral"}>{fee.status}</Badge>
                  {fee.payableNow > 0 && (
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => setPayTarget({ fee })}>
                      <IconMoney width={14} height={14} />
                      Pay
                    </button>
                  )}
                </div>
              </div>

              <div className="fee-figures">
                <div>
                  <div className="k">Total</div>
                  <div className="v">{formatCurrency(fee.totalAmount)}</div>
                </div>
                <div>
                  <div className="k">Paid</div>
                  <div className="v">{formatCurrency(fee.paidAmount)}</div>
                </div>
                <div>
                  <div className="k">Pending</div>
                  <div className="v">{formatCurrency(fee.pendingAmount)}</div>
                </div>
                {fee.awaitingVerification > 0 && (
                  <div>
                    <div className="k">Awaiting verification</div>
                    <div className="v">{formatCurrency(fee.awaitingVerification)}</div>
                  </div>
                )}
              </div>

              <div
                className="progress-track mb-16"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(paidPct)}
                aria-label="Paid so far"
              >
                <div className="progress-fill" style={{ width: `${paidPct}%` }} />
              </div>

              {fee.payments.length > 0 && (
                <div className="table-scroll">
                  <table className="mini-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Mode</th>
                        <th className="num">Amount</th>
                        <th>Reference / UTR</th>
                        <th>Status</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {fee.payments.map((p) => (
                        <tr key={p.id}>
                          <td>{formatDate(p.paymentDate)}</td>
                          <td>{p.paymentMode}</td>
                          <td className="num">{formatCurrency(p.amount)}</td>
                          <td className="text-sm">{p.transactionId || p.reference || "—"}</td>
                          <td>
                            <Badge tone={PAYMENT_STATUS_BADGE[p.status] || "neutral"}>
                              {PAYMENT_STATUS_LABEL[p.status] || p.status}
                            </Badge>
                          </td>
                          <td style={{ textAlign: "right" }}>
                            <div className="row-actions">
                              {p.status === "INITIATED" && paymentOptions.upi.enabled && (
                                <button
                                  type="button"
                                  className="btn btn-outline btn-sm"
                                  onClick={() => setPayTarget({ fee, resume: p })}
                                >
                                  Submit UTR
                                </button>
                              )}
                              {isOpen(p) && (
                                <button
                                  type="button"
                                  className="btn btn-ghost btn-sm"
                                  onClick={() => setCancelTarget({ fee, payment: p })}
                                >
                                  Cancel
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          );
        })
      )}

      {payTarget && (
        <PayModal
          fee={payTarget.fee}
          resume={payTarget.resume}
          paymentOptions={paymentOptions}
          studentRef={studentRef}
          onClose={() => setPayTarget(null)}
          onChanged={load}
        />
      )}

      {cancelTarget && (
        <ConfirmDialog
          title="Cancel payment request"
          message={`Cancel the ${cancelTarget.payment.paymentMode} request for ${formatCurrency(
            cancelTarget.payment.amount
          )}? Don't cancel if you've already paid — the office still needs to verify it.`}
          confirmLabel="Cancel request"
          cancelLabel="Keep it"
          loading={cancelling}
          onConfirm={handleCancel}
          onClose={() => setCancelTarget(null)}
        />
      )}
    </div>
  );
}

export default MyFees;
