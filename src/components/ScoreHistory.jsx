import { useGame } from '../context/GameContext'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import './ScoreHistory.css'

function ScoreHistory() {
  const { state } = useGame()
  const { history } = state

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

  const levelColors = { 1: '#6366F1', 2: '#4ADE80', 3: '#F97316', 4: '#EC4899' }

  return (
    <div className="score-history">
      {levels.map(level => {
        const entries = grouped[level]
        const chartData = entries.map((entry, i) => ({
          attempt: i + 1,
          wpm: entry.wpm,
          accuracy: entry.accuracy,
          date: entry.date,
        }))

        return (
          <div key={level} className="score-group">
            <h3 className="score-group-header">Level {level}</h3>

            {entries.length >= 2 && (
              <div className="level-chart card">
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={chartData} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis
                      dataKey="attempt"
                      tick={{ fontSize: 11, fill: '#64748B' }}
                    />
                    <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                    <Tooltip
                      formatter={(value) => [`${value} WPM`, 'WPM']}
                      labelFormatter={(label) => `Attempt ${label}`}
                    />
                    <Line
                      type="monotone"
                      dataKey="wpm"
                      stroke={levelColors[level] || '#6366F1'}
                      strokeWidth={2}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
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
    </div>
  )
}

export default ScoreHistory