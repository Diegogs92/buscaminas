import Cell from './Cell'
import './Board.css'

export default function Board({ board, onCellClick, onCellRightClick, gameState }) {
  return (
    <div className="board" style={{ '--cols': board[0].length }}>
      {board.map((row, r) =>
        row.map((cell, c) => (
          <Cell
            key={`${r}-${c}`}
            cell={cell}
            onClick={() => onCellClick(r, c)}
            onContextMenu={(e) => onCellRightClick(e, r, c)}
            gameState={gameState}
          />
        ))
      )}
    </div>
  )
}
