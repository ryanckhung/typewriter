import { useState } from 'react'
import { useGame } from '../context/GameContext'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import './ScoreHistory.css'

function ScoreHistory() {
  const { state, dispatch } = useGame()
  const { history } = state
  const [showResetConfirm, setShowResetConfirm] = useState(false)

  if (history.length === 0) {
    return (
      <div className="score-history card">
        <p className="no-scores">No scores yet — play a game!</p>
      </div>
    )
  }

  const grouped = {}
  for (const entry of history) {
    if (!grouped[entry.step]) grouped[entry.step] = []
    grouped[entry.step].push(entry)
  }

  const levels = Object.keys(grouped).map(Number).sort((a, b) => a - b)

  return (
    <div className="score-history">
      {levels.map(level => {
        const entries = grouped[level]
        const chartData = entries.map((entry, i) => ({
          attempt: i + 1,
          wpm: entry.wpm,
          characters: entry.characters,
          errors: entry.errors,
          accuracy: entry.accuracy,
          date: entry.date,
        }))

        return (
          <div key={level} className="score-group">
            <h3 className="score-group-header">Level {level}</h3>

            {entries.length >= 2 && (
              <div className="level-chart card">
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={chartData} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis
                      dataKey="attempt"
                      tick={{ fontSize: 11, fill: '#64748B' }}
                    />
                    <YAxis
                      yAxisId="left"
                      tick={{ fontSize: 11, fill: '#4ADE80' }}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fontSize: 11, fill: '#6366F1' }}
                    />
                    <Tooltip
                      formatter={(value, name) => {
                        if (name === 'wpm') return [`${value} WPM`]
                        if (name === 'characters') return [`${value} chars`]
                        if (name === 'errors') return [`${value}`]
                        return [value]
                      }}
                      labelFormatter={(label) => `Attempt ${label}`}
                    />
                    <Legend />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="characters"
                      name="Characters"
                      stroke="#4ADE80"
                      strokeWidth={2}
                      dot={{ r: 3, fill: '#4ADE80' }}
                      activeDot={{ r: 5 }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="wpm"
                      name="WPM"
                      stroke="#6366F1"
                      strokeWidth={2}
                      dot={{ r: 3, fill: '#6366F1' }}
                      activeDot={{ r: 5 }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="errors"
                      name="Errors"
                      stroke="#F87171"
                      strokeWidth={1.5}
                      strokeDasharray="5 5"
                      dot={{ r: 3, fill: '#F87171' }}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            <div className="score-list">
              {entries.map((entry, i) => (
                <div key={i} className="score-row card">
                  <div className="score-meta">
                    <span className="score-date">{entry.date}</span>
                  </div>
                  <div className="score-stats">
                    <div className="score-stat">
                      <span className="score-stat-value">{entry.characters}</span>
                      <span className="score-stat-label">Char</span>
                    </div>
                    <div className="score-stat">
                      <span className="score-stat-value">{entry.errors}</span>
                      <span className="score-stat-label">Errors</span>
                    </div>
                    <div className="score-stat">
                      <span className="score-stat-value">{entry.accuracy}%</span>
                      <span className="score-stat-label">Acc</span>
                    </div>
                    <div className="score-stat">
                      <span className="score-stat-value">{entry.wpm}</span>
                      <span className="score-stat-label">WPM</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}

      <div className="reset-bottom">
        <button
          className="btn btn-reset"
          onClick={() => setShowResetConfirm(true)}
        >
          ↻ Reset All
        </button>
      </div>

      {showResetConfirm && (
        <div className="confirm-overlay" onClick={() => setShowResetConfirm(false)}>
          <div className="confirm-dialog card" onClick={(e) => e.stopPropagation()}>
            <p>Are you sure?</p>
            <p className="confirm-hint">This cannot be undone.</p>
            <div className="confirm-actions">
              <button className="btn btn-secondary" onClick={() => setShowResetConfirm(false)}>
                Cancel
              </button>
              <button
                className="btn btn-primary btn-danger"
                onClick={() => {
                  dispatch({ type: 'CLEAR_HISTORY' })
                  setShowResetConfirm(false)
                }}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ScoreHistory