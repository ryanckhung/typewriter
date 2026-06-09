import { GameProvider } from './context/GameContext'
import HomeScreen from './components/HomeScreen'
import StepSelect from './components/StepSelect'
import GameArea from './components/GameArea'
import ResultsModal from './components/ResultsModal'
import Progress from './components/Progress'
import './App.css'

function App() {
  return (
    <GameProvider>
      <div className="app">
        <AppContent />
      </div>
    </GameProvider>
  )
}

function AppContent() {
  return (
    <>
      <HomeScreen />
      <StepSelect />
      <GameArea />
      <ResultsModal />
      <Progress />
    </>
  )
}

export default App
