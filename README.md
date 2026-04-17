# Student Project Hub 🚀

A sleek, collaborative mobile workspace built to help students code, plan, and organize projects together. Built with React Native & Expo, it features a glassmorphism "Frost Night" UI design that looks incredibly premium.

## 🌟 Key Features

- **Social Hub / Feed**: A central activity stream to post updates, share progress, and stay in the loop. Features image, video, and audio tagging UI.
- **Task Board (Kanban)**: Organize project milestones into `To Do`, `In Progress`, and `Done` columns with smooth state management.
- **Voting Hub (Polls)**: Settle team debates instantly. Create custom polls and vote on architecture, timelines, or features. 
- **Milestones Tracker**: Set and track high-level project goals visually across a project timeline.
- **Profile & Team Roster**: View lab progress, teammate statistics, and manage your current active project group.
- **Custom Navigation**: A handmade animated overlay sidebar that replaces heavy Native UI elements to ensure zero crashes and perfectly smooth routing between tools.

## 🛠 Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) / [Expo](https://expo.dev/) (SDK 52+)
- **Navigation**: `@react-navigation/native-stack` & `@react-navigation/bottom-tabs` (Custom handmade Sidebar overlay)
- **State Management**: `React Context API` configured with `useReducer` for complex localized operations (adding tasks, voting, etc.)
- **Storage**: `@react-native-async-storage/async-storage` for local persistence.
- **Icons & UI**: `lucide-react-native`, `expo-linear-gradient` for deep dark-mode glassmorphic layers.

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js installed, and either the [Expo Go](https://expo.dev/client) app on your phone or an emulator/simulator setup on your local machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ayham-netfaji/student-hup-.git
   cd student-hup-
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   *(Note: The `package.json` contains exactly what is needed without heavily bloated native animation libraries like `react-native-reanimated` saving app compilation size.)*

3. **Start the Expo Development Server:**
   ```bash
   npx expo start
   ```

4. **Launch on Device:**
   Scan the generated QR code in your terminal with the Expo Go app.

## 💬 Development Roadmap
- Integrate full cloud backend via Firebase/Supabase for real multiplayer syncing.
- Push push notifications for major Task board movements.
- Deeper offline synchronization logic.

## 👨‍💻 Contributing
Feel free to fork the repository and submit PRs for any UI improvements or new features you build into the hub!
