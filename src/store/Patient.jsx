import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

// Create Patient Context
const PatientContext = createContext(null);

// Patient Store Provider Component
export const PatientProvider = ({ children }) => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPatientName, setSelectedPatientName] = useState("Jessica Taylor");

  // Fetch patients from API
  const fetchPatients = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const auth = btoa("coalition:skills-test");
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
  }, []);

  // Fetch patients on mount
  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  // Get selected patient object
  const selectedPatient = patients.find((p) => p.name === selectedPatientName) || null;

  // Store value
  const value = {
    // State
    patients,
    loading,
    error,
    selectedPatientName,
    selectedPatient,
    
    // Actions
    setSelectedPatientName,
    fetchPatients,
    refreshPatients: fetchPatients,
  };

  return (
    <PatientContext.Provider value={value}>
      {children}
    </PatientContext.Provider>
  );
};

// Custom hook to use Patient Store
export const usePatientStore = () => {
  const context = useContext(PatientContext);
  
  if (!context) {
    throw new Error('usePatientStore must be used within a PatientProvider');
  }
  
  return context;
};

// Export context for advanced usage
export { PatientContext };

