import { useState } from 'react'
import { useGame } from '../context/GameContext'
import { STEP_CONFIG } from '../utils/generateExercise'
import ScoreHistory from './ScoreHistory'
import './StepSelect.css'

function StepSelect() {
  const { state, dispatch } = useGame()
  const [activeTab, setActiveTab] = useState('play')

  if (state.currentView !== 'steps') return null

  const handleStepClick = (step) => {
    dispatch({ type: 'SET_VIEW', view: 'game', step })
  }

  const steps = [1, 2, 3, 4]

  return (
    <div className="step-select fade-in">
      <div className="container">
        <header className="step-header">
          <h2>Choose Your Level</h2>
        </header>

        <div className="tabs-row">
          <div className="tabs">
            <button
              className={`tab-btn ${activeTab === 'play' ? 'active' : ''}`}
              onClick={() => setActiveTab('play')}
            >
              Play
            </button>
            <button
              className={`tab-btn ${activeTab === 'scores' ? 'active' : ''}`}
              onClick={() => setActiveTab('scores')}
            >
              Scores
            </button>
          </div>
        </div>

        {activeTab === 'play' && (
          <div className="steps-grid">
            {steps.map(step => {
              const config = STEP_CONFIG[step]
              const isUnlocked = state.unlockedSteps.includes(step)
              const best = state.bestScores[step]

              return (
                <div
                  key={step}
                  className={`step-card card ${!isUnlocked ? 'locked' : ''}`}
                  onClick={() => isUnlocked && handleStepClick(step)}
                >
                  {!isUnlocked && <div className="lock-overlay">🔒</div>}
                  <div className="step-number">{step}</div>
                  <h3 className="step-name">{config.name}</h3>
                  <p className="step-desc">{config.description}</p>
                  {best && (
                    <div className="step-best">
                      <span>Best: {best.wpm} WPM</span>
                      <span>{best.accuracy}% acc</span>
                    </div>
                  )}
                  {config.unlockMessage && !isUnlocked && (
                    <p className="unlock-hint">{config.unlockMessage}</p>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {activeTab === 'scores' && <ScoreHistory />}
      </div>
    </div>
  )
}

export default StepSelect