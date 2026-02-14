/**
 * Home.jsx - Welcome/landing page of the quiz app.
 * Displays the title, instructions, and a "Get Started" button.
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';

const Home = () => {
    // useNavigate gives us a function to programmatically change routes
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-primary bg-pattern flex items-center justify-center p-4">
            <Card className="max-w-lg w-full text-center">
                {/* Brain icon from lucide-react */}
                <div className="flex justify-center mb-6">
                    <Brain className="w-16 h-16 text-accent" />
                </div>

                {/* Title */}
                <h1 className="text-4xl font-bold text-white mb-4">
                    Quiz Challenge
                </h1>

                {/* Instructions */}
                <p className="text-slate-300 text-lg mb-2">
                    Test your General Knowledge!
                </p>
                <ul className="text-slate-400 text-sm mb-8 space-y-1">
                    <li>📝 Answer 10 random questions</li>
                    <li>🎯 Choose your difficulty level</li>
                    <li>🔄 New questions every game</li>
                    <li>🏆 Beat your high score!</li>
                </ul>

                {/* Start button - navigates to difficulty selection */}
                <Button
                    onClick={() => navigate('/difficulty')}
                    variant="primary"
                    className="w-full text-lg py-4"
                >
                    Get Started
                </Button>
            </Card>
        </div>
    );
};

export default Home;
