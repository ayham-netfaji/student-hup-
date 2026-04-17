import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Plus, ChevronRight, ChevronLeft } from 'lucide-react-native';
import { Theme } from '../theme/theme';
import { GlassCard } from '../components/GlassCard';
import { useAppContext, Task } from '../context/AppContext';
import { MenuContext } from '../navigation/AppNavigator';
import { Menu } from 'lucide-react-native';

export const TasksScreen = () => {
  const { tasks, dispatch } = useAppContext();
  const { openMenu } = React.useContext(MenuContext);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      dispatch({
        type: 'ADD_TASK',
        payload: { id: Date.now().toString(), title: newTaskTitle.trim(), status: 'todo' }
      });
      setNewTaskTitle('');
    }
  };

  const moveTask = (id: string, newStatus: Task['status']) => {
    dispatch({ type: 'UPDATE_TASK_STATUS', payload: { id, status: newStatus } });
  };

  const renderTaskItem = (task: Task) => (
    <GlassCard style={styles.taskCard} key={task.id}>
      <Text style={styles.taskTitle}>{task.title}</Text>
      <View style={styles.taskActions}>
        {task.status !== 'todo' && (
          <TouchableOpacity style={styles.actionBtn} onPress={() => moveTask(task.id, task.status === 'done' ? 'in-progress' : 'todo')}>
             <ChevronLeft color={Theme.colors.primary} size={20} />
          </TouchableOpacity>
        )}
        {task.status !== 'done' && (
          <TouchableOpacity style={styles.actionBtn} onPress={() => moveTask(task.id, task.status === 'todo' ? 'in-progress' : 'done')}>
             <ChevronRight color={Theme.colors.primary} size={20} />
          </TouchableOpacity>
        )}
      </View>
    </GlassCard>
  );

  const getTasksByStatus = (status: Task['status']) => tasks.filter(t => t.status === status);

  return (
    <LinearGradient colors={Theme.colors.backgroundGradient} style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        <ScrollView style={styles.scroll}>
          <View style={styles.header}>
            <TouchableOpacity onPress={openMenu} style={{ marginRight: Theme.spacing.md }}>
              <Menu color={Theme.colors.text} size={28} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Task Board</Text>
          </View>

          <GlassCard style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="What needs to be done?"
              placeholderTextColor={Theme.colors.textMuted}
              value={newTaskTitle}
              onChangeText={setNewTaskTitle}
              onSubmitEditing={handleAddTask}
            />
            <TouchableOpacity style={styles.addBtn} onPress={handleAddTask}>
              <Plus color="#000" size={24} />
            </TouchableOpacity>
          </GlassCard>

          <View style={styles.column}>
             <Text style={styles.columnTitle}>TO DO ({getTasksByStatus('todo').length})</Text>
             {getTasksByStatus('todo').map(renderTaskItem)}
          </View>

          <View style={styles.column}>
             <Text style={styles.columnTitle}>IN PROGRESS ({getTasksByStatus('in-progress').length})</Text>
             {getTasksByStatus('in-progress').map(renderTaskItem)}
          </View>

          <View style={styles.column}>
             <Text style={styles.columnTitle}>DONE ({getTasksByStatus('done').length})</Text>
             {getTasksByStatus('done').map(renderTaskItem)}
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
  header: { 
    marginBottom: Theme.spacing.xl, 
    marginTop: Theme.spacing.md, 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  headerTitle: { color: Theme.colors.text, fontSize: 24, fontWeight: 'bold' },
  inputContainer: { flexDirection: 'row', padding: Theme.spacing.sm, marginBottom: Theme.spacing.xl, alignItems: 'center' },
  input: { flex: 1, color: Theme.colors.text, fontSize: 16, paddingHorizontal: Theme.spacing.md },
  addBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: Theme.colors.primary, justifyContent: 'center', alignItems: 'center' },
  column: { marginBottom: Theme.spacing.xl },
  columnTitle: { color: Theme.colors.textMuted, fontSize: 14, fontWeight: 'bold', letterSpacing: 1, marginBottom: Theme.spacing.md },
  taskCard: { padding: Theme.spacing.md, marginBottom: Theme.spacing.sm, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  taskTitle: { color: Theme.colors.text, fontSize: 16, flex: 1, marginRight: Theme.spacing.md },
  taskActions: { flexDirection: 'row', gap: Theme.spacing.sm },
  actionBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.05)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: Theme.colors.glassBorder },
});
