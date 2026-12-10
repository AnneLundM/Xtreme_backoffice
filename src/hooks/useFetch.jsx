import { useEffect, useState } from "react";
import { serverPath } from "../settings";

export const useFetch = (endpoint) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setError("");
      try {
        const response = await fetch(`${serverPath}/${endpoint}`);

        if (!response.ok) {
          throw new Error(`Fejl: ${response.status}`);
        }

        const result = await response.json();

        setData(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, error, loading };
};
