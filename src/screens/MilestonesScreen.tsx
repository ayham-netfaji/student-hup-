import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { CheckCircle2, Circle, Plus, Trophy } from 'lucide-react-native';
import { Theme } from '../theme/theme';
import { GlassCard } from '../components/GlassCard';
import { useAppContext, Milestone } from '../context/AppContext';
import { MenuContext } from '../navigation/AppNavigator';
import { Menu } from 'lucide-react-native';

export const MilestonesScreen = () => {
  const { milestones, dispatch } = useAppContext();
  const { openMenu } = React.useContext(MenuContext);
  const [newTitle, setNewTitle] = useState('');
  const [newDate, setNewDate] = useState('');

  const handleCreateMilestone = () => {
    if (newTitle.trim()) {
      dispatch({
        type: 'ADD_MILESTONE',
        payload: {
          id: Date.now().toString(),
          title: newTitle.trim(),
          date: newDate.trim() || 'TBD',
          completed: false
        }
      });
      setNewTitle('');
      setNewDate('');
    }
  };

  const toggleMilestone = (id: string, currentStatus: boolean) => {
    dispatch({ type: 'UPDATE_MILESTONE', payload: { id, completed: !currentStatus } });
  };

  const completedCount = milestones.filter(m => m.completed).length;
  const progressPercent = milestones.length === 0 ? 0 : Math.round((completedCount / milestones.length) * 100);

  return (
    <LinearGradient colors={Theme.colors.backgroundGradient} style={styles.container}>
       <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
          <ScrollView style={styles.scroll}>
            <View style={styles.header}>
               <View style={styles.headerTitleRow}>
                 <TouchableOpacity onPress={openMenu} style={{ marginRight: Theme.spacing.md }}>
                   <Menu color={Theme.colors.text} size={28} />
                 </TouchableOpacity>
                 <Text style={styles.headerTitle}>Milestones</Text>
               </View>
               <Text style={styles.headerSub}>Track project progress</Text>
            </View>

            <GlassCard style={styles.progressCard}>
               <View style={styles.progressHeader}>
                  <Trophy color={Theme.colors.primary} size={24} />
                  <Text style={styles.progressText}>Overall Progress: {progressPercent}%</Text>
               </View>
               <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
               </View>
            </GlassCard>

            <GlassCard style={styles.createCard}>
               <Text style={styles.sectionTitle}>Add Milestone</Text>
               <TextInput
                  style={styles.input}
                  placeholder="Title (e.g. MVP Release)"
                  placeholderTextColor={Theme.colors.textMuted}
                  value={newTitle}
                  onChangeText={setNewTitle}
               />
               <TextInput
                  style={styles.input}
                  placeholder="Date (e.g. Nov 15)"
                  placeholderTextColor={Theme.colors.textMuted}
                  value={newDate}
                  onChangeText={setNewDate}
               />
               <TouchableOpacity style={styles.submitBtn} onPress={handleCreateMilestone}>
                 <Text style={styles.submitBtnText}>Add Milestone</Text>
               </TouchableOpacity>
            </GlassCard>

            <Text style={styles.activeTitle}>Timeline</Text>
            {milestones.length === 0 && <Text style={styles.emptyText}>No milestones set yet.</Text>}

            <View style={styles.timeline}>
               {milestones.map((m, index) => (
                 <View key={m.id} style={styles.timelineItem}>
                    <TouchableOpacity style={styles.timelineIcon} onPress={() => toggleMilestone(m.id, m.completed)}>
                       {m.completed ? (
                         <CheckCircle2 color={'#00FF88'} size={28} />
                       ) : (
                         <Circle color={Theme.colors.textMuted} size={28} />
                       )}
                    </TouchableOpacity>
                    <GlassCard style={[styles.milestoneCard, m.completed && { opacity: 0.5 }]}>
                       <Text style={[styles.milestoneTitle, m.completed && { textDecorationLine: 'line-through', color: Theme.colors.textMuted }]}>
                         {m.title}
                       </Text>
                       <Text style={styles.milestoneDate}>{m.date}</Text>
                    </GlassCard>
                 </View>
               ))}
            </View>
          </ScrollView>
       </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  scroll: { padding: Theme.spacing.lg },
  header: { marginBottom: Theme.spacing.xl, marginTop: Theme.spacing.md },
  headerTitleRow: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: { color: Theme.colors.text, fontSize: 24, fontWeight: 'bold' },
  headerSub: { color: Theme.colors.textMuted, fontSize: 16, marginTop: Theme.spacing.sm },
  progressCard: { padding: Theme.spacing.md, marginBottom: Theme.spacing.xl, alignItems: 'center' },
  progressHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: Theme.spacing.md },
  progressText: { color: Theme.colors.text, fontSize: 18, fontWeight: 'bold', marginLeft: Theme.spacing.sm },
  progressBar: { width: '100%', height: 10, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 5, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: Theme.colors.primary },
  createCard: { padding: Theme.spacing.md, marginBottom: Theme.spacing.xl },
  sectionTitle: { color: Theme.colors.text, fontSize: 18, fontWeight: 'bold', marginBottom: Theme.spacing.md },
  input: { backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 8, padding: Theme.spacing.md, color: Theme.colors.text, marginBottom: Theme.spacing.md, borderWidth: 1, borderColor: Theme.colors.glassBorder },
  submitBtn: { backgroundColor: Theme.colors.primary, padding: Theme.spacing.md, borderRadius: 8, alignItems: 'center' },
  submitBtnText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  activeTitle: { color: Theme.colors.text, fontSize: 20, fontWeight: 'bold', marginBottom: Theme.spacing.md },
  emptyText: { color: Theme.colors.textMuted, fontStyle: 'italic', marginBottom: Theme.spacing.xl },
  timeline: { paddingLeft: Theme.spacing.sm },
  timelineItem: { flexDirection: 'row', marginBottom: Theme.spacing.lg },
  timelineIcon: { width: 40, alignItems: 'center', justifyContent: 'flex-start', paddingTop: 8 },
  milestoneCard: { flex: 1, padding: Theme.spacing.md },
  milestoneTitle: { color: Theme.colors.text, fontSize: 18, fontWeight: 'bold', marginVertical: 4 },
  milestoneDate: { color: Theme.colors.primary, fontSize: 14, fontWeight: '600' }
});
