/**
 * QuizGame.jsx - The main game page.
 * Orchestrates the data fetching, question rendering, and navigation to result.
 */
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useQuiz from '../hooks/useQuiz';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import Card from '../components/Card';
import Button from '../components/Button';
import { AlertCircle, Loader2 } from 'lucide-react';

const QuizGame = () => {
    // Get the difficulty from the URL parameters
    const { difficulty } = useParams();
    const navigate = useNavigate();

    // Grab everything we need from global state
    const {
        questions,
        currentIndex,
        score,
        loading,
        error,
        isGameOver,
        startNewGame,
        handleAnswer,
        resetQuiz
    } = useQuiz();

    // Start a new game when the component first loads
    useEffect(() => {
        if (difficulty) {
            startNewGame(difficulty);
        }
    }, [difficulty, startNewGame]);

    // If game is over, navigate to the result page
    useEffect(() => {
        if (isGameOver) {
            navigate('/result', {
                state: {
                    score,
                    total: questions.length,
                    difficulty
                }
            });
        }
    }, [isGameOver, navigate, score, questions.length, difficulty]);

    // Loading Screen
    if (loading) {
        return (
            <div className="min-h-screen bg-primary bg-pattern flex items-center justify-center p-4">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 text-accent animate-spin mx-auto mb-4" />
                    <p className="text-xl text-white font-medium">Loading Questions...</p>
                    <p className="text-slate-400 text-sm mt-2">Preparing your challenge</p>
                </div>
            </div>
        );
    }

    // Error Screen
    if (error) {
        return (
            <div className="min-h-screen bg-primary bg-pattern flex items-center justify-center p-4">
                <Card className="max-w-md w-full text-center border-danger/50">
                    <AlertCircle className="w-12 h-12 text-danger mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-white mb-2">Oops!</h2>
                    <p className="text-slate-300 mb-6">{error}</p>
                    <Button onClick={() => navigate('/')} variant="primary" className="w-full">
                        Return Home
                    </Button>
                </Card>
            </div>
        );
    }

    // If we have questions, show the game
    if (questions.length > 0) {
        const currentQuestion = questions[currentIndex];

        return (
            <div className="min-h-screen bg-primary bg-pattern p-4 md:p-8">
                <div className="max-w-4xl mx-auto space-y-8">
                    {/* Top Stats Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="flex-1">
                            <ProgressBar
                                current={currentIndex + 1}
                                total={questions.length}
                            />
                        </div>
                        <div className="glass-card px-6 py-2 border-none">
                            <span className="text-slate-400 text-xs uppercase tracking-widest block font-bold">
                                Current Score
                            </span>
                            <span className="text-2xl font-bold text-accent">
                                {score}
                            </span>
                        </div>
                    </div>

                    {/* The Question Card */}
                    <QuestionCard
                        question={currentQuestion}
                        onAnswer={handleAnswer}
                    />

                    {/* Quit Button */}
                    <div className="flex justify-center">
                        <button
                            onClick={() => {
                                if (window.confirm('Are you sure you want to quit? Your progress will be lost.')) {
                                    resetQuiz();
                                    navigate('/');
                                }
                            }}
                            className="text-slate-500 hover:text-danger transition-colors text-sm font-medium"
                        >
                            Quit Quiz
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return null;
};

export default QuizGame;
