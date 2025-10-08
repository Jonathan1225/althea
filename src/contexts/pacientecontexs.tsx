import React, { createContext, useState, useEffect, useContext } from 'react';
import { getPatientData, PatientData } from '@/src/services/pacientes';

// Tipo del contexto
interface PatientContextType {
  patient: PatientData | null;
  loading: boolean;
  error: string | null;
}

// Crear el contexto
const PatientContext = createContext<PatientContextType>({
  patient: null,
  loading: true,
  error: null,
});

// Provider del contexto
export const PatientProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [patient, setPatient] = useState<PatientData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const data = await getPatientData('123'); // ID de ejemplo
        setPatient(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPatient();
  }, []);

  return (
    <PatientContext.Provider value={{ patient, loading, error }}>
      {children}
    </PatientContext.Provider>
  );
};

// Hook para usar el contexto
export const usePatient = () => useContext(PatientContext);
