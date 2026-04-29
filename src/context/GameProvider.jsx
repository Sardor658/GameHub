import React, { createContext, useReducer, useContext } from 'react';
import { initialState } from './initialState';
import { gameReducer } from './gameReducer';
import { generateQuestions } from '../utils/generateQuestions';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const resetGame = () => {
    dispatch({
      type: 'RESET_GAME',
      payload: {
        ...initialState,
        questions: generateQuestions(100),
        currentQuestionIndex: { left: 0, right: 1 }
      }
    });
  };

  return (
    <GameContext.Provider value={{ state, dispatch, resetGame }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
