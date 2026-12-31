export const hintStages = [
  {
    title: 'Robo’s first clue',
    message: 'Look at the puzzle one step at a time. Where does Robo start?',
  },
  {
    title: 'Think like a coder',
    message:
      'Choose a movement or turn block before the next obstacle or star.',
  },
];

export const getPuzzleHint = (puzzle, hintIndex = 0) => {
  if (!puzzle) {
    return hintStages[0];
  }

  const puzzleHints = puzzle.hints || [];
  const stageIndex = Math.min(hintIndex, puzzleHints.length + 1);

  if (stageIndex === 0) {
    return hintStages[0];
  }
  if (stageIndex <= puzzleHints.length) {
    return {
      title: 'Try this next',
      message: puzzleHints[stageIndex - 1],
      concept: puzzle.concept,
    };
  }

  return {
    title: 'Programming tip',
    message: `Use ${puzzle.concept.toLowerCase()} and build a short, ordered solution.`,
    concept: puzzle.concept,
  };
};

export const calculateStars = ({
  completed,
  blockCount,
  efficientBlockLimit,
}) => {
  if (!completed) {
    return 0;
  }
  if (blockCount <= efficientBlockLimit) {
    return 3;
  }
  if (blockCount <= efficientBlockLimit + 4) {
    return 2;
  }
  return 1;
};
