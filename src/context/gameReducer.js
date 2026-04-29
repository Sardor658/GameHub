export const gameReducer = (state, action) => {
  switch (action.type) {
    case 'SUBMIT_ANSWER': {
      const { side, isCorrect } = action.payload;
      
      if (state.gameStatus !== 'playing') return state;

      const newScores = { ...state.scores };
      let newRopePosition = state.ropePosition;
      
      if (isCorrect) {
        newScores[side] += 1;
        // Move rope: -20px for left, +20px for right
        newRopePosition += (side === 'right' ? 40 : -40);
      }

      // Check for win/draw
      const WIN_SCORE = 5;
      let winner = null;
      let gameStatus = 'playing';

      if (newScores.left >= WIN_SCORE && newScores.right >= WIN_SCORE) {
        winner = 'draw';
        gameStatus = 'finished';
      } else if (newScores.left >= WIN_SCORE) {
        winner = 'left';
        gameStatus = 'finished';
      } else if (newScores.right >= WIN_SCORE) {
        winner = 'right';
        gameStatus = 'finished';
      }

      return {
        ...state,
        scores: newScores,
        ropePosition: newRopePosition,
        currentQuestionIndex: {
          ...state.currentQuestionIndex,
          [side]: Math.max(state.currentQuestionIndex.left, state.currentQuestionIndex.right) + 1
        },
        winner,
        gameStatus
      };
    }

    case 'RESET_GAME':
      return action.payload; // New initial state

    default:
      return state;
  }
};
