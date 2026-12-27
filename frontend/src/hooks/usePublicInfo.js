import { useEffect, useState } from "react";

import { publicApi } from "../api/public.api";

// Institution details + aggregate counts, fetched once per page load
let cache = null;

export function usePublicInfo() {
  const [info, setInfo] = useState(cache);
  const [loading, setLoading] = useState(!cache);

  useEffect(() => {
    if (cache) return undefined;

    let alive = true;

    publicApi
      .info()
      .then((data) => {
        cache = data;
        if (alive) setInfo(data);
      })
      .catch(() => alive && setInfo(null))
      .finally(() => alive && setLoading(false));

    return () => {
      alive = false;
    };
  }, []);

  return { info, loading };
}

export default usePublicInfo;
