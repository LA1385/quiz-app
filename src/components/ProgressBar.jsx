/**
 * ProgressBar.jsx - Visual progress indicator for the quiz.
 * Shows how many questions the user has completed out of the total.
 */
import React from 'react';

const ProgressBar = ({ current, total }) => {
    // Calculate percentage (e.g. question 3 of 10 = 30%)
    const percentage = (current / total) * 100;

    return (
        <div className="w-full">
            {/* Text label: "Question 3/10" */}
            <div className="flex justify-between text-sm text-slate-300 mb-2">
                <span>Question {current}/{total}</span>
                <span>{Math.round(percentage)}%</span>
            </div>

            {/* Background track (dark bar) */}
            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                {/* Filled portion (animated, accent-colored) */}
                <div
                    className="h-full bg-accent rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
};

export default ProgressBar;
