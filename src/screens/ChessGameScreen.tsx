import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Appbar } from 'react-native-paper';
import ChessBoard from '../components/ChessBoard';
import { observer } from 'mobx-react-lite';
import { usePaperTheme } from '../context/ThemeContext';


import { NavigationService } from '../services/NavigationService';
import { useHighScoreStoreStore, useSettingsStoreStore } from '../context/StoreContext';

const ChessGameScreen = observer(({ navigation, route }: any) => {
  const { theme } = usePaperTheme();
  const HighScoreStore = useHighScoreStoreStore();
  const SettingsStore = useSettingsStoreStore();
  const handle_Appbar_BackAction_3iib3955a_Press = () => NavigationService.goBack();


  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom', 'left', 'right']}>
      <Appbar.Header mode="small" elevated={false} testID="appbar-header">
        <Appbar.BackAction size={24} accessibilityLabel="Back" onPress={handle_Appbar_BackAction_3iib3955a_Press} />
        <Appbar.Content title="Chess" titleStyle={{}} subtitleStyle={{}} mode="small" testID="appbar-content" />
      </Appbar.Header>
      <View style={styles['View-c17bb811e']}>
        <ChessBoard aiLevel={SettingsStore.chessAILevel} onGameEnd={(winner, moves) => HighScoreStore.saveScore('chess', moves)} />
      </View>
    </SafeAreaView>
  );
});

export default ChessGameScreen;

const styles = StyleSheet.create({
  container: {
  flex: 1,
  backgroundColor: "#ecf0f1"
},
  'View-c17bb811e': {
  padding: 10,
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "stretch",
  flex: 1
},
});
