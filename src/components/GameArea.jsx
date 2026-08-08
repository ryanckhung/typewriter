import { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react'
import { useGame } from '../context/GameContext'
import { generateExercise } from '../utils/generateExercise'
import { calculateWPM, calculateAccuracy } from '../utils/calculateScore'
import Keyboard from './Keyboard'
import './GameArea.css'

const GAME_DURATION = 30

function GameArea() {
  const { state, dispatch } = useGame()
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [exerciseIndex, setExerciseIndex] = useState(0)
  const [exercises, setExercises] = useState(
    state.currentView === 'game' && state.selectedStep !== null
      ? generateExercise(state.selectedStep)
      : []
  )
  const [charsTyped, setCharsTyped] = useState(0)
  const [errors, setErrors] = useState(0)
  const [highlightedKey, setHighlightedKey] = useState(null)
  const [correctKey, setCorrectKey] = useState(null)
  const [wrongKey, setWrongKey] = useState(null)
  const [isPaused, setIsPaused] = useState(false)
  const [timerKey, setTimerKey] = useState(0)

  const startTimeRef = useRef(null)
  const pausedTimeRef = useRef(0)
  const charsTypedRef = useRef(0)
  const errorsRef = useRef(0)
  const gameEndedRef = useRef(false)
  const overlayRef = useRef(null)

  useEffect(() => {
    if (state.currentView === 'game' && state.selectedStep !== null) {
      const newExercises = generateExercise(state.selectedStep)
      setExercises(newExercises)
      setCurrentIndex(0)
      setExerciseIndex(0)
      setCharsTyped(0)
      setErrors(0)
      setTimeLeft(GAME_DURATION)
      startTimeRef.current = Date.now()
      pausedTimeRef.current = 0
      charsTypedRef.current = 0
      errorsRef.current = 0
      gameEndedRef.current = false
      if (overlayRef.current) overlayRef.current.style.display = 'none'
    }
  }, [state.currentView, state.selectedStep])

  useEffect(() => {
    if (state.currentView !== 'game' || isPaused) return
    gameEndedRef.current = false

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0) {
          clearInterval(timer)
          if (overlayRef.current) overlayRef.current.style.display = 'flex'
          gameEndedRef.current = true
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [state.currentView, isPaused, timerKey])

  useLayoutEffect(() => {
    if (overlayRef.current && state.currentView === 'game') {
      overlayRef.current.style.display = 'none'
    }
  }, [state.currentView])

  const handleKeyDown = useCallback((e) => {
    if (gameEndedRef.current || isPaused || exercises.length === 0) return

    const key = e.key.toLowerCase()
    if (key.length !== 1) return

    e.preventDefault()

    const currentExercise = exercises[exerciseIndex]
    const expectedChar = currentExercise[currentIndex]

    setHighlightedKey(key)

    setCharsTyped(prev => {
      const next = prev + 1
      charsTypedRef.current = next
      return next
    })

    if (key === expectedChar) {
      setCorrectKey(key)
      setTimeout(() => setCorrectKey(null), 100)

      if (currentIndex + 1 >= currentExercise.length) {
        setCurrentIndex(0)
        if (exerciseIndex + 1 >= exercises.length) {
          setExercises(generateExercise(state.selectedStep, true))
          setExerciseIndex(0)
        } else {
          setExerciseIndex(exerciseIndex + 1)
        }
      } else {
        setCurrentIndex(currentIndex + 1)
      }
    } else {
      setWrongKey(key)
      setTimeout(() => setWrongKey(null), 100)
      setErrors(prev => {
        const next = prev + 1
        errorsRef.current = next
        return next
      })
    }

  }, [isPaused, exercises, exerciseIndex, currentIndex, state.selectedStep])

  const handleKeyUp = useCallback((e) => {
    setHighlightedKey(null)
  }, [])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    window.addEventListener('keyup', handleKeyUp)
    return () => window.removeEventListener('keyup', handleKeyUp)
  }, [handleKeyUp])

  const handlePause = () => {
    setIsPaused(true)
    pausedTimeRef.current = Date.now()
  }

  const handleResume = () => {
    setIsPaused(false)
  }

  const restartGame = useCallback(() => {
    const newExercises = generateExercise(state.selectedStep)
    setExercises(newExercises)
    setCurrentIndex(0)
    setExerciseIndex(0)
    setCharsTyped(0)
    setErrors(0)
    setTimeLeft(GAME_DURATION)
    startTimeRef.current = Date.now()
    pausedTimeRef.current = 0
    charsTypedRef.current = 0
    errorsRef.current = 0
    gameEndedRef.current = false
    if (overlayRef.current) overlayRef.current.style.display = 'none'
    setTimerKey(prev => prev + 1)
  }, [state.selectedStep])

  const buildScoreEntry = () => ({
    step: state.selectedStep,
    wpm: calculateWPM(charsTypedRef.current, GAME_DURATION * 1000),
    accuracy: charsTypedRef.current > 0
      ? calculateAccuracy(charsTypedRef.current - errorsRef.current, charsTypedRef.current)
      : 100,
    characters: charsTypedRef.current,
    errors: errorsRef.current,
    timeTaken: GAME_DURATION,
    date: new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  })

  if (state.currentView !== 'game') return null
  if (exercises.length === 0) return null

  const currentExercise = exercises[exerciseIndex]
  const displayText = currentExercise.join('')

  const elapsedTime = GAME_DURATION - timeLeft
  const currentWPM = calculateWPM(charsTyped, elapsedTime * 1000) || 0

  return (
    <div className="game-area fade-in">
      <div className="container">
        <header className="game-header">
          <div className="game-info">
            <span className="step-badge">Level {state.selectedStep}</span>
            <span className="wpm-display">{currentWPM} WPM</span>
          </div>
          <div className="timer-container">
            <svg className="timer-ring" viewBox="0 0 100 100">
              <circle
                className="timer-bg"
                cx="50" cy="50" r="45"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="8"
              />
              <circle
                className="timer-progress"
                cx="50" cy="50" r="45"
                fill="none"
                stroke={timeLeft <= 10 ? '#F87171' : '#6366F1'}
                strokeWidth="8"
                strokeDasharray={`${2 * Math.PI * 45}`}
                strokeDashoffset={`${2 * Math.PI * 45 * (1 - timeLeft / GAME_DURATION)}`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
            </svg>
            <span className="timer-text">{timeLeft}s</span>
          </div>
          <button
            className="btn btn-secondary btn-small"
            onClick={() => dispatch({ type: 'CANCEL_GAME' })}
          >
            Exit
          </button>
        </header>

        <div className="target-area card">
          <div className="target-text">
            {displayText.split('').map((char, i) => (
              <span
                key={i}
                className={`target-char ${i < currentIndex ? 'typed' : ''} ${i === currentIndex ? 'current' : ''}`}
              >
                {char === ';' ? ';' : char.toUpperCase()}
              </span>
            ))}
          </div>
        </div>

        <Keyboard
          highlightedKey={highlightedKey}
          correctKey={correctKey}
          wrongKey={wrongKey}
        />

        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-label">Accuracy</span>
            <span className="stat-value">
              {charsTyped > 0 ? calculateAccuracy(charsTyped - errors, charsTyped) : 100}%
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Characters</span>
            <span className="stat-value">{charsTyped}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Errors</span>
            <span className="stat-value error">{errors}</span>
          </div>
        </div>

        {isPaused && (
          <div className="pause-overlay">
            <div className="pause-content card">
              <h3>Game Paused</h3>
              <p>Click Resume to continue</p>
              <button className="btn btn-primary" onClick={handleResume}>
                Resume
              </button>
            </div>
          </div>
        )}

        <div className="pause-overlay" ref={overlayRef} style={{ display: 'none' }}>
          <div className="pause-content card">
            <h3>Time's Up!</h3>
            <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  if (overlayRef.current) overlayRef.current.style.display = 'none'
                  dispatch({ type: 'ADD_TO_HISTORY', entry: buildScoreEntry() })
                  restartGame()
                }}
              >
                Retry
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  if (overlayRef.current) overlayRef.current.style.display = 'none'
                  dispatch({ type: 'ADD_TO_HISTORY', entry: buildScoreEntry() })
                  dispatch({ type: 'SET_VIEW', view: 'steps' })
                }}
              >
                Back
              </button>
            </div>
          </div>
        </div>

        {!isPaused && (
          <button className="pause-btn" onClick={handlePause}>
            ⏸
          </button>
        )}
      </div>
    </div>
  )
}

export default GameArea
