// --- MODO DEPURACIÓN ---
const DEBUG_MODE = true;

// --- LOGGER CENTRALIZADO (MÁS INTELIGENTE) ---
const apiLogger = (title: string, data: any) => {
  if (DEBUG_MODE) {
    console.log(`--- 🐾 [API DEBUGGER]: ${title} 🐾 ---`);
    if (data instanceof Error) {
      // Si es un objeto de Error, lo mostramos de forma detallada
      console.log(`- Error Name: ${data.name}`);
      console.log(`- Error Message: ${data.message}`);
    } else {
      console.log(JSON.stringify(data, null, 2));
    }
    console.log("-----------------------------------------");
  }
};

// --- Interfaces ---
interface PatientRegistrationData {
  curp: string;
  email: string;
  password: string;
}
interface DoctorRegistrationData {
  cedula: string;
  email: string;
  password: string;
}
interface VerificationData {
  userId: string;
  code: string;
}
interface RegistrationApiResponse {
  message: string;
  usuario_id: number;
  email: string;
}
interface VerificationApiResponse {
  message: string;
}

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL;

console.log('Valor de API_BASE_URL cargado:', API_BASE_URL);

export const registerPatient = async (data: PatientRegistrationData): Promise<RegistrationApiResponse> => {
  const endpoint = '/registro/'; 
  apiLogger(`Enviando petición a: ${endpoint}`, data);
  
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    
    // Logueamos el status ANTES de intentar leer el JSON
    apiLogger(`Respuesta (status) recibida de: ${endpoint}`, {
      status: response.status,
      statusText: response.statusText,
      ok: response.ok,
    });
    
    const result = await response.json();
    apiLogger(`Respuesta (body) recibida de: ${endpoint}`, result);
    
    if (!response.ok) { throw new Error(result.message || 'Error en el registro de paciente.'); }
    return result;
  } catch (error) {
    apiLogger(`❌ ERROR en: ${endpoint}`, error);
    if (error instanceof TypeError && error.message.includes('Network request failed')) {
      throw new Error('Error de red. No se pudo conectar con el servidor.');
    }
    if (error instanceof Error) { throw error; }
    throw new Error('Ocurrió un error inesperado.');
  }
};

export const registerDoctor = async (data: DoctorRegistrationData): Promise<RegistrationApiResponse> => {
  const endpoint = '/api/auth/registro/doctor';
  apiLogger(`Enviando petición a: ${endpoint}`, data);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    apiLogger(`Respuesta (status) recibida de: ${endpoint}`, { status: response.status, statusText: response.statusText, ok: response.ok });
    const result = await response.json();
    apiLogger(`Respuesta (body) recibida de: ${endpoint}`, result);

    if (!response.ok) {
      throw new Error(result.message || 'Error en el registro de doctor.');
    }
    return result;
  } catch (error) {
    apiLogger(`❌ ERROR en: ${endpoint}`, error);
    if (error instanceof TypeError && error.message.includes('Network request failed')) {
      throw new Error('Error de red. No se pudo conectar con el servidor.');
    }
    if (error instanceof Error) { throw error; }
    throw new Error('Ocurrió un error inesperado.');
  }
};

export const verifyCode = async (data: VerificationData): Promise<VerificationApiResponse> => {
  const endpoint = '/verificar-correo/';
  apiLogger(`Enviando petición a: ${endpoint}`, data);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    apiLogger(`Respuesta (status) recibida de: ${endpoint}`, { status: response.status, statusText: response.statusText, ok: response.ok });
    const result = await response.json();
    apiLogger(`Respuesta (body) recibida de: ${endpoint}`, result);

    if (!response.ok) {
      throw new Error(result.message || 'Error al verificar el código.');
    }
    return result;
  } catch (error) {
    apiLogger(`❌ ERROR en: ${endpoint}`, error);
    if (error instanceof TypeError && error.message.includes('Network request failed')) {
      throw new Error('Error de red. No se pudo conectar con el servidor.');
    }
    if (error instanceof Error) { throw error; }
    throw new Error('Ocurrió un error inesperado.');
  }
};