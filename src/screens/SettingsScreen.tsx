import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Appbar, List, SegmentedButtons, Switch } from 'react-native-paper';

import { observer } from 'mobx-react-lite';
import { usePaperTheme } from '../context/ThemeContext';


import { NavigationService } from '../services/NavigationService';
import { useSettingsStoreStore } from '../context/StoreContext';

const SettingsScreen = observer(({ navigation, route }: any) => {
  const { theme } = usePaperTheme();
  const SettingsStore = useSettingsStoreStore();
  const handle_Appbar_BackAction_xtxu5h0oq_Press = () => NavigationService.goBack();
  const handle_Switch_h6wnxtr24_ValueChange = () => SettingsStore.toggleSound();
  const handle_SegmentedButtons_q0uu0vlqt_ValueChange = (v) => SettingsStore.setChessAILevel(Number(v));
  const handle_SegmentedButtons_1o7mkovnj_ValueChange = (v) => SettingsStore.setTetrisSpeed(Number(v));
  const handle_SegmentedButtons_bn04kaypy_ValueChange = (v) => SettingsStore.setSnakeSpeed(Number(v));


  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles['View-neygdmzw4']}>
        <Appbar.Header mode="small" elevated={false} testID="appbar-header">
          <Appbar.BackAction size={24} accessibilityLabel="Back" onPress={handle_Appbar_BackAction_xtxu5h0oq_Press} />
          <Appbar.Content title="Settings" titleStyle={{}} subtitleStyle={{}} mode="small" testID="appbar-content" />
        </Appbar.Header>
        <ScrollView style={styles['ScrollView-vhlxa8a90']} contentContainerStyle={{"flexDirection":"column","justifyContent":"flex-start","alignItems":"stretch","padding":10}}>
          <List.Section titleStyle={{}}>
            <List.Subheader children="General" />
            <List.Item title="Sound Effects" description="Enable or disable game sounds" disabled={false} borderless={false} containerStyle={{}} contentStyle={{}} titleStyle={{}} descriptionStyle={{}} titleNumberOfLines={1} descriptionNumberOfLines={2}>
              <Switch disabled={false} value={SettingsStore.soundEnabled} onValueChange={handle_Switch_h6wnxtr24_ValueChange} />
            </List.Item>
          </List.Section>
          <List.Section titleStyle={{}}>
            <List.Subheader children="Chess Settings" />
            <List.Item title="AI Difficulty" description={`Current: Level ${SettingsStore.chessAILevel}`} disabled={false} borderless={false} containerStyle={{}} contentStyle={{}} titleStyle={{}} descriptionStyle={{}} titleNumberOfLines={1} descriptionNumberOfLines={2} />
            <View style={styles['View-illt2upi1']}>
              <SegmentedButtons value={String(SettingsStore.chessAILevel)} multiSelect={false} buttons={[{"value":"1","label":"Easy"},{"value":"2","label":"Medium"},{"value":"3","label":"Hard"}]} onValueChange={handle_SegmentedButtons_q0uu0vlqt_ValueChange} />
            </View>
          </List.Section>
          <List.Section titleStyle={{}}>
            <List.Subheader children="Tetris Settings" />
            <List.Item title="Drop Speed" description={`Current: ${SettingsStore.tetrisSpeed}ms`} disabled={false} borderless={false} containerStyle={{}} contentStyle={{}} titleStyle={{}} descriptionStyle={{}} titleNumberOfLines={1} descriptionNumberOfLines={2} />
            <View style={styles['View-n0aywa5um']}>
              <SegmentedButtons value={String(SettingsStore.tetrisSpeed)} multiSelect={false} buttons={[{"value":"800","label":"Slow"},{"value":"500","label":"Normal"},{"value":"300","label":"Fast"}]} onValueChange={handle_SegmentedButtons_1o7mkovnj_ValueChange} />
            </View>
          </List.Section>
          <List.Section titleStyle={{}}>
            <List.Subheader children="Snake Settings" />
            <List.Item title="Snake Speed" description={`Current: ${SettingsStore.snakeSpeed}ms`} disabled={false} borderless={false} containerStyle={{}} contentStyle={{}} titleStyle={{}} descriptionStyle={{}} titleNumberOfLines={1} descriptionNumberOfLines={2} />
            <View style={styles['View-iiwoa4mrt']}>
              <SegmentedButtons value={String(SettingsStore.snakeSpeed)} multiSelect={false} buttons={[{"value":"300","label":"Slow"},{"value":"200","label":"Normal"},{"value":"100","label":"Fast"}]} onValueChange={handle_SegmentedButtons_bn04kaypy_ValueChange} />
            </View>
          </List.Section>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
});

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
  flex: 1,
  backgroundColor: "#ecf0f1"
},
  'View-neygdmzw4': {
  padding: 10,
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "stretch",
  flex: 1
},
  'ScrollView-vhlxa8a90': {
  flex: 1
},
  'View-illt2upi1': {
  padding: 10,
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "stretch",
  paddingHorizontal: 16,
  paddingBottom: 16
},
  'View-n0aywa5um': {
  padding: 10,
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "stretch",
  paddingHorizontal: 16,
  paddingBottom: 16
},
  'View-iiwoa4mrt': {
  padding: 10,
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "stretch",
  paddingHorizontal: 16,
  paddingBottom: 16
},
});
