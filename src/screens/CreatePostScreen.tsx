import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Image as ImageIcon, Video, Mic, Send, X } from 'lucide-react-native';
import { Theme } from '../theme/theme';
import { GlassCard } from '../components/GlassCard';
import { StyledButton } from '../components/StyledButton';
import { useAppContext } from '../context/AppContext';

export const CreatePostScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [content, setContent] = useState('');
  const { groupMembers, dispatch } = useAppContext();

  const handlePost = () => {
    if (content.trim()) {
      const user = groupMembers.length > 0 ? groupMembers[0].name : 'Student';
      dispatch({
        type: 'ADD_POST',
        payload: {
          id: Date.now().toString(),
          user,
          content,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      });
      setContent('');
      navigation.goBack();
    }
  };

  return (
    <LinearGradient colors={Theme.colors.backgroundGradient} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <X color={Theme.colors.text} size={28} />
          </TouchableOpacity>
          <Text style={styles.title}>New Update</Text>
          <TouchableOpacity onPress={handlePost} disabled={!content.trim()}>
            <Send color={content.trim() ? Theme.colors.primary : Theme.colors.textMuted} size={28} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <TextInput
            style={styles.input}
            multiline
            placeholder="What's happening in your project?"
            placeholderTextColor={Theme.colors.textMuted}
            value={content}
            onChangeText={setContent}
            autoFocus
          />
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.bottomBar}
        >
          <View style={styles.toolbar}>
            <TouchableOpacity style={styles.toolItem}>
              <ImageIcon color={Theme.colors.secondary} size={24} />
              <Text style={styles.toolText}>Image</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolItem}>
              <Video color={Theme.colors.primary} size={24} />
              <Text style={styles.toolText}>Video</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolItem}>
              <Mic color="#FF9E00" size={24} />
              <Text style={styles.toolText}>Audio</Text>
            </TouchableOpacity>
          </View>
          
          <StyledButton title="Post Update" onPress={handlePost} style={styles.postButton} />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Theme.spacing.lg,
    paddingVertical: Theme.spacing.md,
  },
  title: { color: Theme.colors.text, fontSize: 20, fontWeight: 'bold' },
  content: { padding: Theme.spacing.lg, flex: 1 },
  input: {
    color: Theme.colors.text,
    fontSize: 20,
    textAlignVertical: 'top',
    flex: 1,
  },
  bottomBar: { 
    padding: Theme.spacing.lg,
    backgroundColor: Theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.glassBorder,
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: Theme.spacing.lg,
    paddingBottom: Theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  toolItem: { alignItems: 'center' },
  toolText: { color: Theme.colors.textMuted, fontSize: 12, marginTop: 6, fontWeight: '500' },
  postButton: { width: '100%' },
});
