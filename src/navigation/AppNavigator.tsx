import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { NavigationContainer, useNavigation, createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef<any>();
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LayoutGrid, PlusCircle, User, CheckSquare, BarChart2, Flag, Menu, X } from 'lucide-react-native';
import { Theme } from '../theme/theme';
import { useAppContext } from '../context/AppContext';

// Screens
import { RegistrationScreen } from '../screens/RegistrationScreen';
import { FeedScreen } from '../screens/FeedScreen';

export const MenuContext = React.createContext({ openMenu: () => {} });
import { CreatePostScreen } from '../screens/CreatePostScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { TasksScreen } from '../screens/TasksScreen';
import { PollsScreen } from '../screens/PollsScreen';
import { MilestonesScreen } from '../screens/MilestonesScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const { width, height } = Dimensions.get('window');

// 🚀 The Handmade "Dev 21st" Custom Sidebar Wrapper
const CustomSidebar = ({ isOpen, closeMenu, navigation }: any) => {
  if (!isOpen) return null;
  return (
    <View style={styles.overlay}>
      <TouchableOpacity style={styles.overlayBg} activeOpacity={1} onPress={closeMenu} />
      <View style={styles.sidebar}>
        <View style={styles.sidebarHeader}>
          <Text style={styles.sidebarTitle}>Workspace</Text>
          <TouchableOpacity onPress={closeMenu} style={styles.closeBtn}>
            <X color={Theme.colors.text} size={24} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.menuItem} onPress={() => { closeMenu(); navigationRef.navigate('HomeTabs'); }}>
          <LayoutGrid color={Theme.colors.primary} size={20} />
          <Text style={styles.menuText}>Social Hub</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => { closeMenu(); navigationRef.navigate('Tasks'); }}>
          <CheckSquare color={Theme.colors.primary} size={20} />
          <Text style={styles.menuText}>Task Board</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => { closeMenu(); navigationRef.navigate('Polls'); }}>
          <BarChart2 color={Theme.colors.primary} size={20} />
          <Text style={styles.menuText}>Voting Hub</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => { closeMenu(); navigationRef.navigate('Milestones'); }}>
          <Flag color={Theme.colors.primary} size={20} />
          <Text style={styles.menuText}>Milestones</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: Theme.colors.background,
        borderTopColor: Theme.colors.glassBorder,
        paddingBottom: 5,
        height: 60,
      },
      tabBarActiveTintColor: Theme.colors.primary,
      tabBarInactiveTintColor: Theme.colors.textMuted,
    }}
  >
    <Tab.Screen name="Feed" component={FeedScreen} options={{ tabBarIcon: ({ color, size }) => <LayoutGrid color={color} size={size} /> }} />
    <Tab.Screen 
      name="Create" 
      component={View} 
      options={{ tabBarIcon: ({ color, size }) => <PlusCircle color={Theme.colors.primary} size={size + 4} />, tabBarLabel: () => null }} 
      listeners={({ navigation }) => ({
        tabPress: (e) => {
          e.preventDefault();
          navigation.navigate('CreatePostModal');
        },
      })}
    />
    <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ({ color, size }) => <User color={color} size={size} /> }} />
  </Tab.Navigator>
);

const MainLayout = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <MenuContext.Provider value={{ openMenu: () => setIsMenuOpen(true) }}>
      <View style={{ flex: 1 }}>
        <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
          <Stack.Screen name="HomeTabs" component={TabNavigator} />
          <Stack.Screen name="Tasks" component={TasksScreen} />
          <Stack.Screen name="Polls" component={PollsScreen} />
          <Stack.Screen name="Milestones" component={MilestonesScreen} />
        </Stack.Navigator>

        <CustomSidebar isOpen={isMenuOpen} closeMenu={() => setIsMenuOpen(false)} />
      </View>
    </MenuContext.Provider>
  );
}

export const AppNavigator = () => {
  const { isRegistered } = useAppContext();

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isRegistered ? (
          <Stack.Screen name="Registration" component={RegistrationScreen} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainLayout} />
            <Stack.Screen name="CreatePostModal" component={CreatePostScreen} options={{ presentation: 'modal' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    zIndex: 200,
    flexDirection: 'row',
  },
  overlayBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  sidebar: {
    width: width * 0.75,
    height: height,
    backgroundColor: '#0B0E11',
    borderRightWidth: 1,
    borderRightColor: Theme.colors.glassBorder,
    paddingTop: 60,
    paddingHorizontal: 20,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 5, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
  },
  sidebarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.glassBorder,
  },
  sidebarTitle: {
    color: Theme.colors.text,
    fontSize: 24,
    fontWeight: 'bold',
  },
  closeBtn: {
    padding: 5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    marginBottom: 12,
    backgroundColor: 'rgba(0, 240, 255, 0.05)',
    borderRadius: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)'
  },
  menuText: {
    color: Theme.colors.text,
    fontSize: 18,
    marginLeft: 15,
    fontWeight: '600',
  }
});
