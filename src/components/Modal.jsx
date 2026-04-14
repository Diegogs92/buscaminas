import './Modal.css'

export default function Modal({ won, time, onRestart }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-icon">{won ? '🏆' : '💣'}</div>
        <h2 className="modal-title">{won ? '¡Ganaste!' : '¡Game Over!'}</h2>
        <p className="modal-message">
          {won
            ? `¡Despejaste el campo en ${time} segundos!`
            : 'Pisaste una mina. ¡Inténtalo de nuevo!'}
        </p>
        <button className="modal-btn" onClick={onRestart}>
          Jugar de nuevo
        </button>
      </div>
    </div>
  )
}
