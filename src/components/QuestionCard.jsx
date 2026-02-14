/**
 * QuestionCard.jsx - Displays a single quiz question and its options.
 * Handles the visual feedback when an answer is selected.
 */
import React, { useState, useEffect } from 'react';
import Card from './Card';
import Button from './Button';

const QuestionCard = ({ question, onAnswer }) => {
    // Track which option was selected and its status
    const [selectedOption, setSelectedOption] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);

    // Reset state when the question prop changes (moving to next question)
    useEffect(() => {
        setSelectedOption(null);
        setIsAnswered(false);
    }, [question]);

    /**
     * handleOptionClick - Internal handler for button clicks.
     * Prevents multiple clicks and triggers the parent's onAnswer callback.
     */
    const handleOptionClick = (option) => {
        if (isAnswered) return; // Ignore if already answered

        setSelectedOption(option);
        setIsAnswered(true);

        // Notify parent after a short delay to let the user see the result
        setTimeout(() => {
            onAnswer(option);
        }, 1200);
    };

    /**
     * getButtonVariant - Determines the color of the button based on selection.
     */
    const getButtonVariant = (option) => {
        if (!isAnswered) return 'outline'; 

        if (option === question.correctAnswer) {
            return 'success'; 
        }

        if (option === selectedOption) {
            return 'danger'; 
        }

        return 'outline'; 
    };

    return (
        <Card className="animate-slide-up">
            {/* Question Category & Difficulty Badge */}
            <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-accent px-2 py-1 glass-card border-none">
                    {question.category}
                </span>
                <span className={`text-xs font-bold uppercase px-2 py-1 rounded border ${question.difficulty === 'hard' ? 'border-danger text-danger' :
                        question.difficulty === 'medium' ? 'border-warning text-warning' :
                            'border-success text-success'
                    }`}>
                    {question.difficulty}
                </span>
            </div>

            {/* Question Text */}
            <h3 className="text-xl md:text-2xl font-semibold text-white mb-8 leading-relaxed">
                {question.question}
            </h3>

            {/* Options Grid (2 columns on medium screens, 1 on small) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {question.options.map((option, index) => (
                    <Button
                        key={index}
                        variant={getButtonVariant(option)}
                        onClick={() => handleOptionClick(option)}
                        disabled={isAnswered}
                        className="text-left py-4 px-6 h-auto whitespace-normal"
                    >
                        {option}
                    </Button>
                ))}
            </div>

            {/* Feedback message shown after answering */}
            {isAnswered && (
                <div className="mt-6 text-center animate-fade-in">
                    <p className={`text-lg font-bold ${selectedOption === question.correctAnswer ? 'text-success' : 'text-danger'
                        }`}>
                        {selectedOption === question.correctAnswer ? '✨ Correct!' : `❌ Incorrect!`}
                    </p>
                </div>
            )}
        </Card>
    );
};

export default QuestionCard;
