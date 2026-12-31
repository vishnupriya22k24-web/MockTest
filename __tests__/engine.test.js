import { executeProgram } from '../src/engine/blockExecutor';
import {
  getCellAhead,
  moveForward,
  turnDirection,
} from '../src/engine/movementEngine';
import {
  validateInstructionList,
  validatePuzzleResult,
} from '../src/engine/puzzleValidator';
import { calculateStars, getPuzzleHint } from '../src/utils/hintAssistant';

const puzzle = {
  grid: { rows: 3, columns: 5 },
  start: { row: 1, column: 0, direction: 'right' },
  destination: { row: 1, column: 4 },
  obstacles: [{ row: 1, column: 2 }],
  collectibleStars: [{ row: 1, column: 1 }],
  hints: ['Move along the open path.'],
  completion: { destinationRequired: true, allStarsRequired: true },
};

describe('movement engine', () => {
  test('calculates movement and turns', () => {
    expect(getCellAhead({ row: 1, column: 1, direction: 'right' })).toEqual({
      row: 1,
      column: 2,
    });
    expect(turnDirection('right', 'left')).toBe('up');
  });

  test('stops at an obstacle', () => {
    const trace = [];
    const result = moveForward({
      position: { row: 1, column: 1, direction: 'right' },
      puzzle,
      trace,
    });
    expect(result.moved).toBe(false);
    expect(result.blocked).toBe(true);
  });
});

describe('block executor', () => {
  test('executes move and turn blocks', () => {
    const result = executeProgram({
      puzzle: { ...puzzle, obstacles: [], destination: { row: 1, column: 2 } },
      workspace: [
        { kind: 'block', blockId: 'move_forward' },
        { kind: 'block', blockId: 'turn_left' },
        { kind: 'block', blockId: 'move_forward' },
      ],
    });
    expect(result.position.column).toBe(1);
    expect(result.position.row).toBe(0);
  });

  test('executes repeat loops', () => {
    const result = executeProgram({
      puzzle: { ...puzzle, obstacles: [], destination: { row: 1, column: 2 } },
      workspace: [
        {
          kind: 'loop',
          blockId: 'repeat_2',
          children: [{ kind: 'block', blockId: 'move_forward' }],
        },
      ],
    });
    expect(result.position.column).toBe(2);
  });

  test('executes IF/ELSE conditions', () => {
    const clearPuzzle = { ...puzzle, obstacles: [], destination: { row: 1, column: 1 } };
    const result = executeProgram({
      puzzle: clearPuzzle,
      workspace: [
        {
          kind: 'condition',
          blockId: 'if_path_clear',
          children: [{ kind: 'block', blockId: 'move_forward' }],
          elseChildren: [{ kind: 'block', blockId: 'turn_left' }],
        },
      ],
    });
    expect(result.position.column).toBe(1);
  });

  test('executes functions', () => {
    const result = executeProgram({
      puzzle: { ...puzzle, obstacles: [], destination: { row: 1, column: 2 } },
      workspace: [
        {
          kind: 'function',
          blockId: 'create_function',
          name: 'main',
          children: [{ kind: 'block', blockId: 'move_forward' }],
        },
        { kind: 'block', blockId: 'call_function' },
      ],
    });
    expect(result.position.column).toBe(1);
  });

  test('returns a safe error for invalid instructions', () => {
    const result = executeProgram({
      puzzle,
      workspace: [{ kind: 'block', blockId: 'unknown_command' }],
    });
    expect(result.error).toContain('Unknown instruction');
  });
});

describe('puzzle validation', () => {
  test('validates missing stars', () => {
    const validation = validatePuzzleResult({
      puzzle,
      result: {
        error: null,
        destinationReached: true,
        allStarsCollected: false,
        collectedStars: [],
        commandCount: 3,
      },
    });
    expect(validation.code).toBe('missing-stars');
  });

  test('validates collisions', () => {
    const validation = validatePuzzleResult({
      puzzle,
      result: {
        error: 'Robo could not move because the path was blocked.',
        destinationReached: false,
        allStarsCollected: false,
        collectedStars: [],
        commandCount: 2,
      },
    });
    expect(validation.code).toBe('collision');
  });

  test('rejects empty programs', () => {
    expect(validateInstructionList([]).code).toBe('empty-program');
  });

  test('validates execution limit', () => {
    const validation = validatePuzzleResult({
      puzzle,
      result: {
        error: null,
        destinationReached: false,
        allStarsCollected: false,
        collectedStars: [],
        commandCount: 250,
      },
    });
    expect(validation.code).toBe('execution-limit');
  });
});

describe('stars and hints', () => {
  test('uses three-star efficiency rules', () => {
    expect(calculateStars({ completed: true, blockCount: 5, efficientBlockLimit: 5 })).toBe(3);
    expect(calculateStars({ completed: true, blockCount: 8, efficientBlockLimit: 5 })).toBe(2);
    expect(calculateStars({ completed: true, blockCount: 12, efficientBlockLimit: 5 })).toBe(1);
  });

  test('provides progressive hints', () => {
    expect(getPuzzleHint(puzzle, 0).title).toBe('Robo’s first clue');
    expect(getPuzzleHint(puzzle, 1).message).toContain('path');
  });
});
