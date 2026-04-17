import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { User, LogOut, Award, Briefcase, Settings, ChevronRight, Menu } from 'lucide-react-native';
import { Theme } from '../theme/theme';
import { GlassCard } from '../components/GlassCard';
import { useAppContext } from '../context/AppContext';
import { MenuContext } from '../navigation/AppNavigator';

export const ProfileScreen: React.FC = () => {
  const { groupName, groupMembers, posts, dispatch } = useAppContext();
  const { openMenu } = React.useContext(MenuContext);

  return (
    <LinearGradient colors={Theme.colors.backgroundGradient} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.topBar}>
            <TouchableOpacity onPress={openMenu} style={styles.menuButton}>
              <Menu color={Theme.colors.text} size={28} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.header}>
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={[Theme.colors.primary, Theme.colors.secondary]}
                style={styles.avatarGradient}
              >
                <User color="#000" size={40} />
              </LinearGradient>
            </View>
            <Text style={styles.groupName}>{groupName || 'Project Team'}</Text>
            <Text style={styles.groupSubtitle}>Mobile Computing Lab</Text>
          </View>

          <View style={styles.statsRow}>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>{groupMembers.length}</Text>
              <Text style={styles.statLabel}>Members</Text>
            </GlassCard>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>{posts.length}</Text>
              <Text style={styles.statLabel}>Updates</Text>
            </GlassCard>
            <GlassCard style={styles.statCard}>
              <Text style={styles.statValue}>3</Text>
              <Text style={styles.statLabel}>Assiduous</Text>
            </GlassCard>
          </View>

          <Text style={styles.sectionTitle}>Team Roster</Text>
          {groupMembers.map((member, index) => (
            <GlassCard key={index} style={styles.memberItem}>
              <View style={styles.memberIcon}>
                <Text style={styles.memberIconText}>{member.name[0]}</Text>
              </View>
              <View style={styles.memberInfo}>
                <Text style={styles.memberName}>{member.name}</Text>
                <Text style={styles.memberRole}>Lead Developer</Text>
              </View>
              <Award color={Theme.colors.secondary} size={20} />
            </GlassCard>
          ))}

          <Text style={styles.sectionTitle}>Lab Progress</Text>
          <GlassCard style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Briefcase color={Theme.colors.primary} size={20} />
              <Text style={styles.progressTitle}>Phase 1: Setup</Text>
              <Text style={styles.progressPercent}>100%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: '100%' }]} />
            </View>
          </GlassCard>

          <TouchableOpacity style={styles.logoutButton} onPress={() => dispatch({ type: 'LEAVE_GROUP' })}>
            <LogOut color={Theme.colors.error} size={20} />
            <Text style={styles.logoutText}>Leave Group</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: { padding: Theme.spacing.lg },
  topBar: { flexDirection: 'row', alignItems: 'center', marginBottom: Theme.spacing.md },
  menuButton: { padding: 4 },
  header: { alignItems: 'center', marginBottom: Theme.spacing.xl },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    padding: 3,
    backgroundColor: Theme.colors.glassBorder,
    marginBottom: Theme.spacing.md,
  },
  avatarGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupName: { color: Theme.colors.text, fontSize: 24, fontWeight: 'bold' },
  groupSubtitle: { color: Theme.colors.textMuted, fontSize: 16 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Theme.spacing.xl },
  statCard: { flex: 1, marginHorizontal: 4, alignItems: 'center', padding: Theme.spacing.sm },
  statValue: { color: Theme.colors.primary, fontSize: 20, fontWeight: 'bold' },
  statLabel: { color: Theme.colors.textMuted, fontSize: 12 },
  sectionTitle: { color: Theme.colors.text, fontSize: 18, fontWeight: 'bold', marginBottom: Theme.spacing.md, marginTop: Theme.spacing.sm },
  memberItem: { flexDirection: 'row', alignItems: 'center', padding: Theme.spacing.md, marginBottom: Theme.spacing.sm },
  memberIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: Theme.colors.glassBorder, alignItems: 'center', justifyContent: 'center', marginRight: Theme.spacing.md },
  memberIconText: { color: Theme.colors.secondary, fontWeight: 'bold' },
  memberInfo: { flex: 1 },
  memberName: { color: Theme.colors.text, fontSize: 16, fontWeight: '600' },
  memberRole: { color: Theme.colors.textMuted, fontSize: 12 },
  progressCard: { padding: Theme.spacing.md, marginBottom: Theme.spacing.xl },
  progressHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: Theme.spacing.sm },
  progressTitle: { color: Theme.colors.text, flex: 1, marginLeft: Theme.spacing.sm, fontWeight: '600' },
  progressPercent: { color: Theme.colors.primary, fontWeight: 'bold' },
  progressBar: { height: 6, backgroundColor: Theme.colors.glassBorder, borderRadius: 3 },
  progressFill: { height: '100%', backgroundColor: Theme.colors.primary, borderRadius: 3 },
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: Theme.spacing.xl, marginBottom: Theme.spacing.xl },
  logoutText: { color: Theme.colors.error, marginLeft: Theme.spacing.sm, fontWeight: 'bold' },
});
