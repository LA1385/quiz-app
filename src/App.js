import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QuizProvider } from './context/QuizContext';
import Home from './pages/Home';
import DifficultySelect from './pages/DifficultySelect';
import Result from './pages/Result';
import QuizGame from './pages/QuizGame';

/**
 * App Component
 * Sets up the global QuizProvider and handles routing.
 */
function App() {
  return (
    <QuizProvider>
      <Router>
        {/* The main container for all pages */}
        <div className="min-h-screen bg-primary">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/difficulty" element={<DifficultySelect />} />
            <Route path="/quiz/:difficulty" element={<QuizGame />} />
            <Route path="/result" element={<Result />} />
          </Routes>
        </div>
      </Router>
    </QuizProvider>
  );
}

export default App;
