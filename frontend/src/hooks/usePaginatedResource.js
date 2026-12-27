import { useCallback, useEffect, useState } from "react";

export function usePaginatedResource(api, { limit = 10, searchable = true } = {}) {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit, totalPages: 1 });
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(true);
  const [reloadTick, setReloadTick] = useState(0);

  const refetch = useCallback(() => setReloadTick((t) => t + 1), []);

  useEffect(() => {
    let alive = true;
    setLoading(true);

    const params = { page, limit, ...filters };
    if (searchable && search) params.search = search;

    api
      .list(params)
      .then((res) => {
        if (!alive) return;
        setItems(res?.items || []);
        setPagination(
          res?.pagination || { total: (res?.items || []).length, page, limit, totalPages: 1 }
        );
      })
      .catch(() => {
        if (alive) {
          setItems([]);
          setPagination({ total: 0, page: 1, limit, totalPages: 1 });
        }
      })
      .finally(() => alive && setLoading(false));

    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api, page, limit, search, JSON.stringify(filters), reloadTick]);

  useEffect(() => {
    setPage(1);
  }, [search, JSON.stringify(filters)]);

  return {
    items,
    pagination,
    loading,
    page,
    setPage,
    search,
    setSearch,
    filters,
    setFilters,
    refetch,
  };
}

export default usePaginatedResource;
