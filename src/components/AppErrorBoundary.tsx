import React, { Component, ErrorInfo, ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

/**
 * App-level Error Boundary - catches any unhandled errors in the app
 * and displays a fallback UI instead of crashing.
 * 
 * This wraps the entire app and catches errors that escape screen-level boundaries.
 */
class AppErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to console (gets intercepted and sent to ordox console panel)
    console.error(
      '[App Error] Critical error caught at app level:',
      error.message,
      '\n\nStack:',
      error.stack,
      '\n\nComponent Stack:',
      errorInfo.componentStack
    );

    this.setState({ errorInfo });
  }

  handleRestart = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render() {
    if (this.state.hasError) {
      const { error, errorInfo } = this.state;

      return (
        <View style={styles.container}>
          <View style={styles.errorBox}>
            <Text style={styles.icon}>⚠️</Text>
            <Text style={styles.title}>Something Went Wrong</Text>
            <Text style={styles.subtitle}>The app encountered an unexpected error</Text>
            
            <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent}>
              <Text style={styles.errorMessage}>
                {error?.message || 'An unknown error occurred'}
              </Text>
              
              {error?.stack && (
                <View style={styles.stackContainer}>
                  <Text style={styles.stackTitle}>Stack Trace:</Text>
                  <Text style={styles.stackText}>{error.stack}</Text>
                </View>
              )}
              
              {errorInfo?.componentStack && (
                <View style={styles.stackContainer}>
                  <Text style={styles.stackTitle}>Component Stack:</Text>
                  <Text style={styles.stackText}>{errorInfo.componentStack}</Text>
                </View>
              )}
            </ScrollView>

            <TouchableOpacity style={styles.restartButton} onPress={this.handleRestart}>
              <Text style={styles.restartButtonText}>Restart App</Text>
            </TouchableOpacity>
            
            <Text style={styles.hint}>
              Check the console for full error details
            </Text>
          </View>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d0d0d',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorBox: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#ff4444',
    padding: 24,
    maxWidth: 500,
    width: '100%',
    maxHeight: '90%',
    alignItems: 'center',
  },
  icon: {
    fontSize: 48,
    marginBottom: 16,
  },
  title: {
    color: '#ff4444',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: '#999999',
    fontSize: 14,
    marginBottom: 20,
    textAlign: 'center',
  },
  scrollContainer: {
    maxHeight: 280,
    width: '100%',
    marginBottom: 20,
  },
  scrollContent: {
    paddingBottom: 10,
  },
  errorMessage: {
    color: '#ffffff',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
    textAlign: 'center',
  },
  stackContainer: {
    backgroundColor: '#0d0d0d',
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
    width: '100%',
  },
  stackTitle: {
    color: '#666666',
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  stackText: {
    color: '#aaaaaa',
    fontSize: 10,
    fontFamily: 'monospace',
    lineHeight: 14,
  },
  restartButton: {
    backgroundColor: '#ff4444',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
    width: '100%',
  },
  restartButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  hint: {
    color: '#555555',
    fontSize: 12,
    textAlign: 'center',
  },
});

export default AppErrorBoundary;
