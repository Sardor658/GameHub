import { generateQuestions } from "../utils/generateQuestions";

export const initialState = {
  questions: generateQuestions(100), // Generate more just in case
  scores: {
    left: 0,
    right: 0
  },
  currentQuestionIndex: {
    left: 0,
    right: 1 // Start with different questions
  },
  ropePosition: 0, // 0 is center, positive right, negative left
  winner: null, // 'left', 'right', or 'draw'
  gameStatus: 'playing', // 'playing', 'finished'
};
