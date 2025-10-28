import difficultyConfig from '../config/difficultyConfig';

// Helper function to get random integer in range
const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Helper function to perform operation
const performOperation = (num1, num2, operation) => {
  switch (operation) {
    case 'add':
      return num1 + num2;
    case 'subtract':
      return num1 - num2;
    case 'multiply':
      return num1 * num2;
    case 'divide':
      // Ensure division results in whole numbers
      if (num2 === 0) return num1;
      return Math.floor(num1 / num2);
    default:
      return num1 + num2;
  }
};

const getOperationSymbol = (operation) => {
  switch (operation) {
    case 'add':
      return '+';
    case 'subtract':
      return '-';
    case 'multiply':
      return '×';
    case 'divide':
      return '÷';
    default:
      return '+';
  }
};

export const generateMathProblem = (difficulty = 'medium') => {
  const config = difficultyConfig[difficulty] || difficultyConfig.medium;
  const { operations, operandRange } = config;
  
  // Select random operation
  const operation = operations[Math.floor(Math.random() * operations.length)];
  
  let num1 = getRandomInt(operandRange[0], operandRange[1]);
  let num2 = getRandomInt(operandRange[0], operandRange[1]);
  
  // Ensure subtraction doesn't result in negative numbers
  if (operation === 'subtract' && num1 < num2) {
    [num1, num2] = [num2, num1];
  }
  
  // Ensure division results in whole numbers
  if (operation === 'divide') {
    if (num2 === 0) num2 = 1;
    num1 = num1 * num2;
  }
  
  const answer = performOperation(num1, num2, operation);
  const symbol = getOperationSymbol(operation);
  
  return {
    question: `${num1} ${symbol} ${num2} = ?`,
    answer: answer,
    num1,
    num2,
    operation,
  };
};

export const validateAnswer = (problem, userAnswer) => {
  return parseInt(userAnswer, 10) === problem.answer;
};

export default {
  generateMathProblem,
  validateAnswer,
};
