import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Appbar, Card, List, Text } from 'react-native-paper';

import { observer } from 'mobx-react-lite';
import { usePaperTheme } from '../context/ThemeContext';

import { useFocusEffect } from '@react-navigation/native';
import { NavigationService } from '../services/NavigationService';
import { useHighScoreStoreStore } from '../context/StoreContext';

const HighScoresScreen = observer(({ navigation, route }: any) => {
  const { theme } = usePaperTheme();
  const HighScoreStore = useHighScoreStoreStore();
  const handle_Appbar_BackAction_wgunol8rd_Press = () => NavigationService.goBack();
  const handle_Appbar_Action_dati68ck9_Press = () => HighScoreStore.resetScores();

  // Screen lifecycle
  useEffect(() => {
    // onEnter - runs when screen mounts
    try {
        HighScoreStore.fetchScores();
    } catch (error) {
      console.error('[Lifecycle Error] onEnter:', error);
    }

    // onLeave - cleanup when screen unmounts
    return () => {
      try {
        // No onLeave handler
      } catch (error) {
        console.error('[Lifecycle Error] onLeave:', error);
      }
    };
  }, [navigation, route]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]} edges={['bottom', 'left', 'right']}>
      <Appbar.Header mode="small" elevated={false} testID="appbar-header">
        <Appbar.BackAction size={24} accessibilityLabel="Back" onPress={handle_Appbar_BackAction_wgunol8rd_Press} />
        <Appbar.Content title="High Scores" titleStyle={{}} subtitleStyle={{}} mode="small" testID="appbar-content" />
        <Appbar.Action icon="delete" size={24} onPress={handle_Appbar_Action_dati68ck9_Press} />
      </Appbar.Header>
      <View style={styles['View-mngm47e1n']}>
        <ScrollView style={styles['ScrollView-jj85o9hfm']} contentContainerStyle={{"flexDirection":"column","justifyContent":"flex-start","alignItems":"stretch","padding":10}}>
          <View style={styles['View-drwikagxy']}>
            <Card mode="elevated" elevation={1} disabled={false} accessible={true} contentStyle={{}} testID="card">
              <Card.Title title="♟️ Chess - Top Scores" subtitle="" titleStyle={{}} titleNumberOfLines={1} titleVariant="bodyLarge" subtitleStyle={{}} subtitleNumberOfLines={1} subtitleVariant="bodyMedium" leftStyle={{}} rightStyle={{}} />
              <Card.Content>
                {true && (
                <Text children="No scores yet. Play to set a record!" />
                )}
                <FlatList
                  data={HighScoreStore.chessScores || []}
                  renderItem={({ item, index }) => (
                  <List.Item title={`${item.score} moves`} description={new Date(item.date).toLocaleDateString()} disabled={false} borderless={false} containerStyle={{}} contentStyle={{}} titleStyle={{}} descriptionStyle={{}} titleNumberOfLines={1} descriptionNumberOfLines={2} />
                  )}
                  keyExtractor={(item, index) => index.toString()}
                />
              </Card.Content>
            </Card>
            <Card mode="elevated" elevation={1} disabled={false} accessible={true} contentStyle={{}} testID="card">
              <Card.Title title="🧱 Tetris - Top Scores" subtitle="" titleStyle={{}} titleNumberOfLines={1} titleVariant="bodyLarge" subtitleStyle={{}} subtitleNumberOfLines={1} subtitleVariant="bodyMedium" leftStyle={{}} rightStyle={{}} />
              <Card.Content>
                {true && (
                <Text children="No scores yet. Play to set a record!" />
                )}
                <FlatList
                  data={HighScoreStore.tetrisScores || []}
                  renderItem={({ item, index }) => (
                  <List.Item title={`${item.score} points`} description={new Date(item.date).toLocaleDateString()} disabled={false} borderless={false} containerStyle={{}} contentStyle={{}} titleStyle={{}} descriptionStyle={{}} titleNumberOfLines={1} descriptionNumberOfLines={2} />
                  )}
                  keyExtractor={(item, index) => index.toString()}
                />
              </Card.Content>
            </Card>
            <Card mode="elevated" elevation={1} disabled={false} accessible={true} contentStyle={{}} testID="card">
              <Card.Title title="🐍 Snake - Top Scores" subtitle="" titleStyle={{}} titleNumberOfLines={1} titleVariant="bodyLarge" subtitleStyle={{}} subtitleNumberOfLines={1} subtitleVariant="bodyMedium" leftStyle={{}} rightStyle={{}} />
              <Card.Content>
                {true && (
                <Text children="No scores yet. Play to set a record!" />
                )}
                <FlatList
                  data={HighScoreStore.snakeScores || []}
                  renderItem={({ item, index }) => (
                  <List.Item title={`${item.score} points`} description={new Date(item.date).toLocaleDateString()} disabled={false} borderless={false} containerStyle={{}} contentStyle={{}} titleStyle={{}} descriptionStyle={{}} titleNumberOfLines={1} descriptionNumberOfLines={2} />
                  )}
                  keyExtractor={(item, index) => index.toString()}
                />
              </Card.Content>
            </Card>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
});

export default HighScoresScreen;

const styles = StyleSheet.create({
  container: {
  flex: 1,
  backgroundColor: "#ecf0f1"
},
  'View-mngm47e1n': {
  padding: 10,
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "stretch",
  flex: 1
},
  'ScrollView-jj85o9hfm': {
  flex: 1
},
  'View-drwikagxy': {
  padding: 16,
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "stretch",
  gap: 16
},
});
