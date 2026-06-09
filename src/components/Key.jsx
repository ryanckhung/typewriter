import { useState, useEffect } from 'react'
import './Key.css'

function Key({ keyValue, isHighlighted, isCorrect, isWrong, isHomeRow, hasBump }) {
  const [flash, setFlash] = useState(null)

  useEffect(() => {
    if (isCorrect) {
      setFlash('correct')
      const timer = setTimeout(() => setFlash(null), 200)
      return () => clearTimeout(timer)
    }
    if (isWrong) {
      setFlash('wrong')
      const timer = setTimeout(() => setFlash(null), 200)
      return () => clearTimeout(timer)
    }
  }, [isCorrect, isWrong])

  const className = [
    'key',
    isHighlighted && 'highlighted',
    flash === 'correct' && 'flash-correct',
    flash === 'wrong' && 'flash-wrong',
    isHomeRow && 'home-row',
    hasBump && 'has-bump',
  ].filter(Boolean).join(' ')

  return (
    <div className={className}>
      {keyValue === ';' ? ';' : keyValue.toUpperCase()}
      {hasBump && <div className="bump" />}
    </div>
  )
}

export default Key
