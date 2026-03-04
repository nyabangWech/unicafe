import { useState } from 'react'
import "./App.css";

const Statistics = ({ good, neutral, bad }) => {
  const total = good + neutral + bad

  if (total === 0) {
    return (
      <div>
        <h2>Statistics</h2>
        <p>No feedback given</p>
      </div>
    )
  }

  const average = (good - bad) / total
  const positive = (good / total) * 100

  return (
    <div>
      <h2>Statistics</h2>
      <div className='statistics-text'>
        <p>Good {good}</p>
        <p>Neutral {neutral}</p>
        <p>Bad {bad}</p>
      </div>
      <div>
        <div className='numbers'>
        <p className='total'>Total {total}</p>
        <p className='average'>Average {average}</p>
        <p className='percentage'>Percentage {positive} %</p>
        </div>
      </div>

    </div>
  )
}

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...',
    'Any fool can write code that a computer can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays.',
    'The only way to go fast, is to go well.'
  ];

  const [selected, setSelected] = useState(0);

  const [votes, setVotes] = useState(
    new Array(anecdotes.length).fill(0)
  );

  const nextAnecdote = () => {
    const random = Math.floor(Math.random() * anecdotes.length);
    setSelected(random);
  };

  const handleVote = () => {
    const copy = [...votes];
    copy[selected] += 1;
    setVotes(copy);
  };

  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  return (
    <div className='event-lesson'>
      <h1>Give Feedback</h1>

      <div className='button'>
        <button onClick={() => setGood(good + 1)}className='good'>Good</button>
        <button onClick={() => setNeutral(neutral + 1)}className='neutral'>Neutral</button>
        <button onClick={() => setBad(bad + 1)}className='bad'>Bad</button>
      </div>

      <Statistics good={good} neutral={neutral} bad={bad} />

      <h2 className='day'>Anecdote of the day</h2>
      <p>{anecdotes[selected]}</p>
      <p>has {votes[selected]} votes</p>

      <button onClick={handleVote} className= 'vote'>vote</button>
      <button onClick={nextAnecdote} className= 'next-anecdote'>next anecdote</button>
    </div>
  );
};
export default App