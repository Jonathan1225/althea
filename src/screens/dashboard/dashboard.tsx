import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import Dashboard from '@/src/screens/dashboard/DashboardScreen';
import ConsultationsScreen from '@/src/screens/dashboard/ConsultationsScreen';
import FilesScreen from '@/src/screens/dashboard/FilesScreen';
import CalendarScreen from '@/src/screens/dashboard/CalendarScreen';
import { 
  HeartPulseIcon, 
  SettingsIcon, 
  PlusIcon, 
  XMarkIcon,
  SymptomIcon,
  ClipboardDocumentPlusIcon,
  ShareIcon
} from '@/src/components/Icons';

type ViewType = 'dashboard' | 'consultations' | 'files' | 'calendar';

// --- Header ---
const Header: React.FC = () => (
  <View style={styles.header}>
    <View style={styles.headerContent}>
      <View style={styles.headerLeft}>
        <View style={styles.headerIcon}>
          <HeartPulseIcon width={24} height={24} color="#fff" />
        </View>
        <Text style={styles.headerTitle}>Mi Control Médico</Text>
      </View>
      <View style={styles.headerRight}>
        <TouchableOpacity style={styles.settingsButton}>
          <SettingsIcon width={24} height={24} color="#9CA3AF" />
          <Text style={styles.settingsLabel}>Ajustes</Text>
        </TouchableOpacity>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>L</Text>
        </View>
      </View>
    </View>
  </View>
);

// --- Floating Action Menu ---
const FloatingActionMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    { label: 'Agregar síntoma', icon: SymptomIcon, color: '#7C3AED' },
    { label: 'Agregar consulta', icon: ClipboardDocumentPlusIcon, color: '#0891B2' },
    { label: 'Compartir mi historial', icon: ShareIcon, color: '#16A34A' },
  ];

  return (
    <View style={styles.fabContainer}>
      {isOpen && (
        <View style={styles.actionsContainer}>
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <View key={action.label} style={styles.actionRow}>
                <View style={styles.actionLabel}>
                  <Text style={styles.actionLabelText}>{action.label}</Text>
                </View>
                <TouchableOpacity style={[styles.actionButton, { backgroundColor: action.color }]}>
                  <Icon width={24} height={24} color="#fff" />
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      )}
      <TouchableOpacity
        style={styles.fabButton}
        onPress={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <XMarkIcon width={32} height={32} color="#fff" /> : <PlusIcon width={32} height={32} color="#fff" />}
      </TouchableOpacity>
    </View>
  );
};

// --- Footer (placeholder) ---
const Footer: React.FC = () => <View style={{ height: 40 }} />;

// --- Main App ---
const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');

  const navigateTo = (view: ViewType) => setCurrentView(view);

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {currentView === 'dashboard' && <Dashboard onNavigate={navigateTo} />}
        {currentView === 'consultations' && <ConsultationsScreen onBack={() => navigateTo('dashboard')} />}
        {currentView === 'files' && <FilesScreen onBack={() => navigateTo('dashboard')} />}
        {currentView === 'calendar' && <CalendarScreen onBack={() => navigateTo('dashboard')} />}
      </ScrollView>
      <Footer />
      {currentView === 'dashboard' && <FloatingActionMenu />}
    </SafeAreaView>
  );
};

export default Dashboard;

// --- Styles ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' + '22' },
  header: { backgroundColor: '#4a90e2', padding: 16 },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerIcon: { backgroundColor: '#2563EB', padding: 8, borderRadius: 8 },
  headerTitle: { color: '#fff', fontWeight: 'bold', fontSize: 18, marginLeft: 8 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  settingsButton: { alignItems: 'center' },
  settingsLabel: { color: '#9CA3AF', fontSize: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#22C55E', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  fabContainer: { position: 'absolute', bottom: 24, right: 24, alignItems: 'flex-end' },
  actionsContainer: { marginBottom: 8 },
  actionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  actionLabel: { backgroundColor: '#1F2937', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, marginRight: 8 },
  actionLabelText: { color: '#fff', fontSize: 12 },
  actionButton: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  fabButton: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#2563EB', alignItems: 'center', justifyContent: 'center' },
});
