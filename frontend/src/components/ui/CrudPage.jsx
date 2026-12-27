import { useState } from "react";

import PageHeader from "./PageHeader";
import DataTable from "./DataTable";
import Pagination from "./Pagination";
import Modal from "./Modal";
import ConfirmDialog from "./ConfirmDialog";
import FormField from "./FormField";
import { IconPlus, IconSearch, IconEdit, IconTrash } from "./Icons";
import usePaginatedResource from "../../hooks/usePaginatedResource";
import { useToast } from "../../context/ToastContext";
import getId from "../../utils/getId";

function singular(label) {
  if (label.endsWith("ies")) return `${label.slice(0, -3)}y`;
  if (label.endsWith("s") && !label.endsWith("us")) return label.slice(0, -1);
  return label;
}

function buildInitialForm(fields, item) {
  const values = {};

  fields.forEach((field) => {
    if (!item) {
      values[field.name] = field.defaultValue ?? "";
      return;
    }

    const raw = item[field.name];

    if (field.type === "date") {
      values[field.name] = raw ? new Date(raw).toISOString().slice(0, 10) : "";
    } else if (raw && typeof raw === "object") {
      values[field.name] = getId(raw);
    } else {
      values[field.name] = raw ?? field.defaultValue ?? "";
    }
  });

  return values;
}

function buildPayload(fields, values) {
  const payload = {};

  fields.forEach((field) => {
    const value = values[field.name];

    if (value === "" || value === undefined || value === null) return;

    payload[field.name] = field.type === "number" ? Number(value) : value;
  });

  return payload;
}

function CrudPage({
  title,
  description,
  api,
  fields,
  columns,
  emptyTitle = "No records yet",
  emptyDescription,
  searchPlaceholder = "Search…",
  searchable = true,
  filterFields = [],
  readOnly = false,
  toolbarActions,
}) {
  const toast = useToast();
  const resource = usePaginatedResource(api, { searchable });

  // `fields` may be a function of the current form values (dependent selects)
  const resolveFields = (values) =>
    typeof fields === "function" ? fields(values || {}) : fields;

  const [modal, setModal] = useState(null);
  const [formValues, setFormValues] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const label = singular(title);
  const rows = resource.items.map((item) => ({ ...item, id: getId(item) }));

  const openCreate = () => {
    setFormValues(buildInitialForm(resolveFields({}), null));
    setFieldErrors({});
    setModal("create");
  };

  const openEdit = (row) => {
    setFormValues(buildInitialForm(resolveFields(row), row));
    setFieldErrors({});
    setModal({ item: row });
  };

  const closeModal = () => setModal(null);

  const handleFieldChange = (name, value) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleFilterChange = (name, value) => {
    resource.setFilters((prev) => {
      const next = { ...prev };
      if (value) next[name] = value;
      else delete next[name];
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFieldErrors({});

    const payload = buildPayload(resolveFields(formValues), formValues);

    try {
      if (modal === "create") {
        await api.create(payload);
        toast.success(`${label} created.`);
      } else {
        await api.update(modal.item.id, payload);
        toast.success(`${label} updated.`);
      }

      resource.refetch();
      closeModal();
    } catch (err) {
      if (err.fieldErrors && Object.keys(err.fieldErrors).length) {
        setFieldErrors(err.fieldErrors);
      }
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);

    try {
      await api.remove(deleteTarget.id);
      toast.success(`${label} deleted.`);
      resource.refetch();
      setDeleteTarget(null);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setDeleting(false);
    }
  };

  const tableColumns = readOnly
    ? columns
    : [
        ...columns,
        {
          key: "__actions",
          header: "",
          align: "right",
          render: (row) => (
            <div className="row-actions">
              <button
                type="button"
                className="btn btn-ghost btn-sm btn-icon"
                onClick={() => openEdit(row)}
                aria-label="Edit"
              >
                <IconEdit width={14} height={14} />
              </button>
              <button
                type="button"
                className="btn btn-danger btn-sm btn-icon"
                onClick={() => setDeleteTarget(row)}
                aria-label="Delete"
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
        title={title}
        description={description}
        actions={
          !readOnly && (
            <button type="button" className="btn btn-primary" onClick={openCreate}>
              <IconPlus width={15} height={15} />
              Add {label}
            </button>
          )
        }
      />

      <div className="toolbar">
        {searchable && (
          <div className="searchbar">
            <IconSearch />
            <input
              className="input"
              placeholder={searchPlaceholder}
              value={resource.search}
              onChange={(e) => resource.setSearch(e.target.value)}
            />
          </div>
        )}

        {filterFields.map((f) => (
          <select
            key={f.name}
            className="input"
            style={{ maxWidth: 190 }}
            value={resource.filters[f.name] || ""}
            onChange={(e) => handleFilterChange(f.name, e.target.value)}
          >
            <option value="">{f.label}</option>
            {f.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ))}

        {toolbarActions}
      </div>

      <DataTable
        columns={tableColumns}
        rows={rows}
        loading={resource.loading}
        emptyTitle={emptyTitle}
        emptyDescription={emptyDescription}
      />

      <Pagination
        page={resource.pagination.page}
        totalPages={resource.pagination.totalPages}
        total={resource.pagination.total}
        limit={resource.pagination.limit}
        onPageChange={resource.setPage}
      />

      {modal && (
        <Modal
          title={modal === "create" ? `Add ${label}` : `Edit ${label}`}
          onClose={closeModal}
          footer={
            <>
              <button type="button" className="btn btn-ghost" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" form="crud-form" className="btn btn-primary" disabled={saving}>
                {saving ? "Saving…" : "Save"}
              </button>
            </>
          }
        >
          <form id="crud-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              {resolveFields(formValues).map((field) => (
                <FormField
                  key={field.name}
                  field={field}
                  value={formValues[field.name]}
                  onChange={handleFieldChange}
                  error={fieldErrors[field.name]}
                />
              ))}
            </div>
          </form>
        </Modal>
      )}

      {deleteTarget && (
        <ConfirmDialog
          title={`Delete ${label}`}
          message={`This will permanently remove this ${label.toLowerCase()}. This action cannot be undone.`}
          loading={deleting}
          onConfirm={handleDelete}
          onClose={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}

export default CrudPage;
