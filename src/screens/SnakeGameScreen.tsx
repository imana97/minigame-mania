import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Appbar } from 'react-native-paper';
import SnakeGame from '../components/SnakeGame';
import { observer } from 'mobx-react-lite';
import { usePaperTheme } from '../context/ThemeContext';


import { NavigationService } from '../services/NavigationService';
import { useHighScoreStoreStore, useSettingsStoreStore } from '../context/StoreContext';

const SnakeGameScreen = observer(({ navigation, route }: any) => {
  const { theme } = usePaperTheme();
  const HighScoreStore = useHighScoreStoreStore();
  const SettingsStore = useSettingsStoreStore();
  const handle_Appbar_BackAction_0vx9v1kpi_Press = () => NavigationService.goBack();


  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom', 'left', 'right']}>
      <Appbar.Header mode="small" elevated={false} testID="appbar-header">
        <Appbar.BackAction size={24} accessibilityLabel="Back" onPress={handle_Appbar_BackAction_0vx9v1kpi_Press} />
        <Appbar.Content title="Snake" titleStyle={{}} subtitleStyle={{}} mode="small" testID="appbar-content" />
      </Appbar.Header>
      <View style={styles['View-qdrdoefrf']}>
        <SnakeGame speed={SettingsStore.snakeSpeed} onGameOver={(score) => HighScoreStore.saveScore('snake', score)} />
      </View>
    </SafeAreaView>
  );
});

export default SnakeGameScreen;

const styles = StyleSheet.create({
  container: {
  flex: 1,
  backgroundColor: "#ecf0f1"
},
  'View-qdrdoefrf': {
  padding: 10,
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "stretch",
  flex: 1
},
});
