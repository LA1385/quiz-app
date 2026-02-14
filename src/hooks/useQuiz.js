import { useContext } from 'react';
import { QuizContext } from '../context/QuizContext';

/**
 * useQuiz Hook
 * Simple custom hook to consume the QuizContext.
 * Use this in components to access quiz state and actions.
 */
const useQuiz = () => {
    const context = useContext(QuizContext);

    if (!context) {
        throw new Error('useQuiz must be used within a QuizProvider');
    }

    return context;
};

export default useQuiz;
