import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, FlatList } from 'react-native';
import { useRouter } from "expo-router";
import { CATEGORIES } from '@/src/constants/constants';
import { Colors, Fonts } from '@/src/constants/theme';
import CategoryCard from "@/src/components/CategoryCard"; 
import { 
  BellIcon, 
  ChevronRightIcon, 
  UserPlusIcon, 
  DocumentIcon, 
  UserCircleIcon, 
  ClipboardDocumentListIcon, 
  NoSymbolIcon,
  PillIcon,
  ClipboardDocumentCheckIcon
} from '@/src/components/Icons';
import { usePatient } from '@/src/contexts/pacientecontexs';
import { PatientData } from '@/src/services/pacientes';

interface DashboardProps {
  onNavigate: (view: 'consultations' | 'files' | 'calendar') => void;
}

// --- Reminder Card ---
const ReminderCard: React.FC<{ onNavigate: (view: 'calendar') => void }> = ({ onNavigate }) => {
  const router = useRouter();
  return (
    <View style={[styles.card, { backgroundColor: Colors.light.white }]}>
      <View style={[styles.iconContainer, { backgroundColor: 'rgba(74,144,226,0.2)' }]}>
        <BellIcon width={32} height={32} color={Colors.light.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>Toma de medicamento</Text>
        <Text style={styles.cardSubtitle}>Hoy a las 9:00 AM</Text>
      </View>
      <TouchableOpacity
        onPress={() => router.push(`dashboard/calendar`)}
        style={[styles.cardButton, { backgroundColor: Colors.light.primary }]}
      >
        <Text style={[styles.cardButtonText, { color: Colors.light.textOnPrimary }]}>Ver calendario</Text>
      </TouchableOpacity>
    </View>
  );
};

// --- Current Prescription Card ---
const CurrentPrescriptionCard: React.FC = () => (
  <View style={[styles.card, { backgroundColor: Colors.light.white }]}>
    <View style={[styles.iconContainer, { backgroundColor: 'rgba(147,112,219,0.2)' }]}>
      <PillIcon width={32} height={32} color="#9370DB" />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.cardTitle}>Metformina 850mg</Text>
      <Text style={styles.cardSubtitle}>1 tableta cada 12 horas</Text>
    </View>
    <TouchableOpacity style={[styles.cardButton, { backgroundColor: Colors.light.primary }]}>
      <Text style={[styles.cardButtonText, { color: Colors.light.textOnPrimary }]}>Ver detalles</Text>
    </TouchableOpacity>
  </View>
);

// --- Medical Summary ---
interface MedicalSummaryProps {
  patient: PatientData;
}

const MedicalSummary: React.FC<MedicalSummaryProps> = ({ patient }) => (
  <View style={[styles.summaryCard, { backgroundColor: Colors.light.white }]}>
    <View style={styles.summaryHeader}>
      <UserCircleIcon width={40} height={40} color={Colors.light.primary} />
      <View style={{ marginLeft: 12 }}>
        <Text style={styles.summaryName}>{patient?.nombreCompleto || 'Paciente sin nombre'}</Text>
        <Text style={styles.summaryInfo}>
          {patient?.edad ? `${patient.edad} años` : ''}{patient?.genero ? `, ${patient.genero}` : ''}
        </Text>
      </View>
    </View>

    <View style={styles.divider} />

    <View style={{ marginTop: 8 }}>
      <View style={styles.summaryRow}>
        <ClipboardDocumentListIcon width={20} height={20} color="#34D399" />
        <View style={{ marginLeft: 8 }}>
          <Text style={styles.summaryTitle}>Condiciones principales</Text>
          <Text style={styles.summaryText}>
            {patient?.salud?.enfermedadesCronicas?.map((e) => `• ${e.nombre}`).join('\n') || 'Sin enfermedades registradas'}
            {'\n'}
            {patient?.salud?.alergias?.map((a) => `• Alergia: ${a.nombre}`).join('\n') || ''}
          </Text>
        </View>
      </View>

      <View style={styles.summaryRow}>
        <NoSymbolIcon width={20} height={20} color="#FBBF24" />
        <View style={{ marginLeft: 8 }}>
          <Text style={styles.summaryTitle}>Estilo de vida</Text>
          <Text style={styles.summaryText}>
            {patient?.estiloDeVida?.habitos || 'No se registran hábitos'}
          </Text>
        </View>
      </View>

      <View style={styles.summaryRow}>
        <ClipboardDocumentCheckIcon width={20} height={20} color="#6366F1" />
        <View style={{ marginLeft: 8 }}>
          <Text style={styles.summaryTitle}>Diagnósticos recientes</Text>
          <Text style={styles.summaryText}>
            {patient?.salud?.cirugiasPrevias?.map((c) => `• ${c.nombre} (${c.fecha})`).join('\n') || 'Sin diagnósticos recientes'}
          </Text>
        </View>
      </View>
    </View>
  </View>
);

// --- Dashboard Section ---
const DashboardSection: React.FC<{ title: string; children: React.ReactNode; subtitle?: string }> = ({ title, subtitle, children }) => (
  <View style={{ marginBottom: 16 }}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
    {children}
  </View>
);

// --- Main Dashboard ---
const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const router = useRouter();
  const { patient, loading, error } = usePatient();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontFamily: Fonts.sans, color: Colors.light.text }}>Cargando datos del paciente...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontFamily: Fonts.sans, color: 'red' }}>Error al cargar datos: {error}</Text>
      </View>
    );
  }

  if (!patient) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>No se encontraron datos del paciente.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16, backgroundColor: Colors.light.background, paddingBottom: 80 }}>
      <DashboardSection title="Próximo recordatorio">
        <ReminderCard onNavigate={onNavigate} />
      </DashboardSection>

      <DashboardSection title="Receta Actual">
        <CurrentPrescriptionCard />
      </DashboardSection>

      <DashboardSection title="Mi resumen médico">
        <MedicalSummary patient={patient} />
      </DashboardSection>

      <DashboardSection title="Herramientas">
        <View style={styles.toolsContainer}>
          <TouchableOpacity onPress={() => router.push(`dashboard/consultations`)} style={styles.toolRow}>
            <UserPlusIcon width={32} height={32} color={Colors.light.primary} />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={styles.toolTitle}>Mis consultas</Text>
              <Text style={styles.toolSubtitle}>Diagnósticos, recetas y notas médicas</Text>
            </View>
            <ChevronRightIcon width={20} height={20} color={Colors.light.icon} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('dashboard/files')} style={styles.toolRow}>
            <DocumentIcon width={32} height={32} color="#06B6D4" />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={styles.toolTitle}>Biblioteca de archivos</Text>
              <Text style={styles.toolSubtitle}>Resultados, recetas, informes</Text>
            </View>
            <ChevronRightIcon width={20} height={20} color={Colors.light.icon} />
          </TouchableOpacity>
        </View>
      </DashboardSection>

      <DashboardSection title="Mis registros" subtitle="Pulsa una categoría para añadir o ver datos.">
        <FlatList
          data={CATEGORIES}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: 12 }}
          keyExtractor={(item) => item.key}
          renderItem={({ item }) => (
            <CategoryCard
              category={item}
              onPress={() => router.push(`dashboard/${item.key}`)}
            />
          )}
        />
      </DashboardSection>
    </ScrollView>
  );
};

export default Dashboard;

// --- Styles ---
const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 12,
  },
  iconContainer: {
    padding: 12,
    borderRadius: 50,
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: Fonts.sans,
    color: Colors.light.text,
  },
  cardSubtitle: {
    fontSize: 14,
    fontFamily: Fonts.sans,
    color: Colors.light.grey,
  },
  cardButton: {
    marginLeft: 'auto',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  cardButtonText: {
    fontSize: 14,
    fontFamily: Fonts.sans,
  },
  summaryCard: {
    borderRadius: 20,
    padding: 16,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryName: {
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: Fonts.sans,
    color: Colors.light.text,
  },
  summaryInfo: {
    fontSize: 14,
    fontFamily: Fonts.sans,
    color: Colors.light.grey,
  },
  divider: {
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
    marginVertical: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  summaryTitle: {
    fontWeight: '600',
    fontFamily: Fonts.sans,
    color: Colors.light.text,
  },
  summaryText: {
    fontSize: 14,
    fontFamily: Fonts.sans,
    color: Colors.light.grey,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
    fontFamily: Fonts.sans,
    color: Colors.light.text,
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 8,
    fontFamily: Fonts.sans,
    color: Colors.light.grey,
  },
  toolsContainer: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: Colors.light.white,
  },
  toolRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  toolTitle: {
    fontWeight: '600',
    fontFamily: Fonts.sans,
    color: Colors.light.text,
  },
  toolSubtitle: {
    fontSize: 14,
    fontFamily: Fonts.sans,
    color: Colors.light.grey,
  },
});

