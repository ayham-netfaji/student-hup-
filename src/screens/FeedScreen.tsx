import React from 'react';
import { StyleSheet, View, Text, FlatList, RefreshControl, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MessageSquare, Heart, Share2, PlusCircle, Menu } from 'lucide-react-native';
import { Theme } from '../theme/theme';
import { GlassCard } from '../components/GlassCard';
import { useAppContext } from '../context/AppContext';
import { MenuContext } from '../navigation/AppNavigator';

export const FeedScreen: React.FC = () => {
  const { posts } = useAppContext();
  const { openMenu } = React.useContext(MenuContext);
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const renderPost = ({ item }: { item: any }) => (
    <GlassCard style={styles.postCard}>
      <View style={styles.postHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.user?.[0] || 'U'}</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.user}</Text>
          <Text style={styles.postTime}>{item.timestamp}</Text>
        </View>
      </View>
      <Text style={styles.postContent}>{item.content}</Text>
      <View style={styles.postFooter}>
        <View style={styles.footerAction}>
          <Heart color={Theme.colors.textMuted} size={18} />
          <Text style={styles.footerActionText}>24</Text>
        </View>
        <View style={styles.footerAction}>
          <MessageSquare color={Theme.colors.textMuted} size={18} />
          <Text style={styles.footerActionText}>5</Text>
        </View>
        <View style={styles.footerAction}>
          <Share2 color={Theme.colors.textMuted} size={18} />
        </View>
      </View>
    </GlassCard>
  );

  return (
    <LinearGradient colors={Theme.colors.backgroundGradient} style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <View style={styles.headerTitleRow}>
            <TouchableOpacity onPress={openMenu} style={styles.menuButton}>
              <Menu color={Theme.colors.text} size={28} />
            </TouchableOpacity>
            <Text style={styles.title}>Hub Feed</Text>
          </View>
          <PlusCircle color={Theme.colors.primary} size={28} />
        </View>

        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={renderPost}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Theme.colors.primary} />
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No project updates yet. Be the first to share!</Text>
            </View>
          }
        />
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
  headerTitleRow: { flexDirection: 'row', alignItems: 'center' },
  menuButton: { marginRight: Theme.spacing.md },
  title: {
    color: Theme.colors.text,
    fontSize: 24,
    fontWeight: 'bold',
  },
  listContent: { padding: Theme.spacing.md },
  postCard: { marginBottom: Theme.spacing.md, padding: Theme.spacing.md },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: Theme.spacing.sm },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Theme.spacing.sm,
  },
  avatarText: { color: '#000', fontWeight: 'bold' },
  userInfo: { flex: 1 },
  userName: { color: Theme.colors.text, fontWeight: 'bold' },
  postTime: { color: Theme.colors.textMuted, fontSize: 12 },
  postContent: { color: Theme.colors.text, fontSize: 15, lineHeight: 22, marginVertical: Theme.spacing.sm },
  postFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: Theme.spacing.sm, borderTopWidth: 1, borderTopColor: Theme.colors.glassBorder, paddingTop: Theme.spacing.sm },
  footerAction: { flexDirection: 'row', alignItems: 'center' },
  footerActionText: { color: Theme.colors.textMuted, marginLeft: 4, fontSize: 14 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', padding: Theme.spacing.xl, marginTop: 100 },
  emptyText: { color: Theme.colors.textMuted, textAlign: 'center', fontSize: 16 },
});
