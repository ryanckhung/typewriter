import { useGame } from '../context/GameContext'
import './ResultsModal.css'

function ResultsModal() {
  const { state, dispatch } = useGame()

  if (state.currentView !== 'results' || !state.history.length) return null

  const lastResult = state.history[state.history.length - 1]

  return (
    <div className="results-overlay fade-in">
      <div className="results-modal card bounce-in">
        <div className="results-header">
          <h2>Time's Up!</h2>
        </div>

        <div className="results-stats">
          <div className="result-stat">
            <span className="result-value">{lastResult.wpm}</span>
            <span className="result-label">WPM</span>
          </div>
          <div className="result-stat">
            <span className="result-value">{lastResult.accuracy}%</span>
            <span className="result-label">Accuracy</span>
          </div>
        </div>

        <div className="results-actions">
          <button
            className="btn btn-primary"
            onClick={() => dispatch({ type: 'START_GAME', gameState: {}, step: state.selectedStep })}
          >
            Retry
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => dispatch({ type: 'SET_VIEW', view: 'steps' })}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResultsModal
