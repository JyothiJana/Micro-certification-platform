import React from 'react';
import './Question.css';

const Question = ({ question, onAnswer }) => {
  return (
    <div className="question-card">
      <h3 class="question">{question.text}</h3>
      <div class="options-container">
        {['option1','option2','option3','option4'].map((opt, i) => (
          <button key={i} class="options" onClick={() => onAnswer(question.id, question[opt])}>
            {question[opt]}
          </button>
        ))}

      </div>
      
    </div>
  );
};

export default Question;
