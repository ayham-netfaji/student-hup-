# Student Project Hub - Final Design

## 🎯 Goal & Purpose

A "cool and moderate" React Native app for a mobile dev class. It facilitates student collaboration through a social-style feed and project group management.

## 👥 Target Audience

Student groups (Max 5 members) attending the Lab Internals.

## 🏗️ Architecture

- **Framework**: React Native + Expo.
- **Navigation**: Bottom Tab Navigator + Stack Navigator.
- **State**: React Context API (Shared group data & feed state).
- **Storage**: `AsyncStorage` for local persistence.

## 🎨 Design System: "Frost Night" (Glassmorphism)

- **Background**: Deep Navy/Charcoal `#0B0E11` to `#15191C`.
- **Primary Color**: Vibrant Cyan `#00E5FF`.
- **Secondary Color**: Electric Purple `#BB86FC`.
- **Cards**: Translucent glass effect (`rgba(255, 255, 255, 0.05)`).
- **Icons**: Lucide-React-Native.

## 📑 Feature Checklist

- [X] **Group Registration**: Form with validation (Max 5).
- [X] **Social Feed**: List of student project updates.
- [X] **Post Creation**: Input screen to add to the feed.
- [X] **Profile Screen**: Displaying group members and details.

## 📝 Decision Log

- **Platform**: Chose React Native/Expo for rapid development and ease of testing.
- **Backend**: Chose Local-only state to keep complexity "moderate" for lab demo.
- **Theme**: Chose Frost Night (Glassmorphism) for high visual impact vs minimal alternative.
