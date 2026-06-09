import { useGame } from '../context/GameContext'
import './HomeScreen.css'

function HomeScreen() {
  const { state, dispatch } = useGame()

  if (state.currentView !== 'home') return null

  const bestWpm = Math.max(0, ...Object.values(state.bestScores).map(s => s?.wpm || 0))
  const totalGames = state.history.length

  return (
    <div className="home-screen fade-in">
      <div className="home-content">
        <div className="logo">
          <svg viewBox="0 0 64 64" className="logo-icon">
            <rect x="4" y="16" width="56" height="32" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2"/>
            <g fill="#6366F1">
              <rect x="10" y="22" width="6" height="6" rx="1"/>
              <rect x="18" y="22" width="6" height="6" rx="1"/>
              <rect x="26" y="22" width="6" height="6" rx="1"/>
              <rect x="34" y="22" width="6" height="6" rx="1"/>
              <rect x="42" y="22" width="6" height="6" rx="1"/>
              <rect x="50" y="22" width="4" height="6" rx="1"/>
            </g>
            <g fill="#22D3EE">
              <rect x="14" y="30" width="6" height="6" rx="1"/>
              <rect x="22" y="30" width="6" height="6" rx="1"/>
              <rect x="30" y="30" width="6" height="6" rx="1"/>
              <rect x="38" y="30" width="6" height="6" rx="1"/>
            </g>
            <rect x="8" y="38" width="48" height="6" rx="1" fill="#4ADE80"/>
          </svg>
          <h1>TypeWriter</h1>
        </div>
        <p className="tagline">Fun Typing Practice for Young Learners</p>

        <div className="stats-row">
          <div className="stat">
            <span className="stat-value">{totalGames}</span>
            <span className="stat-label">Games Played</span>
          </div>
          <div className="stat">
            <span className="stat-value">{bestWpm}</span>
            <span className="stat-label">Best WPM</span>
          </div>
          <div className="stat">
            <span className="stat-value">{state.unlockedSteps.length}</span>
            <span className="stat-label">Levels Unlocked</span>
          </div>
        </div>

        <div className="home-buttons">
          <button
            className="btn btn-primary btn-large"
            onClick={() => dispatch({ type: 'SET_VIEW', view: 'steps' })}
          >
            Start Practice
          </button>
          {state.history.length > 0 && (
            <button
              className="btn btn-secondary"
              onClick={() => dispatch({ type: 'SET_VIEW', view: 'progress' })}
            >
              View Progress
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default HomeScreen
