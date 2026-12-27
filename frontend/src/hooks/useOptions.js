import { useEffect, useState } from "react";

import { getId } from "../utils/getId.js";

export function useOptions(api, mapLabel, params = { limit: 500 }) {
  const [options, setOptions] = useState([]);
  const [raw, setRaw] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);

    api
      .list(params)
      .then((res) => {
        if (!alive) return;
        const items = res?.items || [];
        setRaw(items);
        setOptions(items.map((item) => ({ value: getId(item), label: mapLabel(item) })));
      })
      .catch(() => {
        if (alive) {
          setOptions([]);
          setRaw([]);
        }
      })
      .finally(() => alive && setLoading(false));

    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api]);

  return { options, raw, loading };
}

export default useOptions;
