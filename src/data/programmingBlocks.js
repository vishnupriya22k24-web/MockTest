export const programmingBlocks = {
  move_forward: {
    id: 'move_forward',
    category: 'Movement',
    label: 'Move Forward',
    icon: '↑',
    color: '#46B7E9',
  },
  turn_left: {
    id: 'turn_left',
    category: 'Movement',
    label: 'Turn Left',
    icon: '↺',
    color: '#A78BFA',
  },
  turn_right: {
    id: 'turn_right',
    category: 'Movement',
    label: 'Turn Right',
    icon: '↻',
    color: '#43D3C6',
  },
  repeat_2: {
    id: 'repeat_2',
    category: 'Loop',
    label: 'Repeat 2 Times',
    icon: '×2',
    color: '#FFD166',
  },
  repeat_3: {
    id: 'repeat_3',
    category: 'Loop',
    label: 'Repeat 3 Times',
    icon: '×3',
    color: '#FF9F43',
  },
  repeat_5: {
    id: 'repeat_5',
    category: 'Loop',
    label: 'Repeat 5 Times',
    icon: '×5',
    color: '#F5A623',
  },
  repeat_4: {
    id: 'repeat_4',
    category: 'Loop',
    label: 'Repeat 4 Times',
    icon: '×4',
    color: '#EF6461',
  },
  if_path_clear: {
    id: 'if_path_clear',
    category: 'Condition',
    label: 'If Path Is Clear',
    icon: '?',
    color: '#43D3C6',
  },
  if_obstacle: {
    id: 'if_obstacle',
    category: 'Condition',
    label: 'If Obstacle Ahead',
    icon: '!',
    color: '#FF9F43',
  },
  else: {
    id: 'else',
    category: 'Condition',
    label: 'Else',
    icon: 'EL',
    color: '#A78BFA',
  },
  create_function: {
    id: 'create_function',
    category: 'Function',
    label: 'Create Function',
    icon: 'ƒ',
    color: '#7C5CFC',
  },
  define_function: {
    id: 'define_function',
    category: 'Function',
    label: 'Define Function',
    icon: 'DEF',
    color: '#5B3FD6',
  },
  call_function: {
    id: 'call_function',
    category: 'Function',
    label: 'Call Function',
    icon: 'CALL',
    color: '#46B7E9',
  },
  start: {
    id: 'start',
    category: 'Control',
    label: 'Start',
    icon: '▶',
    color: '#3DBA78',
  },
  end: {
    id: 'end',
    category: 'Control',
    label: 'End',
    icon: '■',
    color: '#EF6461',
  },
};

export const programmingBlockList = Object.values(programmingBlocks);

export const getProgrammingBlock = (id) =>
  programmingBlocks[id] || {
    id,
    category: 'Unknown',
    label: 'Programming block',
    icon: '•',
    color: '#7C5CFC',
  };
