import Key from './Key'
import './Keyboard.css'

const TOP_ROW = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']
const HOME_ROW = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';']
const BOTTOM_ROW = ['z', 'x', 'c', 'v', 'b', 'n', 'm']

function Keyboard({ highlightedKey, correctKey, wrongKey }) {
  return (
    <div className="keyboard">
      <div className="keyboard-row">
        {TOP_ROW.map(key => (
          <Key
            key={key}
            keyValue={key}
            isHighlighted={highlightedKey === key}
            isCorrect={correctKey === key}
            isWrong={wrongKey === key}
            isHomeRow={false}
          />
        ))}
      </div>
      <div className="keyboard-row">
        <div className="spacer half" />
        {HOME_ROW.map(key => (
          <Key
            key={key}
            keyValue={key}
            isHighlighted={highlightedKey === key}
            isCorrect={correctKey === key}
            isWrong={wrongKey === key}
            isHomeRow={true}
            hasBump={key === 'f' || key === 'j'}
          />
        ))}
        <div className="spacer half" />
      </div>
      <div className="keyboard-row">
        <div className="spacer" />
        {BOTTOM_ROW.map(key => (
          <Key
            key={key}
            keyValue={key}
            isHighlighted={highlightedKey === key}
            isCorrect={correctKey === key}
            isWrong={wrongKey === key}
            isHomeRow={false}
          />
        ))}
        <div className="spacer" />
      </div>
      <div className="keyboard-row">
        <div className="spacebar" />
      </div>
    </div>
  )
}

export default Keyboard
