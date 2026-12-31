import React, { useMemo, useRef, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  Alert,
} from 'react-native';
import { mobileTheme } from '../theme/mobileTheme';
import { useAuth } from '../context/AuthContext';
import { completeLevel } from '../utils/levelProgress';
import { levels } from '../data/levels';
import {
  getProgrammingBlock,
} from '../data/programmingBlocks';
import DraggableProgrammingBlock from '../components/DraggableProgrammingBlock';
import { executeProgram } from '../engine/blockExecutor';
import {
  validateInstructionList,
  validatePuzzleResult,
} from '../engine/puzzleValidator';
import { getPuzzleHint } from '../utils/hintAssistant';
import { calculateStars } from '../utils/hintAssistant';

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
      workspaceItem: {
        alignItems: 'center',
      },
      nestedContainer: {
        width: 92,
        minHeight: 64,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#DAD5EC',
        borderStyle: 'dashed',
        borderRadius: 12,
        backgroundColor: '#F7F8FF',
        marginTop: 6,
        padding: 6,
      },
      nestedTitle: {
        color: mobileTheme.colors.text.secondary,
        fontSize: 9,
        fontWeight: '800',
        textAlign: 'center',
      },
      nestedAdd: {
        minHeight: 28,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        marginTop: 5,
        paddingHorizontal: 5,
      },
      nestedAddText: {
        color: mobileTheme.colors.primary.dark,
        fontSize: 9,
        fontWeight: '800',
      },
      deleteButton: {
        position: 'absolute',
        right: -5,
        top: -5,
        width: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 12,
        backgroundColor: '#EF6461',
        zIndex: 20,
      },
      deleteText: {
        color: '#FFFFFF',
        fontSize: 16,
        lineHeight: 18,
        fontWeight: '800',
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
        flexWrap: 'wrap',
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
      clearButton: {
        backgroundColor: '#FFE3E2',
      },
      stepButton: {
        backgroundColor: '#DCF4FC',
      },
      pauseButton: {
        backgroundColor: '#FFF7D6',
      },
      controlDisabled: {
        opacity: 0.45,
      },
      resetText: {
        color: mobileTheme.colors.text.secondary,
        fontWeight: '800',
      },
      runText: {
        color: '#FFFFFF',
        fontWeight: '800',
      },
      clearText: {
        color: mobileTheme.colors.error.dark,
        fontWeight: '800',
      },
      stepText: {
        color: '#2387B5',
        fontWeight: '800',
      },
      pauseText: {
        color: '#B86E00',
        fontWeight: '800',
      },
      assistantCard: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 16,
        backgroundColor: '#FFF7D6',
        marginTop: 12,
        padding: 12,
      },
      assistantRobot: {
        fontSize: 34,
        marginRight: 10,
      },
      assistantCopy: {
        flex: 1,
      },
      assistantTitle: {
        color: mobileTheme.colors.text.primary,
        fontWeight: '800',
      },
      assistantMessage: {
        color: mobileTheme.colors.text.secondary,
        fontSize: 12,
        marginTop: 3,
      },
      hintButton: {
        minHeight: 48,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 14,
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#E8E0FF',
        marginTop: 10,
      },
      hintButtonIcon: {
        fontSize: 18,
        marginRight: 7,
      },
      hintButtonText: {
        color: mobileTheme.colors.primary.dark,
        fontWeight: '800',
      },
      progressCard: {
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        marginTop: 12,
        padding: 12,
      },
      progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
      },
      progressLabel: {
        color: mobileTheme.colors.text.secondary,
        fontSize: 12,
        fontWeight: '700',
      },
      progressValue: {
        color: mobileTheme.colors.primary.dark,
        fontSize: 12,
        fontWeight: '800',
      },
      progressTrack: {
        height: 8,
        overflow: 'hidden',
        borderRadius: 999,
        backgroundColor: '#EEEAF7',
        marginTop: 8,
      },
      progressFill: {
        height: '100%',
        borderRadius: 999,
        backgroundColor: mobileTheme.colors.accent.turquoise,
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
      errorCard: {
        borderRadius: 16,
        backgroundColor: '#FFE3E2',
        marginTop: 12,
        padding: 14,
      },
      errorTitle: {
        color: mobileTheme.colors.error.dark,
        fontWeight: '800',
      },
      errorText: {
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
  const workspaceRef = useRef(null);
  const [robotPosition, setRobotPosition] = useState(puzzle.start);
  const [executionState, setExecutionState] = useState('ready');
  const [collectedStars, setCollectedStars] = useState([]);
  const [executionError, setExecutionError] = useState('');
  const [activeBlockIndex, setActiveBlockIndex] = useState(null);
  const [executionProgress, setExecutionProgress] = useState(0);
  const executionTraceRef = useRef([]);
  const executionResultRef = useRef(null);
  const executionIndexRef = useRef(0);
  const executionTimerRef = useRef(null);
  const [hintIndex, setHintIndex] = useState(0);
  const [assistantMessage, setAssistantMessage] = useState(
    'Great try! Think about the next block before you run.',
  );

  const addBlock = (blockId) => {
    if (workspace.length >= 12) {
      return;
    }
    const loopBlock = blockId.startsWith('repeat_');
    const conditionBlock =
      blockId === 'if_path_clear' ||
      blockId === 'if_obstacle' ||
      blockId === 'else';
    const functionBlock =
      blockId === 'create_function' ||
      blockId === 'define_function';

    const node = loopBlock
      ? { kind: 'loop', blockId, children: [] }
      : conditionBlock
        ? { kind: 'condition', blockId, children: [], elseChildren: [] }
        : functionBlock
          ? { kind: 'function', blockId, name: 'main', children: [] }
          : { kind: 'block', blockId };

    setWorkspace((current) => [...current, node]);
  };

  const dropBlockFromToolbox = ({ blockId, x }) => {
    const index = Math.max(0, Math.min(workspace.length, Math.floor(x / 100)));
    setWorkspace((current) => {
      const loopBlock = blockId.startsWith('repeat_');
      const conditionBlock =
        blockId === 'if_path_clear' ||
        blockId === 'if_obstacle' ||
        blockId === 'else';
      const functionBlock =
        blockId === 'create_function' ||
        blockId === 'define_function';
      const node = loopBlock
        ? { kind: 'loop', blockId, children: [] }
        : conditionBlock
          ? { kind: 'condition', blockId, children: [], elseChildren: [] }
          : functionBlock
            ? { kind: 'function', blockId, name: 'main', children: [] }
            : { kind: 'block', blockId };
      const next = [...current];
      next.splice(index, 0, node);
      return next.slice(0, 12);
    });
  };

  const removeBlock = (index) => {
    setWorkspace((current) => current.filter((_, itemIndex) => itemIndex !== index));
  };

  const moveWorkspaceBlock = (index, x) => {
    setWorkspace((current) => {
      if (index >= current.length) {
        return current;
      }
      const targetIndex = Math.max(
        0,
        Math.min(current.length - 1, Math.floor(x / 100)),
      );
      if (targetIndex === index) {
        return current;
      }
      const next = [...current];
      const [moved] = next.splice(index, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
  };

  const resetPuzzle = () => {
    if (executionTimerRef.current) {
      clearInterval(executionTimerRef.current);
      executionTimerRef.current = null;
    }
    setRobotPosition(puzzle.start);
    setExecutionState('ready');
    setCollectedStars([]);
    setExecutionError('');
    setActiveBlockIndex(null);
    setExecutionProgress(0);
    executionTraceRef.current = [];
    executionResultRef.current = null;
    executionIndexRef.current = 0;
  };

  const clearWorkspace = () => {
    Alert.alert(
      'Clear workspace?',
      'This removes every block in your program.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            if (executionTimerRef.current) {
              clearInterval(executionTimerRef.current);
              executionTimerRef.current = null;
            }
            setWorkspace([]);
            resetPuzzle();
          },
        },
      ],
    );
  };

  const finishExecution = (result) => {
    if (executionTimerRef.current) {
      clearInterval(executionTimerRef.current);
      executionTimerRef.current = null;
    }

    const validation = validatePuzzleResult({
      puzzle,
      result,
    });
    setExecutionError(
      validation.ok ? '' : validation.message,
    );

    if (!validation.ok) {
      setAssistantMessage(
        validation.code === 'collision'
          ? 'Can you turn left or right to avoid the obstacle?'
          : 'Great try! Check the next block and puzzle hint.',
      );
      setExecutionState(
        validation.code === 'collision' ||
        validation.code === 'invalid-instruction' ||
        validation.code === 'execution-limit'
          ? 'invalid'
          : 'try-again',
      );
      return;
    }

    const stars = calculateStars({
      completed: true,
      blockCount: workspace.length,
      efficientBlockLimit: 5,
    });
    setAssistantMessage('Excellent! You solved the puzzle!');
    setExecutionState('completed');
    if (
      validation.ok &&
      currentUser?.id &&
      route.params?.pathId &&
      route.params?.level
    ) {
      completeLevel(
        currentUser.id,
        route.params.pathId,
        route.params.level,
        stars,
      );
    }
    navigation.navigate('LevelCompletion', {
      stars,
      blockCount: workspace.length,
      concept: puzzle.concept,
      pathId: route.params?.pathId,
      pathTitle: route.params?.pathTitle,
      level: route.params?.level || 1,
    });
  };

  const applyTraceItem = (traceItem) => {
    if (!traceItem) {
      return;
    }
    setActiveBlockIndex(
      Number.isInteger(traceItem.blockIndex) ? traceItem.blockIndex : null,
    );
    if (traceItem.position) {
      setRobotPosition(traceItem.position);
      puzzle.collectibleStars.forEach((star) => {
        if (
          star.row === traceItem.position.row &&
          star.column === traceItem.position.column
        ) {
          setCollectedStars((current) =>
            current.includes(`${star.row}-${star.column}`)
              ? current
              : [...current, `${star.row}-${star.column}`],
          );
        }
      });
    }
  };

  const prepareExecution = () => {
    const instructionValidation = validateInstructionList(workspace);
    if (!instructionValidation.ok) {
      setExecutionState('add-blocks');
      setExecutionError(instructionValidation.message);
      return null;
    }

    setRobotPosition(puzzle.start);
    setCollectedStars([]);
    setExecutionError('');
    setActiveBlockIndex(null);
    setExecutionProgress(0);
    executionIndexRef.current = 0;

    const result = executeProgram({ workspace, puzzle });
    executionResultRef.current = result;
    executionTraceRef.current = result.trace || [];
    return result;
  };

  const startRunAnimation = (resume = false) => {
    const result = executionResultRef.current;
    const trace = executionTraceRef.current;
    if (!result || !trace.length) {
      if (result) {
        finishExecution(result);
      }
      return;
    }

    if (executionTimerRef.current) {
      clearInterval(executionTimerRef.current);
    }

    if (!resume) {
      executionIndexRef.current = 0;
    }
    setExecutionState('running');

    executionTimerRef.current = setInterval(() => {
      const index = executionIndexRef.current;
      if (index >= trace.length) {
        setExecutionProgress(100);
        finishExecution(result);
        return;
      }

      applyTraceItem(trace[index]);
      executionIndexRef.current = index + 1;
      setExecutionProgress(
        Math.round((executionIndexRef.current / trace.length) * 100),
      );
    }, 650);
  };

  const runProgram = () => {
    if (executionState === 'paused') {
      startRunAnimation(true);
      return;
    }

    const result = prepareExecution();
    if (!result) {
      return;
    }
    startRunAnimation(false);
  };

  const pauseProgram = () => {
    if (executionState !== 'running') {
      return;
    }
    if (executionTimerRef.current) {
      clearInterval(executionTimerRef.current);
      executionTimerRef.current = null;
    }
    setExecutionState('paused');
  };

  const stepProgram = () => {
    if (executionState === 'running') {
      pauseProgram();
    }
    if (executionTimerRef.current) {
      clearInterval(executionTimerRef.current);
      executionTimerRef.current = null;
    }

    let result = executionResultRef.current;
    if (!executionTraceRef.current.length) {
      result = prepareExecution();
    }
    if (!result) {
      return;
    }
    const trace = executionTraceRef.current;
    const index = executionIndexRef.current;
    if (index >= trace.length) {
      finishExecution(result);
      return;
    }

    applyTraceItem(trace[index]);
    executionIndexRef.current = index + 1;
    setExecutionProgress(
      Math.round((executionIndexRef.current / trace.length) * 100),
    );
    setExecutionState('paused');

    if (executionIndexRef.current >= trace.length) {
      finishExecution(result);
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
                      : executionState === 'invalid'
                        ? 'Fix your program'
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
              const block = getProgrammingBlock(blockId);
              return (
                <DraggableProgrammingBlock
                  key={blockId}
                  block={block}
                  workspaceRef={workspaceRef}
                  onDrop={dropBlockFromToolbox}
                />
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
            ref={workspaceRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.workspace}
          >
            {workspace.length === 0 ? (
              <View style={styles.emptyWorkspace}>
                <Text style={styles.emptyText}>
                    Drag blocks from the toolbox and drop them here
                </Text>
              </View>
            ) : (
              workspace.map((node, index) => {
                const block = getProgrammingBlock(node.blockId);
                return (
                  <View key={`${node.blockId}-${index}`} style={styles.workspaceItem}>
                  <DraggableProgrammingBlock
                    block={block}
                    compact
                    number={index + 1}
                    active={activeBlockIndex === index}
                    workspaceRef={workspaceRef}
                    onDrop={(drop) => moveWorkspaceBlock(index, drop.x)}
                  />
                    {node.kind !== 'block' ? (
                      <View style={styles.nestedContainer}>
                        <Text style={styles.nestedTitle}>
                          {node.kind === 'loop' ? 'Repeat inside' : 'IF / ELSE inside'}
                        </Text>
                        {node.children.length === 0 ? (
                          <Pressable
                            accessibilityRole="button"
                            onPress={() => {
                              setWorkspace((current) =>
                                current.map((item, itemIndex) =>
                                  itemIndex === index
                                    ? {
                                        ...item,
                                        children: [
                                          ...item.children,
                                          { kind: 'block', blockId: 'move_forward' },
                                        ],
                                      }
                                    : item,
                                ),
                              );
                            }}
                            style={styles.nestedAdd}
                          >
                            <Text style={styles.nestedAddText}>+ Add block</Text>
                          </Pressable>
                        ) : null}
                      </View>
                    ) : null}
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Delete ${block.label}`}
                      onPress={() => removeBlock(index)}
                      style={styles.deleteButton}
                    >
                      <Text style={styles.deleteText}>×</Text>
                    </Pressable>
                  </View>
                );
              })
            )}
          </ScrollView>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Execution progress</Text>
            <Text style={styles.progressValue}>{executionProgress}%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${executionProgress}%` },
              ]}
            />
          </View>
        </View>

        <View style={styles.assistantCard}>
          <Text style={styles.assistantRobot}>🤖</Text>
          <View style={styles.assistantCopy}>
            <Text style={styles.assistantTitle}>Robo assistant</Text>
            <Text style={styles.assistantMessage}>{assistantMessage}</Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => {
            const hint = getPuzzleHint(puzzle, hintIndex);
            setHintIndex((current) => current + 1);
            setAssistantMessage(hint.message);
          }}
          style={({ pressed }) => [
            styles.hintButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.hintButtonIcon}>💡</Text>
          <Text style={styles.hintButtonText}>Hint</Text>
        </Pressable>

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
            onPress={clearWorkspace}
            style={({ pressed }) => [
              styles.controlButton,
              styles.clearButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.clearText}>Clear</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={stepProgram}
            style={({ pressed }) => [
              styles.controlButton,
              styles.stepButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.stepText}>Step</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={pauseProgram}
            disabled={executionState !== 'running'}
            style={({ pressed }) => [
              styles.controlButton,
              styles.pauseButton,
              executionState !== 'running' && styles.controlDisabled,
              pressed && executionState === 'running' && styles.pressed,
            ]}
          >
            <Text style={styles.pauseText}>Pause</Text>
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
            <Text style={styles.runText}>
              {executionState === 'paused' ? '▶ Resume' : '▶ Run'}
            </Text>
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
        {executionState === 'invalid' ? (
          <View style={styles.errorCard}>
            <Text style={styles.errorTitle}>Invalid instruction</Text>
            <Text style={styles.errorText}>{executionError}</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
