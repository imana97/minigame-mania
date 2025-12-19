import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Appbar, Button, Text } from 'react-native-paper';
import TetrisGame from '../components/TetrisGame';
import { observer } from 'mobx-react-lite';
import { usePaperTheme } from '../context/ThemeContext';


import { NavigationService } from '../services/NavigationService';
import { useTetrisControlStoreStore } from '../context/StoreContext';

const TetrisGameScreen = observer(({ navigation, route }: any) => {
  const { theme } = usePaperTheme();
  const TetrisControlStore = useTetrisControlStoreStore();
  const handle_Appbar_BackAction_y2m3brbjz_Press = () => NavigationService.goBack();
  const handle_Button_l4dqvskvb_Press = () => TetrisControlStore.moveLeft();
  const handle_Button_gqtf6sjk9_Press = () => TetrisControlStore.moveRight();
  const handle_Button_35b8aa87v_Press = () => TetrisControlStore.moveDown();
  const handle_Button_z0wenhv9w_Press = () => TetrisControlStore.rotate();
  const handle_Button_ybajqxe3a_Press = () => TetrisControlStore.togglePause();
  const handle_Button_4mc9opx3h_Press = () => TetrisControlStore.restart();


  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom', 'left', 'right']}>
      <Appbar.Header mode="small" elevated={false} testID="appbar-header">
        <Appbar.BackAction size={24} accessibilityLabel="Back" onPress={handle_Appbar_BackAction_y2m3brbjz_Press} />
        <Appbar.Content title="Tetris" titleStyle={{}} subtitleStyle={{}} mode="small" testID="appbar-content" />
      </Appbar.Header>
      <ScrollView style={styles['ScrollView-74fsxwg7l']} contentContainerStyle={{"padding":16,"alignItems":"center"}}>
        <TetrisGame leftSignal={TetrisControlStore.moveLeftSignal} rightSignal={TetrisControlStore.moveRightSignal} downSignal={TetrisControlStore.moveDownSignal} rotateSignal={TetrisControlStore.rotateSignal} pauseSignal={TetrisControlStore.pauseSignal} restartSignal={TetrisControlStore.restartSignal} onScoreChange={(score) => TetrisControlStore.setScore(score)} onGameOverChange={(gameOver) => TetrisControlStore.setGameOver(gameOver)} onPausedChange={(paused) => TetrisControlStore.setPaused(paused)} />
        <View style={styles['View-uu92231tk']}>
          <Text style={styles['Text-zrsl81slf']} variant="headlineMedium" children={`Score: ${TetrisControlStore.score}`} />
          {TetrisControlStore.gameOver && (
          <Text style={styles['Text-qfgadpoh3']} variant="headlineSmall" children="GAME OVER" />
          )}
          {TetrisControlStore.paused && (
          <Text style={styles['Text-1pozj4lsg']} variant="headlineSmall" children="PAUSED" />
          )}
          <View style={styles['View-bqlrd57u6']}>
            <View style={styles['View-snvrnbnxr']}>
              <Button style={styles['Button-l4dqvskvb']} children="← Left" mode="contained" dark={false} compact={false} loading={false} icon="" disabled={false} uppercase={false} accessibilityLabel="" accessibilityHint="" accessibilityRole="button" delayLongPress={0} contentStyle={{}} maxFontSizeMultiplier={0} labelStyle={{}} testID="button" onPress={handle_Button_l4dqvskvb_Press} />
              <Button style={styles['Button-gqtf6sjk9']} children="Right →" mode="contained" dark={false} compact={false} loading={false} icon="" disabled={false} uppercase={false} accessibilityLabel="" accessibilityHint="" accessibilityRole="button" delayLongPress={0} contentStyle={{}} maxFontSizeMultiplier={0} labelStyle={{}} testID="button" onPress={handle_Button_gqtf6sjk9_Press} />
            </View>
            <View style={styles['View-56urhgp9i']}>
              <Button style={styles['Button-35b8aa87v']} children="↓ Down" mode="contained" dark={false} compact={false} loading={false} icon="" disabled={false} uppercase={false} accessibilityLabel="" accessibilityHint="" accessibilityRole="button" delayLongPress={0} contentStyle={{}} maxFontSizeMultiplier={0} labelStyle={{}} testID="button" onPress={handle_Button_35b8aa87v_Press} />
              <Button style={styles['Button-z0wenhv9w']} children="⟳ Rotate" mode="contained" dark={false} compact={false} loading={false} icon="" disabled={false} uppercase={false} accessibilityLabel="" accessibilityHint="" accessibilityRole="button" delayLongPress={0} contentStyle={{}} maxFontSizeMultiplier={0} labelStyle={{}} testID="button" onPress={handle_Button_z0wenhv9w_Press} />
            </View>
            <View style={styles['View-drk836821']}>
              <Button style={styles['Button-ybajqxe3a']} children="Pause" mode="outlined" dark={false} compact={false} loading={false} icon="" disabled={false} uppercase={false} accessibilityLabel="" accessibilityHint="" accessibilityRole="button" delayLongPress={0} contentStyle={{}} maxFontSizeMultiplier={0} labelStyle={{}} testID="button" onPress={handle_Button_ybajqxe3a_Press} />
              <Button style={styles['Button-4mc9opx3h']} children="Restart" mode="outlined" dark={false} compact={false} loading={false} icon="" disabled={false} uppercase={false} accessibilityLabel="" accessibilityHint="" accessibilityRole="button" delayLongPress={0} contentStyle={{}} maxFontSizeMultiplier={0} labelStyle={{}} testID="button" onPress={handle_Button_4mc9opx3h_Press} />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
});

export default TetrisGameScreen;

const styles = StyleSheet.create({
  container: {
  flex: 1,
  backgroundColor: "#ecf0f1"
},
  'ScrollView-74fsxwg7l': {
  flex: 1
},
  'View-uu92231tk': {
  padding: 10,
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "center",
  marginTop: 20,
  width: "100%"
},
  'Text-zrsl81slf': {
  marginBottom: 8,
  fontWeight: "bold"
},
  'Text-qfgadpoh3': {
  color: "#e74c3c",
  fontWeight: "bold",
  marginBottom: 8
},
  'Text-1pozj4lsg': {
  color: "#f39c12",
  fontWeight: "bold",
  marginBottom: 8
},
  'View-bqlrd57u6': {
  padding: 10,
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "stretch",
  width: "100%",
  maxWidth: 300,
  gap: 12,
  marginTop: 16
},
  'View-snvrnbnxr': {
  padding: 10,
  flexDirection: "row",
  justifyContent: "flex-start",
  alignItems: "stretch",
  gap: 8
},
  'Button-l4dqvskvb': {
  flex: 1
},
  'Button-gqtf6sjk9': {
  flex: 1
},
  'View-56urhgp9i': {
  padding: 10,
  flexDirection: "row",
  justifyContent: "flex-start",
  alignItems: "stretch",
  gap: 8
},
  'Button-35b8aa87v': {
  flex: 1
},
  'Button-z0wenhv9w': {
  flex: 1
},
  'View-drk836821': {
  padding: 10,
  flexDirection: "row",
  justifyContent: "flex-start",
  alignItems: "stretch",
  gap: 8
},
  'Button-ybajqxe3a': {
  flex: 1
},
  'Button-4mc9opx3h': {
  flex: 1
},
});
