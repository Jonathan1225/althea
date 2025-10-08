// Archivo: app/register-patient.tsx
import PatientRegisterScreen from '../src/screens/auth/PatientRegisterScreen';

// Este archivo simplemente le dice a Expo Router:
// "Cuando alguien vaya a la URL /register-patient, muestra el componente PatientRegisterScreen".
export default function RegisterPatientPage() {
  return <PatientRegisterScreen />;
}