import './Cell.css'

const NUMBER_COLORS = ['', '#1976d2', '#388e3c', '#d32f2f', '#7b1fa2', '#bf360c', '#0097a7', '#424242', '#757575']

export default function Cell({ cell, onClick, onContextMenu }) {
  const { revealed, mine, flagged, count, detonated } = cell

  const getCellClass = () => {
    let cls = 'cell'
    if (revealed) cls += ' revealed'
    if (detonated) cls += ' detonated'
    if (!revealed && !flagged) cls += ' hidden'
    return cls
  }

  const getContent = () => {
    if (flagged && !revealed) return <span className="flag">🚩</span>
    if (!revealed) return null
    if (mine) return <span className="mine">{detonated ? '💥' : '💣'}</span>
    if (count > 0) return (
      <span className="number" style={{ color: NUMBER_COLORS[count] }}>
        {count}
      </span>
    )
    return null
  }

  return (
    <button
      className={getCellClass()}
      onClick={onClick}
      onContextMenu={onContextMenu}
      disabled={revealed}
    >
      {getContent()}
    </button>
  )
}
