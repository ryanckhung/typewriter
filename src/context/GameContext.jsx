import { createContext, useContext, useReducer, useEffect } from 'react'

const STORAGE_KEY = 'typewriter-progress'

const initialState = {
  unlockedSteps: [0, 1, 2, 3, 4],
  bestScores: {},
  history: [],
  currentView: 'steps',
  selectedStep: null,
  gameState: null,
}

function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      return {
        ...initialState,
        bestScores: parsed.bestScores || {},
        history: parsed.history || [],
      }
    }
  } catch (e) {
    console.warn('Failed to load progress from storage')
  }
  return initialState
}

function saveToStorage(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      bestScores: state.bestScores,
      history: state.history,
    }))
  } catch (e) {
    console.warn('Failed to save progress to storage')
  }
}

function gameReducer(state, action) {
  switch (action.type) {
    case 'SET_VIEW':
      return {
        ...state,
        currentView: action.view,
        selectedStep: action.step !== undefined ? action.step : state.selectedStep
      }

    case 'START_GAME':
      return {
        ...state,
        gameState: action.gameState,
        currentView: 'game',
        selectedStep: action.step !== undefined ? action.step : state.selectedStep
      }

    case 'UPDATE_GAME': {
      if (!state.gameState) return state
      return { ...state, gameState: { ...state.gameState, ...action.updates } }
    }

    case 'END_GAME': {
      if (!state.gameState) return state
      const step = state.selectedStep
      const score = action.score
      const newBestScores = { ...state.bestScores }
      if (!newBestScores[step] || score.wpm > newBestScores[step].wpm) {
        newBestScores[step] = { wpm: score.wpm, accuracy: score.accuracy }
      }

      let newUnlocked = [...state.unlockedSteps]
      if (step === 1 && score.wpm >= 20 && score.accuracy >= 90 && !newUnlocked.includes(2)) {
        newUnlocked.push(2)
      } else if (step === 2 && score.wpm >= 25 && score.accuracy >= 90 && !newUnlocked.includes(3)) {
        newUnlocked.push(3)
      } else if (step === 3 && score.wpm >= 30 && score.accuracy >= 92 && !newUnlocked.includes(4)) {
        newUnlocked.push(4)
      }

      const newHistory = [
        ...state.history,
        {
          step,
          wpm: score.wpm,
          accuracy: score.accuracy,
          characters: score.characters,
          errors: score.errors,
          timeTaken: score.timeTaken,
          date: new Date().toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
          })
        }
      ]

      return {
        ...state,
        gameState: null,
        bestScores: newBestScores,
        unlockedSteps: newUnlocked,
        history: newHistory,
        currentView: 'results',
      }
    }

    case 'ADD_TO_HISTORY':
      return {
        ...state,
        history: [...state.history, action.entry]
      }

    case 'CLEAR_HISTORY':
      return {
        ...state,
        history: [],
        bestScores: {}
      }

    case 'CANCEL_GAME':
      return { ...state, gameState: null, currentView: 'steps' }

    default:
      return state
  }
}

const GameContext = createContext(null)

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, null, loadFromStorage)

  useEffect(() => {
    saveToStorage(state)
  }, [state.unlockedSteps, state.bestScores, state.history])

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error('useGame must be used within GameProvider')
  }
  return context
}
