export const generateQuestions = (count = 50) => {
  const questions = [];
  const operations = ['+', '-']; // Simpler for children
  
  for (let i = 0; i < count; i++) {
    const op = operations[Math.floor(Math.random() * operations.length)];
    let a, b, answer;
    
    if (op === '+') {
      a = Math.floor(Math.random() * 10) + 1;
      b = Math.floor(Math.random() * 10) + 1;
      answer = a + b;
    } else {
      // subtraction: ensure positive answer
      a = Math.floor(Math.random() * 10) + 5;
      b = Math.floor(Math.random() * a);
      answer = a - b;
    }
    
    questions.push({
      id: i,
      text: `${a} ${op} ${b}`,
      answer: answer
    });
  }
  
  return questions;
};
