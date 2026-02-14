/**
 * storage.js - LocalStorage helpers for saving/loading quiz data.
 * Handles game state persistence (survives page refresh) and high scores.
 */

// Storage key constants to avoid typos
const STORAGE_KEYS = {
    CURRENT_GAME: 'quiz_current_game',
    HIGH_SCORES: 'quiz_high_scores',
};

// Saves the current game session (questions, score, progress) to LocalStorage
export const saveGameState = (gameState) => {
    try {
        localStorage.setItem(STORAGE_KEYS.CURRENT_GAME, JSON.stringify(gameState));
    } catch (error) {
        console.error('Error saving game state:', error);
    }
};

// Loads saved game state from LocalStorage. Returns null if nothing is saved.
export const loadGameState = () => {
    try {
        const savedState = localStorage.getItem(STORAGE_KEYS.CURRENT_GAME);
        return savedState ? JSON.parse(savedState) : null;
    } catch (error) {
        console.error('Error loading game state:', error);
        return null;
    }
};

// Clears saved game state. Called when the quiz ends or user restarts.
export const clearGameState = () => {
    try {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_GAME);
    } catch (error) {
        console.error('Error clearing game state:', error);
    }
};

// Returns high scores for all difficulties. Defaults to 0 if none saved.
export const getHighScores = () => {
    try {
        const scores = localStorage.getItem(STORAGE_KEYS.HIGH_SCORES);
        return scores ? JSON.parse(scores) : { easy: 0, medium: 0, hard: 0 };
    } catch (error) {
        console.error('Error loading high scores:', error);
        return { easy: 0, medium: 0, hard: 0 };
    }
};

// Saves a new high score ONLY if it beats the existing one. Returns true if updated.
export const saveHighScore = (difficulty, score) => {
    try {
        const currentScores = getHighScores();

        if (score > currentScores[difficulty]) {
            currentScores[difficulty] = score;
            localStorage.setItem(STORAGE_KEYS.HIGH_SCORES, JSON.stringify(currentScores));
            return true;
        }

        return false;
    } catch (error) {
        console.error('Error saving high score:', error);
        return false;
    }
};
