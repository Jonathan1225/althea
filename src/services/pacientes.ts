// app/api/patient.ts

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;

// --- Tipos ---
export interface PatientData {
  nombreCompleto: string;
  edad: number;
  genero: string;
  salud: {
    alergias: { nombre: string }[];
    enfermedadesCronicas: { nombre: string; fechaDiagnostico: string }[];
    cirugiasPrevias: { nombre: string; fecha: string }[];
    historialFamiliar: { condicion: string; familiar: string }[];
    vacunas: { nombre: string; fechaAplicacion: string }[];
  };
  estiloDeVida: {
    realizaEjercicio: boolean;
    practicaDeporte: {
      practica: boolean;
      cual: string;
      frecuencia: string;
      tiempoDedicado: string;
    };
  };
}

// --- GET ---
export const getPatientData = async (patientId: string): Promise<PatientData> => {
  const endpoint = `/api/pacientes/${patientId}/`;
  

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

   

    const result = await response.json();
   

    if (!response.ok) {
      throw new Error(result.message || 'Error al obtener los datos del paciente.');
    }

    return result as PatientData;
  } catch (error) {
  
    throw new Error('Error al conectar con el servidor.');
  }
};