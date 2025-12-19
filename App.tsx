// Must be first import - polyfills crypto.getRandomValues() for Parse SDK
import 'react-native-get-random-values';

import React from 'react';
import { NavigationContainer, DefaultTheme as NavigationDefaultTheme, DarkTheme as NavigationDarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { ThemeProvider, usePaperTheme } from './src/context/ThemeContext';
import { StoreProvider } from './src/context/StoreContext';
import { PaperProvider } from 'react-native-paper';
import { initializeParse } from './src/config/parse';
import { initializeConsoleInterceptor } from './src/utils/consoleInterceptor';
import { initializeScreenshotHandler } from './src/utils/screenshotHandler';
import { screens } from './src/navigation/screens';
import AppErrorBoundary from './src/components/AppErrorBoundary';
import ScreenErrorBoundary from './src/components/ScreenErrorBoundary';
import { navigationRef } from './src/services/NavigationService';

// Initialize Parse
initializeParse();

// Initialize console interceptor
initializeConsoleInterceptor();

// Initialize screenshot handler (web only, for Ordox editor)
initializeScreenshotHandler();

const Stack = createNativeStackNavigator();

/**
 * Wrap a screen component with an error boundary
 * This catches runtime errors in the screen and shows a fallback UI
 */
function withErrorBoundary(ScreenComponent: React.ComponentType<any>, screenName: string) {
  return function WrappedScreen(props: any) {
    return (
      <ScreenErrorBoundary screenName={screenName}>
        <ScreenComponent {...props} />
      </ScreenErrorBoundary>
    );
  };
}

function AppNavigator() {
  const { theme, isDark } = usePaperTheme();
  
  // Use separate navigation theme
  const navigationTheme = isDark ? NavigationDarkTheme : NavigationDefaultTheme;

  // Auto-generate linking config from screens array
  const linking = {
    prefixes: [],
    config: {
      screens: screens.reduce((acc, s) => ({ ...acc, [s.name]: s.route }), {} as Record<string, string>)
    }
  };

  return (
    <PaperProvider theme={theme}>
      <NavigationContainer ref={navigationRef} theme={navigationTheme} linking={linking}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {screens.map(s => (
            <Stack.Screen 
              key={s.name} 
              name={s.name} 
              component={withErrorBoundary(s.component, s.name)} 
            />
          ))}
        </Stack.Navigator>
        <StatusBar style={isDark ? 'light' : 'dark'} />
      </NavigationContainer>
    </PaperProvider>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <StoreProvider>
        <ThemeProvider>
          <AppNavigator />
        </ThemeProvider>
      </StoreProvider>
    </AppErrorBoundary>
  );
}

