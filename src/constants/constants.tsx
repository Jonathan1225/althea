import { Category } from '@/src/constants/types';
import {
  ChartBarIcon,
  BloodPressureIcon,
  GlucoseIcon,
  ThermometerIcon,
  OxygenIcon,
  HeartRateIcon,
  ScaleIcon,
  NoteIcon,
  SymptomIcon, Surgery,
  Alergia,Cronicas, Historial,Vacuna
} from '@/src/components/Icons';


export const CATEGORIES: Category[] = [
  { key: 'alergias', title: 'Alergias', icon: Alergia, color: '#fff' },
  { key: 'cronicas', title: 'Enfermedades crónicas', icon: Cronicas, color: '#fff' },
  { key: 'cirugias', title: 'Cirugías previas', icon: Surgery, color: '#030303ff' },
  { key: 'familiar', title: 'Historial familiar', icon: Historial, color: '#fff' },
  { key: 'vacunas', title: 'Vacunas', icon: Vacuna, color: '#fff' },
  { key: 'analiticas', title: 'Analíticas y parámetros', icon: ChartBarIcon, color: '#60a5fa' },
  { key: 'tension', title: 'Tensión arterial', icon: BloodPressureIcon, color: '#f87171' },
  { key: 'glucemia', title: 'Glucemia', icon: GlucoseIcon, color: '#fb923c' },
  { key: 'temperatura', title: 'Temperatura', icon: ThermometerIcon, color: '#14b8a6' },
  { key: 'oxigeno', title: 'Saturación de oxígeno', icon: OxygenIcon, color: '#22d3ee' },
  { key: 'frecuencia', title: 'Frecuencia cardíaca', icon: HeartRateIcon, color: '#f43f5e' },
  { key: 'imc', title: 'Peso, talla e IMC', icon: ScaleIcon, color: '#4ade80' },
  { key: 'notas', title: 'Notas', icon: NoteIcon, color: '#facc15' },
  { key: 'sintomas', title: 'Síntomas', icon: SymptomIcon, color: '#a855f7' },
];
