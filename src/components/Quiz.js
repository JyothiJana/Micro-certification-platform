import React, { useEffect, useState } from 'react';
import Question from './Question';
import Result from './Result';
import './Quiz.css';

const Quiz = ({ user }) => {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/quizzes')
      .then(res => res.json())
      .then(data => setQuestions(data))
      .catch(err => console.error(err));
  }, []);

  const handleAnswer = (quizId, selectedOption) => {
    const updatedAnswers = [...answers, { quizId, selectedOption }];
    setAnswers(updatedAnswers);

    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      // Submit to backend with real user.id
      fetch('http://localhost:5000/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, answers: updatedAnswers })
      })
        .then(res => res.json())
        .then(data => setResult(data))
        .catch(err => console.error(err));
    }
  };

  if (result) return <Result result={result} userId={user.id} user={user} />;

  if (!questions.length) return <p>Loading quiz...</p>;

  return (
    <div className="quiz-container">
      <Question question={questions[current]} onAnswer={handleAnswer} />
      <p class="description">Question {current + 1} of {questions.length}</p>
    </div>
  );
};

export default Quiz;
