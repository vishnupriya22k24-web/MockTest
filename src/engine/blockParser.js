const repeatCounts = {
  repeat_2: 2,
  repeat_3: 3,
  repeat_4: 4,
  repeat_5: 5,
};

export class BlockParseError extends Error {
  constructor(message) {
    super(message);
    this.name = 'BlockParseError';
  }
}

export const parseWorkspace = (workspace) => {
  if (!Array.isArray(workspace)) {
    throw new BlockParseError('The coding workspace is invalid.');
  }

  return workspace.map((node, index) => {
    if (!node || typeof node !== 'object' || !node.blockId) {
      throw new BlockParseError('A programming block is missing its instruction.');
    }

    if (node.kind === 'loop') {
      const repeatCount = repeatCounts[node.blockId];
      if (!repeatCount) {
        throw new BlockParseError('This loop has an invalid repeat count.');
      }
      return {
        type: 'loop',
        repeatCount,
        blockIndex: index,
        children: parseWorkspace(node.children || []),
      };
    }

    if (node.kind === 'condition') {
      if (
        node.blockId !== 'if_path_clear' &&
        node.blockId !== 'if_obstacle'
      ) {
        throw new BlockParseError('This condition block is invalid.');
      }

      if (node.kind === 'function') {
        if (
          node.blockId !== 'create_function' &&
          node.blockId !== 'define_function'
        ) {
          throw new BlockParseError('This function container is invalid.');
        }
        return {
          type: 'function',
          name: node.name || 'main',
          blockIndex: index,
          body: parseWorkspace(node.children || []),
        };
      }
      return {
        type: 'condition',
        condition: node.blockId,
        blockIndex: index,
        whenTrue: parseWorkspace(node.children || []),
        whenFalse: parseWorkspace(node.elseChildren || []),
      };
    }

    return {
      type: 'command',
      blockId: node.blockId,
      blockIndex: index,
      children: [],
    };
  });
};
