// CompletePatientProfileScreen.tsx
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import DatePickerInput from '../../components/DatePickerInput';
import GenderSelector from '../../components/GenderSelector';
import StyledButton from '../../components/StyledButton';
import StyledInput from '../../components/StyledInput';
import SwitchRow from '../../components/SwitchRow';
import { Colors } from '../../constants/theme';
import { PatientProfileData, submitPatientProfile } from '../../services/patientProfileService';

const TOTAL_STEPS = 3;

// ===== Opciones sin "Prefiero no decir" =====
const AUTONOMIA_TRABAJO_OPTS = ['Ninguna', 'Parcial', 'Completa'] as const;
const TURNO_TRABAJO_OPTS = ['Matutino', 'Vespertino', 'Nocturno', 'Mixto'] as const;
const ESTADO_CIVIL_OPTS = ['Soltero(a)', 'Casado(a)', 'Unión libre', 'Divorciado(a)', 'Viudo(a)'] as const;

// ===== Chips reutilizables =====
const Chip = ({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) => (
  <TouchableOpacity onPress={onPress} style={[styles.chip, selected && styles.chipSelected]}>
    <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{label}</Text>
  </TouchableOpacity>
);

const ChipGroup = ({
  options,
  value,
  onChange,
}: {
  options: readonly string[];
  value: string | null;
  onChange: (val: string) => void;
}) => (
  <View style={styles.chipGroup}>
    {options.map((opt) => (
      <Chip key={opt} label={opt} selected={value === opt} onPress={() => onChange(opt)} />
    ))}
  </View>
);

// ===== Stepper numérico simple =====
const NumberStepper = ({
  value,
  onChange,
  min = 1,
  max = 7,
}: {
  value: number | null;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
}) => (
  <View style={styles.stepper}>
    <TouchableOpacity onPress={() => onChange(Math.max(min, (value ?? min) - 1))} style={styles.stepperBtn}>
      <Ionicons name="remove-outline" size={20} color={Colors.light.text} />
    </TouchableOpacity>
    <Text style={styles.stepperValue}>{value ?? min}</Text>
    <TouchableOpacity onPress={() => onChange(Math.min(max, (value ?? min) + 1))} style={styles.stepperBtn}>
      <Ionicons name="add-outline" size={20} color={Colors.light.text} />
    </TouchableOpacity>
  </View>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View style={styles.sectionContainer}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

// Estado inicial
const initialProfileData: Omit<PatientProfileData, 'userId'> = {
  datosPersonales: {
    nombre: '',
    apellidos: '',
    curp: '',
    fechaNacimiento: '',
    genero: '',
    numeroTelefono: '',
    domicilio: '',
    ciudad: '',
    estado: '',
    codigoPostal: '',
  },
  estiloDeVida: {
    realizaEjercicio: false,
    practicaDeporte: { practica: false, cual: null, frecuencia: null, tiempoDedicado: null },
    duermeDuranteDia: { duerme: false, horas: null },
    habitosAlimenticios: {
      desayuna: true,
      tomaCafe: { toma: false, tazasAlDia: null },
      tomaRefresco: false,
      dieta: { siguedieta: false, informaciondieta: null },
      numeroComidasAlDia: 3,
      horariosComidas: null,
    },
    alcoholismo: {
      consumeAlcohol: { consume: false, edadInicio: null, copasAlDia: null },
      esExAlcoholico: { esExAlcoholico: false, edadDejo: null },
    },
    tabaquismo: {
      fuma: { fumaActualmente: false, edadInicio: null, cigarrosAlDia: null },
      esExFumador: { esExfumador: false, edadDejo: null },
    },
    consumoDrogas: {
      consumeDrogas: { consume: false, edadInicio: null, tipoDroga: null },
      esExAdicto: { esExAdicto: false, edadInicioConsumo: null, edadDejoConsumir: null, drogasConsumidas: null },
    },
    trabajo: { autonomiaTrabajo: null, turnoTrabajo: null, diasLaboralesSemana: 6 },
    pasatiemposEstadocivil: { pasatiempos: null, estadoCivil: null },
  },
  antecedentesMedicos: { alergias: { alergias: false, nombre: null }, enfermedadesCronicas: [], cirugiasPrevias: [], historialFamiliar: [], vacunas: [] },
};

// Sanitización
const sanitizeData = (data: Omit<PatientProfileData, 'userId'>): Omit<PatientProfileData, 'userId'> => {
  const sanitized = JSON.parse(JSON.stringify(data));
  const recursivelySanitize = (obj: Record<string, any>) => {
    Object.keys(obj).forEach((key) => {
      if (obj[key] === '') obj[key] = null;
      if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
        recursivelySanitize(obj[key]);
      }
    });
  };
  recursivelySanitize(sanitized);
  return sanitized;
};

export default function CompletePatientProfileScreen() {
  const router = useRouter();
  const { userId } = useLocalSearchParams<{ userId: string }>();

  const [step, setStep] = useState(1);
  const [profileData, setProfileData] = useState(initialProfileData);
  const [loading, setLoading] = useState(false);

  // ===== Validaciones =====
  const validateStep1 = () => {
    const d = profileData.datosPersonales;
    if (!d.nombre?.trim() || !d.apellidos?.trim()) return 'Nombre y apellidos son obligatorios.';
    return null;
  };

  const validateStep2 = () => {
    const d = profileData.estiloDeVida;

    // Actividad física
    if (d.realizaEjercicio && d.practicaDeporte.practica) {
      if (!d.practicaDeporte.cual?.trim()) return 'Indica el deporte que practicas.';
      if (!d.practicaDeporte.frecuencia?.trim()) return 'Indica la frecuencia del deporte.';
      if (!d.practicaDeporte.tiempoDedicado?.trim()) return 'Indica el tiempo dedicado al deporte.';
    }

    // Sueño diurno
    if (d.duermeDuranteDia.duerme && (d.duermeDuranteDia.horas === null || d.duermeDuranteDia.horas === undefined))
      return 'Indica horas aproximadas de sueño diurno.';

    // Hábitos alimenticios (todos obligatorios en este paso)
    if (typeof d.habitosAlimenticios.desayuna !== 'boolean') return 'Indica si sueles desayunar.';
    if (typeof d.habitosAlimenticios.tomaCafe.toma !== 'boolean') return 'Indica si tomas café.';
    if (d.habitosAlimenticios.tomaCafe.toma && (d.habitosAlimenticios.tomaCafe.tazasAlDia ?? null) === null)
      return 'Indica tazas de café al día.';
    if (typeof d.habitosAlimenticios.tomaRefresco !== 'boolean') return 'Indica si tomas refresco.';
    if (typeof d.habitosAlimenticios.dieta.siguedieta !== 'boolean') return 'Indica si sigues una dieta.';
    if (d.habitosAlimenticios.dieta.siguedieta && !d.habitosAlimenticios.dieta.informaciondieta?.trim())
      return 'Especifica el tipo de dieta.';
    if ((d.habitosAlimenticios.numeroComidasAlDia ?? null) === null) return 'Indica número de comidas al día.';
    if (!d.habitosAlimenticios.horariosComidas?.trim()) return 'Indica horarios de comidas.';

    // Alcoholismo (si consume → subcampos obligatorios)
    if (d.alcoholismo.consumeAlcohol.consume) {
      if ((d.alcoholismo.consumeAlcohol.edadInicio ?? null) === null) return 'Edad de inicio (alcohol) es obligatoria.';
      if ((d.alcoholismo.consumeAlcohol.copasAlDia ?? null) === null) return 'Copas al día es obligatorio.';
    }
    if (d.alcoholismo.esExAlcoholico.esExAlcoholico && (d.alcoholismo.esExAlcoholico.edadDejo ?? null) === null)
      return 'Edad en que dejó de beber es obligatoria.';

    // Tabaquismo (si fuma → subcampos obligatorios)
    if (d.tabaquismo.fuma.fumaActualmente) {
      if ((d.tabaquismo.fuma.edadInicio ?? null) === null) return 'Edad de inicio (tabaco) es obligatoria.';
      if ((d.tabaquismo.fuma.cigarrosAlDia ?? null) === null) return 'Cigarros al día es obligatorio.';
    }
    if (d.tabaquismo.esExFumador.esExfumador && (d.tabaquismo.esExFumador.edadDejo ?? null) === null)
      return 'Edad en que dejó de fumar es obligatoria.';

    // Drogas (si consume → subcampos obligatorios)
    if (d.consumoDrogas.consumeDrogas.consume) {
      if ((d.consumoDrogas.consumeDrogas.edadInicio ?? null) === null) return 'Edad de inicio (drogas) es obligatoria.';
      if (!d.consumoDrogas.consumeDrogas.tipoDroga?.trim()) return 'Tipo de droga es obligatorio.';
    }
    if (d.consumoDrogas.esExAdicto.esExAdicto) {
      if ((d.consumoDrogas.esExAdicto.edadInicioConsumo ?? null) === null) return 'Edad de inicio de consumo es obligatoria.';
      if ((d.consumoDrogas.esExAdicto.edadDejoConsumir ?? null) === null) return 'Edad en que dejó de consumir es obligatoria.';
      if (!d.consumoDrogas.esExAdicto.drogasConsumidas?.trim()) return 'Drogas consumidas es obligatorio.';
    }

    // Trabajo (obligatorios)
    if (!d.trabajo.autonomiaTrabajo) return 'Selecciona autonomía en el trabajo.';
    if (!d.trabajo.turnoTrabajo) return 'Selecciona turno de trabajo.';
    if ((d.trabajo.diasLaboralesSemana ?? null) === null) return 'Indica días laborales por semana.';

    // Estado civil obligatorio, pasatiempos opcional
    if (!d.pasatiemposEstadocivil.estadoCivil) return 'Selecciona estado civil.';

    return null;
  };

  const handleNext = () => {
    if (step === 1) {
      const err = validateStep1();
      if (err) {
        Alert.alert('Faltan datos', err);
        return;
      }
    }
    if (step === 2) {
      const err = validateStep2();
      if (err) {
        Alert.alert('Datos requeridos', err);
        return;
      }
    }
    setStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  };

  const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleSubmit = async () => {
    const err1 = validateStep1();
    if (err1) {
      Alert.alert('Faltan datos', err1, [{ text: 'OK', onPress: () => setStep(1) }]);
      return;
    }
    const err2 = validateStep2();
    if (err2) {
      Alert.alert('Datos requeridos', err2, [{ text: 'OK', onPress: () => setStep(2) }]);
      return;
    }

    setLoading(true);
    try {
      const sanitized = sanitizeData(profileData);
      const finalData = { userId: parseInt(userId), ...sanitized };
      const result = await submitPatientProfile(finalData);
      Alert.alert('¡Perfil Completado!', result.message);
      router.replace('/');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  // ===== Paso 1: Datos personales =====
  const renderPersonalDataStep = () => {
    const data = profileData.datosPersonales;
    const setData = (d: typeof data) => setProfileData((p) => ({ ...p, datosPersonales: d }));
    const handleChange = (field: keyof typeof data, value: string) => setData({ ...data, [field]: value });

    return (
      <View>
        <Text style={styles.title}>1. Información Personal</Text>
        <Text style={styles.subtitle}>Comencemos con tus datos básicos.</Text>

        <Text style={styles.label}>Nombre(s)</Text>
        <StyledInput iconName="person-outline" value={data.nombre} onChangeText={(t) => handleChange('nombre', t)} placeholder="Tu nombre" />

        <Text style={styles.label}>Apellidos</Text>
        <StyledInput iconName="people-outline" value={data.apellidos} onChangeText={(t) => handleChange('apellidos', t)} placeholder="Tus apellidos" />

        <Text style={styles.label}>Fecha de Nacimiento</Text>
        <DatePickerInput value={data.fechaNacimiento} onConfirm={(date) => handleChange('fechaNacimiento', date)} />

        <Text style={styles.label}>Género</Text>
        <GenderSelector selectedValue={data.genero} onSelect={(v) => handleChange('genero', v)} />

        <Text style={styles.label}>Teléfono</Text>
        <StyledInput iconName="call-outline" value={data.numeroTelefono} onChangeText={(t) => handleChange('numeroTelefono', t)} placeholder="Tu número de teléfono" keyboardType="phone-pad" />

        <Text style={styles.label}>Domicilio</Text>
        <StyledInput iconName="home-outline" value={data.domicilio} onChangeText={(t) => handleChange('domicilio', t)} placeholder="Calle y número" />

        <Text style={styles.label}>Ciudad</Text>
        <StyledInput iconName="location-outline" value={data.ciudad} onChangeText={(t) => handleChange('ciudad', t)} placeholder="Tu ciudad" />

        <Text style={styles.label}>Estado</Text>
        <StyledInput iconName="map-outline" value={data.estado} onChangeText={(t) => handleChange('estado', t)} placeholder="Tu estado" />

        <Text style={styles.label}>Código Postal</Text>
        <StyledInput iconName="compass-outline" value={data.codigoPostal} onChangeText={(t) => handleChange('codigoPostal', t)} placeholder="Tu código postal" keyboardType="numeric" />
      </View>
    );
  };

  // ===== Paso 2: Estilo de vida =====
  const renderLifestyleStep = () => {
    const data = profileData.estiloDeVida;
    const setData = (d: typeof data) => setProfileData((p) => ({ ...p, estiloDeVida: d }));
    const handleNestedChange = (path: (string | number)[], value: any) => {
      const newState = JSON.parse(JSON.stringify(data));
      let current: any = newState;
      path.slice(0, -1).forEach((key) => {
        current = current[key];
      });
      current[path[path.length - 1]] = value;
      setData(newState);
    };

    return (
      <View>
        <Text style={styles.title}>2. Estilo de Vida</Text>
        <Text style={styles.subtitle}>Completa la información requerida.</Text>

        {/* Actividad Física */}
        <Section title="Actividad Física">
          <SwitchRow label="¿Realiza ejercicio?" value={data.realizaEjercicio} onValueChange={(v) => handleNestedChange(['realizaEjercicio'], v)} />

          {data.realizaEjercicio && (
            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.conditionalContainer}>
              <SwitchRow label="¿Practica algún deporte?" value={data.practicaDeporte.practica} onValueChange={(v) => handleNestedChange(['practicaDeporte', 'practica'], v)} />
              {data.practicaDeporte.practica && (
                <Animated.View entering={FadeIn} exiting={FadeOut}>
                  <Text style={styles.label}>¿Cuál? (obligatorio)</Text>
                  <StyledInput iconName="football-outline" value={data.practicaDeporte.cual || ''} onChangeText={(t) => handleNestedChange(['practicaDeporte', 'cual'], t)} />
                  <Text style={styles.label}>Frecuencia (obligatorio)</Text>
                  <StyledInput iconName="repeat-outline" value={data.practicaDeporte.frecuencia || ''} onChangeText={(t) => handleNestedChange(['practicaDeporte', 'frecuencia'], t)} placeholder="Ej: 2 veces por semana" />
                  <Text style={styles.label}>Tiempo dedicado (obligatorio)</Text>
                  <StyledInput iconName="time-outline" value={data.practicaDeporte.tiempoDedicado || ''} onChangeText={(t) => handleNestedChange(['practicaDeporte', 'tiempoDedicado'], t)} placeholder="Ej: 1.5 horas" />
                </Animated.View>
              )}
            </Animated.View>
          )}
        </Section>

        {/* Sueño diurno */}
        <Section title="Sueño diurno">
          <SwitchRow label="¿Duerme durante el día?" value={data.duermeDuranteDia.duerme} onValueChange={(v) => handleNestedChange(['duermeDuranteDia', 'duerme'], v)} />
          {data.duermeDuranteDia.duerme && (
            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.conditionalContainer}>
              <Text style={styles.label}>Horas (obligatorio)</Text>
              <StyledInput
                iconName="bed-outline"
                value={data.duermeDuranteDia.horas !== null && data.duermeDuranteDia.horas !== undefined ? String(data.duermeDuranteDia.horas) : ''}
                keyboardType="numeric"
                onChangeText={(t) => handleNestedChange(['duermeDuranteDia', 'horas'], t === '' ? null : Math.max(0, Math.min(12, Number(t))))}
                placeholder="0–12"
              />
            </Animated.View>
          )}
        </Section>

        {/* Hábitos alimenticios */}
        <Section title="Hábitos alimenticios">
          <SwitchRow label="¿Suele desayunar?" value={data.habitosAlimenticios.desayuna} onValueChange={(v) => handleNestedChange(['habitosAlimenticios', 'desayuna'], v)} />

          <SwitchRow label="¿Toma café?" value={data.habitosAlimenticios.tomaCafe.toma} onValueChange={(v) => handleNestedChange(['habitosAlimenticios', 'tomaCafe', 'toma'], v)} />
          {data.habitosAlimenticios.tomaCafe.toma && (
            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.conditionalContainer}>
              <Text style={styles.label}>Tazas al día (obligatorio)</Text>
              <StyledInput
                iconName="cafe-outline"
                value={data.habitosAlimenticios.tomaCafe.tazasAlDia !== null && data.habitosAlimenticios.tomaCafe.tazasAlDia !== undefined ? String(data.habitosAlimenticios.tomaCafe.tazasAlDia) : ''}
                keyboardType="numeric"
                onChangeText={(t) => handleNestedChange(['habitosAlimenticios', 'tomaCafe', 'tazasAlDia'], t === '' ? null : Math.max(0, Math.min(20, Number(t))))}
              />
            </Animated.View>
          )}

          <SwitchRow label="¿Toma refresco?" value={data.habitosAlimenticios.tomaRefresco} onValueChange={(v) => handleNestedChange(['habitosAlimenticios', 'tomaRefresco'], v)} />

          <SwitchRow label="¿Sigue alguna dieta?" value={data.habitosAlimenticios.dieta.siguedieta} onValueChange={(v) => handleNestedChange(['habitosAlimenticios', 'dieta', 'siguedieta'], v)} />
          {data.habitosAlimenticios.dieta.siguedieta && (
            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.conditionalContainer}>
              <Text style={styles.label}>Tipo de dieta (obligatorio)</Text>
              <StyledInput iconName="leaf-outline" value={data.habitosAlimenticios.dieta.informaciondieta || ''} onChangeText={(t) => handleNestedChange(['habitosAlimenticios', 'dieta', 'informaciondieta'], t)} placeholder="Ej: déficit calórico, keto, etc." />
            </Animated.View>
          )}

          <Text style={styles.label}>Número de comidas al día (obligatorio)</Text>
          <NumberStepper value={data.habitosAlimenticios.numeroComidasAlDia} onChange={(n) => handleNestedChange(['habitosAlimenticios', 'numeroComidasAlDia'], n)} min={1} max={10} />

          <Text style={styles.label}>Horarios (obligatorio, separados por coma)</Text>
          <StyledInput
            iconName="alarm-outline"
            value={data.habitosAlimenticios.horariosComidas || ''}
            onChangeText={(t) => handleNestedChange(['habitosAlimenticios', 'horariosComidas'], t)}
            placeholder="Ej: 8:00, 14:30, 21:00"
            autoCapitalize="none"
          />
        </Section>

        {/* Alcohol */}
        <Section title="Alcohol">
          <SwitchRow label="¿Consume alcohol actualmente?" value={data.alcoholismo.consumeAlcohol.consume} onValueChange={(v) => handleNestedChange(['alcoholismo', 'consumeAlcohol', 'consume'], v)} />
          {data.alcoholismo.consumeAlcohol.consume && (
            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.conditionalContainer}>
              <Text style={styles.label}>Edad de inicio (obligatorio)</Text>
              <StyledInput
                iconName="calendar-outline"
                keyboardType="numeric"
                value={data.alcoholismo.consumeAlcohol.edadInicio !== null && data.alcoholismo.consumeAlcohol.edadInicio !== undefined ? String(data.alcoholismo.consumeAlcohol.edadInicio) : ''}
                onChangeText={(t) => handleNestedChange(['alcoholismo', 'consumeAlcohol', 'edadInicio'], t === '' ? null : Math.max(0, Math.min(120, Number(t))))}
              />
              <Text style={styles.label}>Copas al día (obligatorio)</Text>
              <StyledInput
                iconName="wine-outline"
                keyboardType="numeric"
                value={data.alcoholismo.consumeAlcohol.copasAlDia !== null && data.alcoholismo.consumeAlcohol.copasAlDia !== undefined ? String(data.alcoholismo.consumeAlcohol.copasAlDia) : ''}
                onChangeText={(t) => handleNestedChange(['alcoholismo', 'consumeAlcohol', 'copasAlDia'], t === '' ? null : Math.max(0, Math.min(30, Number(t))))}
              />
            </Animated.View>
          )}

          <SwitchRow label="¿Se considera ex-alcohólico?" value={data.alcoholismo.esExAlcoholico.esExAlcoholico} onValueChange={(v) => handleNestedChange(['alcoholismo', 'esExAlcoholico', 'esExAlcoholico'], v)} />
          {data.alcoholismo.esExAlcoholico.esExAlcoholico && (
            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.conditionalContainer}>
              <Text style={styles.label}>Edad en que dejó (obligatorio)</Text>
              <StyledInput
                iconName="calendar-clear-outline"
                keyboardType="numeric"
                value={data.alcoholismo.esExAlcoholico.edadDejo !== null && data.alcoholismo.esExAlcoholico.edadDejo !== undefined ? String(data.alcoholismo.esExAlcoholico.edadDejo) : ''}
                onChangeText={(t) => handleNestedChange(['alcoholismo', 'esExAlcoholico', 'edadDejo'], t === '' ? null : Math.max(0, Math.min(120, Number(t))))}
              />
            </Animated.View>
          )}
        </Section>

        {/* Tabaquismo */}
        <Section title="Tabaquismo">
          <SwitchRow label="¿Fuma actualmente?" value={data.tabaquismo.fuma.fumaActualmente} onValueChange={(v) => handleNestedChange(['tabaquismo', 'fuma', 'fumaActualmente'], v)} />
          {data.tabaquismo.fuma.fumaActualmente && (
            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.conditionalContainer}>
              <Text style={styles.label}>Edad de inicio (obligatorio)</Text>
              <StyledInput
                iconName="calendar-outline"
                keyboardType="numeric"
                value={data.tabaquismo.fuma.edadInicio !== null && data.tabaquismo.fuma.edadInicio !== undefined ? String(data.tabaquismo.fuma.edadInicio) : ''}
                onChangeText={(t) => handleNestedChange(['tabaquismo', 'fuma', 'edadInicio'], t === '' ? null : Math.max(0, Math.min(120, Number(t))))}
              />
              <Text style={styles.label}>Cigarros al día (obligatorio)</Text>
              <StyledInput
                iconName="flame-outline"
                keyboardType="numeric"
                value={data.tabaquismo.fuma.cigarrosAlDia !== null && data.tabaquismo.fuma.cigarrosAlDia !== undefined ? String(data.tabaquismo.fuma.cigarrosAlDia) : ''}
                onChangeText={(t) => handleNestedChange(['tabaquismo', 'fuma', 'cigarrosAlDia'], t === '' ? null : Math.max(0, Math.min(200, Number(t))))}
              />
            </Animated.View>
          )}

          <SwitchRow label="¿Es ex-fumador?" value={data.tabaquismo.esExFumador.esExfumador} onValueChange={(v) => handleNestedChange(['tabaquismo', 'esExFumador', 'esExfumador'], v)} />
          {data.tabaquismo.esExFumador.esExfumador && (
            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.conditionalContainer}>
              <Text style={styles.label}>Edad en que dejó (obligatorio)</Text>
              <StyledInput
                iconName="calendar-clear-outline"
                keyboardType="numeric"
                value={data.tabaquismo.esExFumador.edadDejo !== null && data.tabaquismo.esExFumador.edadDejo !== undefined ? String(data.tabaquismo.esExFumador.edadDejo) : ''}
                onChangeText={(t) => handleNestedChange(['tabaquismo', 'esExFumador', 'edadDejo'], t === '' ? null : Math.max(0, Math.min(120, Number(t))))}
              />
            </Animated.View>
          )}
        </Section>

        {/* Consumo de drogas */}
        <Section title="Consumo de drogas">
          <SwitchRow label="¿Consume actualmente?" value={data.consumoDrogas.consumeDrogas.consume} onValueChange={(v) => handleNestedChange(['consumoDrogas', 'consumeDrogas', 'consume'], v)} />
          {data.consumoDrogas.consumeDrogas.consume && (
            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.conditionalContainer}>
              <Text style={styles.label}>Edad de inicio (obligatorio)</Text>
              <StyledInput
                iconName="calendar-outline"
                keyboardType="numeric"
                value={data.consumoDrogas.consumeDrogas.edadInicio !== null && data.consumoDrogas.consumeDrogas.edadInicio !== undefined ? String(data.consumoDrogas.consumeDrogas.edadInicio) : ''}
                onChangeText={(t) => handleNestedChange(['consumoDrogas', 'consumeDrogas', 'edadInicio'], t === '' ? null : Math.max(0, Math.min(120, Number(t))))}
              />
              <Text style={styles.label}>Tipo de droga (obligatorio)</Text>
              <StyledInput
                iconName="beaker-outline"
                value={data.consumoDrogas.consumeDrogas.tipoDroga || ''}
                onChangeText={(t) => handleNestedChange(['consumoDrogas', 'consumeDrogas', 'tipoDroga'], t)}
                placeholder="Texto libre"
                autoCapitalize="none"
              />
            </Animated.View>
          )}

          <SwitchRow label="¿Es ex-adicto?" value={data.consumoDrogas.esExAdicto.esExAdicto} onValueChange={(v) => handleNestedChange(['consumoDrogas', 'esExAdicto', 'esExAdicto'], v)} />
          {data.consumoDrogas.esExAdicto.esExAdicto && (
            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.conditionalContainer}>
              <Text style={styles.label}>Edad de inicio de consumo (obligatorio)</Text>
              <StyledInput
                iconName="calendar-outline"
                keyboardType="numeric"
                value={data.consumoDrogas.esExAdicto.edadInicioConsumo !== null && data.consumoDrogas.esExAdicto.edadInicioConsumo !== undefined ? String(data.consumoDrogas.esExAdicto.edadInicioConsumo) : ''}
                onChangeText={(t) => handleNestedChange(['consumoDrogas', 'esExAdicto', 'edadInicioConsumo'], t === '' ? null : Math.max(0, Math.min(120, Number(t))))}
              />
              <Text style={styles.label}>Edad en que dejó de consumir (obligatorio)</Text>
              <StyledInput
                iconName="calendar-clear-outline"
                keyboardType="numeric"
                value={data.consumoDrogas.esExAdicto.edadDejoConsumir !== null && data.consumoDrogas.esExAdicto.edadDejoConsumir !== undefined ? String(data.consumoDrogas.esExAdicto.edadDejoConsumir) : ''}
                onChangeText={(t) => handleNestedChange(['consumoDrogas', 'esExAdicto', 'edadDejoConsumir'], t === '' ? null : Math.max(0, Math.min(120, Number(t))))}
              />
              <Text style={styles.label}>Drogas consumidas (obligatorio)</Text>
              <StyledInput
                iconName="beaker-outline"
                value={data.consumoDrogas.esExAdicto.drogasConsumidas || ''}
                onChangeText={(t) => handleNestedChange(['consumoDrogas', 'esExAdicto', 'drogasConsumidas'], t)}
                placeholder="Texto libre"
                autoCapitalize="none"
              />
            </Animated.View>
          )}
        </Section>

        {/* Trabajo */}
        <Section title="Trabajo">
          <Text style={styles.label}>Autonomía en el trabajo (obligatorio)</Text>
          <ChipGroup options={AUTONOMIA_TRABAJO_OPTS} value={data.trabajo.autonomiaTrabajo} onChange={(v) => handleNestedChange(['trabajo', 'autonomiaTrabajo'], v)} />

          <Text style={styles.label}>Turno (obligatorio)</Text>
          <ChipGroup options={TURNO_TRABAJO_OPTS} value={data.trabajo.turnoTrabajo} onChange={(v) => handleNestedChange(['trabajo', 'turnoTrabajo'], v)} />

          <Text style={styles.label}>Días laborales por semana (obligatorio)</Text>
          <NumberStepper value={data.trabajo.diasLaboralesSemana} onChange={(n) => handleNestedChange(['trabajo', 'diasLaboralesSemana'], n)} min={0} max={7} />
        </Section>

        {/* Pasatiempos y estado civil */}
        <Section title="Pasatiempos y estado civil">
          <Text style={styles.label}>Pasatiempos (opcional)</Text>
          <StyledInput iconName="book-outline" value={data.pasatiemposEstadocivil.pasatiempos || ''} onChangeText={(t) => handleNestedChange(['pasatiemposEstadocivil', 'pasatiempos'], t)} placeholder="Ej: Leer, ver series, caminar" />

          <Text style={styles.label}>Estado civil (obligatorio)</Text>
          <ChipGroup options={ESTADO_CIVIL_OPTS} value={data.pasatiemposEstadocivil.estadoCivil} onChange={(v) => handleNestedChange(['pasatiemposEstadocivil', 'estadoCivil'], v)} />
        </Section>
      </View>
    );
  };

  // ===== Paso 3: Antecedentes Médicos (igual que ya tenías) =====
  const renderMedicalHistoryStep = () => {
    const data = profileData.antecedentesMedicos;
    const setData = (d: typeof data) => setProfileData((p) => ({ ...p, antecedentesMedicos: d }));
    const handleNestedChange = (path: (string | number)[], value: any) => {
      const newState = JSON.parse(JSON.stringify(data));
      let current: any = newState;
      path.slice(0, -1).forEach((key) => {
        current = current[key];
      });
      current[path[path.length - 1]] = value;
      setData(newState);
    };

    type MedicalHistoryListKey = 'enfermedadesCronicas' | 'cirugiasPrevias' | 'historialFamiliar' | 'vacunas';
    const addListItem = (listName: MedicalHistoryListKey) => setData({ ...data, [listName]: [...data[listName], {}] as any });
    const removeListItem = (listName: MedicalHistoryListKey, index: number) => setData({ ...data, [listName]: data[listName].filter((_, i) => i !== index) });
    const handleListItemChange = (listName: MedicalHistoryListKey, index: number, field: string, value: string) => {
      const newList = [...data[listName]];
      if (!newList[index]) newList[index] = {} as any;
      (newList[index] as any)[field] = value;
      setData({ ...data, [listName]: newList });
    };

    return (
      <View>
        <Text style={styles.title}>3. Antecedentes Médicos</Text>
        <Text style={styles.subtitle}>Esta información es confidencial y crucial.</Text>

        <Section title="Alergias">
          <SwitchRow label="¿Padece alguna alergia?" value={data.alergias.alergias} onValueChange={(v) => handleNestedChange(['alergias', 'alergias'], v)} />
          {data.alergias.alergias && (
            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.conditionalContainer}>
              <Text style={styles.label}>Describa sus alergias</Text>
              <StyledInput iconName="alert-outline" value={data.alergias.nombre || ''} onChangeText={(t) => handleNestedChange(['alergias', 'nombre'], t)} />
            </Animated.View>
          )}
        </Section>

        <Section title="Enfermedades Crónicas">
          {data.enfermedadesCronicas.map((item: any, index: number) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.label}>{`Enfermedad ${index + 1}`}</Text>
              <StyledInput iconName="pulse-outline" value={item.nombre || ''} onChangeText={(t) => handleListItemChange('enfermedadesCronicas', index, 'nombre', t)} placeholder="Ej: Diabetes Tipo 2" />
              <DatePickerInput value={item.fechaDiagnostico || null} onConfirm={(date) => handleListItemChange('enfermedadesCronicas', index, 'fechaDiagnostico', date)} placeholder="Fecha de diagnóstico" />
              {index > 0 && (
                <TouchableOpacity onPress={() => removeListItem('enfermedadesCronicas', index)} style={styles.removeButton}>
                 <Ionicons name="trash-outline" size={22} color={Colors.light.errorText} />

                </TouchableOpacity>
              )}
            </View>
          ))}
          <TouchableOpacity onPress={() => addListItem('enfermedadesCronicas')} style={styles.addButton}>
            <Ionicons name="add-circle-outline" size={24} color={Colors.light.primary} />
            <Text style={styles.addButtonText}>Añadir Enfermedad</Text>
          </TouchableOpacity>
        </Section>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progressContainer}>
        <Animated.View style={[styles.progressBar, { width: `${(step / TOTAL_STEPS) * 100}%` }]} />
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View style={styles.stepContainer}>
          {step === 1 && renderPersonalDataStep()}
          {step === 2 && renderLifestyleStep()}
          {step === 3 && renderMedicalHistoryStep()}
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        {step > 1 && (
          <View style={{ flex: 1, marginRight: 10 }}>
            <StyledButton title="Atrás" onPress={handleBack} variant="secondary" disabled={loading} />
          </View>
        )}
        <View style={{ flex: 1, marginLeft: step > 1 ? 10 : 0 }}>
          {step < TOTAL_STEPS ? (
            <StyledButton title="Siguiente" onPress={handleNext} />
          ) : (
            <StyledButton title={loading ? 'Enviando...' : 'Finalizar Registro'} onPress={handleSubmit} disabled={loading} />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  progressContainer: { height: 8, backgroundColor: '#e0e0e0' },
  progressBar: { height: '100%', backgroundColor: Colors.light.primary },
  stepContainer: { flex: 1, padding: 20 },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, borderTopWidth: 1, borderTopColor: '#eee' },
  title: { fontSize: 24, fontWeight: 'bold', color: Colors.light.text, marginBottom: 5 },
  subtitle: { fontSize: 16, color: Colors.light.icon, marginBottom: 25 },
  label: { fontSize: 16, marginBottom: 8, color: Colors.light.text, marginTop: 15, fontWeight: '500' },
  conditionalContainer: { marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#e0e0e0' },
  sectionContainer: { marginVertical: 10, padding: 15, backgroundColor: '#f7f7f7', borderRadius: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: Colors.light.primary, marginBottom: 10 },
  listItem: { paddingBottom: 15, marginBottom: 15, borderBottomWidth: 1, borderColor: '#eee', position: 'relative' },
  addButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 10, marginTop: 5 },
  addButtonText: { color: Colors.light.primary, marginLeft: 8, fontSize: 16, fontWeight: 'bold' },
  removeButton: { position: 'absolute', top: 0, right: 0, padding: 5 },

  // Chips + Stepper
  chipGroup: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1, borderColor: '#ddd', backgroundColor: '#fff' },
  chipSelected: { borderColor: Colors.light.primary, backgroundColor: '#eaf3ff' },
  chipText: { color: Colors.light.text },
  chipTextSelected: { color: Colors.light.primary, fontWeight: '600' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 6 },
  stepperBtn: { padding: 6, borderWidth: 1, borderColor: '#ddd', borderRadius: 10 },
  stepperValue: { minWidth: 28, textAlign: 'center', fontSize: 16, color: Colors.light.text },
});
