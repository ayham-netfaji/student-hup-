import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react-native';
import { Theme } from '../theme/theme';
import { GlassCard } from '../components/GlassCard';
import { useAppContext } from '../context/AppContext';

export const RegistrationScreen: React.FC = () => {
  const { groupName, groupMembers, dispatch } = useAppContext();
  const [step, setStep] = useState(1);
  const [tempGroupName, setTempGroupName] = useState('');
  const [memberName, setMemberName] = useState('');
  const [memberId, setMemberId] = useState('');

  const nextStep = () => {
    if (step === 1 && tempGroupName) {
      dispatch({ type: 'SET_GROUP_NAME', payload: tempGroupName });
      setStep(2);
    } else if (step === 2 && groupMembers.length > 0) {
      setStep(3);
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleAddMember = () => {
    if (memberName && memberId && groupMembers.length < 5) {
      dispatch({ type: 'ADD_MEMBER', payload: { name: memberName, id: memberId } });
      setMemberName('');
      setMemberId('');
    }
  };

  const finishRegistration = () => {
    dispatch({ type: 'COMPLETE_REGISTRATION' });
  };

  return (
    <LinearGradient colors={Theme.colors.backgroundGradient} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>Project Setup</Text>
          <View style={styles.progressContainer}>
             {[1, 2, 3].map(s => (
               <View key={s} style={[styles.progressDot, step >= s && styles.progressDotActive]} />
             ))}
          </View>
        </View>

        <View style={styles.content}>
          {step === 1 && (
            <GlassCard style={styles.card}>
              <Text style={styles.stepTitle}>Step 1: Group Identity</Text>
              <Text style={styles.stepDesc}>Give your project group an awesome name.</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. The Innovators"
                placeholderTextColor={Theme.colors.textMuted}
                value={tempGroupName}
                onChangeText={setTempGroupName}
              />
            </GlassCard>
          )}

          {step === 2 && (
            <GlassCard style={styles.card}>
              <Text style={styles.stepTitle}>Step 2: Add Members</Text>
              <Text style={styles.stepDesc}>Add up to 5 members ({groupMembers.length}/5)</Text>
              
              <View style={styles.inputRow}>
                <TextInput style={[styles.input, {flex: 1, marginRight: 8}]} placeholder="Name" placeholderTextColor={Theme.colors.textMuted} value={memberName} onChangeText={setMemberName} />
                <TextInput style={[styles.input, {flex: 1}]} placeholder="ID" placeholderTextColor={Theme.colors.textMuted} value={memberId} onChangeText={setMemberId} />
              </View>
              <TouchableOpacity style={styles.addButton} onPress={handleAddMember}>
                 <Text style={styles.buttonText}>+ Add Member</Text>
              </TouchableOpacity>

              <View style={styles.roster}>
                {groupMembers.map((m, i) => (
                  <View key={m.id} style={styles.rosterItem}>
                    <View style={[styles.avatar, { backgroundColor: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEEAD'][i] }]}>
                       <Text style={styles.avatarText}>{m.name.charAt(0)}</Text>
                    </View>
                    <Text style={styles.rosterName}>{m.name}</Text>
                  </View>
                ))}
              </View>
            </GlassCard>
          )}

          {step === 3 && (
            <GlassCard style={styles.card}>
              <View style={styles.successIcon}>
                 <CheckCircle color={Theme.colors.primary} size={64} />
              </View>
              <Text style={[styles.stepTitle, {textAlign: 'center'}]}>{groupName} is Ready!</Text>
              <Text style={[styles.stepDesc, {textAlign: 'center'}]}>You have {groupMembers.length} members locked in.</Text>
              
              <View style={styles.joinCodeBox}>
                 <Text style={styles.joinCodeLabel}>YOUR HUB CODE</Text>
                 <Text style={styles.joinCode}>PH-{Math.floor(1000 + Math.random() * 9000)}</Text>
              </View>
            </GlassCard>
          )}
        </View>

        <View style={styles.footer}>
          <TouchableOpacity style={[styles.navBtn, step === 1 && {opacity: 0}]} onPress={prevStep} disabled={step === 1}>
            <ArrowLeft color="#fff" size={24} />
          </TouchableOpacity>
          
          {step < 3 ? (
            <TouchableOpacity style={styles.primaryBtn} onPress={nextStep}>
              <Text style={styles.primaryBtnText}>Next Step</Text>
              <ArrowRight color="#000" size={20} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.primaryBtn} onPress={finishRegistration}>
              <Text style={styles.primaryBtnText}>Enter Hub</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1, padding: 20 },
  header: { alignItems: 'center', marginBottom: 40, marginTop: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: Theme.colors.text, marginBottom: 15 },
  progressContainer: { flexDirection: 'row', gap: 10 },
  progressDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: Theme.colors.glassBorder },
  progressDotActive: { backgroundColor: Theme.colors.primary, width: 20 },
  content: { flex: 1, justifyContent: 'center' },
  card: { padding: 25 },
  stepTitle: { fontSize: 24, fontWeight: 'bold', color: Theme.colors.text, marginBottom: 10 },
  stepDesc: { fontSize: 16, color: Theme.colors.textMuted, marginBottom: 20 },
  inputRow: { flexDirection: 'row', marginBottom: 15 },
  input: { backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: Theme.colors.glassBorder, borderRadius: 12, padding: 15, color: Theme.colors.text, fontSize: 16, marginBottom: 15 },
  addButton: { padding: 15, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', marginBottom: 20 },
  buttonText: { color: Theme.colors.text, fontWeight: 'bold' },
  roster: { flexDirection: 'row', flexWrap: 'wrap', gap: 15, justifyContent: 'center' },
  rosterItem: { alignItems: 'center', width: 60 },
  avatar: { width: 45, height: 45, borderRadius: 22.5, alignItems: 'center', justifyContent: 'center', marginBottom: 5 },
  avatarText: { color: '#000', fontWeight: 'bold', fontSize: 18 },
  rosterName: { color: Theme.colors.text, fontSize: 12, textAlign: 'center' },
  successIcon: { alignItems: 'center', marginBottom: 20 },
  joinCodeBox: { backgroundColor: 'rgba(0,0,0,0.5)', padding: 20, borderRadius: 15, alignItems: 'center', marginTop: 20 },
  joinCodeLabel: { color: Theme.colors.primary, fontSize: 12, letterSpacing: 2, marginBottom: 5 },
  joinCode: { color: '#fff', fontSize: 32, fontWeight: 'bold', letterSpacing: 5 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  navBtn: { padding: 15, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.1)' },
  primaryBtn: { flexDirection: 'row', backgroundColor: Theme.colors.primary, paddingVertical: 15, paddingHorizontal: 30, borderRadius: 25, alignItems: 'center', gap: 10 },
  primaryBtnText: { color: '#000', fontWeight: 'bold', fontSize: 16 }
});
