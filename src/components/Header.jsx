import './Header.css'

const FACE = {
  idle: '🙂',
  playing: '🙂',
  won: '😎',
  lost: '😵',
}

export default function Header({ minesLeft, time, gameState, onReset }) {
  const display = (n) => String(Math.max(-99, Math.min(999, n))).padStart(3, '0')

  return (
    <div className="header">
      <div className="lcd">{display(minesLeft)}</div>
      <button className="reset-btn" onClick={onReset} title="Nueva partida">
        {FACE[gameState] || '🙂'}
      </button>
      <div className="lcd">{display(time)}</div>
    </div>
  )
}
