import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface GroupMember { id: string; name: string; }
export interface Post { id: string; user: string; content: string; timestamp: string; }
export interface Task { id: string; title: string; status: 'todo' | 'in-progress' | 'done'; assignee?: string; }
export interface PollOption { id: string; text: string; votes: number; }
export interface Poll { id: string; question: string; options: PollOption[]; }
export interface Milestone { id: string; title: string; isCompleted: boolean; }

export interface AppState {
  groupName: string;
  groupMembers: GroupMember[];
  posts: Post[];
  tasks: Task[];
  polls: Poll[];
  milestones: Milestone[];
  isRegistered: boolean;
}

type Action =
  | { type: 'LOAD_DATA'; payload: Partial<AppState> }
  | { type: 'SET_GROUP_NAME'; payload: string }
  | { type: 'ADD_MEMBER'; payload: GroupMember }
  | { type: 'REMOVE_MEMBER'; payload: string }
  | { type: 'COMPLETE_REGISTRATION' }
  | { type: 'ADD_POST'; payload: Post }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK_STATUS'; payload: { id: string; status: Task['status'] } }
  | { type: 'ADD_POLL'; payload: Poll }
  | { type: 'VOTE_POLL'; payload: { pollId: string; optionId: string } }
  | { type: 'ADD_MILESTONE'; payload: Milestone }
  | { type: 'TOGGLE_MILESTONE'; payload: string }
  | { type: 'LEAVE_GROUP' };

const initialState: AppState = {
  groupName: '', groupMembers: [], posts: [], tasks: [], polls: [], milestones: [], isRegistered: false,
};

const appReducer = (state: AppState, action: Action): AppState => {
  let newState = state;
  switch (action.type) {
    case 'LOAD_DATA': newState = { ...state, ...action.payload }; break;
    case 'SET_GROUP_NAME': newState = { ...state, groupName: action.payload }; break;
    case 'ADD_MEMBER': newState = { ...state, groupMembers: [...state.groupMembers, action.payload] }; break;
    case 'REMOVE_MEMBER': newState = { ...state, groupMembers: state.groupMembers.filter(m => m.id !== action.payload) }; break;
    case 'COMPLETE_REGISTRATION': newState = { ...state, isRegistered: true }; break;
    case 'ADD_POST': newState = { ...state, posts: [action.payload, ...state.posts] }; break;
    case 'ADD_TASK': newState = { ...state, tasks: [...state.tasks, action.payload] }; break;
    case 'UPDATE_TASK_STATUS': newState = { ...state, tasks: state.tasks.map(t => t.id === action.payload.id ? { ...t, status: action.payload.status } : t) }; break;
    case 'ADD_POLL': newState = { ...state, polls: [...state.polls, action.payload] }; break;
    case 'VOTE_POLL': newState = { ...state, polls: state.polls.map(p => p.id === action.payload.pollId ? { ...p, options: p.options.map(o => o.id === action.payload.optionId ? { ...o, votes: o.votes + 1 } : o) } : p) }; break;
    case 'ADD_MILESTONE': newState = { ...state, milestones: [...state.milestones, action.payload] }; break;
    case 'TOGGLE_MILESTONE': newState = { ...state, milestones: state.milestones.map(m => m.id === action.payload ? { ...m, isCompleted: !m.isCompleted } : m) }; break;
    case 'LEAVE_GROUP': newState = initialState; break;
    default: return state;
  }
  return newState;
};

interface AppContextType extends AppState {
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);
const STORAGE_KEY = '@student_hub_v2'; // New key ensures clean slate for new state shape

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) dispatch({ type: 'LOAD_DATA', payload: JSON.parse(saved) });
      } catch (e) {
        console.error('Failed to load data', e);
      }
    };
    loadData();
  }, []);

  // Save on state change
  useEffect(() => {
    try {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save data', e);
    }
  }, [state]);

  return <AppContext.Provider value={{ ...state, dispatch }}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
};
