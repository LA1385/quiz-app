import React, { createContext, useState, useEffect, useCallback } from 'react';
import { fetchQuizQuestions } from '../utils/api';
import { saveGameState, loadGameState, clearGameState, saveHighScore } from '../utils/storage';

// Create the Context object
export const QuizContext = createContext();

/**
 * QuizProvider Component
 * Manages the global state for the entire quiz application.
 */
export const QuizProvider = ({ children }) => {
    // Basic state variables
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [difficulty, setDifficulty] = useState('easy');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isGameOver, setIsGameOver] = useState(false);

    // Load saved game on initial mount
    useEffect(() => {
        const savedGame = loadGameState();
        if (savedGame) {
            setQuestions(savedGame.questions);
            setCurrentIndex(savedGame.currentIndex);
            setScore(savedGame.score);
            setDifficulty(savedGame.difficulty);
            setIsGameOver(savedGame.isGameOver);
        }
    }, []);

    // Save game state whenever relevant values change
    useEffect(() => {
        if (questions.length > 0 && !isGameOver) {
            saveGameState({
                questions,
                currentIndex,
                score,
                difficulty,
                isGameOver
            });
        }
    }, [questions, currentIndex, score, difficulty, isGameOver]);

    // Ref to prevent multiple simultaneous API calls
    const isFetching = React.useRef(false);

    /**
     * startNewGame - Fetches fresh questions and resets counters.
     * Called when the user picks a difficulty.
     */
    const startNewGame = useCallback(async (selectedDifficulty, retryCount = 0) => {
        // Prevent concurrent calls
        if (isFetching.current && retryCount === 0) return;

        isFetching.current = true;
        setQuestions([]);
        setLoading(true);
        setError(null);
        setDifficulty(selectedDifficulty);
        setCurrentIndex(0);
        setScore(0);
        setIsGameOver(false);
        clearGameState();

        try {
            const data = await fetchQuizQuestions(selectedDifficulty);
            setQuestions(data);
            isFetching.current = false;
            setLoading(false);
        } catch (err) {
            // Handle Rate Limit (Error 429) gracefully
            if (err.message === 'RATE_LIMIT_HIT' && retryCount < 2) {
                console.log('Rate limit hit, retrying in 5 seconds...');
                setTimeout(() => {
                    isFetching.current = false; // Allow the retry call
                    startNewGame(selectedDifficulty, retryCount + 1);
                }, 5000);
                return;
            }

            setError(err.message === 'RATE_LIMIT_HIT'
                ? 'Server is busy. Please wait a few seconds and try again.'
                : (err.message || 'Failed to load questions.'));

            isFetching.current = false;
            setLoading(false);
        }
    }, [clearGameState, fetchQuizQuestions]); // Minimal stable dependencies

    /**
     * handleAnswer - Processes the user's selected answer.
     * Updates score and moves to next question.
     */
    const handleAnswer = useCallback((selectedOption) => {

        const currentQuestion = questions[currentIndex];

        const correctAnswer = currentQuestion.correctAnswer;

        const isCorrect = selectedOption === correctAnswer;

        if (isCorrect) {
            setScore(prev => prev + 1);
        }

        const nextIndex = currentIndex + 1;

        // If we reached the end of the 10 questions
        if (nextIndex < questions.length) {
            setCurrentIndex(nextIndex);
        } else {
            setIsGameOver(true);
            // Fix: using the updated score for high score calculation
            const finalScore = isCorrect ? score + 1 : score;
            saveHighScore(difficulty, finalScore);
            clearGameState();
        }

        return isCorrect;
    }, [currentIndex, questions, difficulty, score]);

    /**
     * resetQuiz - Resets all state to start fresh from Home.
     */
    const resetQuiz = useCallback(() => {
        setQuestions([]);
        setCurrentIndex(0);
        setScore(0);
        setIsGameOver(false);
        setError(null);
        clearGameState();
    }, []);

    // Provide values and functions to the rest of the app
    const value = {
        questions,
        currentIndex,
        score,
        difficulty,
        loading,
        error,
        isGameOver,
        startNewGame,
        handleAnswer,
        resetQuiz
    };

    return (
        <QuizContext.Provider value={value}>
            {children}
        </QuizContext.Provider>
    );
};
