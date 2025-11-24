import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from './src/context/ThemeContext';
import { AttendanceProvider } from './src/context/AttendanceContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <AttendanceProvider>
          <AppNavigator />
          <StatusBar style="auto" />
        </AttendanceProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
