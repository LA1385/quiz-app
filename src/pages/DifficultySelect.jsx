/**
 * DifficultySelect.jsx - Difficulty selection page.
 * User picks Easy, Medium, or Hard before starting the quiz.
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Flame, Skull } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const DifficultySelect = () => {
    const navigate = useNavigate();

    // Clicking a difficulty button navigates to /quiz/easy, /quiz/medium, or /quiz/hard
    const handleSelect = (difficulty) => {
        navigate(`/quiz/${difficulty}`);
    };

    return (
        <div className="min-h-screen bg-primary bg-pattern flex items-center justify-center p-4">
            <Card className="max-w-md w-full text-center">
                {/* Page title */}
                <h2 className="text-3xl font-bold text-white mb-2">
                    Select Difficulty
                </h2>
                <p className="text-slate-400 mb-8">
                    Choose your challenge level
                </p>

                {/* Difficulty buttons stacked vertically */}
                <div className="space-y-4">
                    {/* Easy - Green */}
                    <Button
                        onClick={() => handleSelect('easy')}
                        variant="success"
                        className="w-full text-lg py-4 flex items-center justify-center gap-3"
                    >
                        <Zap className="w-5 h-5" />
                        Easy
                    </Button>

                    {/* Medium - Yellow */}
                    <Button
                        onClick={() => handleSelect('medium')}
                        variant="warning"
                        className="w-full text-lg py-4 flex items-center justify-center gap-3"
                    >
                        <Flame className="w-5 h-5" />
                        Medium
                    </Button>

                    {/* Hard - Red */}
                    <Button
                        onClick={() => handleSelect('hard')}
                        variant="danger"
                        className="w-full text-lg py-4 flex items-center justify-center gap-3"
                    >
                        <Skull className="w-5 h-5" />
                        Hard
                    </Button>
                </div>

                {/* Back link */}
                <button
                    onClick={() => navigate('/')}
                    className="mt-6 text-slate-400 hover:text-accent transition-colors text-sm cursor-pointer"
                >
                    ← Back to Home
                </button>
            </Card>
        </div>
    );
};

export default DifficultySelect;
