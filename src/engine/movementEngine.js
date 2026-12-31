export const getCellAhead = (position) => {
  switch (position.direction) {
    case 'up':
      return { row: position.row - 1, column: position.column };
    case 'down':
      return { row: position.row + 1, column: position.column };
    case 'left':
      return { row: position.row, column: position.column - 1 };
    default:
      return { row: position.row, column: position.column + 1 };
  }
};

const directions = ['up', 'right', 'down', 'left'];

export const turnDirection = (direction, turn) => {
  const index = directions.indexOf(direction);
  if (index === -1) {
    return 'right';
  }
  const offset = turn === 'left' ? -1 : 1;
  return directions[(index + offset + directions.length) % directions.length];
};

export const isInsideGrid = (position, grid) =>
  position.row >= 0 &&
  position.row < grid.rows &&
  position.column >= 0 &&
  position.column < grid.columns;

export const isObstacle = (position, obstacles = []) =>
  obstacles.some(
    (obstacle) =>
      obstacle.row === position.row &&
      obstacle.column === position.column,
  );

export const moveForward = ({ position, puzzle, trace }) => {
  const next = getCellAhead(position);
  if (!isInsideGrid(next, puzzle.grid)) {
    trace.push({
      type: 'blocked',
      message: 'Robo reached the edge of the grid.',
      position,
    });
    return { position, moved: false, blocked: true };
  }
  if (isObstacle(next, puzzle.obstacles)) {
    trace.push({
      type: 'blocked',
      message: 'Robo encountered an obstacle.',
      position,
    });
    return { position, moved: false, blocked: true };
  }
  const moved = { ...position, ...next };
  trace.push({ type: 'move', position: moved });
  return { position: moved, moved: true, blocked: false };
};
