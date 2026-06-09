import { useGame } from '../context/GameContext'
import { STEP_CONFIG } from '../utils/generateExercise'
import './Progress.css'

function Progress() {
  const { state, dispatch } = useGame()

  if (state.currentView !== 'progress') return null

  const stepStats = [1, 2, 3, 4].map(step => {
    const stepHistory = state.history.filter(h => h.step === step)
    const best = state.bestScores[step]
    const avgWpm = stepHistory.length > 0
      ? Math.round(stepHistory.reduce((sum, h) => sum + h.wpm, 0) / stepHistory.length)
      : 0
    const avgAcc = stepHistory.length > 0
      ? Math.round(stepHistory.reduce((sum, h) => sum + h.accuracy, 0) / stepHistory.length)
      : 0
    return { step, history: stepHistory, best, avgWpm, avgAcc }
  })

  return (
    <div className="progress-view fade-in">
      <div className="container">
        <header className="progress-header">
          <h2>Your Progress</h2>
          <button
            className="btn btn-secondary"
            onClick={() => dispatch({ type: 'SET_VIEW', view: 'home' })}
          >
            Back
          </button>
        </header>

        <div className="progress-grid">
          {stepStats.map(({ step, history, best, avgWpm, avgAcc }) => {
            const config = STEP_CONFIG[step]
            const isUnlocked = state.unlockedSteps.includes(step)

            return (
              <div key={step} className={`progress-card card ${!isUnlocked ? 'locked' : ''}`}>
                <div className="progress-step">
                  <span className="step-num">{step}</span>
                  <span className="step-title">{config.name}</span>
                </div>

                {isUnlocked ? (
                  <>
                    <div className="progress-stats">
                      <div className="prog-stat">
                        <span className="prog-value">{history.length}</span>
                        <span className="prog-label">Games</span>
                      </div>
                      <div className="prog-stat">
                        <span className="prog-value">{best?.wpm || 0}</span>
                        <span className="prog-label">Best WPM</span>
                      </div>
                      <div className="prog-stat">
                        <span className="prog-value">{best?.accuracy || 0}%</span>
                        <span className="prog-label">Best Acc</span>
                      </div>
                    </div>
                    {history.length > 0 && (
                      <div className="recent-games">
                        <h4>Recent</h4>
                        <div className="game-bars">
                          {history.slice(-5).reverse().map((h, i) => (
                            <div key={i} className="game-bar">
                              <div
                                className="bar-fill"
                                style={{ width: `${Math.min(100, h.wpm / 50 * 100)}%` }}
                              />
                              <span className="bar-label">{h.wpm}W</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="locked-msg">🔒 Complete previous step to unlock</div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Progress
