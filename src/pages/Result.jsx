/**
 * Result.jsx - End-of-quiz results page.
 * Shows final score, a dynamic message, and a "Play Again" button.
 * Reads score data from location state passed by the QuizGame page.
 */
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Trophy, ThumbsUp, RotateCcw } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const Result = () => {
    const navigate = useNavigate();


    const location = useLocation();
    const { score = 0, total = 10, difficulty = 'easy' } = location.state || {};


    const percentage = Math.round((score / total) * 100);


    const getResultData = () => {
        if (percentage >= 80) {
            return {
                message: '🎉 Excellent!',
                subtitle: 'You crushed it!',
                icon: <Trophy className="w-16 h-16 text-yellow-400" />,
            };
        } else if (percentage >= 50) {
            return {
                message: '👍 Good Job!',
                subtitle: 'Not bad at all!',
                icon: <ThumbsUp className="w-16 h-16 text-accent" />,
            };
        } else {
            return {
                message: '💪 Keep Trying!',
                subtitle: 'Practice makes perfect!',
                icon: <RotateCcw className="w-16 h-16 text-danger" />,
            };
        }
    };

    const resultData = getResultData();

    return (
        <div className="min-h-screen bg-primary bg-pattern flex items-center justify-center p-4">
            <Card className="max-w-md w-full text-center">
                {/* Dynamic icon based on score */}
                <div className="flex justify-center mb-6">
                    {resultData.icon}
                </div>

                {/* Dynamic message */}
                <h2 className="text-3xl font-bold text-white mb-2">
                    {resultData.message}
                </h2>
                <p className="text-slate-400 mb-6">
                    {resultData.subtitle}
                </p>

                {/* Score display */}
                <div className="glass-card p-6 mb-6">
                    <p className="text-5xl font-bold text-accent mb-2">
                        {score}/{total}
                    </p>
                    <p className="text-slate-300">
                        {percentage}% Correct
                    </p>
                    <p className="text-sm text-slate-400 mt-2">
                        Difficulty: <span className="capitalize">{difficulty}</span>
                    </p>
                </div>

                {/* Play Again button - goes back to home to start fresh */}
                <Button
                    onClick={() => navigate('/')}
                    variant="primary"
                    className="w-full text-lg py-4"
                >
                    Play Again
                </Button>
            </Card>
        </div>
    );
};

export default Result;
