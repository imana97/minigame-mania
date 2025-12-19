import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Appbar, Button, Card, Divider, Text } from 'react-native-paper';

import { observer } from 'mobx-react-lite';
import { usePaperTheme } from '../context/ThemeContext';


import { NavigationService } from '../services/NavigationService';


const HomeHubScreen = observer(({ navigation, route }: any) => {
  const { theme } = usePaperTheme();

  const handle_Appbar_Action_q5rhrsew2_Press = () => NavigationService.navigate('Settings');
  const handle_Button_ob1587hj1_Press = () => NavigationService.navigate('ChessGame');
  const handle_Button_s5hyezuwi_Press = () => NavigationService.navigate('TetrisGame');
  const handle_Button_9glgkkwhn_Press = () => NavigationService.navigate('SnakeGame');
  const handle_Button_ej3vkw2f9_Press = () => NavigationService.navigate('HighScores');
  const handle_Button_cz6f8oq8y_Press = () => NavigationService.navigate('Settings');


  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom', 'left', 'right']}>
      <Appbar.Header mode="small" elevated={false} testID="appbar-header">
        <Appbar.Content title="MiniGame Mania" titleStyle={{}} subtitleStyle={{}} mode="small" testID="appbar-content" />
        <Appbar.Action icon="cog" size={24} onPress={handle_Appbar_Action_q5rhrsew2_Press} />
      </Appbar.Header>
      <ScrollView style={styles['ScrollView-6lvqspizu']} contentContainerStyle={{"flexDirection":"column","justifyContent":"flex-start","alignItems":"stretch","padding":10}}>
        <View style={styles['View-l6uvma5yu']}>
          <Text style={styles['Text-2zb3p83de']} variant="headlineLarge" children="Text">
            <Text children="🎮 Choose Your Game" />
          </Text>
          <Card style={styles['Card-8au9mt5ha']} mode="elevated" elevation={1} disabled={false} accessible={true} contentStyle={{}} testID="card">
            <Card.Content>
              <Text style={styles['Text-mhh0a7h9k']} variant="headlineMedium" children="Text">
                <Text children="♟️ Chess" />
              </Text>
              <Text children="Battle against AI in a classic game of strategy" />
            </Card.Content>
            <Card.Actions>
              <Button children="Play Chess" mode="contained" dark={false} compact={false} loading={false} icon="" disabled={false} uppercase={false} accessibilityLabel="" accessibilityHint="" accessibilityRole="button" delayLongPress={0} contentStyle={{}} maxFontSizeMultiplier={0} labelStyle={{}} testID="button" onPress={handle_Button_ob1587hj1_Press} />
            </Card.Actions>
          </Card>
          <Card style={styles['Card-89ontoy2d']} mode="elevated" elevation={1} disabled={false} accessible={true} contentStyle={{}} testID="card">
            <Card.Content>
              <Text style={styles['Text-3tkrndtz1']} variant="headlineMedium" children="Text">
                <Text children="🧱 Tetris" />
              </Text>
              <Text children="Stack blocks and clear lines in this timeless puzzle" />
            </Card.Content>
            <Card.Actions>
              <Button children="Play Tetris" mode="contained" dark={false} compact={false} loading={false} icon="" disabled={false} uppercase={false} accessibilityLabel="" accessibilityHint="" accessibilityRole="button" delayLongPress={0} contentStyle={{}} maxFontSizeMultiplier={0} labelStyle={{}} testID="button" onPress={handle_Button_s5hyezuwi_Press} />
            </Card.Actions>
          </Card>
          <Card style={styles['Card-gq832e8dm']} mode="elevated" elevation={1} disabled={false} accessible={true} contentStyle={{}} testID="card">
            <Card.Content>
              <Text style={styles['Text-w3pnjes3q']} variant="headlineMedium" children="Text">
                <Text children="🐍 Snake" />
              </Text>
              <Text children="Guide your snake to eat food and grow longer" />
            </Card.Content>
            <Card.Actions>
              <Button children="Play Snake" mode="contained" dark={false} compact={false} loading={false} icon="" disabled={false} uppercase={false} accessibilityLabel="" accessibilityHint="" accessibilityRole="button" delayLongPress={0} contentStyle={{}} maxFontSizeMultiplier={0} labelStyle={{}} testID="button" onPress={handle_Button_9glgkkwhn_Press} />
            </Card.Actions>
          </Card>
          <Divider style={styles['Divider-5vwht9mv4']} horizontalInset={false} bold={false} />
          <View style={styles['View-zwtrh88xv']}>
            <Button style={styles['Button-ej3vkw2f9']} children="🏆 High Scores" mode="outlined" dark={false} compact={false} loading={false} icon="" disabled={false} uppercase={false} accessibilityLabel="" accessibilityHint="" accessibilityRole="button" delayLongPress={0} contentStyle={{}} maxFontSizeMultiplier={0} labelStyle={{}} testID="button" onPress={handle_Button_ej3vkw2f9_Press} />
            <Button style={styles['Button-cz6f8oq8y']} children="⚙️ Settings" mode="outlined" dark={false} compact={false} loading={false} icon="" disabled={false} uppercase={false} accessibilityLabel="" accessibilityHint="" accessibilityRole="button" delayLongPress={0} contentStyle={{}} maxFontSizeMultiplier={0} labelStyle={{}} testID="button" onPress={handle_Button_cz6f8oq8y_Press} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
});

export default HomeHubScreen;

const styles = StyleSheet.create({
  container: {
  flex: 1,
  backgroundColor: "#ecf0f1"
},
  'ScrollView-6lvqspizu': {
  flex: 1
},
  'View-l6uvma5yu': {
  padding: 16,
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "stretch",
  gap: 16
},
  'Text-2zb3p83de': {
  textAlign: "center",
  marginBottom: 8
},
  'Card-8au9mt5ha': {
  marginBottom: 12
},
  'Text-mhh0a7h9k': {
  marginBottom: 8
},
  'Card-89ontoy2d': {
  marginBottom: 12
},
  'Text-3tkrndtz1': {
  marginBottom: 8
},
  'Card-gq832e8dm': {
  marginBottom: 12
},
  'Text-w3pnjes3q': {
  marginBottom: 8
},
  'Divider-5vwht9mv4': {
  marginVertical: 16
},
  'View-zwtrh88xv': {
  padding: 10,
  flexDirection: "row",
  justifyContent: "flex-start",
  alignItems: "stretch",
  gap: 12
},
  'Button-ej3vkw2f9': {
  flex: 1
},
  'Button-cz6f8oq8y': {
  flex: 1
},
});
