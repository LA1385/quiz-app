# 🧠 Quiz Challenge App

A premium, responsive Quiz Application built with **React** and **Tailwind CSS**. Challenge yourself with random trivia from multiple categories and track your high scores across different difficulties!

---

## ✨ Key Features

- **🎯 Real-time Trivia**: Fetches questions dynamically from the [Open Trivia Database](https://opentdb.com/).
- **📊 Difficulty Modes**: Easy, Medium, and Hard – tailored to your knowledge level.
- **💾 Session Persistence**: Progress is saved to `localStorage`, so you won't lose your spot on page refreshes.
- **🏆 High Score Tracker**: Keeps track of your best performance for each difficulty.
- **💎 Premium UI**: Sleek glassmorphism design with smooth animations and interactive glow effects.
- **📱 Responsive Layout**: Fully optimized for mobile, tablet, and desktop screens.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://reactjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Context API
- **Routing**: [React Router 7](https://reactrouter.com/)
- **Data Source**: Open Trivia DB API

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/quiz-app.git
   cd quiz-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

---

## 📁 Project Structure

```text
src/
├── components/   # Reusable UI components (Button, Card, ProgressBar, etc.)
├── context/      # QuizContext for global state management
├── hooks/        # Custom React hooks
├── pages/        # Main application pages (Home, QuizGame, Result)
├── utils/        # API and LocalStorage helper functions
└── index.css     # Global styles and Tailwind directives
```

---

## 📝 Usage

1. **Home**: Start the experience by clicking "Get Started".
2. **Difficulty**: Select your preferred challenge level.
3. **Quiz**: Answer 10 multiple-choice questions. Tap options to select; wait for feedback before the next question.
4. **Results**: View your score and see if you've broken a new high record!

---

## ⚖️ License

Distributed under the MIT License. See `LICENSE` for more information.

---

*Made with ❤️ for learning React.*
