import { useEffect, useState } from "react";

export function usePatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const auth = btoa("coalition:skills-test");

    async function fetchPatients() {
      try {
        const res = await fetch("https://fedskillstest.coalitiontechnologies.workers.dev", {
          headers: {
            "Authorization": `Basic ${auth}`,
          }
        });

        if (!res.ok) throw new Error("Failed to fetch patient data");

        const data = await res.json();
        setPatients(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPatients();
  }, []);

  return { patients, loading, error };
}
