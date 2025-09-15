import React from 'react';
import CertificateButton from './CertificateButton';
import './Result.css';

const Result = ({ result, user }) => {
  return (
    <div className="result-card">
      <h2 className="result-head">Quiz Completed!</h2>
      <p className={`${result.pass ? 'pass' : 'fail'} result`}>
        {result.pass ? "You Win!" : "You Lost"}
      </p>

      <p className="score">Score: {result.score} / {result.total}</p>
      
      {result.pass && <CertificateButton score={result.score} userName={user.name} />}
    </div>
  );
};

export default Result;
