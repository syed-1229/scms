import { useState } from "react";

import PageHeader from "../../components/ui/PageHeader";
import Pagination from "../../components/ui/Pagination";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import Spinner from "../../components/ui/Spinner";
import EmptyState from "../../components/ui/EmptyState";
import { IconEdit, IconMegaphone, IconPlus, IconTrash } from "../../components/ui/Icons";
import { announcementsApi } from "../../api/entities";
import usePaginatedResource from "../../hooks/usePaginatedResource";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { ROLES } from "../../constants";
import { authorLabel, formatDate, toDateInput } from "../../utils/format";

const emptyForm = { title: "", content: "", announcementDate: "" };

function AnnouncementsPage() {
  const { user } = useAuth();
  const toast = useToast();
  const canPost = user.role === ROLES.FACULTY || user.role === ROLES.ADMIN;

  const resource = usePaginatedResource(announcementsApi, { searchable: false });
  const showingMine = resource.filters.mine === "true";

  const [modalMode, setModalMode] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [fieldErrors, setFieldErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const openCreate = () => {
    setForm({ ...emptyForm, announcementDate: toDateInput(new Date()) });
    setFieldErrors({});
    setEditingId(null);
    setModalMode("create");
  };

  const openEdit = (item) => {
    setForm({
      title: item.title,
      content: item.content,
      announcementDate: toDateInput(item.announcementDate),
    });
    setFieldErrors({});
    setEditingId(item.id);
    setModalMode("edit");
  };

  const closeModal = () => setModalMode(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFieldErrors({});

    try {
      if (modalMode === "create") {
        await announcementsApi.create(form);
        toast.success("Announcement published.");
      } else {
        await announcementsApi.update(editingId, form);
        toast.success("Announcement updated.");
      }
      resource.refetch();
      closeModal();
    } catch (err) {
      setFieldErrors(err.fieldErrors || {});
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await announcementsApi.remove(deleteTarget.id);
      toast.success("Announcement deleted.");
      resource.refetch();
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  const setMine = (mine) =>
    resource.setFilters((prev) => {
      const next = { ...prev };
      if (mine) next.mine = "true";
      else delete next.mine;
      return next;
    });

  return (
    <div>
      <PageHeader
        title="Announcements"
        description={
          canPost
            ? "Publish notices for students and manage your posts."
            : "Notices from your faculty and the admin office."
        }
        actions={
          canPost && (
            <button type="button" className="btn btn-primary" onClick={openCreate}>
              <IconPlus width={15} height={15} />
              New Announcement
            </button>
          )
        }
      />

      {canPost && (
        <div className="tab-row">
          <button
            type="button"
            className={`tab-btn${showingMine ? "" : " active"}`}
            onClick={() => setMine(false)}
          >
            All announcements
          </button>
          <button
            type="button"
            className={`tab-btn${showingMine ? " active" : ""}`}
            onClick={() => setMine(true)}
          >
            My posts
          </button>
        </div>
      )}

      {resource.loading ? (
        <div className="loading-block">
          <Spinner />
        </div>
      ) : resource.items.length === 0 ? (
        <EmptyState
          icon={IconMegaphone}
          title={showingMine ? "You haven't posted anything yet" : "No announcements yet"}
          description={
            canPost
              ? "Use “New Announcement” to publish a notice for students."
              : "New notices from your faculty will appear here."
          }
        />
      ) : (
        <div className="announcement-list">
          {resource.items.map((item) => (
            <article key={item.id} className="announcement-card glass card">
              <div className="head">
                <div>
                  <h3>{item.title}</h3>
                  <div className="announcement-meta">
                    {formatDate(item.announcementDate)} · {authorLabel(item)}
                  </div>
                </div>
                {item.canManage && (
                  <div className="row-actions">
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm btn-icon"
                      onClick={() => openEdit(item)}
                      aria-label="Edit announcement"
                    >
                      <IconEdit width={14} height={14} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm btn-icon"
                      onClick={() => setDeleteTarget(item)}
                      aria-label="Delete announcement"
                    >
                      <IconTrash width={14} height={14} />
                    </button>
                  </div>
                )}
              </div>
              <p className="announcement-body">{item.content}</p>
            </article>
          ))}
        </div>
      )}

      <Pagination
        page={resource.pagination.page}
        totalPages={resource.pagination.totalPages}
        total={resource.pagination.total}
        limit={resource.pagination.limit}
        onPageChange={resource.setPage}
      />

      {modalMode && (
        <Modal
          title={modalMode === "create" ? "New Announcement" : "Edit Announcement"}
          onClose={closeModal}
          footer={
            <>
              <button type="button" className="btn btn-ghost" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" form="announcement-form" className="btn btn-primary" disabled={saving}>
                {saving ? "Saving…" : modalMode === "create" ? "Publish" : "Save"}
              </button>
            </>
          }
        >
          <form id="announcement-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="ann-title">Title *</label>
              <input
                id="ann-title"
                className="input"
                required
                maxLength={150}
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              />
              {fieldErrors.title && <span className="error">{fieldErrors.title}</span>}
            </div>
            <div className="field">
              <label htmlFor="ann-date">Date</label>
              <input
                id="ann-date"
                type="date"
                className="input"
                value={form.announcementDate}
                onChange={(e) => setForm((p) => ({ ...p, announcementDate: e.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="ann-content">Content *</label>
              <textarea
                id="ann-content"
                className="input"
                required
                rows={7}
                maxLength={5000}
                value={form.content}
                onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
              />
              {fieldErrors.content && <span className="error">{fieldErrors.content}</span>}
            </div>
          </form>
        </Modal>
      )}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete announcement"
          message={`“${deleteTarget.title}” will be removed for everyone.`}
          loading={deleting}
          onConfirm={handleDelete}
          onClose={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}

export default AnnouncementsPage;
