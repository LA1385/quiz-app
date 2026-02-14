/**
 * api.js - Fetches quiz questions from Open Trivia DB.
 * Questions are General Knowledge, randomized on every fetch.
 * API Docs: https://opentdb.com/api_config.php
 */

// Base URL: fetches 10 multiple-choice questions, no category = random topics
const BASE_URL = 'https://opentdb.com/api.php?amount=10&type=multiple';

// Converts HTML entities from the API (e.g. "&amp;" -> "&", "&#039;" -> "'")
const decodeHTML = (html) => {
    const textArea = document.createElement('textarea');
    textArea.innerHTML = html;
    return textArea.value;
};

// Returns a new array with items in random order, so correct answer isn't always first
const shuffleArray = (array) => {
    const shuffled = [...array];
    shuffled.sort(() => Math.random() - 0.5);
    return shuffled;
};

/**
 * fetchQuizQuestions - Main function used by other files to get questions.
 * 
 * Exported because QuizContext (our global state) needs to call this
 * when the user picks a difficulty and starts a new game.
 * 
 * @param {string} difficulty - 'easy', 'medium', or 'hard'
 * @returns {Promise<Array>} - Array of 10 normalized question objects
 */
export const fetchQuizQuestions = async (difficulty) => {
    try {
        const url = `${BASE_URL}&difficulty=${difficulty}`;
        const response = await fetch(url);

        if (response.status === 429) {
            throw new Error('RATE_LIMIT_HIT');
        }

        if (!response.ok) {
            throw new Error(`API request failed with status: ${response.status}`);
        }

        const data = await response.json();

        // API response_code: 0 = success, anything else = error
        if (data.response_code !== 0) {
            throw new Error(`API returned error code: ${data.response_code}`);
        }

        // Transform each API question into our app's format
        const formattedQuestions = data.results.map((question, index) => {
            const decodedQuestion = decodeHTML(question.question);
            const decodedCorrect = decodeHTML(question.correct_answer);
            const decodedIncorrect = question.incorrect_answers.map(decodeHTML);

            // Merge correct + incorrect answers and shuffle them
            const allOptions = shuffleArray([decodedCorrect, ...decodedIncorrect]);

            return {
                id: index,
                question: decodedQuestion,
                options: allOptions,
                correctAnswer: decodedCorrect,
                category: decodeHTML(question.category),
                difficulty: question.difficulty,
            };
        });

        return formattedQuestions;

    } catch (error) {
        console.error('Error fetching quiz questions:', error);
        throw error;
    }
};
