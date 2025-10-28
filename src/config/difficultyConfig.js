// Configuration for math problem difficulty levels
export const difficultyConfig = {
  easy: {
    operations: ['add', 'subtract'],
    operandRange: [1, 20],
    minOperands: 2,
    maxOperands: 2,
  },
  medium: {
    operations: ['add', 'subtract', 'multiply'],
    operandRange: [1, 50],
    minOperands: 2,
    maxOperands: 2,
  },
  hard: {
    operations: ['add', 'subtract', 'multiply', 'divide'],
    operandRange: [1, 100],
    minOperands: 3,
    maxOperands: 3,
  },
};

export default difficultyConfig;
