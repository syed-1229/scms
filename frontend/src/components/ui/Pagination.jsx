import { IconChevronLeft, IconChevronRight } from "./Icons";

function Pagination({ page, totalPages, total, limit, onPageChange }) {
  if (!total) return null;

  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div className="pagination">
      <span>
        Showing {from}-{to} of {total}
      </span>
      <div className="controls">
        <button
          type="button"
          className="btn btn-ghost btn-sm btn-icon"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
        >
          <IconChevronLeft width={14} height={14} />
        </button>
        <span style={{ padding: "6px 10px" }}>
          Page {page} of {totalPages || 1}
        </span>
        <button
          type="button"
          className="btn btn-ghost btn-sm btn-icon"
          disabled={page >= (totalPages || 1)}
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
        >
          <IconChevronRight width={14} height={14} />
        </button>
      </div>
    </div>
  );
}

export default Pagination;
