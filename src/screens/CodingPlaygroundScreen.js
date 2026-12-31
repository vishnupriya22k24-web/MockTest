import React, { useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';
import { useAuth } from '../context/AuthContext';
import { completeLevel } from '../utils/levelProgress';
import { levels } from '../data/levels';

const blockLabels = {
  move_forward: ['Move forward', '↑', '#46B7E9'],
  turn_right: ['Turn right', '↻', '#43D3C6'],
  turn_left: ['Turn left', '↺', '#A78BFA'],
  repeat_2: ['Repeat 2', '×2', '#FFD166'],
  repeat_3: ['Repeat 3', '×3', '#FF9F43'],
  repeat_4: ['Repeat 4', '×4', '#EF6461'],
  repeat_5: ['Repeat 5', '×5', '#F5A623'],
  if_path_clear: ['If clear', '?', '#43D3C6'],
  if_obstacle: ['If obstacle', '!', '#FF9F43'],
  else: ['Else', 'EL', '#A78BFA'],
  create_function: ['Create function', 'ƒ', '#7C5CFC'],
  call_function: ['Call function', 'CALL', '#46B7E9'],
};

export default function CodingPlaygroundScreen({ navigation, route }) {
  const { currentUser } = useAuth();
  const { width } = useWindowDimensions();
  const compact = width < 520;
  const routePuzzleId = route.params?.puzzleId;
  const puzzle = useMemo(() => {
    if (routePuzzleId) {
      return levels.find((item) => item.id === routePuzzleId) || levels[0];
    }

    const pathId = route.params?.pathId;
    const level = route.params?.level || 1;
    if (pathId) {
      return (
        levels.find(
          (item) =>
            item.id.startsWith(`${pathId}-`) &&
            Number(item.id.slice(item.id.lastIndexOf('-') + 1)) === level,
        ) || levels[0]
      );
    }

    const styles = StyleSheet.create({
      page: {
        flex: 1,
        backgroundColor: mobileTheme.colors.background.primary,
      },
      content: {
        padding: 16,
        paddingBottom: 32,
      },
      header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      },
      backButton: {
        alignSelf: 'flex-start',
        marginBottom: 10,
      },
      backText: {
        color: mobileTheme.colors.text.secondary,
        fontWeight: '800',
      },
      title: {
        color: mobileTheme.colors.text.primary,
        fontSize: 28,
        fontWeight: '800',
      },
      description: {
        color: mobileTheme.colors.text.secondary,
        lineHeight: 20,
        marginTop: 4,
      },
      levelBadge: {
        borderRadius: 999,
        backgroundColor: '#E8E0FF',
        paddingHorizontal: 12,
        paddingVertical: 8,
      },
      levelBadgeText: {
        color: mobileTheme.colors.primary.dark,
        fontWeight: '800',
      },
      playground: {
        borderRadius: 24,
        backgroundColor: '#FFFFFF',
        marginTop: 14,
        padding: 14,
      },
      sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      },
      sectionTitle: {
        color: mobileTheme.colors.text.primary,
        fontSize: 17,
        fontWeight: '800',
      },
      concept: {
        maxWidth: '55%',
        color: mobileTheme.colors.primary.dark,
        fontSize: 11,
        fontWeight: '800',
        textAlign: 'right',
      },
      gridShell: {
        alignItems: 'center',
        borderRadius: 18,
        backgroundColor: '#F3F4FF',
        marginTop: 10,
        overflow: 'hidden',
        padding: 8,
      },
      grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
      },
      cell: {
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E8EAF8',
      },
      destinationCell: {
        backgroundColor: '#FFF7D6',
      },
      obstacleCell: {
        backgroundColor: '#625F78',
      },
      destinationIcon: {
        fontSize: 20,
      },
      starIcon: {
        position: 'absolute',
        top: 2,
        right: 3,
        color: '#F5A623',
        fontSize: 14,
      },
      obstacleIcon: {
        color: '#FFFFFF',
        fontSize: 20,
      },
      robot: {
        width: '72%',
        height: '72%',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 12,
        backgroundColor: '#7C5CFC',
      },
      robotText: {
        fontSize: 18,
      },
      statusCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: 12,
        backgroundColor: '#F7F8FF',
        marginTop: 10,
        paddingHorizontal: 12,
        paddingVertical: 9,
      },
      statusLabel: {
        color: mobileTheme.colors.text.muted,
        fontSize: 12,
      },
      statusText: {
        color: mobileTheme.colors.primary.dark,
        fontSize: 12,
        fontWeight: '800',
      },
      toolboxSection: {
        marginTop: 14,
      },
      toolbox: {
        gap: 8,
        paddingTop: 10,
      },
      toolBlock: {
        width: 108,
        height: 76,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: '#FFFFFF',
        borderRadius: 16,
      },
      toolIcon: {
        color: '#FFFFFF',
        fontSize: 21,
        fontWeight: '800',
      },
      toolLabel: {
        color: '#FFFFFF',
        fontSize: 11,
        fontWeight: '800',
        marginTop: 4,
      },
      workspaceSection: {
        marginTop: 14,
      },
      blockCount: {
        color: mobileTheme.colors.text.muted,
        fontSize: 12,
        fontWeight: '800',
      },
      workspace: {
        minHeight: 106,
        alignItems: 'center',
        gap: 8,
        paddingTop: 10,
      },
      emptyWorkspace: {
        width: 280,
        height: 96,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#DDD8F1',
        borderStyle: 'dashed',
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
      },
      emptyText: {
        color: mobileTheme.colors.text.muted,
        fontSize: 12,
      },
      workspaceBlock: {
        width: 92,
        height: 96,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: '#FFFFFF',
        borderRadius: 16,
      },
      workspaceNumber: {
        position: 'absolute',
        left: 7,
        top: 5,
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '800',
      },
      workspaceIcon: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '800',
      },
      workspaceLabel: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '800',
        marginTop: 5,
      },
      controls: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 14,
      },
      controlButton: {
        flex: 1,
        minHeight: 54,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
      },
      resetButton: {
        backgroundColor: '#FFFFFF',
      },
      runButton: {
        backgroundColor: mobileTheme.colors.primary.main,
      },
      resetText: {
        color: mobileTheme.colors.text.secondary,
        fontWeight: '800',
      },
      runText: {
        color: '#FFFFFF',
        fontWeight: '800',
      },
      hintCard: {
        borderRadius: 16,
        backgroundColor: '#FFF7D6',
        marginTop: 12,
        padding: 14,
      },
      hintTitle: {
        color: mobileTheme.colors.text.primary,
        fontWeight: '800',
      },
      hintText: {
        color: mobileTheme.colors.text.secondary,
        marginTop: 4,
      },
      pressed: {
        opacity: 0.82,
        transform: [{ scale: 0.985 }],
      },
    });
    return levels[0];
  }, [route.params, routePuzzleId]);

  const [workspace, setWorkspace] = useState([]);
  const [robotPosition, setRobotPosition] = useState(puzzle.start);
  const [executionState, setExecutionState] = useState('ready');
  const [collectedStars, setCollectedStars] = useState([]);

  const addBlock = (blockId) => {
    if (workspace.length >= 12) {
      return;
    }
    setWorkspace((current) => [...current, blockId]);
  };

  const removeBlock = (index) => {
    setWorkspace((current) => current.filter((_, itemIndex) => itemIndex !== index));
  };

  const resetPuzzle = () => {
    setWorkspace([]);
    setRobotPosition(puzzle.start);
    setExecutionState('ready');
    setCollectedStars([]);
  };

  const runProgram = () => {
    if (workspace.length === 0) {
      setExecutionState('add-blocks');
      return;
    }

    setExecutionState('running');
    let nextPosition = { ...puzzle.start };
    const nextCollected = [];

    workspace.forEach((blockId) => {
      if (
        blockId === 'move_forward' &&
        nextPosition.column < puzzle.grid.columns - 1
      ) {
        nextPosition = {
          ...nextPosition,
          column: nextPosition.column + 1,
        };
      } else if (blockId === 'turn_right') {
        nextPosition = { ...nextPosition, direction: 'right' };
      } else if (blockId === 'turn_left') {
        nextPosition = { ...nextPosition, direction: 'left' };
      }

      puzzle.collectibleStars.forEach((star) => {
        if (
          star.row === nextPosition.row &&
          star.column === nextPosition.column
        ) {
          nextCollected.push(`${star.row}-${star.column}`);
        }
      });
    });

    setRobotPosition(nextPosition);
    setCollectedStars(nextCollected);

    const reachedDestination =
      nextPosition.row === puzzle.destination.row &&
      nextPosition.column === puzzle.destination.column;
    const collectedAll =
      puzzle.collectibleStars.every((star) =>
        nextCollected.includes(`${star.row}-${star.column}`),
      );

    setExecutionState(
      reachedDestination && collectedAll ? 'completed' : 'try-again',
    );

    if (
      reachedDestination &&
      collectedAll &&
      currentUser?.id &&
      route.params?.pathId &&
      route.params?.level
    ) {
      completeLevel(
        currentUser.id,
        route.params.pathId,
        route.params.level,
        3,
      );
    }
  };

  const cellSize = compact
    ? Math.floor(Math.min(48, (width - 54) / puzzle.grid.columns))
    : Math.floor(Math.min(58, (width - 76) / puzzle.grid.columns));
  const gridWidth = cellSize * puzzle.grid.columns;

  const isObstacle = (row, column) =>
    puzzle.obstacles.some(
      (obstacle) => obstacle.row === row && obstacle.column === column,
    );
  const isStar = (row, column) =>
    puzzle.collectibleStars.some(
      (star) => star.row === row && star.column === column,
    );
  const isCollected = (row, column) =>
    collectedStars.includes(`${row}-${column}`);

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backText}>← Back</Text>
          </Pressable>
          <View style={styles.levelBadge}>
            <Text style={styles.levelBadgeText}>
              Level {route.params?.level || 1}
            </Text>
          </View>
        </View>

        <Text style={styles.title}>{puzzle.title}</Text>
        <Text style={styles.description}>{puzzle.description}</Text>

        <View style={styles.playground}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Puzzle area</Text>
            <Text style={styles.concept}>{puzzle.concept}</Text>
          </View>

          <View style={styles.gridShell}>
            <View
              style={[
                styles.grid,
                {
                  width: gridWidth,
                  height: cellSize * puzzle.grid.rows,
                },
              ]}
            >
              {Array.from({ length: puzzle.grid.rows }).map((_, row) =>
                Array.from({ length: puzzle.grid.columns }).map((__, column) => {
                  const hasRobot =
                    robotPosition.row === row &&
                    robotPosition.column === column;
                  const isDestination =
                    puzzle.destination.row === row &&
                    puzzle.destination.column === column;
                  const obstacle = isObstacle(row, column);
                  const star = isStar(row, column);

                  return (
                    <View
                      key={`${row}-${column}`}
                      style={[
                        styles.cell,
                        {
                          width: cellSize,
                          height: cellSize,
                          backgroundColor:
                            (row + column) % 2 === 0
                              ? '#F9F9FF'
                              : '#F1F3FF',
                        },
                        isDestination && styles.destinationCell,
                        obstacle && styles.obstacleCell,
                      ]}
                    >
                      {isDestination ? (
                        <Text style={styles.destinationIcon}>🏁</Text>
                      ) : null}
                      {star && !isCollected(row, column) ? (
                        <Text style={styles.starIcon}>★</Text>
                      ) : null}
                      {obstacle ? (
                        <Text style={styles.obstacleIcon}>▦</Text>
                      ) : null}
                      {hasRobot ? (
                        <View style={styles.robot}>
                          <Text style={styles.robotText}>🤖</Text>
                        </View>
                      ) : null}
                    </View>
                  );
                }),
              )}
            </View>
          </View>

          <View style={styles.statusCard}>
            <Text style={styles.statusLabel}>Status</Text>
            <Text style={styles.statusText}>
              {executionState === 'ready'
                ? 'Build your code'
                : executionState === 'running'
                  ? 'Running program'
                  : executionState === 'completed'
                    ? 'Puzzle complete!'
                    : executionState === 'add-blocks'
                      ? 'Add at least one block'
                      : 'Try another route'}
            </Text>
          </View>
        </View>

        <View style={styles.toolboxSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Programming toolbox</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.toolbox}
          >
            {puzzle.availableBlocks.map((blockId) => {
              const [label, icon, color] =
                blockLabels[blockId] || ['Block', '•', '#7C5CFC'];
              return (
                <Pressable
                  key={blockId}
                  accessibilityRole="button"
                  onPress={() => addBlock(blockId)}
                  style={({ pressed }) => [
                    styles.toolBlock,
                    { backgroundColor: color },
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={styles.toolIcon}>{icon}</Text>
                  <Text style={styles.toolLabel}>{label}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.workspaceSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Coding workspace</Text>
            <Text style={styles.blockCount}>{workspace.length}/12</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.workspace}
          >
            {workspace.length === 0 ? (
              <View style={styles.emptyWorkspace}>
                <Text style={styles.emptyText}>
                  Tap colourful blocks to add them here
                </Text>
              </View>
            ) : (
              workspace.map((blockId, index) => {
                const [label, icon, color] =
                  blockLabels[blockId] || ['Block', '•', '#7C5CFC'];
                return (
                  <Pressable
                    key={`${blockId}-${index}`}
                    accessibilityRole="button"
                    onPress={() => removeBlock(index)}
                    style={[styles.workspaceBlock, { backgroundColor: color }]}
                  >
                    <Text style={styles.workspaceNumber}>{index + 1}</Text>
                    <Text style={styles.workspaceIcon}>{icon}</Text>
                    <Text style={styles.workspaceLabel}>{label}</Text>
                  </Pressable>
                );
              })
            )}
          </ScrollView>
        </View>

        <View style={styles.controls}>
          <Pressable
            accessibilityRole="button"
            onPress={resetPuzzle}
            style={({ pressed }) => [
              styles.controlButton,
              styles.resetButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.resetText}>Reset</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={runProgram}
            style={({ pressed }) => [
              styles.controlButton,
              styles.runButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.runText}>▶ Run</Text>
          </Pressable>
        </View>

        {executionState === 'try-again' ? (
          <View style={styles.hintCard}>
            <Text style={styles.hintTitle}>Need a hint?</Text>
            <Text style={styles.hintText}>
              {puzzle.hints[0]}
            </Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
