import { parseWorkspace } from './blockParser';
import {
  getCellAhead,
  isInsideGrid,
  isObstacle,
  moveForward,
  turnDirection,
} from './movementEngine';

const MAX_COMMANDS = 250;
const MAX_REPEAT_DEPTH = 8;

export class BlockExecutionError extends Error {
  constructor(message) {
    super(message);
    this.name = 'BlockExecutionError';
  }
}

export const executeProgram = ({ workspace, puzzle }) => {
  let position = { ...puzzle.start };
  let direction = puzzle.start.direction || 'right';
  position.direction = direction;

  const trace = [];
  const collectedStarKeys = new Set();
  const functions = {};
  let commandCount = 0;

  const collectStars = () => {
    puzzle.collectibleStars.forEach((star) => {
      if (star.row === position.row && star.column === position.column) {
        collectedStarKeys.add(`${star.row}-${star.column}`);
      }
    });
  };

  const conditionIsTrue = (condition) => {
    const ahead = getCellAhead(position);
    const pathClear =
      isInsideGrid(ahead, puzzle.grid) &&
      !isObstacle(ahead, puzzle.obstacles);

    return condition === 'if_path_clear' ? pathClear : !pathClear;
  };

  const executeCommands = (commands, depth = 0) => {
    if (depth > MAX_REPEAT_DEPTH) {
      throw new BlockExecutionError(
        'Nested loops exceeded the safe execution limit.',
      );
    }

    for (const command of commands) {
      if (commandCount >= MAX_COMMANDS) {
        throw new BlockExecutionError(
          'The program was stopped after 250 instructions.',
        );
      }

      if (command.type === 'loop') {
        trace.push({
          type: 'loop',
          blockIndex: command.blockIndex,
          position: { ...position },
        });
        for (let index = 0; index < command.repeatCount; index += 1) {
          executeCommands(command.children, depth + 1);
        }
        continue;
      }

      if (command.type === 'condition') {
        trace.push({
          type: 'condition',
          blockIndex: command.blockIndex,
          position: { ...position },
        });
        const branch = conditionIsTrue(command.condition)
          ? command.whenTrue
          : command.whenFalse;
        executeCommands(branch, depth + 1);
        continue;
      }

      if (command.type === 'function') {
        commandCount += 1;
        functions[command.name] = () => executeCommands(command.body, depth + 1);
        trace.push({
          type: 'function_defined',
          name: command.name,
          blockIndex: command.blockIndex,
          position: { ...position },
        });
        continue;
      }

      commandCount += 1;

      switch (command.blockId) {
        case 'start':
          trace.push({ type: 'start', position: { ...position }, blockIndex: command.blockIndex });
          break;
        case 'end':
          trace.push({ type: 'end', position: { ...position }, blockIndex: command.blockIndex });
          break;
        case 'move_forward': {
          const result = moveForward({
            position,
            puzzle,
            trace,
          });
          position = result.position;
          position.direction = direction;
          if (trace.length) {
            trace[trace.length - 1].blockIndex = command.blockIndex;
          }
          if (result.blocked) {
            throw new BlockExecutionError(
              'Robo could not move because the path was blocked.',
            );
          }
          collectStars();
          break;
        }
        case 'turn_left':
          direction = turnDirection(direction, 'left');
          position.direction = direction;
          trace.push({ type: 'turn', direction, position: { ...position }, blockIndex: command.blockIndex });
          break;
        case 'turn_right':
          direction = turnDirection(direction, 'right');
          position.direction = direction;
          trace.push({ type: 'turn', direction, position: { ...position }, blockIndex: command.blockIndex });
          break;
        case 'create_function':
        case 'define_function':
          throw new BlockExecutionError(
            'Define Function blocks need a named function container.',
          );
        case 'call_function':
          if (typeof functions.main !== 'function') {
            throw new BlockExecutionError(
              'Call Function was used before a function was defined.',
            );
          }
          functions.main();
          break;
        default:
          throw new BlockExecutionError(
            `Unknown instruction: ${command.blockId || 'missing block'}.`,
          );
      }
    }
  };

  try {
    const commands = parseWorkspace(workspace);
    executeCommands(commands);
    collectStars();

    const destinationReached =
      position.row === puzzle.destination.row &&
      position.column === puzzle.destination.column;
    const allStarsCollected =
      puzzle.collectibleStars.every((star) =>
        collectedStarKeys.has(`${star.row}-${star.column}`),
      );

    return {
      ok: destinationReached && allStarsCollected,
      position,
      collectedStars: Array.from(collectedStarKeys),
      trace,
      error: null,
      destinationReached,
      allStarsCollected,
      commandCount,
    };
  } catch (error) {
    return {
      ok: false,
      position,
      collectedStars: Array.from(collectedStarKeys),
      trace,
      error:
        error instanceof Error
          ? error.message
          : 'The program could not be executed.',
      destinationReached: false,
      allStarsCollected: false,
      commandCount,
    };
  }
};
