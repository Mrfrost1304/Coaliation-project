import { useEffect, useState } from "react";
import axios from "axios";

export function usePatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const auth = btoa("coalition:skills-test");

    async function fetchPatients() {
      try {
        const response = await axios.get("https://fedskillstest.coalitiontechnologies.workers.dev", {
          headers: {
            "Authorization": `Basic ${auth}`,
          }
        });

        setPatients(response.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Failed to fetch patient data");
      } finally {
        setLoading(false);
      }
    }

    fetchPatients();
  }, []);

  return { patients, loading, error };
}
