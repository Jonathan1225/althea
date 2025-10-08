// Archivo: src/services/patientProfileService.ts

// Esta interfaz describe la forma completa del objeto que enviaremos.
export interface PatientProfileData {
  userId: number;
  datosPersonales: {
    nombre: string; apellidos: string; curp: string; fechaNacimiento: string; genero: string;
    numeroTelefono: string; domicilio: string; ciudad: string; estado: string; codigoPostal: string;
  };
  estiloDeVida: {
    realizaEjercicio: boolean; practicaDeporte: { practica: boolean; cual: string | null; frecuencia: string | null; tiempoDedicado: string | null; };
    duermeDuranteDia: { duerme: boolean; horas: number | null; };
    habitosAlimenticios: {
      desayuna: boolean; tomaCafe: { toma: boolean; tazasAlDia: number | null; }; tomaRefresco: boolean;
      dieta: { siguedieta: boolean; informaciondieta: string | null; };
      numeroComidasAlDia: number | null; horariosComidas: string | null;
    };
    alcoholismo: { consumeAlcohol: { consume: boolean; edadInicio: number | null; copasAlDia: number | null; }; esExAlcoholico: { esExAlcoholico: boolean; edadDejo: number | null; }; };
    tabaquismo: { fuma: { fumaActualmente: boolean; edadInicio: number | null; cigarrosAlDia: number | null; }; esExFumador: { esExfumador: boolean; edadDejo: number | null; }; };
    consumoDrogas: { consumeDrogas: { consume: boolean; edadInicio: number | null; tipoDroga: string | null; }; esExAdicto: { esExAdicto: boolean; edadInicioConsumo: number | null; edadDejoConsumir: number | null; drogasConsumidas: string | null; }; };
    trabajo: { autonomiaTrabajo: string | null; turnoTrabajo: string | null; diasLaboralesSemana: number | null; };
    pasatiemposEstadocivil: { pasatiempos: string | null; estadoCivil: string | null; };
  };
  antecedentesMedicos: {
    alergias: { alergias: boolean; nombre: string | null; };
    enfermedadesCronicas: Array<{ nombre: string; fechaDiagnostico: string; }>;
    cirugiasPrevias: Array<{ nombre: string; fecha: string; }>;
    historialFamiliar: Array<{ condicion: string; familiar: string; }>;
    vacunas: Array<{ nombre: string; fechaAplicacion: string; }>;
  };
}

interface ProfileApiResponse {
  success: boolean;
  message: string;
}
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export const submitPatientProfile = async (data: PatientProfileData): Promise<ProfileApiResponse> => {
  const endpoint = '/api/onboarding/patient-profile'; // Endpoint de ejemplo
  console.log('Enviando datos de perfil:', JSON.stringify(data, null, 2));
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || 'Error al completar el perfil.');
    }
    return result;
  } catch (error) {
    if (error instanceof Error) { throw error; }
    throw new Error('No se pudo conectar con el servidor.');
  }
};
