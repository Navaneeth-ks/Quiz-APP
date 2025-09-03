import React, { useState, useRef } from "react";
import "./Quiz.css";
import { data } from "../../assets/data";

const Quiz = () => {
  let [index, setIndex] = useState(0);
  let [lock, setLock] = useState(false);
  let [score, setScore] = useState(0);

  let question = data[index]; // current question

  let Option1 = useRef(null);
  let Option2 = useRef(null);
  let Option3 = useRef(null);
  let Option4 = useRef(null);

  let option_array = [Option1, Option2, Option3, Option4];

  const checkAns = (e, ans) => {
    if (!lock) {
      if (question.ans === ans) {
        e.target.classList.add("correct");
        setScore((prev) => prev + 1);
      } else {
        e.target.classList.add("wrong");
      }
      setLock(true); // prevent multiple clicks
      option_array[question.ans - 1].current.classList.add("correct"); // highlight correct answer
    }
  };

  const next = () => {
    if (lock) {
      if (index + 1 < data.length) {
        setIndex((prev) => prev + 1);
        setLock(false);

        // clear styles from all options
        option_array.forEach((option) => {
          option.current.classList.remove("wrong");
          option.current.classList.remove("correct");
        });
      } else {
        // ✅ Move to result screen
        setIndex(data.length);
      }
    }
  };

  // ✅ Show result after last question
  if (index >= data.length) {
    return (
      <div className="quiz-container">
        <h1>Quiz Finished 🎉</h1>
        <h2>
          Your Score: <span className="final-score">{score}</span> / {data.length}
        </h2>
        <button onClick={() => window.location.reload()}>Restart Quiz</button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h1>Quiz App</h1>
      <hr />
      <h2>
        {index + 1}. {question.question}
      </h2>
      <ul>
        <li ref={Option1} onClick={(e) => checkAns(e, 1)}>
          {question.option1}
        </li>
        <li ref={Option2} onClick={(e) => checkAns(e, 2)}>
          {question.option2}
        </li>
        <li ref={Option3} onClick={(e) => checkAns(e, 3)}>
          {question.option3}
        </li>
        <li ref={Option4} onClick={(e) => checkAns(e, 4)}>
          {question.option4}
        </li>
      </ul>

      <button onClick={next} disabled={!lock}>
        NEXT
      </button>

      <div className="index">
        {index + 1} of {data.length} questions
      </div>
      <div className="score">Score: {score}</div>
    </div>
  );
};

export default Quiz;
