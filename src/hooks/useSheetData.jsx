import { useState, useEffect } from "react";
import { fetchSheet } from "../lib/fetchSheet";

export function useSheetData(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;
    setLoading(true);
    fetchSheet(url)
      .then((rows) => { setData(rows); setLoading(false); })
      .catch((err) => { setError(err); setLoading(false); });
  }, [url]);

  return { data, loading, error };
}