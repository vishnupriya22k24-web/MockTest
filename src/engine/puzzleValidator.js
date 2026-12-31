export class PuzzleValidationError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'PuzzleValidationError';
    this.code = code;
  }
}

export const validatePuzzleResult = ({ puzzle, result }) => {
  if (!puzzle || !result) {
    return {
      ok: false,
      code: 'invalid-puzzle',
      message: 'This puzzle could not be loaded.',
    };
  }

  if (result.error) {
    const collision =
      /obstacle|blocked|edge/i.test(result.error);
    return {
      ok: false,
      code: collision ? 'collision' : 'invalid-instruction',
      message: collision
        ? 'Robo hit an obstacle or the edge. Check the route and try again!'
        : result.error,
    };
  }

  if (result.commandCount >= 250) {
    return {
      ok: false,
      code: 'execution-limit',
      message: 'Your program reached the 250-instruction safety limit.',
    };
  }

  if (!result.destinationReached) {
    return {
      ok: false,
      code: 'destination',
      message: 'Robo has not reached the finish flag yet.',
    };
  }

  if (!result.allStarsCollected) {
    const missingCount =
      puzzle.collectibleStars.filter(
        (star) =>
          !result.collectedStars.includes(`${star.row}-${star.column}`),
      ).length;

    return {
      ok: false,
      code: 'missing-stars',
      message: `Collect ${missingCount} more star${missingCount === 1 ? '' : 's'} before finishing.`,
    };
  }

  return {
    ok: true,
    code: 'completed',
    message: 'Great coding! You completed every puzzle condition.',
  };
};

export const validateInstructionList = (workspace) => {
  if (!Array.isArray(workspace) || workspace.length === 0) {
    return {
      ok: false,
      code: 'empty-program',
      message: 'Add at least one programming block before running.',
    };
  }

  const invalid = workspace.some(
    (node) =>
      !node ||
      typeof node !== 'object' ||
      !node.blockId,
  );

  return invalid
    ? {
        ok: false,
        code: 'invalid-instruction',
        message: 'A block in the workspace has an invalid instruction.',
      }
    : {
        ok: true,
        code: 'valid',
        message: 'Program instructions are valid.',
      };
};
