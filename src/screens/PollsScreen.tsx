import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../theme/theme';
import { GlassCard } from '../components/GlassCard';
import { useAppContext, Poll } from '../context/AppContext';
import { MenuContext } from '../navigation/AppNavigator';
import { Menu } from 'lucide-react-native';

export const PollsScreen = () => {
  const { polls, dispatch } = useAppContext();
  const { openMenu } = React.useContext(MenuContext);
  const [newQuestion, setNewQuestion] = useState('');
  const [newOptions, setNewOptions] = useState(['', '']);

  const handleCreatePoll = () => {
    if (newQuestion.trim() && newOptions.filter(o => o.trim()).length >= 2) {
      dispatch({
        type: 'ADD_POLL',
        payload: {
          id: Date.now().toString(),
          question: newQuestion.trim(),
          options: newOptions.filter(o => o.trim()).map((text, i) => ({
            id: `opt-${i}`,
            text: text.trim(),
            votes: 0
          }))
        }
      });
      setNewQuestion('');
      setNewOptions(['', '']);
    }
  };

  const handleVote = (pollId: string, optionId: string) => {
    dispatch({ type: 'VOTE_POLL', payload: { pollId, optionId } });
  };

  return (
    <LinearGradient colors={Theme.colors.backgroundGradient} style={styles.container}>
       <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
          <ScrollView style={styles.scroll}>
            <View style={styles.header}>
               <View style={styles.headerTitleRow}>
                  <TouchableOpacity onPress={openMenu} style={{ marginRight: Theme.spacing.md }}>
                    <Menu color={Theme.colors.text} size={28} />
                  </TouchableOpacity>
                  <Text style={styles.headerTitle}>Voting Hub</Text>
               </View>
               <Text style={styles.headerSub}>Make group decisions together</Text>
            </View>

            <GlassCard style={styles.createCard}>
               <Text style={styles.sectionTitle}>Create New Poll</Text>
               <TextInput
                  style={styles.input}
                  placeholder="Question (e.g. Which API to use?)"
                  placeholderTextColor={Theme.colors.textMuted}
                  value={newQuestion}
                  onChangeText={setNewQuestion}
               />
               {newOptions.map((opt, idx) => (
                  <TextInput
                    key={idx}
                    style={styles.optionInput}
                    placeholder={`Option ${idx + 1}`}
                    placeholderTextColor={Theme.colors.textMuted}
                    value={opt}
                    onChangeText={(text) => {
                       const mapped = [...newOptions];
                       mapped[idx] = text;
                       setNewOptions(mapped);
                    }}
                  />
               ))}
               <TouchableOpacity style={styles.addOptionBtn} onPress={() => setNewOptions([...newOptions, ''])}>
                  <Text style={styles.addOptionText}>+ Add Option</Text>
               </TouchableOpacity>

               <TouchableOpacity style={styles.submitBtn} onPress={handleCreatePoll}>
                 <Text style={styles.submitBtnText}>Create Poll</Text>
               </TouchableOpacity>
            </GlassCard>

            <Text style={styles.activeTitle}>Active Polls</Text>
            {polls.length === 0 && <Text style={styles.emptyText}>No polls created yet.</Text>}

            {polls.map(poll => {
               const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0);
               return (
                 <GlassCard key={poll.id} style={styles.pollCard}>
                    <Text style={styles.pollQuestion}>{poll.question}</Text>
                    {poll.options.map(opt => {
                       const percent = totalVotes === 0 ? 0 : Math.round((opt.votes / totalVotes) * 100);
                       return (
                         <TouchableOpacity key={opt.id} style={styles.optionBtn} onPress={() => handleVote(poll.id, opt.id)}>
                            <View style={[styles.progressFill, { width: `${percent}%` }]} />
                            <View style={styles.optionRow}>
                              <Text style={styles.optionText}>{opt.text}</Text>
                              <Text style={styles.optionPercent}>{percent}% ({opt.votes})</Text>
                            </View>
                         </TouchableOpacity>
                       );
                    })}
                 </GlassCard>
               );
            })}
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
  createCard: { padding: Theme.spacing.md, marginBottom: Theme.spacing.xl },
  sectionTitle: { color: Theme.colors.text, fontSize: 18, fontWeight: 'bold', marginBottom: Theme.spacing.md },
  input: { backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 8, padding: Theme.spacing.md, color: Theme.colors.text, marginBottom: Theme.spacing.md, borderWidth: 1, borderColor: Theme.colors.glassBorder },
  optionInput: { backgroundColor: 'rgba(0,0,0,0.1)', borderRadius: 8, padding: Theme.spacing.md, color: Theme.colors.text, marginBottom: Theme.spacing.md, borderWidth: 1, borderColor: Theme.colors.glassBorder },
  addOptionBtn: { padding: Theme.spacing.sm, alignItems: 'center', marginBottom: Theme.spacing.md },
  addOptionText: { color: Theme.colors.primary, fontWeight: 'bold' },
  submitBtn: { backgroundColor: Theme.colors.primary, padding: Theme.spacing.md, borderRadius: 8, alignItems: 'center' },
  submitBtnText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  activeTitle: { color: Theme.colors.text, fontSize: 20, fontWeight: 'bold', marginBottom: Theme.spacing.md },
  emptyText: { color: Theme.colors.textMuted, fontStyle: 'italic', marginBottom: Theme.spacing.xl },
  pollCard: { padding: Theme.spacing.md, marginBottom: Theme.spacing.md },
  pollQuestion: { color: Theme.colors.text, fontSize: 18, fontWeight: 'bold', marginBottom: Theme.spacing.lg },
  optionBtn: { height: 44, backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 8, marginBottom: Theme.spacing.sm, overflow: 'hidden', justifyContent: 'center', borderWidth: 1, borderColor: Theme.colors.glassBorder },
  progressFill: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: 'rgba(0, 240, 255, 0.2)' },
  optionRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: Theme.spacing.md, zIndex: 1 },
  optionText: { color: Theme.colors.text, fontWeight: '600' },
  optionPercent: { color: Theme.colors.textMuted },
});
