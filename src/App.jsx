import { useState } from 'react'
import './App.css'

function App() {
  const [playerScore, setPlayerScore] = useState(0)
  const [computerScore, setComputerScore] = useState(0)
  const [roundsPlayed, setRoundsPlayed] = useState(0)
  const [streak, setStreak] = useState(0)
  const [history, setHistory] = useState([])
  const [result, setResult] = useState('Choose your move')
  const [currentChoices, setCurrentChoices] = useState({ player: '', computer: '' })

  const choices = ['Rock', 'Paper', 'Scissors']

  const playRound = (playerChoice) => {
    const computerChoice = choices[Math.floor(Math.random() * 3)]
    setCurrentChoices({ player: playerChoice, computer: computerChoice })
    
    let roundResult = ''
    let roundWinner = ''

    if (playerChoice === computerChoice) {
      roundResult = "It's a Tie!"
      roundWinner = 'Tie'
      setStreak(0)
    } else if (
      (playerChoice === 'Rock' && computerChoice === 'Scissors') ||
      (playerChoice === 'Paper' && computerChoice === 'Rock') ||
      (playerChoice === 'Scissors' && computerChoice === 'Paper')
    ) {
      setPlayerScore(prev => prev + 1)
      setStreak(prev => prev + 1)
      roundResult = 'Player Won!'
      roundWinner = 'Player'
    } else {
      setComputerScore(prev => prev + 1)
      setStreak(0)
      roundResult = 'Computer Won!'
      roundWinner = 'Computer'
    }

    setResult(roundResult)
    setRoundsPlayed(prev => prev + 1)
    
    // Update history (keep last 5 moves)
    const historyItem = {
      round: roundsPlayed + 1,
      player: playerChoice,
      computer: computerChoice,
      winner: roundWinner
    }
    setHistory(prev => [historyItem, ...prev].slice(0, 5))
  }

  const resetGame = () => {
    setPlayerScore(0)
    setComputerScore(0)
    setRoundsPlayed(0)
    setStreak(0)
    setHistory([])
    setResult('Choose your move')
    setCurrentChoices({ player: '', computer: '' })
  }

  return (
    <div className="game-container">
      <h1 className="title">Rock Paper Scissor</h1>
      
      <div className="stats-header">
        <div className="streak-badge">Win Streak: {streak}</div>
        <div className="rounds-badge">Rounds: {roundsPlayed}</div>
      </div>

      <div className="score-board">
        <div className="score">
          <h2>Player</h2>
          <p className="score-count">{playerScore}</p>
        </div>
        <div className="score">
          <h2>Computer</h2>
          <p className="score-count">{computerScore}</p>
        </div>
      </div>

      <div className="game-play">
        <h2 className="result-msg">{result}</h2>
        
        {currentChoices.player && (
          <p className="choices-display">
            {currentChoices.player} vs {currentChoices.computer}
          </p>
        )}

        <div className="options">
          {choices.map((choice) => (
            <button 
              key={choice} 
              className="option-btn"
              onClick={() => playRound(choice)}
            >
              {choice}
            </button>
          ))}
        </div>

        <button className="reset-btn" onClick={resetGame}>Reset Game</button>
      </div>

      {history.length > 0 && (
        <div className="history-section">
          <h3>Move History</h3>
          <div className="history-list">
            {history.map((item, index) => (
              <div key={index} className="history-item">
                <span className="round-num">#{item.round}</span>
                <span>{item.player} vs {item.computer}</span>
                <span className={`winner-tag ${item.winner.toLowerCase()}`}>
                  {item.winner === 'Tie' ? 'Tie' : `${item.winner} Won`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
