import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

const questions = [
  { question: "What does '===' mean in JavaScript?", options: ["Assignment", "Strict equality", "Loose equality"], correct: 1 },
  { question: "Which function prints in JavaScript?", options: ["echo()", "console.log()", "print()"], correct: 1 }
];

export default function Game() {
  const { id } = useParams();
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      let { data } = await supabase.from('Users').select('score').eq('id', id).single();
      if (data) setScore(data.score);
    };
    fetchUser();
  }, [id]);

  const handleAnswer = async (i) => {
    if (i === questions[index].correct) {
      const newScore = score + 10;
      setScore(newScore);
      await supabase.from('Users').update({ score: newScore }).eq('id', id);
    }
    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      navigate(`/profile/${id}`);
    }
  };

  return (
    <div>
      <h2>{questions[index].question}</h2>
      {questions[index].options.map((opt, i) => (
        <button key={i} onClick={() => handleAnswer(i)}>{opt}</button>
      ))}
      <p>Score: {score}</p>
    </div>
  );
}
